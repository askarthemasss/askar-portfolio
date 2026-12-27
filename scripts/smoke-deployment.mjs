import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const canonicalOrigin = 'https://askar-codes.pages.dev';
const vercelAlias = 'https://askar-codes.vercel.app';
const locations = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const expected = locations(await readFile(path.join(root, 'public/sitemap.xml'), 'utf8'));
assert(expected.includes(canonicalOrigin + '/'));
assert(expected.includes(canonicalOrigin + '/writing/'));

async function request(origin, pathname, status, mime) {
  const response = await fetch(new URL(pathname, origin), {
    signal: AbortSignal.timeout(15000),
    redirect: 'follow',
  });
  assert.equal(response.status, status, pathname + ': HTTP status');
  assert.equal(new URL(response.url).origin, origin, pathname + ': unexpected cross-origin redirect');
  if (mime) assert.match(response.headers.get('content-type') ?? '', mime, pathname + ': content type');
  if (new URL(origin).hostname.endsWith('.vercel.app')) {
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff', pathname + ': security header');
    assert.equal(response.headers.get('referrer-policy'), 'strict-origin-when-cross-origin', pathname + ': referrer policy');
    if (status === 404) assert.match(response.headers.get('cache-control') ?? '', /no-store/i, pathname + ': 404 cache policy');
    if (status === 200 && /^\/(?:main|chunk|polyfills|styles)-[^/]+\.(?:js|css)(?:\?|$)/.test(pathname)) {
      assert.match(response.headers.get('cache-control') ?? '', /immutable/i, pathname + ': immutable bundle policy');
    }
  }
  return response;
}

async function check(origin) {
  const sitemap = await request(origin, '/sitemap.xml', 200, /xml/i);
  assert.deepEqual(locations(await sitemap.text()).sort(), [...expected].sort(), 'sitemap URLs changed');
  let home = '';
  for (const canonical of expected) {
    const url = new URL(canonical);
    assert.equal(url.origin, canonicalOrigin);
    const response = await request(origin, url.pathname, 200, /text\/html/i);
    const html = await response.text();
    assert(html.includes('rel="canonical" href="' + canonical + '"'), url.pathname + ': canonical URL');
    if (url.pathname === '/') {
      home = html;
      assert.match(home, /<meta name="google-site-verification" content="30SPYX33KBFz1CXcRVEOkPZF4xBklB8NU90uIYIrVEM"\s*\/?>/, 'home missing Search Console verification');
    }
  }
  // Discover the content-hashed entry bundles from the actual HTML rather than
  // requiring a hard-coded build hash. Only request same-origin assets.
  const assets = [...new Set([...home.matchAll(/(?:href|src)="([^"]+\.(?:css|js)(?:\?[^"]*)?)"/gi)]
    .map(match => new URL(match[1], origin))
    .filter(url => url.origin === origin)
    .map(url => url.pathname + url.search))];
  assert(assets.some(url => /\.js(?:\?|$)/i.test(url)), 'home missing JS bundle');
  assert(assets.some(url => /\.css(?:\?|$)/i.test(url)), 'home missing CSS bundle');
  for (const url of assets) {
    const mime = /\.css(?:\?|$)/i.test(url) ? /text\/css/i : /(?:application|text)\/(?:x-)?javascript/i;
    await (await request(origin, url, 200, mime)).arrayBuffer();
  }
  await (await request(origin, '/Mohamed%20Askar.pdf', 200, /application\/pdf/i)).arrayBuffer();
  for (const url of [
    '/__portfolio_smoke_missing_page__',
    '/writing/__portfolio_smoke_missing_article__/',
    '/__portfolio_smoke_missing_asset__.js',
    '/__portfolio_smoke_missing_asset__.css',
    '/main-PORTFOLIO_MISSING_TEST.js',
  ]) {
    const response = await request(origin, url, 404);
    const html = await response.text();
    assert(html.includes('<h1>Page not found</h1>'), url + ': missing custom error page');
    assert(html.includes('href="/"') && html.includes('href="/writing/"'), url + ': recovery links');
    assert(!html.includes('rel="canonical" href="' + canonicalOrigin + '/"'), url + ': returned homepage');
  }
  console.log(origin + ': ' + expected.length + ' sitemap URLs, resume, ' + assets.length + ' bundles and 5 true 404s passed.');
}

// A strict live check for the old public alias after the next free deployment.
async function checkRedirect() {
  const paths = [
    ...expected.map(url => new URL(url).pathname),
    '/Mohamed%20Askar.pdf',
    '/__portfolio_smoke_missing_page__',
    '/__portfolio_smoke_missing_asset__.js',
    '/writing/?portfolio-smoke=1',
  ];
  for (const pathname of paths) {
    const source = new URL(pathname, vercelAlias);
    const response = await fetch(source, { redirect: 'manual', signal: AbortSignal.timeout(15000) });
    assert.equal(response.status, 307, pathname + ': temporary redirect status');
    const location = response.headers.get('location');
    assert(location, pathname + ': missing redirect Location');
    const target = new URL(location);
    assert.equal(target.origin, canonicalOrigin, pathname + ': redirect destination');
    assert.equal(target.pathname, source.pathname, pathname + ': redirect path');
    assert.match(response.headers.get('cache-control') ?? '', /no-store/i, pathname + ': temporary redirect cache policy');
    if (source.search) {
      console.log('Vercel redirect query preservation: ' + (target.search === source.search ? 'verified' : 'not preserved'));
    }
    await response.body?.cancel();
  }
  console.log(vercelAlias + ': ' + paths.length + ' temporary host-only redirects passed.');
}

// Minimal local static fixture for the build output. This exercises the HTTP
// smoke checks and copied artifacts, not Cloudflare or Vercel's infrastructure.
async function localCheck() {
  // Guard the Vercel routing order and status explicitly because the local
  // fixture cannot execute edge routing rules from vercel.json.
  const config = JSON.parse(await readFile(path.join(root, 'vercel.json'), 'utf8'));
  assert.equal(config.framework, null);
  const filesystem = config.routes.findIndex(route => route.handle === 'filesystem');
  assert(filesystem >= 0, 'Vercel must check static files before fallback');
  const fallback = config.routes.at(-1);
  assert(config.routes.indexOf(fallback) > filesystem);
  assert.equal(fallback.dest, '/404.html');
  assert.equal(fallback.status, 404);
  assert(!fallback.continue, 'Vercel fallback must terminate routing');
  assert.equal(fallback.headers['Cache-Control'], 'no-store');
  // Confirm that the first rule scopes the redirect to the exact retired alias.
  // This tests the checked-in rule, not Vercel's edge routing engine.
  const redirect = config.routes[0];
  assert.deepEqual(redirect.has, [{ type: 'host', value: '^askar-codes\\.vercel\\.app$' }]);
  assert.equal(redirect.status, 307);
  assert.equal(redirect.headers.Location, canonicalOrigin + '/$1');
  assert.equal(redirect.headers['Cache-Control'], 'no-store');
  assert(!redirect.continue);
  const host = new RegExp(redirect.has[0].value, 'i');
  assert(host.test('askar-codes.vercel.app'));
  for (const other of ['askar-codes.pages.dev', 'askar-portfolio-git-main-askarthemasss-projects.vercel.app',
    'askar-codes.vercel.app.example.org', 'not-askar-codes.vercel.app', 'askar-codesXvercelXapp']) {
    assert(!host.test(other), other + ': must not match the redirect');
  }
  for (const pathname of ['/', '/writing/', '/Mohamed%20Askar.pdf', '/missing.js', '/main-HASH.js']) {
    const match = new RegExp(redirect.src).exec(pathname);
    assert(match, pathname + ': redirect match');
    assert.equal(redirect.headers.Location.replace('$1', match[1]), canonicalOrigin + pathname);
  }
  assert(config.routes.slice(1, filesystem).every(route => route.continue === true));

  const output = path.join(root, 'dist/askar-portfolio/browser');
  const types = {
    '.html': 'text/html; charset=utf-8', '.xml': 'application/xml',
    '.css': 'text/css', '.js': 'text/javascript', '.pdf': 'application/pdf',
  };
  const notFound = await readFile(path.join(output, '404.html'));
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      let file = path.resolve(output, '.' + pathname);
      if (file !== output && !file.startsWith(output + path.sep)) throw new Error('outside static output');
      if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
      const data = await readFile(file);
      res.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' }).end(data);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end(notFound);
    }
  });
  await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
  try {
    await check('http://127.0.0.1:' + server.address().port);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
}

const args = process.argv.slice(2);
if (args.length === 1 && args[0] === '--local') {
  await localCheck();
} else if (args.length === 1 && args[0] === '--legacy-mirror') {
  // Transitional check only, while the previous production build is still live.
  await check(canonicalOrigin);
  await check(vercelAlias);
} else if (args.length === 0) {
  await check(canonicalOrigin);
  await checkRedirect();
} else {
  for (const origin of args) {
    const url = new URL(origin);
    assert(['http:', 'https:'].includes(url.protocol), 'HTTP(S) origin required');
    assert(!url.username && !url.password, 'Credentials in origin are not supported');
    await check(url.origin);
  }
}
