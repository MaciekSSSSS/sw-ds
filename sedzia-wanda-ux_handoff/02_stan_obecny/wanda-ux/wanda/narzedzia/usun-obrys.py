# Usuwa biały obrys naklejki z wyciętej postaci (kolczyki i bluzka zostają).
# Użycie: python3 usun-obrys.py wycieta.png bez-obrysu.png [maks_odleglosc_px=40]
import numpy as np, cv2, sys
from PIL import Image
from scipy import ndimage as nd
o=np.array(Image.open(sys.argv[1]).convert('RGBA')); im=o.astype(np.int16)
r,g,b,a=[im[...,i] for i in range(4)]
mx=np.maximum(np.maximum(r,g),b); mn=np.minimum(np.minimum(r,g),b)
white=(mn>165)&((mx-mn)<75)
inside=a>128
dist=nd.distance_transform_edt(inside)
cand=white&(dist<int(sys.argv[3]) if len(sys.argv)>3 else white&(dist<40))
# usuń tylko te białe piksele, które łączą się z krawędzią
edge=inside&(dist<=10)
l,n=nd.label(cand|edge&white)
ids=np.unique(l[edge&white]); ids=ids[ids>0]
remove=np.isin(l,ids)&cand
keep=inside&~remove
keep=cv2.morphologyEx(keep.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))>0
l,n=nd.label(keep); s=nd.sum(keep,l,range(1,n+1)); keep=l==(1+int(np.argmax(s)))
keep=nd.binary_fill_holes(keep)
rimc=(mn>212)&((mx-mn)<34)&(dist<60)
rem2=cv2.dilate(rimc.astype(np.uint8),np.ones((3,3),np.uint8))>0
keep=keep&~rem2
keep=cv2.morphologyEx(keep.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))>0
l,n=nd.label(keep); s_=nd.sum(keep,l,range(1,n+1)); keep=l==(1+int(np.argmax(s_)))
keep=cv2.erode(keep.astype(np.uint8),np.ones((3,3),np.uint8))>0
m=cv2.GaussianBlur((keep*255).astype(np.uint8),(3,3),0)
o[...,3]=np.minimum(o[...,3],m)
ys,xs=np.where(o[...,3]>10); o=o[ys.min():ys.max()+1, xs.min():xs.max()+1]
Image.fromarray(o).save(sys.argv[2]); print(o.shape)
