# Oddziela Wandę od drugiej postaci w scenie (tu: chłopiec po prawej). Progi położenia dostosuj do nowej sceny.
# Użycie: python3 oddziel-postac.py scena.png wanda.png
import numpy as np, cv2, sys
from PIL import Image
from scipy import ndimage as nd
src=sys.argv[1]
im8=np.array(Image.open(src).convert('RGBA')); im=im8.astype(np.int16)
r,g,b,a=[im[...,i] for i in range(4)]
mx=np.maximum(np.maximum(r,g),b); mn=np.minimum(np.minimum(r,g),b)
rimraw=(a>200)&(mn>195)&((mx-mn)<50)
rim=cv2.dilate(rimraw.astype(np.uint8),np.ones((7,7),np.uint8))>0
lab,n=nd.label(~rim); ol=np.unique(lab[a<30]); ol=ol[ol>0]
fig=(~np.isin(lab,ol))&(a>30)
l,n=nd.label(fig); s=nd.sum(fig,l,range(1,n+1)); fig=l==(1+int(np.argmax(s)))
inner=fig&~rim
li,ni=nd.label(inner); H,W=fig.shape
boy=np.zeros_like(fig); wan=np.zeros_like(fig)
for i in range(1,ni+1):
    m=li==i; sz=m.sum()
    if sz<400: continue
    ys,xs=np.where(m)
    # granica: chłopiec zaczyna się od ok. 0.6 szerokości i poniżej 0.3 wysokości
    if xs.mean()>0.6*W and ys.mean()>0.3*H: boy|=m
    else: wan|=m
wan=nd.binary_fill_holes(cv2.morphologyEx(wan.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((15,15),np.uint8))>0)
grow=cv2.dilate(wan.astype(np.uint8),np.ones((31,31),np.uint8))>0
boyg=cv2.dilate(boy.astype(np.uint8),np.ones((9,9),np.uint8))>0
wanda=(wan|(grow&fig&rim&~boyg))
wanda=nd.binary_fill_holes(wanda)
l,n=nd.label(wanda); s=nd.sum(wanda,l,range(1,n+1)); wanda=l==(1+int(np.argmax(s)))
m=cv2.GaussianBlur((wanda*255).astype(np.uint8),(3,3),0)
o=im8.copy(); o[...,3]=np.minimum(o[...,3],m)
ys,xs=np.where(m>10); o=o[ys.min():ys.max()+1, xs.min():xs.max()+1]
Image.fromarray(o).save(sys.argv[2]); print(o.shape)
