import json, os
SP = '/tmp/claude-0/s/514754336363/scratchpad'
OUT = '/home/user/wanda-ux/decor'
items = json.load(open(f'{SP}/decor_items.json'))

def cards(prefix):
    h = []
    for it in items:
        kb = os.path.getsize(os.path.join(OUT, it['file'])) / 1024
        anim = it['kind'] == 'animowany'
        bg = ' style="background:url(%s08-wzor-tla.svg) 0 0/160px,#F4EFE6"' % prefix if it['file'].startswith('08') else ''
        h.append(f'''<figure class="dc">
 <div class="pv"{bg}>{'' if it['file'].startswith('08') else f'<img src="{prefix}{it["file"]}" alt="{it["title"]}" loading="lazy">'}</div>
 <figcaption><div class="dh"><b>{it['file'][:2]} · {it['title']}</b><span class="pill{' an' if anim else ''}">{it['kind']}</span></div>
 <p>{it['use']}</p>{f'<p class="note">{it["note"]}</p>' if it['note'] else ''}
 <div class="da"><a href="{prefix}{it['file']}" download>{it['file']} · {kb:.0f} KB</a>{'<button type="button" class="rp">Odtwórz</button>' if anim else ''}</div></figcaption>
</figure>''')
    return '\n'.join(h)

CSS = '''.decor{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:16px;margin-top:18px}
.dc{margin:0;background:var(--sf);border:1px solid var(--ln);border-radius:20px;overflow:hidden;display:flex;flex-direction:column}
.alt .dc{background:var(--bg)}
.dc .pv{aspect-ratio:4/3;display:grid;place-items:center;background:#F4EFE6;padding:14px}
.dc .pv img{max-width:100%;max-height:100%;width:auto;height:100%;object-fit:contain}
.dc figcaption{padding:12px 14px 14px;font-size:14px;line-height:1.45;display:flex;flex-direction:column;gap:6px;flex:1}
.dc p{margin:0}.dc .dh{display:flex;justify-content:space-between;gap:8px;align-items:baseline}
.dc .pill.an{background:var(--co2);color:#fff}
.dc .da{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:auto;padding-top:6px}
.dc .da a{font-size:13px}
.rp{min-height:36px;padding:0 12px;border-radius:999px;border:1.5px solid var(--ln);background:transparent;color:var(--ink);font:inherit;font-size:13px;font-weight:600;cursor:pointer;transition:transform 120ms cubic-bezier(.22,1,.36,1)}
.rp:active{transform:scale(.97)}'''

JS = '''document.addEventListener('click',e=>{const b=e.target.closest('.rp');if(!b)return;const i=b.closest('.dc').querySelector('img');const s=i.src.split('#')[0];i.src='';requestAnimationFrame(()=>{i.src=s+'#'+Date.now()})});'''

json.dump(dict(cards=cards('decor/'), css=CSS, js=JS), open(f'{SP}/decor_snip.json', 'w'), ensure_ascii=False)

page = f'''<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sędzia Wanda: assety dekoracyjne</title>
<style>
@font-face{{font-family:"Source Sans 3";font-weight:400 700;font-display:swap;src:url(../mockups/assets/source-sans-3-latin-ext.woff2) format("woff2");unicode-range:U+0100-02BA,U+1E00-1EFF}}
@font-face{{font-family:"Source Sans 3";font-weight:400 700;font-display:swap;src:url(../mockups/assets/source-sans-3-latin.woff2) format("woff2");unicode-range:U+0000-00FF,U+2000-206F}}
:root{{--bg:#F4EFE6;--sf:#FCFAF6;--ink:#3D2B3E;--ink2:#6B5A6C;--co:#A84330;--co2:#C9614B;--ln:rgba(61,43,62,.14);--tint:rgba(61,43,62,.05)}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 "Source Sans 3",system-ui,sans-serif;padding:32px max(4vw,16px)}}
h1{{font-size:clamp(28px,4vw,40px);line-height:1.1;margin:0 0 8px;letter-spacing:-.02em}}a{{color:var(--co)}}.note{{color:var(--ink2);font-size:13px}}
.pill{{font-size:12px;font-weight:700;padding:2px 9px;border-radius:999px;background:var(--tint);white-space:nowrap}}
{CSS}
@media (prefers-reduced-motion:reduce){{*{{transition:none!important}}}}
</style></head><body>
<h1>Assety dekoracyjne Wandy</h1>
<p style="max-width:70ch;color:var(--ink2)">20 elementów SVG w stylu grafik z landingu: kredkowa faktura, plamy śliwkowe i koralowe, raster kropek, iskry, gwiazdki. Animacje używają tokenów z DESIGN.md (tylko <code>transform</code> i <code>opacity</code>) i zatrzymują się przy ograniczonym ruchu. Do landingu, pustych stanów i arkusza „Jak działa Wanda”, nigdy w trybie bezpieczeństwa.</p>
<div class="decor">
{cards('')}
</div>
<script>{JS}</script>
</body></html>
'''
open(f'{OUT}/index.html', 'w').write(page)
print('ok')
