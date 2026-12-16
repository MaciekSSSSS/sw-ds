import base64, math, os, json, random
OUT = '/home/user/wanda-ux/decor'
SP = '/tmp/claude-0/s/514754336363/scratchpad'
os.makedirs(OUT, exist_ok=True)

C = dict(cream='#EBDCC3', cream2='#F5E8DA', peach='#F3D6C4', plum='#4B2449', plumd='#2E1530',
         plum2='#6A3C66', coral='#D8603F', coral2='#E8805F', rim='#FBF7EE')
EO = 'cubic-bezier(.22,1,.36,1)'; EI = 'cubic-bezier(.4,0,1,1)'; EIO = 'cubic-bezier(.45,0,.55,1)'

def defs(seed=3, disp=5):
    return f'''<filter id="cr" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
<feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="{seed}" result="w"/>
<feDisplacementMap in="SourceGraphic" in2="w" scale="{disp}" xChannelSelector="R" yChannelSelector="G" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="1" seed="{seed+4}" result="f"/>
<feColorMatrix in="f" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 .96 2.4 0 0 0 -1.38" result="sp"/>
<feComposite in="sp" in2="d" operator="in" result="s2"/>
<feMerge><feMergeNode in="d"/><feMergeNode in="s2"/></feMerge></filter>
<filter id="rg" x="-8%" y="-8%" width="116%" height="116%">
<feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="{seed+1}" result="w"/>
<feDisplacementMap in="SourceGraphic" in2="w" scale="{max(2,disp-2)}" xChannelSelector="R" yChannelSelector="G"/></filter>'''

RM = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}'

def svg(name, vb, body, title, css='', seed=3, disp=5):
    s = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="{title}">
<title>{title}</title>
<defs>{defs(seed, disp)}</defs>
<style>*{{transform-box:fill-box}}{css}{RM if css else ''}</style>
{body}
</svg>
'''
    open(os.path.join(OUT, name), 'w').write(s)
    return name

def dots_disc(cx, cy, R, step=11, rmax=3.6, color=C['plum'], seed=1, fade='radial'):
    random.seed(seed); out = []
    y = cy - R
    row = 0
    while y <= cy + R:
        x = cx - R + (step / 2 if row % 2 else 0)
        while x <= cx + R:
            d = math.hypot(x - cx, y - cy) / R
            if d <= 1:
                r = rmax * (1 - d) ** .7 if fade == 'radial' else rmax * max(0.15, (y - (cy - R)) / (2 * R))
                r *= random.uniform(.8, 1.1)
                if r > .6: out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.2f}"/>')
            x += step
        y += step * .87; row += 1
    return f'<g fill="{color}">' + ''.join(out) + '</g>'

def stripes(cx, cy, R, gap=9, w=4.5, color=C['peach'], cid='sc', angle=0):
    lines = ''.join(f'<rect x="{cx - R + i:.1f}" y="{cy - R}" width="{w}" height="{2 * R}"/>' for i in range(0, int(2 * R) + 1, gap))
    return f'<clipPath id="{cid}"><circle cx="{cx}" cy="{cy}" r="{R}"/></clipPath><g clip-path="url(#{cid})" fill="{color}" transform="rotate({angle} {cx} {cy})">{lines}</g>'

def sparks(x, y, color=C['coral'], s=1, rot=0, cls=''):
    # three emphasis strokes radiating from (x,y) upward-left
    p = []
    for i, a in enumerate((-42, 0, 42)):
        r = math.radians(a + rot - 90)
        x1, y1 = x + math.cos(r) * 16 * s, y + math.sin(r) * 16 * s
        L = (36 if i == 1 else 30) * s
        x2, y2 = x + math.cos(r) * L, y + math.sin(r) * L
        p.append(f'<line class="{cls}{i}" x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}"/>')
    return f'<g stroke="{color}" stroke-width="{4.2 * s:.1f}" stroke-linecap="round">' + ''.join(p) + '</g>'

def star(cx, cy, r, color=C['coral'], cls=''):
    k = r * .3
    d = f'M{cx} {cy - r}C{cx + k * .4} {cy - k} {cx + k} {cy - k * .4} {cx + r} {cy}C{cx + k} {cy + k * .4} {cx + k * .4} {cy + k} {cx} {cy + r}C{cx - k * .4} {cy + k} {cx - k} {cy + k * .4} {cx - r} {cy}C{cx - k} {cy - k * .4} {cx - k * .4} {cy - k} {cx} {cy - r}Z'
    return f'<path class="{cls}" d="{d}" fill="{color}"/>'

BLOB1 = 'M120 22c44-2 88 26 96 74 8 50-18 102-70 118-54 17-114-6-128-58C4 106 30 52 68 32c16-8 34-10 52-10z'
BLOB2 = 'M112 30c40-14 92 4 106 46 14 40-6 92-46 116-38 22-100 20-128-18-26-36-16-92 18-122 14-12 30-18 50-22z'

def hatch(path, color, cid, op=.16, gap=7, ang=-35):
    lines = ''.join(f'<line x1="{i}" y1="-40" x2="{i}" y2="300"/>' for i in range(-80, 340, gap))
    return f'<clipPath id="{cid}"><path d="{path}"/></clipPath><g clip-path="url(#{cid})"><g stroke="{color}" stroke-width="2" opacity="{op}" transform="rotate({ang} 120 120)">{lines}</g></g>'

def b64(path):
    return base64.b64encode(open(path, 'rb').read()).decode()

def badge_base(extra_seed=0):
    return f'''<g filter="url(#cr)">
<circle cx="256" cy="256" r="236" fill="{C['rim']}"/>
<circle cx="256" cy="256" r="236" fill="none" stroke="{C['plum']}" stroke-opacity=".18" stroke-width="3"/>
<circle cx="256" cy="256" r="214" fill="{C['cream']}"/>
</g>
<clipPath id="bc"><circle cx="256" cy="256" r="212"/></clipPath>
<g clip-path="url(#bc)">
<path d="M330 70c56 4 104 52 100 112-4 50-48 84-96 78-46-6-80-48-74-96 4-48 30-96 70-94z" fill="{C['plum']}" filter="url(#cr)"/>
<circle cx="112" cy="312" r="56" fill="{C['coral']}" filter="url(#cr)"/>
{stripes(352, 372, 70, cid='bs', color=C['cream2'])}
{dots_disc(170, 400, 62, step=13, rmax=4, seed=5 + extra_seed)}
<circle cx="150" cy="150" r="80" fill="{C['cream2']}" opacity=".7" filter="url(#rg)"/>
</g>'''

ITEMS = []
def add(file, title, kind, use, note=''):
    ITEMS.append(dict(file=file, title=title, kind=kind, use=use, note=note))

# 01
add(svg('01-plama-sliwkowa.svg', '0 0 240 240',
    f'<g filter="url(#cr)"><path d="{BLOB1}" fill="{C["plum"]}"/>{hatch(BLOB1, C["plum2"], "h1", .5)}</g>',
    'Plama śliwkowa', seed=3, disp=7), 'Plama śliwkowa', 'statyczny', 'Tło pod ilustracją lub kartą na landingu, kotwica kompozycji.')
# 02
add(svg('02-plama-koralowa.svg', '0 0 240 240',
    f'<g filter="url(#cr)"><path d="{BLOB2}" fill="{C["coral"]}"/>{hatch(BLOB2, C["coral2"], "h2", .6, 8, 30)}</g>',
    'Plama koralowa', seed=8, disp=7), 'Plama koralowa', 'statyczny', 'Akcent ciepła; maks. jedna na sekcję.')
# 03
add(svg('03-raster-kropki.svg', '0 0 240 240', dots_disc(120, 120, 104, step=12, rmax=4.6, seed=2),
    'Raster z kropek'), 'Raster z kropek', 'statyczny', 'Faktura pod plamą lub zdjęciem. Na jasnym tle maks. 40% krycia.')
# 04
add(svg('04-kolo-kreskowane.svg', '0 0 240 240',
    f'<g filter="url(#rg)">{stripes(120, 120, 100, gap=12, w=6, color=C["peach"], cid="k4")}<circle cx="120" cy="120" r="100" fill="none" stroke="{C["peach"]}" stroke-width="3"/></g>',
    'Koło kreskowane'), 'Koło kreskowane', 'statyczny', 'Drugi plan w ilustracjach i na kartach z ikoną.')
# 05
add(svg('05-akcent-iskry.svg', '0 0 120 120', sparks(60, 100, s=1.9), 'Akcent: trzy kreski'),
    'Akcent „iskry”', 'statyczny', 'Podkreśla nagłówek albo ważny element ilustracji. Nie przy treściach trudnych.')
# 06
add(svg('06-gwiazdka.svg', '0 0 120 120', f'<g filter="url(#rg)">{star(60, 60, 44)}</g>', 'Gwiazdka'),
    'Gwiazdka', 'statyczny', 'Drobny akcent w rogu ilustracji lub nagłówka.')
# 07
add(svg('07-tlo-naklejki.svg', '0 0 512 512', badge_base(), 'Tło naklejki pod ikonę', seed=5, disp=6),
    'Tło naklejki', 'statyczny', 'Baza do nowych ikon w stylu landingu (tarcza, droga, młotek).')
# 08 pattern tile
random.seed(11)
pt = []
for i in range(14):
    x, y = random.uniform(8, 152), random.uniform(8, 152)
    pt.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{random.uniform(1.2, 2.4):.1f}" fill="{C["plum"]}" opacity=".22"/>')
pt.append(f'<path d="M20 120q10-8 20 0t20 0" fill="none" stroke="{C["coral"]}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="5 6" opacity=".45"/>')
pt.append(star(122, 34, 7, C['coral']).replace('/>', ' opacity=".5"/>'))
pt.append(f'<circle cx="54" cy="44" r="10" fill="none" stroke="{C["plum"]}" stroke-width="1.6" stroke-dasharray="3 4" opacity=".3"/>')
add(svg('08-wzor-tla.svg', '0 0 160 160', f'<g filter="url(#rg)">{"".join(pt)}</g>', 'Wzór tła (kafel)'),
    'Wzór tła', 'statyczny', 'Kafel do powtarzania jako tło sekcji: <code>background: url(08-wzor-tla.svg) 0 0/160px</code>.')
# 09 separator
sep = f'''<g filter="url(#rg)"><path d="M10 22c60-18 120 18 180 0s120-18 160 0" fill="none" stroke="{C['plum']}" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 10"/>
<path d="M410 22c40 18 120 18 180 0" fill="none" stroke="{C['plum']}" stroke-width="4" stroke-linecap="round" stroke-dasharray="3 10"/>
{star(380, 20, 13)}<circle cx="352" cy="26" r="4" fill="{C['coral']}"/><circle cx="408" cy="14" r="3" fill="{C['plum']}"/></g>'''
add(svg('09-separator.svg', '0 0 600 40', sep, 'Separator sekcji'), 'Separator sekcji', 'statyczny', 'Między sekcjami landingu i w arkuszu „Jak działa Wanda”.')
# 10 document icon
doc = f'''{badge_base(1)}
<g filter="url(#cr)">
<path d="M176 128h124l52 52v206a14 14 0 0 1-14 14H176a14 14 0 0 1-14-14V142a14 14 0 0 1 14-14z" fill="{C['rim']}" stroke="{C['plumd']}" stroke-width="10" stroke-linejoin="round"/>
<path d="M300 128v40a12 12 0 0 0 12 12h40" fill="{C['peach']}" stroke="{C['plumd']}" stroke-width="10" stroke-linejoin="round"/>
<g stroke="{C['plum']}" stroke-width="10" stroke-linecap="round"><line x1="196" y1="208" x2="318" y2="208"/><line x1="196" y1="240" x2="318" y2="240"/><line x1="196" y1="272" x2="272" y2="272"/></g>
<path d="M300 330l-14 66 26-14 22 18 4-68z" fill="{C['plum']}"/>
<circle cx="306" cy="322" r="40" fill="{C['coral']}" stroke="{C['plumd']}" stroke-width="8"/>
<path d="M290 322l11 11 21-22" fill="none" stroke="{C['rim']}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
</g>{sparks(380, 150, s=1.5)}'''
add(svg('10-ikona-dokument.svg', '0 0 512 512', doc, 'Ikona: dokument z pieczęcią', seed=6, disp=6),
    'Ikona „dokument”', 'statyczny', 'Nowa ikona w stylu landingu: wyrok, tytuł wykonawczy, „co przygotować”.')

# 11 twinkle
css11 = f'''.s{{transform-origin:center;animation:tw 3.2s {EO} infinite}}.s2{{animation-delay:.5s}}.s3{{animation-delay:1.1s}}
@keyframes tw{{0%{{opacity:0;transform:scale(.4) rotate(-20deg)}}12%{{opacity:1;transform:scale(1) rotate(0)}}30%{{opacity:1;transform:scale(1)}}42%,100%{{opacity:0;transform:scale(.6) rotate(10deg)}}}}'''
add(svg('11-gwiazdki-migocza.svg', '0 0 160 120', f'<g filter="url(#rg)">{star(52, 60, 34, cls="s")}{star(118, 30, 16, C["plum"], cls="s s2")}{star(124, 92, 12, C["coral2"], cls="s s3")}</g>',
    'Migoczące gwiazdki', css11), 'Gwiazdki migoczą', 'animowany', 'Pusty stan historii, sukces zapisu planu. Ruch 0,4 s, potem pauza.', 'Pętla z pauzą dłuższą niż ruch.')
# 12 sparks pop
css12 = f'''line{{transform-origin:0% 100%;animation:sp 2.8s {EO} 3 both}}.k1{{animation-delay:40ms}}.k2{{animation-delay:80ms}}
@keyframes sp{{0%{{opacity:0;transform:scale(.2)}}14%{{opacity:1;transform:scale(1)}}70%{{opacity:1;transform:scale(1)}}84%,100%{{opacity:0;transform:scale(1)}}}}'''
add(svg('12-iskry-pop.svg', '0 0 120 120', sparks(60, 100, s=1.9, cls='k'), 'Iskry wyskakują', css12),
    'Iskry „pop”', 'animowany', 'Przy pojawieniu się nagłówka lub CTA na landingu.', '3 powtórzenia, potem stan statyczny.')
# 13 drawn arrow
css13 = f'''.m{{transform-origin:0 50%;transform-box:view-box;animation:dr 900ms {EO} .2s both}}
.hd{{transform-origin:50% 50%;animation:hd 220ms {EO} 1s both}}
@keyframes dr{{from{{transform:scaleX(0)}}}}@keyframes hd{{from{{opacity:0;transform:scale(.4)}}}}'''
arrow = f'''<mask id="mk"><rect class="m" x="0" y="0" width="300" height="160" fill="#fff"/></mask>
<g filter="url(#rg)"><path mask="url(#mk)" d="M20 130C60 40 150 20 200 70s70 40 70-14" fill="none" stroke="{C['plum']}" stroke-width="6" stroke-linecap="round" stroke-dasharray="14 12"/>
<path class="hd" d="M256 72l14-16 14 16" fill="none" stroke="{C['coral']}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>'''
add(svg('13-strzalka-rysowana.svg', '0 0 300 160', arrow, 'Rysowana strzałka', css13), 'Strzałka rysowana', 'animowany',
    'Prowadzi wzrok od nagłówka do pola „Zapytaj Wandę” na landingu.', 'Raz, po wczytaniu. Odsłanianie maską przez <code>transform</code>.')
# 14 steps path
road = 'M70 300C40 250 60 210 120 190s110-40 90-90-60-60-30-80'
stones = [(78, 278), (104, 236), (150, 204), (196, 174), (208, 130)]
st = ''.join(f'<ellipse class="st" style="animation-delay:{i * 120}ms" cx="{x}" cy="{y}" rx="{23 - i * 2:.1f}" ry="{14 - i:.1f}" fill="{C["coral"]}" stroke="{C["plumd"]}" stroke-width="3"/>' for i, (x, y) in enumerate(stones))
css14 = f'''.st{{transform-origin:center;animation:sp 4s {EO} 3 both}}.ar{{transform-origin:center;animation:ar 4s {EO} 3 both}}
@keyframes sp{{0%{{opacity:0;transform:scale(.3)}}10%{{opacity:1;transform:scale(1)}}80%{{opacity:1;transform:scale(1)}}92%,100%{{opacity:0;transform:scale(1)}}}}
@keyframes ar{{0%,16%{{opacity:0;transform:translate3d(-8px,8px,0)}}26%{{opacity:1;transform:none}}80%{{opacity:1;transform:none}}92%,100%{{opacity:0}}}}'''
steps = f'''<g filter="url(#cr)"><circle cx="160" cy="170" r="150" fill="{C['cream']}"/>
<circle cx="78" cy="120" r="50" fill="{C['plum']}"/><circle cx="252" cy="236" r="44" fill="{C['coral2']}" opacity=".85"/>
<path d="{road}" fill="none" stroke="{C['plum']}" stroke-width="58" stroke-linecap="round"/>
<path d="{road}" fill="none" stroke="{C['plum2']}" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 14" opacity=".7"/></g>
<g filter="url(#rg)">{st}<g class="ar"><path d="M228 98l40-46" stroke="{C['coral']}" stroke-width="12" stroke-linecap="round"/><path d="M246 48l24 2-2 24" fill="none" stroke="{C['coral']}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g></g>'''
add(svg('14-sciezka-krokow.svg', '0 0 320 340', steps, 'Ścieżka krok po kroku', css14, seed=9), 'Ścieżka krok po kroku', 'animowany',
    'Sekcja „Jak to działa”, pusty stan planu działań.', 'Kamienie pojawiają się co 120 ms, 3 cykle.')
# 15 scales
css15 = f'''.beam{{transform-box:view-box;transform-origin:160px 92px;animation:bm 2.6s {EIO} 3 alternate both}}
.pan{{transform-box:view-box;animation:pn 2.6s {EIO} 3 alternate both}}.pl{{transform-origin:72px 100px}}.pr{{transform-origin:248px 100px}}
@keyframes bm{{0%{{transform:rotate(-9deg)}}55%{{transform:rotate(4deg)}}100%{{transform:rotate(0)}}}}
@keyframes pn{{0%{{transform:rotate(9deg)}}55%{{transform:rotate(-4deg)}}100%{{transform:rotate(0)}}}}'''
def pan(x, cls):
    return f'''<g class="pan {cls}"><g stroke="{C['plumd']}" stroke-width="4"><line x1="{x}" y1="100" x2="{x - 36}" y2="176"/><line x1="{x}" y1="100" x2="{x + 36}" y2="176"/></g>
<path d="M{x - 50} 176h100a50 26 0 0 1-100 0z" fill="{C['coral']}" stroke="{C['plumd']}" stroke-width="5"/></g>'''
scales = f'''<g filter="url(#cr)"><rect x="150" y="96" width="20" height="160" rx="8" fill="{C['plum']}" stroke="{C['plumd']}" stroke-width="5"/>
<path d="M98 280c0-26 28-34 62-34s62 8 62 34z" fill="{C['plum']}" stroke="{C['plumd']}" stroke-width="5"/>
<g class="beam"><rect x="62" y="84" width="196" height="16" rx="8" fill="{C['plum2']}" stroke="{C['plumd']}" stroke-width="5"/>{pan(72, 'pl')}{pan(248, 'pr')}</g>
<circle cx="160" cy="88" r="16" fill="{C['coral2']}" stroke="{C['plumd']}" stroke-width="5"/></g>'''
add(svg('15-waga-rownowaga.svg', '0 0 320 300', scales, 'Waga dochodzi do równowagi', css15, seed=4, disp=4), 'Waga w równowadze', 'animowany',
    'Sekcja o prawie i sprawiedliwości na landingu, „O Wandzie”. Nie jako wskaźnik ładowania w czacie.', '3 wahnięcia, kończy w poziomie.')
# 16 checklist
rows = ''
for i in range(3):
    y = 54 + i * 62; d = i * 0.9
    rows += f'''<rect x="40" y="{y}" width="34" height="34" rx="9" fill="{C['rim']}" stroke="{C['plum']}" stroke-width="4"/>
<rect class="fill" style="animation-delay:{d:.1f}s" x="40" y="{y}" width="34" height="34" rx="9" fill="{C['coral']}"/>
<mask id="t{i}"><rect class="m" style="animation-delay:{d + .12:.2f}s" x="44" y="{y}" width="28" height="34" fill="#fff"/></mask>
<path mask="url(#t{i})" d="M48 {y + 18}l8 8 14-15" fill="none" stroke="{C['rim']}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="92" y="{y + 9}" width="{150 - i * 30}" height="16" rx="8" fill="{C['plum']}" opacity=".85"/>'''
css16 = f'''.fill{{transform-origin:center;animation:fl 4.6s {EO} 3 both}}.m{{transform-origin:0 50%;animation:mk 4.6s {EO} 3 both}}
@keyframes fl{{0%{{opacity:0;transform:scale(.6)}}4%,80%{{opacity:1;transform:scale(1)}}92%,100%{{opacity:0}}}}
@keyframes mk{{0%{{transform:scaleX(0)}}6%,80%{{transform:scaleX(1)}}92%,100%{{transform:scaleX(0)}}}}'''
chk = f'''<g filter="url(#cr)"><rect x="16" y="22" width="268" height="232" rx="24" fill="{C['cream2']}" stroke="{C['plum']}" stroke-opacity=".25" stroke-width="3"/></g>{rows}{star(268, 30, 14)}'''
add(svg('16-checklista-odhacz.svg', '0 0 300 270', chk, 'Checklista się odhacza', css16, seed=2, disp=3), 'Checklista odhacza się', 'animowany',
    'Ilustracja funkcji „Co przygotować” na landingu i w onboardingu.', 'Odhaczenia co 0,9 s, 3 cykle.')
# 17 chat bubble icon
css17 = f'''.d{{animation:dt 1.4s {EIO} 4 both}}.d2{{animation-delay:.16s}}.d3{{animation-delay:.32s}}
@keyframes dt{{0%,60%,100%{{transform:translate3d(0,0,0);opacity:.55}}30%{{transform:translate3d(0,-10px,0);opacity:1}}}}'''
bub = f'''{badge_base(2)}<g filter="url(#cr)">
<path d="M150 170h212a34 34 0 0 1 34 34v96a34 34 0 0 1-34 34H250l-58 46 8-46h-50a34 34 0 0 1-34-34v-96a34 34 0 0 1 34-34z" fill="{C['plum']}" stroke="{C['plumd']}" stroke-width="10" stroke-linejoin="round"/></g>
<g fill="{C['rim']}"><circle class="d" cx="200" cy="252" r="17"/><circle class="d d2" cx="256" cy="252" r="17"/><circle class="d d3" cx="312" cy="252" r="17"/></g>{sparks(390, 150, s=1.5)}'''
add(svg('17-ikona-rozmowa.svg', '0 0 512 512', bub, 'Ikona: rozmowa z Wandą', css17, seed=7, disp=6), 'Ikona „rozmowa”', 'animowany',
    'Karta „Zapytaj Wandę” na landingu, przycisk otwierający czat w widżecie.', '4 cykle kropek, potem spokój. W samym czacie nie używamy kropek.')
# 18 stamp
css18 = f'''.stp{{transform-origin:50% 100%;animation:st 900ms {EO} .3s both}}.imp{{animation:im 300ms {EO} .78s both}}
.spk line{{transform-origin:0 100%;animation:sk 260ms {EO} .82s both}}
@keyframes st{{0%{{opacity:0;transform:translate3d(0,-60px,0) scale(1.1)}}55%{{opacity:1;transform:translate3d(0,4px,0) scale(.98)}}75%{{transform:translate3d(0,0,0) scale(1)}}100%{{opacity:0;transform:translate3d(0,-40px,0)}}}}
@keyframes im{{from{{opacity:0;transform:scale(1.08)}}}}@keyframes sk{{from{{opacity:0;transform:scale(.3)}}}}'''
stamp = f'''<g filter="url(#cr)"><path d="M70 40h150l40 40v190a12 12 0 0 1-12 12H70a12 12 0 0 1-12-12V52a12 12 0 0 1 12-12z" fill="{C['rim']}" stroke="{C['plumd']}" stroke-width="7"/>
<g stroke="{C['plum']}" stroke-width="8" stroke-linecap="round" opacity=".8"><line x1="84" y1="86" x2="196" y2="86"/><line x1="84" y1="112" x2="216" y2="112"/><line x1="84" y1="138" x2="170" y2="138"/></g></g>
<g class="imp" filter="url(#rg)"><circle cx="176" cy="216" r="40" fill="none" stroke="{C['coral']}" stroke-width="6"/><circle cx="176" cy="216" r="30" fill="none" stroke="{C['coral']}" stroke-width="2.5" stroke-dasharray="4 5"/>
<path d="M160 216l11 11 21-22" fill="none" stroke="{C['coral']}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>
<g class="spk">{sparks(230, 190, s=1.1)}</g>
<g class="stp" filter="url(#cr)"><rect x="146" y="120" width="60" height="22" rx="8" fill="{C['plum2']}" stroke="{C['plumd']}" stroke-width="5"/><rect x="164" y="70" width="24" height="54" rx="10" fill="{C['plum']}" stroke="{C['plumd']}" stroke-width="5"/>
<rect x="136" y="140" width="80" height="34" rx="10" fill="{C['coral']}" stroke="{C['plumd']}" stroke-width="5"/></g>'''
add(svg('18-pieczec-klauzula.svg', '0 0 300 300', stamp, 'Pieczęć na dokumencie', css18, seed=12, disp=4), 'Pieczęć „klauzula”', 'animowany',
    'Objaśnienie pojęcia „klauzula wykonalności” na landingu lub w materiałach edukacyjnych.', 'Raz, po wczytaniu.')
# 19 wanda status ring
av = b64(f'{SP}/avatar160.webp')
css19 = f'''.ring{{transform-origin:center;animation:rt 1.4s linear infinite}}@keyframes rt{{to{{transform:rotate(360deg)}}}}'''
ring = f'''<clipPath id="ac"><circle cx="100" cy="100" r="72"/></clipPath>
<circle cx="100" cy="100" r="76" fill="{C['rim']}"/>
<image href="data:image/webp;base64,{av}" x="28" y="28" width="144" height="144" clip-path="url(#ac)"/>
<circle cx="100" cy="100" r="88" fill="none" stroke="{C['plum']}" stroke-opacity=".12" stroke-width="6"/>
<circle class="ring" cx="100" cy="100" r="88" fill="none" stroke="{C['coral']}" stroke-width="6" stroke-linecap="round" stroke-dasharray="120 433"/>'''
add(svg('19-wanda-status.svg', '0 0 200 200', ring, 'Wanda: trwa generowanie odpowiedzi', css19), 'Wanda: status „myśli”', 'animowany',
    'Jedyna pętla dopuszczona w czacie: tylko podczas generowania, obok tekstu statusu.', 'Przy ograniczonym ruchu pierścień stoi.')
# 20 hero scene
hero = b64(f'{SP}/hero-wanda.webp')
css20 = f'''.w{{animation:rise 420ms {EO} .1s both}}
.f1{{transform-origin:center;animation:fl 7s {EIO} 3 alternate both}}.f2{{transform-origin:center;animation:fl2 8s {EIO} 3 alternate both}}
.m{{transform-origin:0 50%;transform-box:view-box;animation:dr 900ms {EO} .5s both}}.hd{{transform-origin:center;animation:pop 220ms {EO} 1.3s both}}
.s{{transform-origin:center;animation:tw 3.6s {EO} 1.4s 3 both}}.k line{{transform-origin:0 100%;animation:pop 260ms {EO} .7s both}}.k .k1{{animation-delay:.74s}}.k .k2{{animation-delay:.78s}}
@keyframes rise{{from{{opacity:0;transform:translate3d(0,12px,0)}}}}@keyframes pop{{from{{opacity:0;transform:scale(.3)}}}}@keyframes dr{{from{{transform:scaleX(0)}}}}
@keyframes fl{{to{{transform:translate3d(8px,-10px,0) rotate(3deg)}}}}@keyframes fl2{{to{{transform:translate3d(-10px,6px,0) rotate(-4deg)}}}}
@keyframes tw{{0%{{opacity:0;transform:scale(.4) rotate(-20deg)}}14%{{opacity:1;transform:scale(1)}}40%{{opacity:1}}60%,100%{{opacity:.15;transform:scale(.7)}}}}'''
scene = f'''<g class="f1" filter="url(#cr)"><path d="M470 96c70 10 110 80 96 150-12 64-74 98-136 86-60-12-96-74-80-136 14-60 62-108 120-100z" fill="{C['plum']}"/></g>
<g class="f2" filter="url(#cr)"><circle cx="118" cy="420" r="84" fill="{C['coral']}"/></g>
<g filter="url(#rg)">{stripes(500, 470, 86, gap=12, w=6, color=C['peach'], cid='hs')}</g>
{dots_disc(150, 190, 88, step=13, rmax=4.4, seed=9)}
<mask id="hm"><rect class="m" x="0" y="0" width="640" height="640" fill="#fff"/></mask>
<g filter="url(#rg)"><path mask="url(#hm)" d="M92 300C70 200 130 110 220 96" fill="none" stroke="{C['plum']}" stroke-width="5" stroke-linecap="round" stroke-dasharray="12 11"/>
<path class="hd" d="M206 80l20 16-18 20" fill="none" stroke="{C['coral']}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>
<image class="w" href="data:image/webp;base64,{hero}" x="170" y="40" width="380" height="570"/>
<g class="k">{sparks(540, 230, s=1.5, cls='k')}</g>
<g filter="url(#rg)">{star(110, 560, 18, cls='s')}{star(586, 120, 12, C['plum'], cls='s')}</g>'''
add(svg('20-wanda-hero.svg', '0 0 640 640', scene, 'Wanda na tle animowanych elementów', css20, seed=10, disp=7), 'Scena hero z Wandą', 'animowany',
    'Hero landingu i arkusz „O Wandzie”. Nie na ekranie startowym czatu (tam statyczne popiersie).', 'Wejście 420 ms, tło dryfuje 3 razy i staje.')

json.dump(ITEMS, open(f'{SP}/decor_items.json', 'w'), ensure_ascii=False, indent=1)
for it in ITEMS:
    print(it['file'], os.path.getsize(os.path.join(OUT, it['file'])))
