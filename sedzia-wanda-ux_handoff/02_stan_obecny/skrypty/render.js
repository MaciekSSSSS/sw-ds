const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const dir = '/home/user/wanda-ux/decor/';
  for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.svg'))) {
    const src = fs.readFileSync(dir + f, 'utf8');
    const vb = /viewBox="([\d.\s-]+)"/.exec(src)[1].trim().split(/\s+/).map(Number);
    let w = vb[2], h = vb[3]; const s = Math.min(2, 1200 / Math.max(w, h)) ;
    const W = Math.round(w * s), H = Math.round(h * s);
    const p = await b.newPage({ viewport: { width: W, height: H } });
    const html = `<html><body style="margin:0;background:transparent"><img src="file://${dir}${f}" style="width:${W}px;height:${H}px;display:block"></body></html>`;
    fs.writeFileSync('/tmp/claude-0/s/514754336363/scratchpad/ds/t.html', html);
    await p.goto('file:///tmp/claude-0/s/514754336363/scratchpad/ds/t.html');
    await p.waitForTimeout(4500);
    await p.screenshot({ path: `decorwebp/${f.replace('.svg', '.png')}`, omitBackground: true });
    await p.close();
    console.log(f, W, H);
  }
  await b.close();
})();
