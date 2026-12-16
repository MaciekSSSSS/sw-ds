# Wycina postać z ilustracji-naklejki: usuwa plamy i ozdobniki za białym obrysem.
# Użycie: python3 wytnij-naklejke.py wejscie.png wyjscie.png  (wymaga: numpy, scipy, opencv-python-headless, pillow)
import numpy as np, cv2, sys
from PIL import Image
from scipy import ndimage as nd
src, out, = sys.argv[1], sys.argv[2]
im=np.array(Image.open(src).convert('RGBA')).astype(np.int16)
r,g,b,a=[im[...,i] for i in range(4)]
mx=np.maximum(np.maximum(r,g),b); mn=np.minimum(np.minimum(r,g),b)
rim=(a>200)&(mn>215)&((mx-mn)<40)          # białawy obrys naklejki
rim=cv2.dilate(rim.astype(np.uint8),np.ones((5,5),np.uint8))>0  # uszczelnienie szczelin
free=~rim
seed=a<30
lab,n=nd.label(free)
outside_labels=np.unique(lab[seed]); outside_labels=outside_labels[outside_labels>0]
outside=np.isin(lab,outside_labels)
fig=(~outside)&(a>30)
# największa spójna część = postać
l2,n2=nd.label(fig); sizes=nd.sum(fig,l2,range(1,n2+1)); keep=1+int(np.argmax(sizes))
fig=l2==keep
fig=nd.binary_fill_holes(fig)
m=(fig*255).astype(np.uint8)
m=cv2.GaussianBlur(m,(3,3),0)
o=np.array(Image.open(src).convert('RGBA')); o[...,3]=np.minimum(o[...,3],m)
ys,xs=np.where(m>10); o=o[ys.min():ys.max()+1, xs.min():xs.max()+1]
Image.fromarray(o).save(out)
print(out,o.shape)
