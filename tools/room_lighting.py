"""Shared lighting pass for Rusty's Garage rooms: bloom from lights and windows, warm balance, soft vignette.
Optional --match REF: pull a room's color and contrast toward a reference room first (for rooms drawn in another style)."""
import sys,cv2,numpy as np
def reinhard(img,ref,k):
    a=cv2.cvtColor(img,cv2.COLOR_BGR2LAB).astype(np.float32);b=cv2.cvtColor(ref,cv2.COLOR_BGR2LAB).astype(np.float32)
    for c in (0,):
        m1,s1=a[...,c].mean(),a[...,c].std()+1e-3;m2,s2=b[...,c].mean(),b[...,c].std()
        a[...,c]=a[...,c]*(1-k)+((a[...,c]-m1)*(s2/s1)+m2)*k
    return cv2.cvtColor(np.clip(a,0,255).astype(np.uint8),cv2.COLOR_LAB2BGR)
def light(img):
    f=img.astype(np.float32)/255;h,w=f.shape[:2]
    L=f.mean(2,keepdims=True)
    hi=np.clip((L-.78)/.22,0,1)*f
    bloom=cv2.GaussianBlur(hi,(0,0),w/60)+cv2.GaussianBlur(hi,(0,0),w/22)*.6
    f=1-(1-f)*(1-np.clip(bloom*.35,0,1))           # screen
    f=f*np.array([0.985,1.0,1.03])[None,None,:]      # BGR: slightly warm
    f=np.clip(f,0,1);f=f+0.06*(f-f**2)*(f-.5)*-4*0+.04*np.sin(np.pi*f)*(f<.5)*1.0  # lift shadows a touch
    yy,xx=np.mgrid[0:h,0:w];r=np.sqrt(((xx-w/2)/(w/2))**2+((yy-h*.45)/(h/2))**2)
    f=f*(1-.13*np.clip(r-.55,0,1)[...,None]**1.4)
    return np.clip(f*255,0,255).astype(np.uint8)
args=sys.argv[1:];ref=None;k=.6
if '--match' in args:i=args.index('--match');ref=cv2.imread(args[i+1]);args=args[:i]+args[i+2:]
inp,out=args[0],args[1]
im=cv2.imread(inp)
if ref is not None: im=reinhard(im,cv2.resize(ref,(im.shape[1],im.shape[0])),k)
cv2.imwrite(out,light(im))
