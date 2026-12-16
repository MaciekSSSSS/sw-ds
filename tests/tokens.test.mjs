import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const tokens = JSON.parse(await readFile(new URL('../packages/tokens/tokens.json', import.meta.url)));
const source = JSON.parse(await readFile(new URL('../packages/tokens/source.json', import.meta.url)));

function luminance(hex) {
  const rgb = hex.slice(1).match(/../g).map(v => parseInt(v, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
}
function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((left, right) => right - left);
  return (x + .05) / (y + .05);
}

const textOnBackground = [
  ['semantic-text-primary', 'semantic-background-page'],
  ['semantic-text-primary', 'semantic-background-surface'],
  ['semantic-text-primary', 'component-card-background'],
  ['semantic-text-primary', 'component-input-background'],
  ['semantic-text-secondary', 'semantic-background-page'],
  ['semantic-text-secondary', 'semantic-background-surface'],
  ['semantic-text-secondary', 'component-card-background'],
  ['semantic-action-primary', 'semantic-background-page'],
  ['semantic-action-primary', 'semantic-background-surface'],
  ['semantic-action-primary', 'component-card-background'],
  ['component-field-error', 'semantic-background-page'],
  ['component-field-error', 'semantic-background-surface'],
  ['component-field-error', 'component-card-background'],
  ['component-field-error', 'component-input-background'],
  ['component-button-foreground', 'component-button-background'],
  ['component-button-foreground', 'component-button-background-hover'],
  ['component-button-secondary-hover-foreground', 'component-button-secondary-hover-background'],
];

test('tekst wariantów spełnia kontrast 4.5:1 w obu motywach', () => {
  for (const prefix of ['', 'theme-dark-']) {
    for (const [text, background] of textOnBackground) {
      const ratio = contrast(tokens[prefix + text], tokens[prefix + background]);
      assert.ok(ratio >= 4.5, `${prefix}${text} na ${prefix}${background} = ${ratio.toFixed(2)}`);
    }
  }
});

test('wynik nie zawiera nierozwiązanych odwołań', () => {
  for (const value of Object.values(tokens)) assert.doesNotMatch(value, /[{}]/);
});

test('motyw ciemny korzysta wyłącznie z istniejących prymitywów', () => {
  const primitiveHex = new Set(Object.entries(tokens).filter(([name, value]) => name.startsWith('primitive-') && /^#[0-9A-F]{6}$/i.test(value)).map(([, value]) => value.toUpperCase()));
  const walk = node => {
    if (typeof node === 'string') {
      assert.match(node, /^\{primitive\.\w+\}$/);
      assert.ok(Object.hasOwn(source.primitive, node.slice(11, -1)));
      return;
    }
    for (const value of Object.values(node)) walk(value);
  };
  walk(source.themes.dark);
  for (const [group, entries] of Object.entries(source.themes.dark)) {
    for (const name of Object.keys(entries)) assert.ok(Object.hasOwn(source[group], name), `${group}.${name}`);
  }
  for (const [name, value] of Object.entries(tokens)) {
    if (name.startsWith('theme-dark-') && String(value).startsWith('#')) assert.ok(primitiveHex.has(value.toUpperCase()), name);
  }
});

test('animacja przycisku używa tylko transform i opacity', async () => {
  const css = await readFile(new URL('../packages/styles/index.css', import.meta.url), 'utf8');
  const transitions = [...css.matchAll(/transition:\s*([^;]+);/g)].map(match => match[1]);
  assert.equal(transitions.length, 1);
  assert.match(transitions[0], /transform/);
  assert.match(transitions[0], /opacity/);
  assert.doesNotMatch(transitions[0], /color|background|border|width|height|margin|padding/);
  assert.match(css, /prefers-reduced-motion:\s*no-preference/);
});

test('podgląd wariantów nie wpisuje własnych kolorów', async () => {
  const html = await readFile(new URL('../examples/variants/index.html', import.meta.url), 'utf8');
  const css = await readFile(new URL('../examples/variants/variants.css', import.meta.url), 'utf8');
  assert.doesNotMatch(html, /#[0-9a-fA-F]{3,8}\b/);
  assert.doesNotMatch(css, /#[0-9a-fA-F]{3,8}\b/);
  assert.match(html, /data-theme="light"/);
  assert.match(html, /data-theme="dark"/);
  assert.match(html, /lang="pl"/);
});
