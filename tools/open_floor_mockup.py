"""Rough open-floor layout mockup for Rusty's Garage, cut and rearranged from rusty-bg-3.
A reference for the art tool to redraw, not final art. Run from the repo root."""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np
src=Image.open('art-source/rusty/lobby/rusty-bg-3.png').convert('RGB')
K=1.5; SW=1152; W=SW*4; H=864
WT=110; BASE=WT+int((582-300)*K)+20   # wall top y, baseboard y in panorama
OUT=(38,46,48)
pano=Image.new('RGB',(W,H),(236,236,232)); d=ImageDraw.Draw(pano)
def piece(box): 
    c=src.crop(box); return c.resize((int(c.width*K),int(c.height*K)),Image.LANCZOS)
def py(oy): return BASE-int((582-oy)*K)
# --- upper wall (slight top shade) + tile band
for y in range(WT,py(480)):
    t=(y-WT)/(py(480)-WT); c=tuple(int(a*(0.9+0.1*t)) for a in (232,232,226)); d.line([(0,y),(W,y)],fill=c)
tile=piece((375,480,470,582)); 
for x in range(0,W,tile.width): pano.paste(tile,(x,py(480)))
d.rectangle([0,BASE-2,W,BASE+10],fill=(29,75,75)); d.line([(0,BASE-2),(W,BASE-2)],fill=OUT,width=3)
# --- ceiling: perspective tiles per section, light panels; pillars hide the seams
for s in range(4):
    x0=s*SW; vx=x0+SW/2; vy=470
    d.rectangle([x0,0,x0+SW,WT],fill=(243,245,244))
    for y in (36,70,WT-22): d.line([(x0,y),(x0+SW,y)],fill=(140,146,148),width=2)
    for gx in range(x0+36,x0+SW,154): d.line([(gx,0),(gx,WT-22)],fill=(140,146,148),width=2)
    for gx in (x0+36+154,x0+36+154*5):
        d.rectangle([gx+4,40,gx+150,66],fill=(255,255,240),outline=(160,165,160))
    d.rectangle([x0,WT-22,x0+SW,WT],fill=(214,216,212)); d.line([(x0,WT),(x0+SW,WT)],fill=OUT,width=3)
# --- section features
lobbygroup=piece((397,326,755,585)); win=piece((397,326,497,478))
L=0
pano.paste(lobbygroup,(L+SW//2-lobbygroup.width//2,py(326)))
for x in (L+120, L+SW-120-win.width): pano.paste(win,(x,py(326)))
def rolldoor(cx,w,color,top):
    x0=cx-w//2; x1=cx+w//2
    d.rectangle([x0-14,top-14,x1+14,BASE],fill=(80,90,94),outline=OUT,width=3)
    d.rectangle([x0,top,x1,BASE],fill=color,outline=OUT,width=3)
    for y in range(top+22,BASE,26): d.line([(x0,y),(x1,y)],fill=tuple(max(0,c-38) for c in color),width=3)
    for y in range(top+8,BASE,26): d.line([(x0+6,y),(x1-6,y)],fill=tuple(min(255,c+25) for c in color),width=2)
    d.rectangle([x0+w//2-40,BASE-60,x0+w//2+40,BASE-48],fill=(60,64,66))
    for i in range(3): 
        wx=x0+60+i*((w-120)//2)-35; d.rectangle([wx,top+70,wx+70,top+100],fill=(170,215,235),outline=OUT,width=2)
rolldoor(SW+SW//2,560,(176,184,188),WT+70)
# paint: plain wall, vent + windows pair high
P=2*SW
for x in (P+150,P+SW-150-win.width): pano.paste(win,(x,py(326)))
d.rectangle([P+SW//2-90,WT+40,P+SW//2+90,WT+110],fill=(200,204,204),outline=OUT,width=3)
for y in range(WT+52,WT+104,12): d.line([(P+SW//2-78,y),(P+SW//2+78,y)],fill=(110,116,118),width=3)
rolldoor(3*SW+SW//2,560,(70,140,190),WT+70)
# --- pillars (structure only, open floor)
def pillar(x):
    d.rectangle([x-30,WT-30,x+30,BASE+12],fill=(27,140,132),outline=OUT,width=3)
    d.rectangle([x+12,WT-28,x+28,BASE+10],fill=(19,104,99)); d.rectangle([x-24,WT-28,x-16,BASE+10],fill=(90,196,186))
for x in (SW,2*SW,3*SW): pillar(x)
# --- floor: gradient + soft reflection of the wall
fl=np.zeros((H-BASE-10,W,3),np.float32)
top=np.array([200,220,230],np.float32); bot=np.array([150,163,170],np.float32)
for i in range(fl.shape[0]): t=i/fl.shape[0]; fl[i,:]=top*(1-t)+bot*t
refl=np.asarray(pano.crop((0,WT,W,BASE)).transpose(Image.FLIP_TOP_BOTTOM).resize((W,int((BASE-WT)*0.7))),np.float32)
h=min(refl.shape[0],fl.shape[0]); a=np.linspace(0.30,0,h)[:,None,None]
fl[:h]=fl[:h]*(1-a)+refl[:h]*a
# sunlight patches near the door
pano.paste(Image.fromarray(fl.clip(0,255).astype(np.uint8)),(0,BASE+10))
ov=Image.new('RGBA',(W,H),(0,0,0,0)); od=ImageDraw.Draw(ov)
for (cx,w) in [(SW//2,300),(SW+SW//2,420),(3*SW+SW//2,420)]:
    od.polygon([(cx-w//2,BASE+14),(cx+w//2,BASE+14),(cx+w//2+80,BASE+150),(cx-w//2-80,BASE+150)],fill=(255,255,240,60))
pano=Image.alpha_composite(pano.convert('RGBA'),ov.filter(ImageFilter.GaussianBlur(6))).convert('RGB')
pano.save('art-source/rusty/open-floor/open-floor-mockup.png')
for s,n in enumerate(['lobby','repair','paint','detail']):
    pano.crop((s*SW,0,(s+1)*SW,H)).save(f'/tmp/open-{n}.png')
pano.resize((W//4,H//4)).save('/tmp/pano-small.png')
