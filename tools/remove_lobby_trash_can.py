"""Remove the trash can from the lobby rooms by warping the mirrored right-side wall over it."""
import sys,cv2,numpy as np
dst=np.float32([(352,1070),(585,1050),(585,1290),(352,1402)])
src=np.float32([(422,1075),(610,1055),(610,1295),(422,1398)])
H=cv2.getPerspectiveTransform(src,dst)
def run(inp,out):
    im=cv2.imread(inp);h,w=im.shape[:2]
    mir=cv2.flip(im,1);warp=cv2.warpPerspective(mir,H,(w,h),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
    m=np.zeros((h,w),np.float32)
    cv2.fillPoly(m,[np.int32([(372,1125),(592,1125),(592,1300),(575,1445),(372,1445)])],1)
    ring=cv2.dilate((m>0).astype(np.uint8),np.ones((41,41),np.uint8))-(m>0).astype(np.uint8)
    ring=ring.astype(bool)&(np.arange(w)[None,:]<600)
    g=(im[ring].astype(np.float32).mean(0)+1)/(warp[ring].astype(np.float32).mean(0)+1)
    warp=np.clip(warp.astype(np.float32)*g,0,255)
    m=cv2.GaussianBlur(m,(0,0),7)[...,None]
    res=im.astype(np.float32)*(1-m)+warp*m
    cv2.imwrite(out,res.astype(np.uint8))
for f in sys.argv[1:]: run(f,f.replace('.png','-clean.png'))
