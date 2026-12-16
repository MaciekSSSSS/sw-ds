import { readFile, readdir, stat, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const handoff = path.join(root, 'sedzia-wanda-ux_handoff/02_stan_obecny/wanda-ux');
const dest = path.join(root, 'apps/legacy');
const ids = JSON.parse(await readFile(path.join(handoff, 'ds/asset-ids.json'), 'utf8'));
const tokens = JSON.parse(await readFile(path.join(handoff, 'ds/project/tokens.json'), 'utf8'));
const files = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(p); else if (entry.isFile()) files.push(p);
  }
}
await walk(handoff);
const lookup = new Map();
const missing = [];
for (const [group, assets] of Object.entries(ids)) {
  for (const [name, id, size] of assets) {
    const matches = [];
    for (const p of files.filter(p => path.basename(p) === name)) if ((await stat(p)).size === size) matches.push(p);
    if (!matches.length) missing.push({ group, name, id });
    else lookup.set(id, matches.sort()[0]);
  }
}
const cssVars = [
  ...tokens.color.tokens.map(t => [t.name, t.value.light]),
  ...['spacing', 'radius', 'duration', 'easing'].flatMap(group => tokens[group].tokens.map(t => [t.name, t.value])),
  ['font-sans', tokens.type.families.sans],
];
await mkdir(dest, { recursive: true });
const css = `@font-face { font-family: "Source Sans 3"; src: url('../../sedzia-wanda-ux_handoff/02_stan_obecny/wanda-ux/ds/project/fonts/source-sans-3-latin.woff2'); font-weight: 400 700; }\n@font-face { font-family: "Source Sans 3"; src: url('../../sedzia-wanda-ux_handoff/02_stan_obecny/wanda-ux/ds/project/fonts/source-sans-3-latin-ext.woff2'); font-weight: 400 700; unicode-range: U+0100-02FF, U+1E00-1EFF; }\n:root {\n${cssVars.map(([name, value]) => `  --${name}: ${value};`).join('\n')}\n}\n`;
await writeFile(path.join(dest, 'historical-tokens.css'), css);
const names = ['Cover', 'AwatarWandy', 'SiatkaKadrow', 'MapaPoz', 'BriefIlustratora'];
for (const name of names) {
  let html = await readFile(path.join(handoff, 'ds/project/components', name, 'preview.html'), 'utf8');
  html = html.replace(/\/_blob\/([a-f0-9]+)/g, (_, id) => {
    const target = lookup.get(id);
    if (!target) throw new Error(`Missing referenced asset ${id} in ${name}`);
    return path.relative(dest, target).split(path.sep).map(encodeURIComponent).join('/');
  });
  html = html.replace(/<head>/i, '<head><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="historical-tokens.css">');
  html = html.replace(/<\/head>/i, `<style>
    @media (max-width: 700px) {
      .wrap, .grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)) !important; }
      .row, .have, .legend { flex-wrap: wrap; }
      .frames { flex-wrap: wrap; }
      .page { padding: 16px; grid-template-columns: minmax(0, 1fr); }
      .page > *, .right, .card { min-width: 0; }
      table { table-layout: fixed; overflow-wrap: anywhere; }
      code { overflow-wrap: anywhere; }
      .name { font-size: clamp(32px, 9vw, 64px); }
    }
  </style></head>`);
  await writeFile(path.join(dest, `${name}.html`), html);
}
await writeFile(path.join(dest, 'manifest.json'), JSON.stringify({ generatedFrom: 'sedzia-wanda-ux_handoff/02_stan_obecny/wanda-ux/ds', previews: names, missing }, null, 2) + '\n');
console.log(`Generated ${names.length} previews; ${missing.length} manifest assets unavailable.`);
