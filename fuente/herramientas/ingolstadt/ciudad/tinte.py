# lo claro u oscuro que es cada tramo de asfalto, medido en la foto aérea al sol (sin sombras, pintura ni coches): 1 = lo normal del recorrido
import sys,json
import numpy as np
from PIL import Image
sys.path[:0]=['/home/claude/ing/v2','/home/claude/ing']; import eje,calles as C
from eje import mundo,L
Image.MAX_IMAGE_PIXELS=None; S=4; X0,Y1=-516,1112
M=np.asarray(Image.open('/home/claude/ing/mosaico.png')).astype(np.float32); O=np.load('/home/claude/ing/osc.npy'); A=np.load('suelo.npy'); D=14.; KS,KD=4,20; P=12
def mide(cl):
    R=[]
    for s0 in np.arange(0,L,P):
        s=np.arange(s0,min(L,s0+P),.5); d=np.arange(-9,9,.4); ss,dd=np.meshgrid(s,d); i=np.clip((ss*KS).astype(int),0,A.shape[1]-1); j=np.clip(((D-dd)*KD).astype(int),0,A.shape[0]-1); k=np.isin(A[j,i],list(cl)); x,y=mundo(ss[k],dd[k]); u=((x-X0)*S).astype(int); v=((Y1-y)*S).astype(int); ok=(u>=0)&(v>=0)&(u<M.shape[1])&(v<M.shape[0]); u,v=u[ok],v[ok]; q=M[v,u]; o=O[v,u]; g=np.abs(q-q.mean(-1,keepdims=True)).max(-1)
        z=q[(~o)&(g<16)&(q.mean(-1)>70)&(q.mean(-1)<215)]; R.append(np.median(z,0) if len(z)>14 else [np.nan]*3)
    R=np.array(R); m=np.nanmedian(R.mean(-1)); f=R.mean(-1)/m; i=np.arange(len(f)); ok=~np.isnan(f); f=np.interp(i,i[ok],f[ok]); f=np.convolve(np.pad(f,1,mode='edge'),[.25,.5,.25],'valid'); return f,m,ok.mean()
if __name__=='__main__':
    a,m,q=mide({C.ASF,C.ASF2}); print('asfalto',m,q); print(' '.join(f'{int(i*P)}:{v:.2f}' for i,v in enumerate(a)))
    json.dump([round(float(np.clip(v,.62,1.3)),2) for v in a],open('tinte.json','w'))
