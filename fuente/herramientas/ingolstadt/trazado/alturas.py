# altura del alero de cada casa, medida por la sombra que da en la foto aérea (sol a 55,5 grados, acimut 167)
import json,sys
import numpy as np
from math import *
from shapely.geometry import Polygon,LineString,Point
from shapely.strtree import STRtree
from shapely import make_valid
sys.path.insert(0,'/home/claude/ing'); from via import casas
S=4; X0,Y1=-516,1112; OSC=np.load('/home/claude/ing/osc.npy'); VER=np.load('/home/claude/ing/ver.npy'); HH,WW=OSC.shape
AZ,EL=radians(167),radians(54.5); vx,vy=-sin(AZ),-cos(AZ); K=tan(EL)
C=[(i,t,p) for i,t,p in casas() if len(p)>3 and t not in('leisure','landuse')]; G=[make_valid(Polygon(p)) for i,t,p in C]; ok=[k for k in range(len(C)) if G[k].area>10]; C=[C[k] for k in ok]; G=[G[k] for k in ok]; T=STRtree(G)
L=LineString(json.load(open('/home/claude/ing/via2.json')))
def osc(x,y):
    i=int((x-X0)*S); j=int((Y1-y)*S); return 0<=i<WW and 0<=j<HH and OSC[j,i]
def verde(x,y):
    i=int((x-X0)*S); j=int((Y1-y)*S); return 0<=i<WW and 0<=j<HH and VER[j,i]
def mide(k):
    P=C[k][2]; g=G[k]; A=Polygon(P).exterior; cw=A.is_ccw; R=[]; Cn=[]; n=len(P)
    for a in range(n):
        p,q=P[a],P[(a+1)%n]; l=dist(p,q)
        if l<1.5: continue
        nx,ny=((q[1]-p[1])/l,-(q[0]-p[0])/l) if cw else (-(q[1]-p[1])/l,(q[0]-p[0])/l)
        if nx*vx+ny*vy<.35: continue
        m=max(2,int(l/.6))
        for j in range(m):
            t=(j+.5)/m; x=p[0]+(q[0]-p[0])*t; y=p[1]+(q[1]-p[1])*t
            # otra casa pegada a este lado: no hay sombra que medir
            ray=LineString([(x+vx*.5,y+vy*.5),(x+vx*24,y+vy*24)]); tope=24.
            for z in T.query(ray):
                if z!=k and G[z].intersects(ray): tope=min(tope,Point(x,y).distance(G[z].intersection(ray)))
            if tope<1.2: continue
            # se tolera hasta 1 m de duda junto al muro (la planta y la foto no casan al centímetro)
            d=.8; ult=0; luz=0
            while d<tope-.3:
                if osc(x+vx*d,y+vy*d): ult=d; luz=0
                else:
                    luz+=.25
                    if luz>1.0: break
                d+=.25
            if ult<1.0: continue
            arb=sum(verde(x+vx*(ult+e),y+vy*(ult+e)) for e in(.5,1,1.5))>=2; (Cn if ult>tope-1.3 or arb else R).append(ult*K)
    return R,Cn
if __name__=='__main__':
    O={}; V={x[0]:x for x in json.load(open('visibles.json'))}
    for k in range(len(C)):
        if L.distance(G[k])>120: continue
        R,N=mide(k)
        if len(R)+len(N)<3: continue
        O[C[k][0]]=dict(h=[round(float(np.percentile(R,q)),1) for q in(25,50,85)] if len(R)>2 else None,n=len(R),c=len(N),mc=round(float(np.median(N)),1) if N else 0)
    json.dump(O,open('alturas.json','w')); print(len(O),'medidas;',sum(1 for o in O.values() if o['h'] and o['n']>=o['c']),'fiables')
    TU=json.load(open('tum.json'))
    for b,P in sorted(TU.items()):
        g=[Polygon([(x,y) for x,y,z in e]) for t,i,m,e,h in P if t=='GroundSurface' and len(e)>3]
        if not g: continue
        c=g[0].buffer(0).centroid; q=[k for k in T.query(c) if G[k].contains(c)]
        zs=[z for t,i,m,e,h in P for x,y,z in e]; z0=min(zs); zr=sorted(z-z0 for t,i,m,e,h in P if t=='RoofSurface' for x,y,z in e)
        # alero: altura más repetida de las esquinas bajas del tejado
        ha=np.histogram(zr,bins=np.arange(2,26,.5)); al=[(round(ha[1][i],1),int(ha[0][i])) for i in np.argsort(-ha[0])[:3]]
        print(b,'OSM',C[q[0]][0] if q else None,'medida',O.get(C[q[0]][0]) if q else None,'| real tejado',al,'cumbre',round(zr[-1],1) if zr else None)
