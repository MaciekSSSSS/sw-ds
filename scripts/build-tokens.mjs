import { readFile, writeFile } from 'node:fs/promises';
const source = JSON.parse(await readFile(new URL('../packages/tokens/source.json', import.meta.url), 'utf8'));
const kebab = s => s.replace(/[A-Z]/g, m => '-' + m.toLowerCase());
const resolve = (v, seen = new Set()) => v.replace(/\{(\w+)\.(\w+)\}/g, (_, group, name) => {
  const key = `${group}.${name}`;
  if (seen.has(key) || !source[group]?.[name]) throw new Error(`Invalid token reference: ${key}`);
  return resolve(source[group][name], new Set([...seen, key]));
});
const values = Object.fromEntries(Object.entries(source).flatMap(([group, entries]) => Object.entries(entries).map(([name,value]) => [`${group}-${kebab(name)}`,resolve(value)])));
const css = ':root {\n' + Object.entries(values).map(([k,v]) => `  --sw-${k}: ${v};`).join('\n') + '\n}\n';
await writeFile(new URL('../packages/tokens/tokens.css', import.meta.url), css);
await writeFile(new URL('../packages/tokens/tokens.json', import.meta.url), JSON.stringify(values,null,2)+'\n');
