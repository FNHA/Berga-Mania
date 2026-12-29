# de dónde venía el sol cuando se hizo la foto: se prueba con las casas de altura conocida (modelos de la TUM)
import json,sys
import numpy as np
from math import *
from PIL import Image,ImageDraw
from shapely.geometry import Polygon,box
from shapely.ops import unary_union
Image.MAX_IMAGE_PIXELS=None
sys.path.insert(0,'/home/claude/ing'); from via import casas
S=4; X0,Y1=-516,1112
M=np.asarray(Image.open('/home/claude/ing/mosaico.png')).astype(np.int16); r,g,b=M[...,0],M[...,1],M[...,2]
V=np.maximum(np.maximum(r,g),b); OSC=((V<116)&((b-r)*10>=V)&(b>=g-5))|(V<50)   # sombra: oscura y azulada
VER=(g>b+3)&(g>r+8)&~OSC; np.save('/home/claude/ing/ver.npy',VER)
np.save('/home/claude/ing/osc.npy',OSC)
D=json.load(open('/home/claude/ing/tum.json'))
BX=(20,-335,215,-55) # trozo del centro
W,H=int((BX[2]-BX[0])*S),int((BX[3]-BX[1])*S)
def ras(P,im=None,v=1):
    im=im or Image.new('L',(W,H),0); d=ImageDraw.Draw(im)
    for q in P:
        if len(q)>2: d.polygon([((x-BX[0])*S,(BX[3]-y)*S) for x,y in q],fill=v)
    return im
osc=OSC[int((Y1-BX[3])*S):int((Y1-BX[3])*S)+H,int((BX[0]-X0)*S):int((BX[0]-X0)*S)+W]
casa=np.asarray(ras([p for i,t,p in casas()]+[[(x,y) for x,y,z in e] for b_,P in D.items() for t,i,m,e,h in P if t=='GroundSurface']))>0
C=[]
for k,P in D.items():
    z0=min(z for t,i,m,e,h in P for x,y,z in e); C.append([[(x,y,z-z0) for x,y,z in e] for t,i,m,e,h in P if t in('RoofSurface','WallSurface')])
def puntua(az,el):
    dx,dy=-sin(radians(az))/tan(radians(el)),-cos(radians(az))/tan(radians(el)); im=Image.new('L',(W,H),0); im2=Image.new('L',(W,H),0)
    for T in C:
        ras([[(x+dx*z,y+dy*z) for x,y,z in e] for e in T],im); ras([[(x+dx*z*1.25,y+dy*z*1.25) for x,y,z in e] for e in T],im2)
    a=(np.asarray(im)>0)&~casa; c=(np.asarray(im2)>0)&~casa&~a
    return osc[a].mean()-osc[c].mean(),osc[a].mean(),osc[c].mean(),a.sum()
B=[]
for az in range(100,201,10):
    for el in range(36,66,4): B.append((puntua(az,el),az,el))
B.sort(reverse=True); print(B[:6]); _,A,E=B[0]
B=[(puntua(a,e),a,e) for a in np.arange(A-9,A+9.1,1.5) for e in np.arange(E-4,E+4.1,1)]; B.sort(reverse=True); print(B[:8])
print('--- con desplazamiento y mirando solo el borde de la sombra')
def puntua2(az,el,sx,sy,f=1.0):
    dx,dy=-sin(radians(az))/tan(radians(el)),-cos(radians(az))/tan(radians(el)); I=[Image.new('L',(W,H),0) for _ in range(3)]
    for T in C:
        for im,q in zip(I,(.9,1.0,1.12)): ras([[(x+sx+dx*z*q,y+sy+dy*z*q) for x,y,z in e] for e in T],im)
    A=[(np.asarray(i)>0)&~casa for i in I]; d=A[1]&~A[0]; l=A[2]&~A[1]
    return osc[d].mean()-osc[l].mean()
B=[]
for az in range(150,186,5):
    for el in range(44,68,3):
        for sx in(-1.5,0,1.5):
            for sy in(-1.5,0,1.5): B.append((round(float(puntua2(az,el,sx,sy)),3),az,el,sx,sy))
B.sort(reverse=True); print(B[:12])
