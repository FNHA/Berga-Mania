# eje real de la ruta: une los tramos de calle, y mide lo que hay libre a cada lado hasta las casas
import json,sys
from math import *
import numpy as np
from shapely.geometry import Polygon,LineString,Point,MultiPolygon
from shapely.ops import unary_union
from shapely.strtree import STRtree
from shapely import make_valid
D=json.load(open('/home/claude/ing/red_tum.json')); ox,oy=D['off']; E0,N0=678000.,5404000.
J={j['id']:(j['x']+ox-E0,j['y']+oy-N0) for j in D['J']}
def P(s): return [(float(a)+ox-E0,float(b)+oy-N0) for a,b in (q.split(',')[:2] for q in s.split())]
def eje(e):
    """El eje de la calle: el dibujo guardado o, si no lo hay, la recta entre los dos cruces."""
    a,b=J[e['de']],J[e['a']]
    if e['sh']:
        q=P(e['sh']); return ([a] if dist(a,q[0])>.05 else [])+q+([b] if dist(b,q[-1])>.05 else [])
    return [a,b]
RUTA=["1330,925","1190,690","1085,505","1125,205","740,110","685,272","600,262","582,292","370,228","316,167","124,148","190,-50","239,-144","121,-221","-12,-278","-255,-115"]
NOM="Friedrich-Ebert-Straße;Frühlingstraße;Schloßlände;Esplanade;Unterer Graben;Beckerstraße;Holzmarkt;Ziegelbräustraße;Milchstraße;Am Stein;Moritzstraße;Rathausplatz;Spitalstraße;Wagnerwirtsgasse;Anatomiestraße".split(';')
def casas():
    Q=json.load(open('/home/claude/ing/poli_tum.json')); B=[]
    for q in Q:
        if 'p' not in q or q['f']!='1' or q['t'] not in('building','historic','tourism','shop','amenity','man_made','commercial','leisure'): continue
        B.append((q['id'],q['t'],[(x-E0,y-N0) for x,y in q['p']]))
    return B
if __name__=='__main__':
    import heapq
    EE=[e for e in D['E'] if not e['fn'] and (e['ty'] or '?').split('|')[-1].split('.')[-1] not in('rail','cycleway','footway','path','steps')]
    G={}
    for k,e in enumerate(EE):
        G.setdefault(e['de'],[]).append((e['a'],k,1)); G.setdefault(e['a'],[]).append((e['de'],k,-1))
    pts=[tuple(map(float,a.split(','))) for a in RUTA]; N=[min((dist(p,J[i]),i) for i in G)[1] for p in pts]
    way=[]
    for a,b in zip(N,N[1:]):
        Q=[(0,a,None)]; V={}
        while Q:
            d,n,de=heapq.heappop(Q)
            if n in V: continue
            V[n]=de
            if n==b: break
            for m,k,s in G[n]:
                if m not in V: L=sum(dist(x,y) for x,y in zip(eje(EE[k]),eje(EE[k])[1:])); heapq.heappush(Q,(d+L*(1 if EE[k]['nm'] in NOM else 1.7)+.5,m,(n,k,s)))
        R=[]; n=b
        while V[n]: R.append(V[n]); n=V[n][0]
        way+=R[::-1]
    L=[]; s=0; T=[]
    for n,k,sg in way:
        e=EE[k]; q=eje(e)[::sg]; T.append((s,e['nm'] or '(sin nombre)',e['ty'],sum(float(l[1] or 3.2) for l in e['L']),e['id']))
        for p in q:
            if not L or dist(L[-1],p)>.3: 
                if L: s+=dist(L[-1],p)
                L.append(p)
    json.dump(dict(p=[[round(x,2),round(y,2)] for x,y in L],t=T),open('/home/claude/ing/via.json','w')); print(len(L),'puntos',round(s),'m')
    for t in T: print(f"{t[0]:6.0f} {t[1]:26s} {str(t[2]):40s} {t[3]:.1f} {t[4]}")
