import numpy as np, sys
from PIL import Image, ImageDraw
src,out,ang=sys.argv[1],sys.argv[2],float(sys.argv[3])
ox,oy=int(sys.argv[4]),int(sys.argv[5])   # przesunięcie układu (gdy postać leży na większym płótnie)
im=Image.open(src).convert('RGBA')
P=[(668+ox,872+oy),(700+ox,800+oy),(712+ox,760+oy),(745+ox,688+oy),(940+ox,670+oy),(940+ox,900+oy),(760+ox,900+oy)]
m=Image.new('L',im.size,0); ImageDraw.Draw(m).polygon(P,fill=255)
hand=Image.new('RGBA',im.size,(0,0,0,0)); hand.paste(im,(0,0),m)
body=im.copy(); a=np.array(body); a[...,3]=np.where(np.array(m)>0,0,a[...,3]); body=Image.fromarray(a)
piv=(690+ox,868+oy)
hr=hand.rotate(ang,resample=Image.BICUBIC,center=piv)
c=Image.new('RGBA',im.size,(0,0,0,0)); c.alpha_composite(hr); c.alpha_composite(body)
c.save(out)
