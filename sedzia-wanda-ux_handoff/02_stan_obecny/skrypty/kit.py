import numpy as np
from PIL import Image, ImageDraw, ImageOps
O='/home/user/wanda-ux/wanda/'
A_r=Image.open('cut_book.png'); A=Image.open('cut_book_norim.png')
B_r=Image.open('cut_talk.png'); B=Image.open('cut_talk_norim.png')
court=Image.open('lp3/d61c7e55-1881-4b92-8e69-4c732ec6b77e.png').convert('RGBA')
def trim(im):
    bb=im.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox(); return im.crop(bb)
def save(im,n): im.save(O+n,optimize=True); print(n,im.size)
def sq(im,box):
    c=im.crop(box); s=int(max(c.size)*1.06); out=Image.new('RGBA',(s,s),(0,0,0,0)); out.alpha_composite(c,((s-c.width)//2,s-c.height)); return out
def avatar(head,bg='#F7E6DF',size=512,ring='#FCFAF6'):
    s=head.width; canvas=Image.new('RGBA',(s,s),bg)
    h2=head.resize((int(s*.96),int(s*.96)),Image.LANCZOS); canvas.alpha_composite(h2,((s-h2.width)//2,s-h2.height))
    m=Image.new('L',(s,s),0); ImageDraw.Draw(m).ellipse((0,0,s-1,s-1),fill=255)
    out=Image.new('RGBA',(s,s),(0,0,0,0)); out.paste(canvas,(0,0),m)
    return out.resize((size,size),Image.LANCZOS)
def silhouette(im,color=(61,43,62)):
    a=im.getchannel('A'); s=Image.new('RGBA',im.size,color+(255,)); s.putalpha(a); return s
# A
save(A_r,'wanda-a-stojaca-naklejka.png'); save(A,'wanda-a-stojaca.png'); save(ImageOps.mirror(A),'wanda-a-stojaca-lustro.png')
W,H=A.size
save(trim(A.crop((0,0,W,int(H*.47)))),'wanda-a-popiersie.png')
headA=sq(A,(int(W*.04),0,int(W*.70),int(H*.43))); save(headA,'wanda-a-glowa.png'); save(avatar(headA),'wanda-a-awatar.png')
save(silhouette(A),'wanda-a-sylwetka.png')
# B
save(B_r,'wanda-b-rozmowa-naklejka.png'); save(B,'wanda-b-rozmowa.png'); save(ImageOps.mirror(B),'wanda-b-rozmowa-lustro.png')
W,H=B.size
save(trim(B.crop((0,0,W,int(H*.52)))),'wanda-b-popiersie.png')
headB=sq(B,(int(W*.08),0,int(W*.80),int(H*.47))); save(headB,'wanda-b-glowa.png'); save(avatar(headB),'wanda-b-awatar.png')
save(silhouette(B),'wanda-b-sylwetka.png')
# C: kadr z ilustracji historycznej
c=court.crop((430,40,970,580)); bg=Image.new('RGBA',c.size,'#F4EFE6'); bg.alpha_composite(c)
m=Image.new('L',c.size,0); ImageDraw.Draw(m).ellipse((0,0,c.width-1,c.height-1),fill=255)
o=Image.new('RGBA',c.size,(0,0,0,0)); o.paste(bg,(0,0),m); save(o.resize((512,512),Image.LANCZOS),'wanda-c-sedzia-kadr.png')
