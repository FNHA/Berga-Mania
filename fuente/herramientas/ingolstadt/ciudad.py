import json,sys,random,collections
from math import *
import numpy as np, mapbox_earcut as ec
from shapely.geometry import Polygon,LineString,Point,MultiPolygon,box
from shapely.ops import unary_union,nearest_points
from shapely.affinity import translate
from shapely.strtree import STRtree
from puntos import corta
J=json.load(open('eje.json')); th=J['th']; px,pz=J['p0']; S,C=sin(th),cos(th)
def juego(x,y): # plano (este, norte) -> juego (x, z)
    dx,dz=x-px,-y-pz; return dx*C-dz*S, dx*S+dz*C
EJE=[juego(a,-b) for a,b,_ in J['eje']]; eje=LineString(EJE); MIN=8.3 # de la mitad de la calle a la fachada
G=lambda P:Polygon([juego(*p) for p in P])
def warp(P):
    c=Polygon(P).centroid; n=corta(c.x,c.y); return [(x+n[0]-c.x,y+n[1]-c.y) for x,y in P]
def aparta(p,extra=0): # lo que hay que mover un edificio para que no pise la calle
    dx=dz=0
    for _ in range(14):
        q=translate(p,dx,dz); d=eje.distance(q)
        if d>=MIN+extra-.02: return dx,dz
        a=q.centroid; 
        if d<.05:
            n=eje.interpolate(eje.project(a)); vx,vz=a.x-n.x,a.y-n.y; k=2.5
        else: n,m=nearest_points(eje,q); vx,vz=m.x-n.x,m.y-n.y; k=MIN+extra-d+.03
        l=hypot(vx,vz) or 1; dx+=vx/l*k; dz+=vz/l*k
    return None
# ---------- edificios detallados de la TUM ----------
T=json.load(open('tum.json')); tum=[]; huella=[]
for b,L in T.items():
    if b=='0000000': continue
    P=[Polygon([juego(x,y) for x,y,z in e]).buffer(0) for t,g,m,e,h in L if t in('RoofSurface','GroundSurface') and len(e)>2]
    f=unary_union([p.buffer(.05) for p in P if p.area>.3])
    if f.is_empty: continue
    if f.geom_type!='Polygon': f=f.convex_hull
    huella.append(f.buffer(-.6))
    if eje.distance(f)<62:
        m=aparta(f.simplify(.4))
        if m is None: print('sin sitio',b,eje.distance(f)); continue
        tum.append((b,f,m))
print('detallados cerca',len(tum),'mueve',[f'{b}:{hypot(*m):.1f}' for b,f,m in tum if hypot(*m)>.1])
# ---------- resto de edificios, del plano ----------
K=json.load(open('casas.json')); H=unary_union(huella); R=[]
esp={'b':(268.7,181.1),'a':(1148.3,611.0),'c':(100,-262)}
for k in K:
    P=k['p']; n=corta(*Polygon(P).centroid.coords[0]); g=G(warp(P)).buffer(0)
    if g.is_empty or g.geom_type!='Polygon' or g.area<22 or g.intersection(H).area>.35*g.area: continue
    c=Polygon(P).centroid; d=eje.distance(g)
    if d>88 or k['corte'] and d>40: continue
    m=aparta(g)
    if m is None or hypot(*m)>17: print('fuera',[round(v) for v in c.coords[0]],round(g.area),m and round(hypot(*m))); continue
    R.append(dict(p=translate(g,*m),area=g.area,orig=c,tipo=k['tipo'],mueve=hypot(*m)))
print('del plano',len(R),'movidos >3 m',sum(r['mueve']>3 for r in R))
for n,(x,y) in esp.items():
    q=min(R,key=lambda r:Polygon(r['p']).distance(Point(*juego(*corta(x,y)))) ); print(n,round(q['p'].distance(Point(*juego(*corta(x,y)))),1),'m; a la calle',round(eje.distance(q['p']),1),'area',round(q['area']))
json.dump(dict(R=[[list(map(list,r['p'].exterior.coords[:-1])),r['tipo'],r['area'],list(r['orig'].coords[0])] for r in R],tum=[[b,m,list(map(list,f.simplify(.3).exterior.coords[:-1]))] for b,f,m in tum],eje=EJE),open('fase1.json','w'))
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
fig,ax=plt.subplots(figsize=(20,13)); 
for r in R: ax.fill(*zip(*r['p'].exterior.coords),fc='#d8b98f' if r['tipo']=='casa' else '#805040',ec='k',lw=.4)
for b,f,m in tum: ax.fill(*zip(*translate(f,*m).exterior.coords),fc='#7fb0e0',ec='k',lw=.4)
ax.add_patch(plt.Polygon(np.array(eje.buffer(7).exterior.coords),fc='#444',alpha=.6)); ax.plot(*zip(*EJE),'y--',lw=.8)
for n,(x,y) in esp.items(): ax.plot(*juego(*corta(x,y)),'r*',ms=14)
ax.set_aspect('equal'); plt.tight_layout(); plt.savefig('/tmp/m/plano.png',dpi=95)
