# perfil: metros libres a cada lado del eje hasta la primera casa
import json,sys
from math import *
from shapely.geometry import Polygon,LineString,Point
from shapely.strtree import STRtree
from shapely import make_valid
sys.path.insert(0,'/home/claude/ing'); from via import casas
V=json.load(open('/home/claude/ing/via.json')); L=LineString(V['p']); B=[make_valid(Polygon(p)) for _,t,p in casas() if t not in('amenity','leisure','commercial','tourism','shop')]
B=[b for b in B if b.area>4]; T=STRtree(B)
def rayo(x,y,nx,ny,R=40):
    r=LineString([(x,y),(x+nx*R,y+ny*R)]); m=R
    for k in T.query(r):
        if B[k].intersects(r):
            i=B[k].intersection(r); m=min(m,Point(x,y).distance(i))
    return m
nom=lambda s:[t for t in V['t'] if t[0]<=s+.01][-1][1]
if __name__=='__main__':
    s=0
    while s<L.length-1:
        a,b=L.interpolate(max(0,s-1.5)),L.interpolate(min(L.length,s+1.5)); p=L.interpolate(s); d=hypot(b.x-a.x,b.y-a.y); ux,uy=(b.x-a.x)/d,(b.y-a.y)/d
        iz,de=rayo(p.x,p.y,-uy,ux),rayo(p.x,p.y,uy,-ux)
        print(f"{s:5.0f} ({p.x:6.0f},{p.y:6.0f}) rumbo {degrees(atan2(uy,ux)):5.0f}  izq {iz:4.1f}  der {de:4.1f}  total {iz+de:4.1f}  {nom(s)}"); s+=float(sys.argv[1]) if len(sys.argv)>1 else 20
