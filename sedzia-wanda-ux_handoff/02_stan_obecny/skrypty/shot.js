const { chromium } = require('playwright'); const fs=require('fs');
const map=JSON.parse(fs.readFileSync('/tmp/claude-0/s/514754336363/scratchpad/ds/blobmap.json'));
(async()=>{const b=await chromium.launch();
for (const c of ['BriefIlustratora']){
 let s=fs.readFileSync(`/home/user/wanda-ux/ds/project/components/${c}/preview.html`,'utf8');
 const h=+(/height=(\d+)/.exec(s)[1]); const w=+((/width=(\d+)/.exec(s.split('\n')[0])||[0,960])[1]);
 s=s.replace(/\/_blob\/([0-9a-f]{32})/g,(m,id)=>'file://'+map[id]);
 s=s.replace('<head>','<head><link rel="stylesheet" href="file:///tmp/claude-0/s/514754336363/scratchpad/ds/tokens.css">');
 fs.writeFileSync(`/tmp/claude-0/s/514754336363/scratchpad/ds/p_${c}.html`,s);
 const p=await b.newPage({viewport:{width:w,height:h}});
 await p.goto(`file:///tmp/claude-0/s/514754336363/scratchpad/ds/p_${c}.html`); await p.waitForTimeout(500);
 const sh=await p.evaluate(()=>document.documentElement.scrollHeight);
 console.log(c,w,h,'scrollH',sh);
 await p.screenshot({path:`/tmp/claude-0/s/514754336363/scratchpad/ds/s_${c}.png`,fullPage:true}); await p.close();}
await b.close();})();
