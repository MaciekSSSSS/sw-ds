import { readFile, writeFile } from 'node:fs/promises';
const source = JSON.parse(await readFile(new URL('../packages/tokens/source.json', import.meta.url), 'utf8'));
const kebab = s => s.replace(/[A-Z]/g, m => '-' + m.toLowerCase());
const groups = Object.fromEntries(Object.entries(source).filter(([key]) => key !== 'themes'));
const resolve = (value, seen = new Set()) => {
  if (typeof value !== 'string') throw new Error('Token values must be strings');
  const result = value.replace(/\{(\w+)\.(\w+)\}/g, (_, group, name) => {
    const key = `${group}.${name}`;
    if (seen.has(key) || !Object.hasOwn(groups[group] ?? {}, name)) throw new Error(`Invalid or cyclic token reference: ${key}`);
    return resolve(groups[group][name], new Set([...seen, key]));
  });
  if (/[{}]/.test(result)) throw new Error(`Malformed token reference: ${value}`);
  return result;
};
const entries = Object.entries(groups).flatMap(([group, groupEntries]) => Object.entries(groupEntries).map(([name, value]) => [`${group}-${kebab(name)}`, resolve(value)]));
const darkOverrides = Object.entries(source.themes?.dark ?? {}).flatMap(([group, groupEntries]) => Object.entries(groupEntries).map(([name, value]) => {
  const token = `${group}-${kebab(name)}`;
  if (!Object.hasOwn(groups[group] ?? {}, name)) throw new Error(`Dark theme overrides an unknown token: ${group}.${name}`);
  return [`theme-dark-${token}`, resolve(value), `--sw-${token}`];
}));
const names = [...entries.map(([name]) => name), ...darkOverrides.map(([name]) => name)];
if (new Set(names).size !== names.length) throw new Error('Duplicate generated token name');
const values = Object.fromEntries([...entries, ...darkOverrides.map(([name, value]) => [name, value])]);
const root = entries.map(([k, v]) => `  --sw-${k}: ${v};`).join('\n');
const dark = darkOverrides.map(([, v, cssVar]) => `  ${cssVar}: ${v};`).join('\n');
const css = `:root,\n[data-theme="light"] {\n${root}\n}\n\n[data-theme="dark"] {\n${dark}\n}\n`;
const json = JSON.stringify(values,null,2);
const declarations = Object.entries(values).map(([name, value]) => `  readonly ${JSON.stringify(name)}: ${JSON.stringify(value)};`).join('\n');
await Promise.all([
  writeFile(new URL('../packages/tokens/tokens.css', import.meta.url), css),
  writeFile(new URL('../packages/tokens/tokens.json', import.meta.url), json+'\n'),
  writeFile(new URL('../packages/tokens/tokens.ts', import.meta.url), `// Generated from source.json.\nexport const tokens = ${json} as const;\nexport type TokenName = keyof typeof tokens;\n`),
  writeFile(new URL('../packages/tokens/tokens.d.ts', import.meta.url), `// Generated from source.json.\nexport declare const tokens: {\n${declarations}\n};\nexport type TokenName = keyof typeof tokens;\n`),
]);
