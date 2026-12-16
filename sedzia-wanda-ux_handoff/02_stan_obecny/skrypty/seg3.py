import numpy as np, cv2, sys
from PIL import Image
from scipy import ndimage as nd
def masks(src, k=11):
    im=np.array(Image.open(src).convert('RGBA')).astype(np.int16)
    r,g,b,a=[im[...,i] for i in range(4)]
    mx=np.maximum(np.maximum(r,g),b); mn=np.minimum(np.minimum(r,g),b)
    rimraw=(a>200)&(mn>175)&((mx-mn)<70)
    rim=cv2.dilate(rimraw.astype(np.uint8),np.ones((k,k),np.uint8))>0
    lab,n=nd.label(~rim)
    ol=np.unique(lab[a<30]); ol=ol[ol>0]
    fig=(~np.isin(lab,ol))&(a>30)
    l2,n2=nd.label(fig)
    sizes=nd.sum(fig,l2,range(1,n2+1))
    comps=[]
    for i in np.argsort(sizes)[::-1][:4]:
        ys,xs=np.where(l2==i+1); comps.append((int(sizes[i]),int(xs.mean()),int(ys.mean()),i+1))
    return im,l2,comps,rimraw
im,l2,comps,_=masks(sys.argv[1])
print(comps)
vis=np.zeros(l2.shape+(3,),np.uint8)
vis[l2>0]=(200,200,200); vis[l2==comps[0][3]]=(255,0,0)
_,_,_,rr=masks(sys.argv[1]); vis[rr]=(0,0,255)
Image.fromarray(vis).resize((768,512)).save('dbg.png')
