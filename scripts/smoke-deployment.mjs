import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const canonicalOrigin = 'https://askar-codes.pages.dev';
const vercelOrigin = 'https://askar-codes.vercel.app';
const locations = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const expected = locations(await readFile(path.join(root, 'public/sitemap.xml'), 'utf8'));
assert(expected.includes(canonicalOrigin + '/'));
assert(expected.includes(canonicalOrigin + '/writing/'));

async function request(origin, pathname, status, mime) {
  let target = new URL(pathname, origin);
  let response;
  // Allow only same-origin URL normalization (such as a trailing slash).
  // Reject any cross-host redirect immediately, even if it would later return.
  for (let hops = 0; hops < 10; hops++) {
    response = await fetch(target, {
      signal: AbortSignal.timeout(15000),
      redirect: 'manual',
    });
    if (![301, 302, 303, 307, 308].includes(response.status)) break;
    const location = response.headers.get('location');
    assert(location, pathname + ': redirect missing Location');
    target = new URL(location, target);
    assert.equal(target.origin, origin, pathname + ': unexpected cross-origin redirect');
    await response.body?.cancel();
  }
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
  // Both hosts must serve the same build independently, not just respond
  // with a 3xx Location pointing at the canonical host.
  assert(!(config.redirects?.length), 'Vercel redirects must not be configured');
  for (const route of config.routes) {
    assert(!(route.status >= 300 && route.status < 400), 'No forced redirect route');
    assert(!Object.keys(route.headers ?? {}).some(name => name.toLowerCase() === 'location'),
      'No Location header in Vercel route');
    assert(!route.has?.some(condition => condition.type === 'host'), 'No host-specific redirect condition');
  }
  const headers = config.routes[0];
  assert.equal(headers.src, '^/.*$');
  assert.equal(headers.headers['X-Content-Type-Options'], 'nosniff');
  assert.equal(headers.headers['Referrer-Policy'], 'strict-origin-when-cross-origin');
  assert(config.routes.slice(0, filesystem).every(route => route.continue === true));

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
} else if (args.length === 0 || (args.length === 1 && args[0] === '--legacy-mirror')) {
  // Keep the old smoke flag as a compatibility alias; both hosts are mirrors.
  await check(canonicalOrigin);
  await check(vercelOrigin);
} else {
  for (const origin of args) {
    const url = new URL(origin);
    assert(['http:', 'https:'].includes(url.protocol), 'HTTP(S) origin required');
    assert(!url.username && !url.password, 'Credentials in origin are not supported');
    await check(url.origin);
  }
}
