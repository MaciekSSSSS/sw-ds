import re,json,base64,sys,gzip,os
src=sys.argv[1]; out=sys.argv[2]
t=open(src,encoding='utf-8').read()
m=re.search(r'<script type="__bundler/manifest"[^>]*>(.*?)</script>',t,re.S)
man=json.loads(m.group(1))
for k,v in man.items():
    d=v.get('data'); 
    if d is None: print(k,{x:y for x,y in v.items() if x!='data'}); continue
    b=base64.b64decode(d)
    if v.get('compressed'): b=gzip.decompress(b)
    ext={'image/png':'png','image/webp':'webp','image/jpeg':'jpg','text/javascript':'js','image/svg+xml':'svg','font/woff2':'woff2','text/css':'css'}.get(v['mime'],'bin')
    open(os.path.join(out,k+'.'+ext),'wb').write(b)
    print(k,v['mime'],len(b),v.get('compressed'))
tm=re.search(r'<script type="__bundler/template"[^>]*>(.*?)</script>',t,re.S)
open(os.path.join(out,'template.json'),'w').write(tm.group(1))
