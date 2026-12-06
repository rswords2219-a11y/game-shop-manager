"""Open-floor mockup for Rusty's Garage, cut from the new lobby art (rusty-bg-3 for walls, glass doors,
pillar and ceiling lights; rusty-bg-2 for the steel doors). A layout reference, not final art."""
import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
import cv2
b3=Image.open(sys.argv[1]).convert('RGB').resize((1152,864),Image.LANCZOS)
b2=Image.open(sys.argv[2]).convert('RGB').resize((1152,864),Image.LANCZOS)
OUT=sys.argv[3]
SW,H=1152,864;W=SW*4;K=1.257
WT,FL=170,600                         # wall top, floor line in the panorama
def sc(im,k=K): return im.resize((max(1,int(im.width*k)),max(1,int(im.height*k))),Image.LANCZOS)
p=Image.new('RGB',(W,H));A=np.zeros((H,W,3),np.float32)
# --- back wall: vertical profile from a clean slice of bg-3, plus faint painted texture
sl=np.asarray(b3.crop((705,279,770,616)),np.float32)
prof=sl.mean(1)                              # rows x 3
prof=np.asarray(Image.fromarray(prof[:,None,:].astype(np.uint8)).resize((1,FL-WT),Image.LANCZOS),np.float32)[:,0,:]
A[WT:FL]=prof[:,None,:]
tex=np.asarray(sc(b3.crop((705,279,770,616))).resize((82,FL-WT)),np.float32);tex=tex-tex.mean(1,keepdims=True)
rng=np.random.default_rng(3);nz=cv2.GaussianBlur(rng.normal(0,1,(FL-WT,W)).astype(np.float32),(0,0),9);A[WT:FL]+=nz[...,None]*14
p=Image.fromarray(np.clip(A,0,255).astype(np.uint8))
# --- ceiling: flat tile grid in bg-3's ceiling colors, light panels copied from bg-3's back row
d=ImageDraw.Draw(p)
cc=tuple(min(255,int(v*1.04)) for v in np.asarray(b3.crop((520,262,620,276)),np.float32).reshape(-1,3).mean(0))
d.rectangle([0,0,W,WT],fill=cc)
panel=sc(b3.crop((497,233,647,259)),1.35)
for y0,y1 in ((0,62),(62,118),(118,WT-14)):
    d.line([(0,y1),(W,y1)],fill=(150,152,156),width=3)
for x in range(0,W,192): d.line([(x,0),(x,WT-14)],fill=(150,152,156),width=3)
for s in range(4):
    for i in (1,3,4):
        x=s*SW+i*192+(192-panel.width)//2
        if i!=4: p.paste(panel,(x,66))
        else: p.paste(panel.resize((panel.width,40)),(x,14))
d.rectangle([0,WT-14,W,WT],fill=tuple(max(0,c-25) for c in cc));d.line([(0,WT),(W,WT)],fill=(60,64,70),width=3)
# --- doors (placed on the floor line)
def place(img,cx,k=K,tint=None):
    im=sc(img,k)
    if tint:
        a=np.asarray(im,np.float32);g=a.mean(2,keepdims=True)/255;t=np.array(tint,np.float32)
        a=a*.45+g*t*.75;im=Image.fromarray(np.clip(a,0,255).astype(np.uint8))
    p.paste(im,(int(cx-im.width/2),FL-im.height+4))
glass=b3.crop((457,379,692,619));steel=b2.crop((457,379,692,619))
place(glass,SW//2)
place(steel,SW+SW//2,1.55)
place(steel,3*SW+SW//2,1.55,tint=(120,190,235))
# paint area: an exhaust vent high on the wall, room left for the booth
vent=Image.new('RGB',(220,90),(205,208,210));dv=ImageDraw.Draw(vent);dv.rectangle([0,0,219,89],outline=(70,74,80),width=4)
for y in range(14,80,12): dv.line([(14,y),(206,y)],fill=(120,124,128),width=4)
p.paste(vent,(2*SW+SW//2-110,WT+40))
# --- pillars at the seams, cut from bg-3's inner pillar
pil=b3.crop((286,262,318,628));pil=pil.resize((int(pil.width*1.9),FL-WT+60),Image.LANCZOS)
for x in (SW,2*SW,3*SW): p.paste(pil,(x-pil.width//2,WT-40))
# --- floor: bg-3 tile colors, straight front-facing rows, glossy wall reflection
fa=np.asarray(b3.crop((420,640,740,760)),np.float32).reshape(-1,3);top=np.percentile(fa,45,0)*.97;bot=np.percentile(fa,25,0)*.86
fh=H-FL;F=np.zeros((fh,W,3),np.float32)
for i in range(fh): t=i/fh;F[i]=top*(1-t)+bot*t
P=np.asarray(p,np.float32)
refl=np.asarray(Image.fromarray(P[WT:FL].astype(np.uint8)).transpose(Image.FLIP_TOP_BOTTOM).resize((W,int((FL-WT)*.62))),np.float32)
h=min(fh,refl.shape[0]);a=np.linspace(.32,0,h)[:,None,None];F[:h]=F[:h]*(1-a)+refl[:h]*a
gl=np.array([150,160,168],np.float32)
ys=[0];y=0;step=34
while y<fh: y+=step;step*=1.28;ys.append(int(y))
for y in ys[1:]:
    if y<fh: F[max(0,y-1):y+1]=F[max(0,y-1):y+1]*.55+gl*.45
for x in range(0,W,150): F[:,x:x+2]=F[:,x:x+2]*.5+gl*.5
P[FL:]=F
# baseboard
P[FL-8:FL+6]=np.array([46,52,58],np.float32)
p=Image.fromarray(np.clip(P,0,255).astype(np.uint8))
# --- light: pools under ceiling lights, sunlight from the lobby doors, bloom
ov=Image.new('L',(W,H),0);od=ImageDraw.Draw(ov)
for s in range(4):
    for i in (1,3):
        cx=s*SW+i*192+96;od.ellipse([cx-150,FL+20,cx+150,FL+120],fill=60)
sun=Image.new('L',(W,H),0);sd=ImageDraw.Draw(sun);g=SW//2
sd.polygon([(g-150,FL+8),(g+150,FL+8),(g+260,H),(g-260,H)],fill=95)
glow=Image.merge('RGB',[Image.new('L',(W,H),255),Image.new('L',(W,H),250),Image.new('L',(W,H),228)])
p=Image.composite(glow,p,ov.filter(ImageFilter.GaussianBlur(40)).point(lambda v:v*.35))
sunc=Image.merge('RGB',[Image.new('L',(W,H),255),Image.new('L',(W,H),244),Image.new('L',(W,H),205)])
p=Image.composite(sunc,p,sun.filter(ImageFilter.GaussianBlur(18)).point(lambda v:v*.42))
a=np.asarray(p,np.float32)/255;L=a.mean(2,keepdims=True);hi=np.clip((L-.8)/.2,0,1)*a
import cv2
bl=cv2.GaussianBlur(hi,(0,0),25)+cv2.GaussianBlur(hi,(0,0),60)*.6
a=1-(1-a)*(1-np.clip(bl*.35,0,1))
yy=np.linspace(-1,1,H)[:,None,None];a=a*(1-.10*np.clip(np.abs(yy)-.55,0,1)/.45)
p=Image.fromarray(np.clip(a*255,0,255).astype(np.uint8))
p.save(OUT)
