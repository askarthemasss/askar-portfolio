import { readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../src/index.html', import.meta.url), 'utf8');
const bootstrap = html.match(/<script>\s*(\(function\(\)\{[\s\S]*?\}\)\(\);)\s*<\/script>/)?.[1];
assert.ok(bootstrap, 'inline theme bootstrap is present');
const writing = readFileSync(new URL('../writing/writing.js', import.meta.url), 'utf8');

function themeContext(saved, systemDark, unavailable = false) {
  const attrs = new Map();
  const color = { content: '#F7F5F0', setAttribute(name, value) { this[name] = value; } };
  const listeners = new Map();
  const media = { matches: systemDark, addEventListener() {} };
  const document = {
    readyState: 'complete',
    documentElement: {
      setAttribute(name, value) { attrs.set(name, value); },
      getAttribute(name) { return attrs.get(name); },
    },
    getElementById: () => null,
    querySelector: selector => selector === 'meta[name="theme-color"]' ? color : null,
  };
  const context = {
    document,
    window: {
      matchMedia: () => media,
      addEventListener(name, fn) { listeners.set(name, fn); },
    },
    localStorage: {
      getItem() { if (unavailable) throw new Error('storage unavailable'); return saved; },
    },
  };
  return {
    context,
    setSaved(value) { saved = value; },
    dispatchStorage(key) { listeners.get('storage')({ key }); },
    assertTheme(theme) {
      assert.equal(attrs.get('data-theme'), theme);
      assert.equal(color.content, theme === 'dark' ? '#141210' : '#F7F5F0');
    },
  };
}

test('inline bootstrap aligns the root and browser theme-color before hydration', () => {
  for (const [saved, systemDark, unavailable, expected] of [
    [null, true, false, 'dark'],
    ['light', true, false, 'light'],
    ['dark', false, false, 'dark'],
    ['invalid', true, false, 'dark'],
    [null, true, true, 'dark'],
  ]) {
    const fake = themeContext(saved, systemDark, unavailable);
    runInNewContext(bootstrap, fake.context);
    fake.assertTheme(expected);
  }
});

test('writing script applies the saved theme and reconciles storage removal/clear', () => {
  const fake = themeContext('light', true);
  runInNewContext(writing, fake.context);
  fake.assertTheme('light');
  fake.setSaved(null);
  fake.dispatchStorage('color-scheme');
  fake.assertTheme('dark');
  fake.setSaved('light');
  fake.dispatchStorage('color-scheme');
  fake.assertTheme('light');
  fake.setSaved(null);
  fake.dispatchStorage(null);
  fake.assertTheme('dark');
});

test('every writing page resolves OS dark before paint if storage is unavailable', () => {
  const root = new URL('../writing/', import.meta.url);
  const paths = readdirSync(root, { recursive: true }).filter(name => name.endsWith('.html'));
  assert.ok(paths.length > 1, 'writing index and article pages are present');
  for (const path of paths) {
    const content = readFileSync(new URL(path, root), 'utf8');
    const script = content.match(/<script>\s*(\(function \(\) \{[\s\S]*?\}\)\(\);)\s*<\/script>/)?.[1];
    assert.ok(script, 'inline writing theme bootstrap: ' + path);
    const fake = themeContext(null, true, true);
    runInNewContext(script, fake.context);
    fake.assertTheme('dark');
  }
});

test('writing index, article summaries and share metadata stay consistent', async () => {
  const { JSDOM } = await import('jsdom');
  const root = new URL('../writing/', import.meta.url);
  const archive = new JSDOM(readFileSync(new URL('index.html', root), 'utf8')).window.document;
  const cards = Array.from(archive.querySelectorAll('.w-card[href]'));
  assert.equal(cards.length, 13);
  assert.equal(new Set(cards.map(card => card.getAttribute('href'))).size, cards.length);
  for (const card of cards) {
    const href = card.getAttribute('href');
    assert.match(href, /^\.\/[a-z0-9-]+\/$/);
    const page = new JSDOM(readFileSync(new URL(href + 'index.html', root), 'utf8')).window.document;
    const summary = card.querySelector('.w-card__desc').textContent.trim();
    assert.equal(page.querySelector('.post__summary').textContent.trim(), summary, href);
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      assert.equal(page.querySelector(selector).getAttribute('content'), summary, `${href}: ${selector}`);
    }
    const jsonLd = JSON.parse(page.querySelector('script[type="application/ld+json"]').textContent);
    assert.equal(jsonLd.description, summary, `${href}: structured description`);
    assert.equal(page.querySelector('link[rel="canonical"]').href, 'https://askar-codes.pages.dev/writing/' + href.slice(2));
    assert.match(page.querySelector('meta[property="og:image:alt"]').getAttribute('content'), /applied AI/i);
  }
  const shareImage = readFileSync(new URL('../og-image.png', import.meta.url));
  assert.equal(shareImage.readUInt32BE(16), 1200);
  assert.equal(shareImage.readUInt32BE(20), 630);
});


test('resume controls show exactly one section action, preserving the direct PDF fallback', () => {
  const stylesheet = readFileSync(new URL('../src/styles.scss', import.meta.url), 'utf8');
  assert.match(stylesheet, /html:not\(\.resume-ready\)\s+\.resume-open-btn\s*\{\s*display:\s*none\s*;?\s*\}/);
  assert.match(stylesheet, /html\.resume-ready\s+\.resume-section__fallback\s*\{\s*display:\s*none\s*;?\s*\}/);
});


test('homepage search, social and structured data agree on professional experience', async () => {
  const { JSDOM } = await import('jsdom');
  const page = new JSDOM(html).window.document;
  const description = page.querySelector('meta[name="description"]').getAttribute('content');
  assert.match(description, /5\+ years of software engineering experience/);
  for (const selector of ['meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    assert.equal(page.querySelector(selector).getAttribute('content'), description);
  }
  assert.equal(JSON.parse(page.querySelector('script[type="application/ld+json"]').textContent).description, description);
});

test('all public HTML pages link compatible brand icons and homepage site identity', () => {
  const root = new URL('../writing/', import.meta.url);
  const pages = [html, readFileSync(new URL('../public/404.html', import.meta.url), 'utf8'),
    ...readdirSync(root, { recursive: true }).filter(name => name.endsWith('.html')).map(name => readFileSync(new URL(name, root), 'utf8'))];
  for (const content of pages) {
    for (const icon of ['favicon.ico', 'favicon-64.png', 'favicon.svg', 'apple-touch-icon.png']) {
      assert.match(content, new RegExp('href="/' + icon.replace('.', '\\.') + '"'));
    }
  }
  for (const [name,size] of [['favicon-64.png',64],['apple-touch-icon.png',180]]) {
    const image = readFileSync(new URL('../public/' + name, import.meta.url));
    assert.equal(image.readUInt32BE(16), size);
    assert.equal(image.readUInt32BE(20), size);
  }
  const ico = readFileSync(new URL('../public/favicon.ico', import.meta.url));
  assert.equal(ico.readUInt16LE(2), 1);
  assert.equal(ico.readUInt16LE(4), 4);
  assert.ok(ico.includes(Buffer.from([64,64,0,0])));
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map(x => JSON.parse(x[1]));
  assert.deepEqual(schemas.find(x => x['@type'] === 'WebSite'), {
    '@context': 'https://schema.org', '@type': 'WebSite', name: 'Mohamed Askar', url: 'https://askar-codes.pages.dev/'
  });
});
