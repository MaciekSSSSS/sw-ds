import numpy as np, cv2
from PIL import Image, ImageDraw
A=np.array(Image.open('cut_book_norim.png').convert('RGBA')); B=np.array(Image.open('cut_talk_norim.png').convert('RGBA'))
def lab_match(src, ref, msk_s, msk_r, k=0.7):
    s=cv2.cvtColor(src[...,:3],cv2.COLOR_RGB2LAB).astype(np.float32); r=cv2.cvtColor(ref[...,:3],cv2.COLOR_RGB2LAB).astype(np.float32)
    for c in range(3):
        ms,ss=s[...,c][msk_s].mean(),s[...,c][msk_s].std(); mr,sr=r[...,c][msk_r].mean(),r[...,c][msk_r].std()
        t=(s[...,c]-ms)*(sr/ss)+mr; s[...,c]=s[...,c]*(1-k)+t*k
    out=src.copy(); out[...,:3]=cv2.cvtColor(np.clip(s,0,255).astype(np.uint8),cv2.COLOR_LAB2RGB); return out
def poly_mask(shape, pts):
    m=Image.new('L',(shape[1],shape[0]),0); ImageDraw.Draw(m).polygon(pts,fill=255); return np.array(m)>0
def layer(canvas, img, x, y):
    c=Image.fromarray(canvas); c.alpha_composite(Image.fromarray(img),(int(x),int(y))); return np.array(c)
def cut(img, keep):
    o=img.copy(); o[...,3]=np.where(keep,o[...,3],0); return o
H,W=A.shape[:2]; Hb,Wb=B.shape[:2]
# głowy (część nad kołnierzem)
headA=cut(A, poly_mask(A.shape,[(0,0),(W,0),(W,470),(505,470),(470,492),(380,492),(345,470),(0,470)]))
headB=cut(B, poly_mask(B.shape,[(0,0),(Wb,0),(Wb,330),(520,340),(480,400),(360,405),(330,380),(0,420)]))
# tułowia bez głów
bodyA=cut(A, ~poly_mask(A.shape,[(0,0),(W,0),(W,455),(560,455),(500,470),(340,470),(300,500),(0,500)]))
bodyB=cut(B, ~poly_mask(B.shape,[(0,0),(Wb,0),(Wb,335),(505,345),(470,372),(360,372),(330,412),(0,412)]))
skinA=(A[...,3]>200)&poly_mask(A.shape,[(300,250),(520,250),(520,450),(300,450)])
skinB=(B[...,3]>200)&poly_mask(B.shape,[(300,180),(520,180),(520,370),(300,370)])
# P1: tułów A + głowa B (mówi, patrzy w prawo)
hb=lab_match(headB,A,skinB,skinA)
s=1.11; hbs=np.array(Image.fromarray(hb).resize((int(Wb*s),int(Hb*s)),Image.LANCZOS))
cv=np.zeros((H+80,W+60,4),np.uint8)
cv=layer(cv,hbs, 420+30-430*s, 80+478-400*s)
cv=layer(cv,bodyA,30,80)
Image.fromarray(cv).save('p1.png')
# P3: tułów B + głowa A (spokojna, słucha), lekko przechylona
ha=lab_match(headA,B,skinA,skinB)
s=0.93; has=Image.fromarray(ha).resize((int(W*s),int(H*s)),Image.LANCZOS).rotate(-6,resample=Image.BICUBIC,center=(int(420*s),int(470*s)),expand=False)
has=np.array(has)
cv=np.zeros((Hb+120,Wb+80,4),np.uint8)
cv=layer(cv,bodyB,40,120)
cv=layer(cv,has,40+425-420*s,120+402-488*s)
Image.fromarray(cv).save('p3.png')
