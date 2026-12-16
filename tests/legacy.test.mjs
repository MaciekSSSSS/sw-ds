import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = fileURLToPath(new URL('../apps/legacy/', import.meta.url));
const manifest = JSON.parse(await readFile(path.join(dir, 'manifest.json'), 'utf8'));
test('historyczne podglądy wskazują istniejące zasoby lokalne', async () => {
  assert.equal(manifest.previews.length, 5);
  for (const name of manifest.previews) {
    const html = await readFile(path.join(dir, `${name}.html`), 'utf8');
    assert.doesNotMatch(html, /\/_blob\//);
    assert.match(html, /historical-tokens\.css/);
    for (const [, ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      if (/^(?:#|https?:|data:|mailto:)/.test(ref)) continue;
      await access(path.resolve(dir, decodeURIComponent(ref.split('#')[0])));
    }
  }
});
test('manifest identyfikuje dziesięć brakujących zasobów', () => {
  assert.equal(manifest.missing.length, 10);
  assert.equal(new Set(manifest.missing.map(asset => asset.id)).size, 10);
});
