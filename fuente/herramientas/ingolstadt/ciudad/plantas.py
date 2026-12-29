# plantas de las casas ya colocadas: las que en el mapa abierto están corridas se llevan a la línea de fachada de la foto, y ninguna pisa el circuito
import json,sys
import numpy as np
from math import *
from shapely.geometry import Polygon,LineString,Point,MultiPolygon,box
from shapely.ops import unary_union
from shapely.affinity import translate
from shapely import make_valid
from shapely.strtree import STRtree
sys.path[:0]=['/home/claude/ing/v2','/home/claude/ing']; import eje; from eje import sd,mundo,ancho,L,LINEA
from via import casas
# línea de fachada leída en la foto (derecha de la marcha), por tramos
FACH=[[(2000,-5.6),(2007.5,-6.6)],[(2009,-4.8),(2022.5,-6.3)],[(2023,-6.0),(2059,-5.3)],[(2075,-3.6),(2100,-4.4),(2124,-5.2)],[(2125,-6.4),(2145,-6.8),(2158,-7.4)],[(2160,-8.6),(2172,-8.8)],[(2172,-7),(2187,-8.8)],[(2187,-5.8),(2200,-7)],[(2200,-7),(2220,-9)],[(2224,-12.2),(2251,-13.6)]]
FUERA={'308004619','653741419','226664281','30001515','161697752','131634156','131634159','131634160','219687967','656360788'}   # no son casas: jardín, puente del tren, patio del castillo
ss=np.arange(-6,L+6,1.0); w=ancho(ss)+.42; a=np.array(mundo(ss,w)).T; b=np.array(mundo(ss,-w)).T
PASILLO=unary_union([make_valid(Polygon([a[i],a[i+1],b[i+1],b[i]])) for i in range(len(ss)-1)]).buffer(.02)
def corre(g):
    """desplazamiento para que la fachada quede donde está en la foto"""
    p=g.exterior.coords; best=None; s0=LINEA.project(g.centroid)
    if not 1995<s0<2262: return 0,0
    A=[sd(x,y,s0) for x,y in p]
    if np.mean([d for s,d in A])>0: return 0,0
    for (s1,d1),(s2,d2) in zip(A,A[1:]):
        if abs(s2-s1)<3 or abs(d2-d1)>abs(s2-s1)*.8: continue
        d=(d1+d2)/2
        if best is None or d>best[1]: best=((s1+s2)/2,d)
    if not best: return 0,0
    for T in FACH:
        if T[0][0]-1<=best[0]<=T[-1][0]+1:
            t=float(np.interp(best[0],[q[0] for q in T],[q[1] for q in T])); e=t-best[1]
            if abs(e)>4.2: return 0,0
            x,y,c,n=eje.base(best[0]); return -n*e,c*e
    return 0,0
def plantas(R=190):
    O=[]
    vis=set()
    for i,t,p in casas():
        i0=i.split('#')[0]
        if i0 in FUERA or len(p)<4 or t in('leisure',) or i0 in vis and False: continue
        g=make_valid(Polygon(p))
        if g.geom_type!='Polygon':
            g=max([q for q in getattr(g,'geoms',[g]) if q.geom_type=='Polygon'],key=lambda q:q.area,default=None)
            if g is None: continue
        if g.area<9 or g.distance(LINEA)>R: continue
        dx,dy=corre(g); g=translate(g,dx,dy); movida=hypot(dx,dy)
        if g.intersects(PASILLO):
            h=g.difference(PASILLO.buffer(.04)); h=max([q for q in getattr(h,'geoms',[h]) if q.geom_type=='Polygon'],key=lambda q:q.area,default=None)
            if h is None or h.area<9: continue
            cort=g.area-h.area; g=h
        else: cort=0
        g=make_valid(g.simplify(.12))
        if g.geom_type!='Polygon': g=max([q for q in g.geoms if q.geom_type=='Polygon'],key=lambda q:q.area)
        g=Polygon(g.exterior); g=Polygon(list(g.exterior.coords) if g.exterior.is_ccw else list(g.exterior.coords)[::-1])
        if t!='building' and g.area>900 and i0 not in('52508268','52508289','25869009','52512206','52513441','168959395'): continue   # recintos, no casas
        O.append(dict(id=i,t=t,g=g,mov=round(movida,2),cort=round(cort,1),s=float(LINEA.project(g.centroid)),dist=g.distance(LINEA)))
    # una misma casa puede venir dos veces (planta y rótulo): se queda la primera
    B=[]; T=[]
    O.sort(key=lambda q:-q['g'].area)
    for q in O:
        rep=False
        for r in T:
            if q['g'].distance(r['g'])==0 and q['g'].intersection(r['g']).area>.55*q['g'].area:
                rep=True; break
        if not rep: T.append(q)
    return T
if __name__=='__main__':
    T=plantas(); print(len(T),'casas;',sum(q['mov']>0 for q in T),'corridas;',[(q['id'],round(q['s']),q['cort']) for q in T if q['cort']>1.5])
    import pickle; pickle.dump(T,open('/home/claude/ing/v2/plantas.pkl','wb')); pickle.dump(PASILLO,open('/home/claude/ing/v2/pasillo.pkl','wb'))
