"""Cut items out of a flat green (#00FF00) background, keeping soft shadows.
Usage: python3 tools/cutout.py OUT_DIR art-source/rusty/lobby/rusty-desk-1.png ...
Add --fix-floor-line to paint out a full-width ground line under the item.
Writes a cropped transparent PNG per input into OUT_DIR. Convert to WebP for public/art/."""
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
LINEFIX=False
def key(path,out):
    a=np.asarray(Image.open(path).convert('RGB')).astype(np.float32)
    if LINEFIX:
        rows=np.where((a.sum(2)<200).mean(1)>0.9)[0]
        for y in rows: a[max(0,y-1):y+2]=a[y-6]
    r,g,b=a[...,0],a[...,1],a[...,2]
    d=g-np.maximum(r,b)                      # green dominance
    greenish=d>35
    lab,_=nd.label(greenish)
    border=np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]]));border=border[border>0]
    bg=np.isin(lab,border)
    ref=np.median(a[bg],axis=0)
    # enclosed holes that are flat background green (chair slots, gaps under stands)
    n=lab.max()
    for c in range(1,n+1):
        if c in border: continue
        m=lab==c
        if m.sum()<30: continue
        px=a[m];close=np.linalg.norm(px-ref,axis=1)<60
        if close.mean()>=0.48 or px[:,1].mean()>=165 or px.std(0).mean()<10: bg|=m
    # background reference brightness from the brightest green (median of bg)
    L=0.3*r+0.59*g+0.11*b
    Lbg=np.median(L[bg])
    alpha=np.ones_like(L)
    sh=np.clip(1-L/Lbg,0,1)                   # darker than bg = shadow
    alpha[bg]=np.where(sh[bg]>0.12,np.clip(sh[bg]*1.4,0,0.55),0)
    rgb=a.copy()
    rgb[bg]=0                                  # shadow pixels become black w/ alpha
    # soften edge: pixels next to bg get spill removed + slight alpha
    edge=nd.binary_dilation(bg,iterations=2)&~bg
    gg=rgb[...,1];mx=np.maximum(rgb[...,0],rgb[...,2])
    gg[edge]=np.minimum(gg[edge],mx[edge]+10)
    alpha[edge&(d>15)]=0.6
    out_a=np.dstack([rgb,alpha*255]).clip(0,255).astype(np.uint8)
    # drop thin full-width ground lines
    dark=(out_a[...,3]>200)
    cov=dark.mean(1)
    H=out_a.shape[0]
    for y in np.where((cov>0.6)&(np.arange(H)>H*0.8))[0] if LINEFIX else []:
        out_a[max(0,y-2):y+3,:,3]=0
    im=Image.fromarray(out_a,'RGBA')
    bb=im.getbbox();im=im.crop(bb)
    im.save(out);print(out,im.size)
args=[a for a in sys.argv[1:] if a!='--fix-floor-line']
FIX='--fix-floor-line' in sys.argv
OUT=args[0]
for f in args[1:]:
    import os;n=os.path.basename(f).replace('.png','')
    LINEFIX=FIX
    key(f,os.path.join(OUT,n+'.png'))
