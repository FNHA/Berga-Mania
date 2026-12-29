# de cada casa: color del tejado en la foto, si es a dos aguas o plano, hacia dónde corre la cumbrera y altura por la sombra
import json,sys
import numpy as np
from math import *
from PIL import Image,ImageDraw
from shapely.geometry import Polygon,LineString,Point,MultiPolygon
from shapely import make_valid
from shapely.strtree import STRtree
Image.MAX_IMAGE_PIXELS=None
sys.path.insert(0,'/home/claude/ing'); from via import casas
M=np.asarray(Image.open('/home/claude/ing/mosaico.png')).astype(np.float32); S=4; X0,Y1=-516,1112; OSC=np.load('/home/claude/ing/osc.npy')
P=np.load('/home/claude/ing/pista.npz'); L=LineString(P['Q'][::2])
H=json.load(open('/home/claude/ing/alturas.json'))
def mrr(g):
    r=list(g.minimum_rotated_rectangle.exterior.coords)[:4]; a=dist(r[0],r[1]); b=dist(r[1],r[2])
    if a<b: r=r[1:]+r[:1]; a,b=b,a
    c=((r[0][0]+r[2][0])/2,(r[0][1]+r[2][1])/2); return c,atan2(r[1][1]-r[0][1],r[1][0]-r[0][0]),a,b
def mascara(g):
    x0,y0,x1,y1=g.bounds; i0,i1=int((x0-X0)*S)-1,int((x1-X0)*S)+2; j0,j1=int((Y1-y1)*S)-1,int((Y1-y0)*S)+2
    if i0<0 or j0<0 or i1>=M.shape[1] or j1>=M.shape[0]: return None
    im=Image.new('L',(i1-i0,j1-j0),0); d=ImageDraw.Draw(im)
    for q in getattr(g,'geoms',[g]):
        if q.geom_type=='Polygon': d.polygon([((x-X0)*S-i0,(Y1-y)*S-j0) for x,y in q.exterior.coords],fill=1)
    m=np.asarray(im)>0; jj,ii=np.nonzero(m); return m,(i0,j0),(ii+i0+.5)/S+X0,Y1-(jj+j0+.5)/S,M[jj+j0,ii+i0],OSC[jj+j0,ii+i0]
def lab(c): # claridad y dos ejes de color sencillos
    r,g,b=c[...,0],c[...,1],c[...,2]; return np.stack([(r+g+b)/3,r-b,g-(r+b)/2],-1)
if __name__=='__main__':
    out=[]
    for i,t,p in casas():
        if len(p)<4 or t in('leisure',): continue
        g=make_valid(Polygon(p)); 
        if g.area<14: continue
        d=L.distance(g)
        if d>190: continue
        e=g.buffer(-.7) if g.area>60 else g; r=mascara(e if not e.is_empty else g)
        q=dict(id=i,t=t,p=[[round(x,2),round(y,2)] for x,y in p],d=round(d,1),s=round(L.project(g.centroid)),area=round(g.area),c=[round(g.centroid.x,1),round(g.centroid.y,1)])
        cc,an,la,lb=mrr(g); q['mrr']=[round(cc[0],2),round(cc[1],2),round(an,4),round(la,1),round(lb,1)]; q['lleno']=round(g.area/max(1,la*lb),2)
        if r is not None and len(r[2])>40 and (r[4].std()>4):
            m,_,x,y,c,o=r; q['rgb']=[int(v) for v in np.median(c[~o] if (~o).sum()>30 else c,0)]; K=lab(c)
            # contraste entre mitades, a lo largo y a lo ancho
            u=(x-cc[0])*cos(an)+(y-cc[1])*sin(an); v=-(x-cc[0])*sin(an)+(y-cc[1])*cos(an); f=lambda w:float(np.abs(np.median(K[w>.6],0)-np.median(K[w<-.6],0)).sum()) if (w>.6).sum()>15 and (w<-.6).sum()>15 else 0
            q['kv'],q['ku']=round(f(v)),round(f(u)); rj=(K[:,1]>16)&(K[:,0]>60)|(K[:,1]>9)&(K[:,0]<=95); q['rojo']=round(float(rj.mean()),2); q['som']=round(float(o.mean()),2); q['dsv']=round(float(K[:,0].std()))
        h=H.get(i); q['h']=h
        out.append(q)
    out.sort(key=lambda q:q['s']); json.dump(out,open('/home/claude/ing/casas2.json','w')); print(len(out),sum(q['d']<14 for q in out))
