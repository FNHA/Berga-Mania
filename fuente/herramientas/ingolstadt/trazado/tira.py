# endereza la foto aérea a lo largo del eje: cada fila son metros de calle, con la rejilla de distancias al eje
import json,sys
import numpy as np
from math import *
from PIL import Image,ImageDraw,ImageFont
from shapely.geometry import LineString,Polygon,box
from shapely.strtree import STRtree
from shapely import make_valid
Image.MAX_IMAGE_PIXELS=None
eje,s0,s1,sal=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),sys.argv[4]; K=float(sys.argv[5]) if len(sys.argv)>5 else 6; D=float(sys.argv[6]) if len(sys.argv)>6 else 16; F=float(sys.argv[7]) if len(sys.argv)>7 else 250
M=np.asarray(Image.open('/home/claude/ing/mosaico.png')); S=4; X0,Y1=-516,1112
L=LineString(json.load(open(eje)))
def base(s,h=2.5):
    a,b=L.interpolate(max(0,s-h)),L.interpolate(min(L.length,s+h)); d=hypot(b.x-a.x,b.y-a.y) or 1; p=L.interpolate(s); return p.x,p.y,(b.x-a.x)/d,(b.y-a.y)/d
def bil(x,y):
    u=(x-X0)*S-.5; v=(Y1-y)*S-.5; i=np.clip(np.floor(u).astype(int),0,M.shape[1]-2); j=np.clip(np.floor(v).astype(int),0,M.shape[0]-2); f=np.clip(u-i,0,1)[...,None]; g=np.clip(v-j,0,1)[...,None]
    return (M[j,i]*(1-f)+M[j,i+1]*f)*(1-g)+(M[j+1,i]*(1-f)+M[j+1,i+1]*f)*g
import importlib.util
from via import casas
B=[make_valid(Polygon(p)) for _,t,p in casas() if len(p)>3]; T=STRtree(B)
filas=ceil((s1-s0)/F); W=int(F*K); H=int(2*D*K); out=Image.new('RGB',(W,filas*(H+14)),(20,20,20)); fo=ImageFont.load_default(size=11)
for r in range(filas):
    a=s0+r*F; n=int(min(F,s1-a)*K); ss=a+(np.arange(n)+.5)/K; P=np.array([base(s) for s in ss]); d=D-(np.arange(H)+.5)/K
    X=P[None,:,0]-P[None,:,3]*d[:,None]; Y=P[None,:,1]+P[None,:,2]*d[:,None]; im=Image.fromarray(np.clip(bil(X,Y),0,255).astype(np.uint8)); g=ImageDraw.Draw(im)
    # bordes de las casas
    for q in range(0,n,3):
        x,y,ux,uy=P[q]; ln=LineString([(x-uy*D,y+ux*D),(x+uy*D,y-ux*D)])
        for k in T.query(ln):
            c=B[k].boundary.intersection(ln)
            for z in getattr(c,'geoms',[c]):
                if z.is_empty or z.geom_type!='Point': continue
                dd=(z.x-x)*-uy+(z.y-y)*ux; v=(D-dd)*K; g.point([(q,v),(q+1,v),(q,v+1),(q+1,v+1)],fill=(255,0,60))
    for e in range(-int(D),int(D)+1,2):
        v=(D-e)*K; c=(255,255,0) if e==0 else (0,255,255) if e%4==0 else (120,200,255)
        for q in range(0,n,14 if e else 6): g.point([(q,v),(q+1,v)],fill=c)
        if e%4==0: g.text((2,v-6),f'{e:+d}',fill=(255,255,0),font=fo)
    for s in range(ceil(a/10)*10,int(a+n/K)+1,10):
        q=(s-a)*K; g.line([(q,0),(q,5 if s%50 else 12)],fill=(255,255,255)); 
        if s%20==0: g.text((q+2,1),str(s),fill=(255,255,255),font=fo)
    out.paste(im,(0,r*(H+14)))
out.save(sal); print(out.size)
