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
