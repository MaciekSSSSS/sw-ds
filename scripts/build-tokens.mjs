import { readFile, writeFile } from 'node:fs/promises';
const source = JSON.parse(await readFile(new URL('../packages/tokens/source.json', import.meta.url), 'utf8'));
const kebab = s => s.replace(/[A-Z]/g, m => '-' + m.toLowerCase());
const resolve = (value, seen = new Set()) => {
  if (typeof value !== 'string') throw new Error('Token values must be strings');
  const result = value.replace(/\{(\w+)\.(\w+)\}/g, (_, group, name) => {
    const key = `${group}.${name}`;
    if (seen.has(key) || !Object.hasOwn(source[group] ?? {}, name)) throw new Error(`Invalid or cyclic token reference: ${key}`);
    return resolve(source[group][name], new Set([...seen, key]));
  });
  if (/[{}]/.test(result)) throw new Error(`Malformed token reference: ${value}`);
  return result;
};
const entries = Object.entries(source).flatMap(([group, entries]) => Object.entries(entries).map(([name,value]) => [`${group}-${kebab(name)}`,resolve(value)]));
if (new Set(entries.map(([name]) => name)).size !== entries.length) throw new Error('Duplicate generated token name');
const values = Object.fromEntries(entries);
const css = ':root {\n' + entries.map(([k,v]) => `  --sw-${k}: ${v};`).join('\n') + '\n}\n';
const json = JSON.stringify(values,null,2);
const declarations = entries.map(([name, value]) => `  readonly ${JSON.stringify(name)}: ${JSON.stringify(value)};`).join('\n');
await Promise.all([
  writeFile(new URL('../packages/tokens/tokens.css', import.meta.url), css),
  writeFile(new URL('../packages/tokens/tokens.json', import.meta.url), json+'\n'),
  writeFile(new URL('../packages/tokens/tokens.ts', import.meta.url), `// Generated from source.json.\nexport const tokens = ${json} as const;\nexport type TokenName = keyof typeof tokens;\n`),
  writeFile(new URL('../packages/tokens/tokens.d.ts', import.meta.url), `// Generated from source.json.\nexport declare const tokens: {\n${declarations}\n};\nexport type TokenName = keyof typeof tokens;\n`),
]);
