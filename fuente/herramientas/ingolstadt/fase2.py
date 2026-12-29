import json,random,base64,struct,collections
from math import *
import numpy as np, mapbox_earcut as ec
from shapely.geometry import Polygon,LineString,Point
from shapely.affinity import translate
from geo import m
from ciudad import juego,corta,eje,EJE,T,J
D=json.load(open('fase1.json')); esp=[('CASA PRIMOS',m('A',940,315)),('CASA MURCIA',m('B',583,352)),('EL CASTILLO',m('C',521,656))]
def limpia(P):
    p=Polygon(P).buffer(0); p=p if p.geom_type=='Polygon' else p.convex_hull
    r=p.minimum_rotated_rectangle; h=p.convex_hull
    if p.area>.80*r.area:
        k=(p.area/r.area)**.5; return r.buffer(-.0),1
    if p.area>.90*h.area: return h.simplify(.8),0
    q=p.buffer(1.1,join_style=2).buffer(-2.2,join_style=2).buffer(1.1,join_style=2); q=q if q.geom_type=='Polygon' and q.area>.8*p.area else p
    return q.simplify(.8),0
OUT=[]; rnd=random.Random(85049); PS={}
for i,(P,tipo,area,o) in enumerate(D['R']):
    p,rec=limpia(P)
    if p.area<20: continue
    e=[None]
    x,y=o; zona='barrio' if x>980 else 'moderno' if x>660 and area>420 else 'viejo'; ds=eje.distance(p)
    if ds<8.2: # al enderezarlo ha podido volver a pisar
        from ciudad import aparta
        a=aparta(p); 
        if a: p=translate(p,*a); ds=eje.distance(p)
    if tipo=='iglesia': he,hr,t=13,9,'i'
    elif zona=='moderno' or area>900: he,hr,t=rnd.choice([10.5,13.5,16.5]),0,'p'
    elif zona=='barrio': he,hr,t=(rnd.choice([5.8,5.8,8.6]),3.4,'d') if area<330 else (rnd.choice([8.6,11.4]),3.2,'d')
    elif area<45: he,hr,t=3.2,1.8,'d'
    else: he,hr,t=rnd.choice([6.4,7.2,8.4,9.2,9.9]),rnd.uniform(4,6.2),'d'
    P2=[tuple(c) for c in p.exterior.coords[:-1]]
    if Polygon(P2).exterior.is_ccw: P2=P2[::-1]
    # tejado: a dos aguas si es un rectángulo; si no, a varias aguas metiendo el borde hacia dentro
    tj=None
    if t in 'di':
        if rec and len(P2)==4:
            L=[dist(P2[k],P2[(k+1)%4]) for k in range(4)]; corto=0 if L[0]<L[1] else 1
            # en el casco viejo, las casas estrechas dan el hastial a la calle; el resto, el alero
            tj=corto
            hr=min(hr,L[corto]*.62)
        else:
            w=min(4.2,sqrt(p.area)*.30)
            while w>.8:
                q=p.buffer(-w,join_style=2)
                if q.geom_type=='Polygon' and not q.is_empty and q.area>1.5: break
                w*=.8
            else: q=None
            if q is not None and q.geom_type=='Polygon' and not q.is_empty:
                q=q.simplify(.3); a=[list(c) for c in p.exterior.coords[:-1]]; b=[list(c) for c in q.exterior.coords[:-1]]
                tri=ec.triangulate_float64(np.array(a+b),np.array([len(a),len(a)+len(b)],dtype=np.uint32)); cap=ec.triangulate_float64(np.array(b),np.array([len(b)],dtype=np.uint32))
                hr=min(hr,w*1.05); tj=[[round(v,1) for c in a for v in c],[round(v,1) for c in b for v in c],[int(v) for v in tri],[int(v) for v in cap]]
            else: hr=0
    # paredes que se ven desde la calle
    ver=0
    for k in range(len(P2)):
        a,b=P2[k],P2[(k+1)%len(P2)]; mx,mz=(a[0]+b[0])/2,(a[1]+b[1])/2; n=eje.interpolate(eje.project(Point(mx,mz))); nx,nz=-(b[1]-a[1]),b[0]-a[0]; l=hypot(nx,nz) or 1
        dd=hypot(n.x-mx,n.y-mz); fuera=(nx*(p.centroid.x-mx)+nz*(p.centroid.y-mz))<0; s=1 if fuera else -1
        if l>2.6 and dd<(110 if zona=='moderno' else 60 if zona=='barrio' else 46) and ((n.x-mx)*nx+(n.y-mz)*nz)*s/l/max(dd,.1)>.12: ver|=1<<k
    OUT.append(dict(p=[round(v,1) for c in P2 for v in c],h=round(he,1),r=round(hr,1),t=t,j=tj,v=ver,z={'viejo':0,'barrio':1,'moderno':2}[zona],c=rnd.randrange(12),d=round(ds)))
# casas con nombre: su sitio en la calle
CP=[]
for n,(x,y) in esp:
    q=Point(*juego(*corta(x,y))); k=min(range(len(OUT)),key=lambda i:Polygon(np.array(OUT[i]['p']).reshape(-1,2)).distance(q)); c=Polygon(np.array(OUT[k]['p']).reshape(-1,2)); s=eje.project(c.centroid)
    OUT[k]['e']=n; CP.append([round(s,1),n]); print(n,'edificio',k,'dist',round(c.distance(q),1),'área',round(c.area),'a la calle',round(eje.distance(c),1),'s',round(s))
# ---------- TUM: paredes y tejados enteros, y cada ventana como marco y cristal ----------
COL=[]; idx={}
def color(c):
    c=tuple(int(max(0,min(1,v))*255) for v in c)
    if c not in idx: idx[c]=len(COL); COL.append(c)
    return idx[c]
TEX={'Roofing_Tile_Spanish.jpg':(.72,.27,.15),'Roofing Scalloped Ornate.jpg':(.66,.25,.15),'Roofing_Shingles_GAF_Estates.jpg':(.36,.34,.36),'Roofing_Shingles_Asphalt.jpg':(.34,.35,.38),'Metal_Rough.jpg':(.45,.47,.5),'Metal_Aluminum_Anodized.jpg':(.55,.58,.62),'Metal Silver.jpg':(.7,.72,.75),'Steel Brushed Stainless.jpg':(.6,.62,.66),'Wood 01.jpg':(.52,.33,.2),'Wood 02.jpg':(.45,.28,.17),'Wood_Bamboo_Medium.jpg':(.6,.42,.25),'Wood_Floor.jpg':(.5,.34,.22),'Aluminum.jpg':(.65,.67,.7)}
PARED=[(.96,.80,.55),(.93,.66,.52),(.80,.86,.74),(.74,.84,.92),(.95,.88,.74),(.90,.74,.74),(.98,.90,.62),(.84,.80,.90)]
V=[]; I=[]; 
def cara(ext,ints,col,des,mv,base):
    P=np.array([[*juego(x,y),z-base] for x,y,z in ext],float); P[:,0]+=mv[0]; P[:,1]+=mv[1]
    n=np.zeros(3)
    for a,b in zip(P,np.roll(P,-1,0)): n+=np.cross(a,b)
    l=np.linalg.norm(n)
    if l<.02 or len(P)<3: return
    n/=l; ax=np.argmax(np.abs(n)); q=np.delete(P,ax,1)
    try: tr=ec.triangulate_float64(q.copy(order='C'),np.array([len(q)],dtype=np.uint32))
    except Exception: return
    b=len(V); P=P+n*des
    for p in P: V.append((p[0],p[2],p[1],col))
    I.extend(int(b+t) for t in tr)
def rect(pts,col,mg,des,mv,base,cen):
    P=np.array([[*juego(x,y),z-base] for x,y,z in pts]); P[:,0]+=mv[0]; P[:,1]+=mv[1]; c=P.mean(0); xy=P[:,:2]-c[:2]; u,s,vt=np.linalg.svd(xy,full_matrices=False); h=vt[0]; n=np.array([-h[1],h[0]])
    if np.dot(n,c[:2]-cen)<0: n=-n
    a=xy@h; f=(xy@n).max(); a0,a1,z0,z1=a.min()+mg,a.max()-mg,P[:,2].min()+mg,P[:,2].max()-mg
    if a1-a0<.15 or z1-z0<.15: return
    b=len(V); o=c[:2]+n*(f+des)
    for aa,z in ((a0,z0),(a1,z0),(a1,z1),(a0,z1)): p=o+h*aa; V.append((p[0],z,p[1],col))
    I.extend([b,b+1,b+2,b,b+2,b+3])
for k,(b,mv,f) in enumerate(D['tum']):
    L=T[b]; base=min(p[2] for t,g,mm,e,h in L if t in('WallSurface','GroundSurface') for p in e); fp=Polygon(f); cen=np.array(fp.centroid.coords[0])+np.array(mv); gr=collections.defaultdict(list)
    wc=collections.Counter(tuple(mm) for t,g,mm,e,h in L if t=='WallSurface' and isinstance(mm,list) and max(mm)-min(mm)>.06); pc=wc.most_common(1)[0][0] if wc else PARED[k%len(PARED)]
    pc=tuple(.35*v+.65*w for v,w in zip(pc,PARED[k%len(PARED)])) if wc else pc
    for t,g,mm,e,h in L:
        if len(e)<3: continue
        c=TEX.get(mm) if isinstance(mm,str) else mm
        if t=='WallSurface': cara(e,h,color(pc if not(isinstance(mm,list) and max(mm)<.7) else mm),0,mv,base)
        elif t=='RoofSurface': cara(e,h,color(c if c and max(c)-min(c)>.1 else (.70,.28,.17)),0,mv,base)
        elif t in('OuterCeilingSurface','OuterFloorSurface'): cara(e,h,color((.75,.73,.70)),0,mv,base)
        elif t in('Window','Door'): gr[t,g].append((e,mm))
        elif t=='BuildingInstallation':
            P=np.array(e); a=np.zeros(3)
            for u,w in zip(P,np.roll(P,-1,0)): a+=np.cross(u-P[0],w-P[0])
            if np.linalg.norm(a)/2>.45: cara(e,h,color(c or (.62,.62,.64)),0,mv,base)
    for (t,g),q in gr.items():
        pts=[p for e,_ in q for p in e]
        ms=[TEX.get(x) if isinstance(x,str) else x for _,x in q]; mc=collections.Counter(tuple(x) for x in ms if x).most_common(1); marco=mc[0][0] if mc else (.95,.95,.94)
        if marco==(.39,.58,.93): marco=(.95,.95,.94)
        if t=='Window': rect(pts,color(marco),0,.06,mv,base,cen); rect(pts,color((.16,.30,.45)),.11,.10,mv,base,cen)
        else: rect(pts,color(marco if min(marco)<.9 else (.42,.27,.18)),0,.06,mv,base,cen)
print('TUM vértices',len(V),'triángulos',len(I)//3,'colores',len(COL)); A=np.array([[round(x*20),round(y*20),round(z*20),c] for x,y,z,c in V]); print(A.min(0),A.max(0))
bv=A.astype('<i2').tobytes(); bi=np.array(I,dtype='<u4' if len(V)>65535 else '<u2').tobytes()
# trozos del plano que no son edificios: río y parques, a mano
ly=json.load(open('layout2.json')); ly[0][2]=dict(salida=1,ancho=6,calle=1,cps=CP)
json.dump(dict(casas=OUT,tum=dict(v=base64.b64encode(bv).decode(),i=base64.b64encode(bi).decode(),n=len(V),g=len(V)>65535,c=COL)),open('ciudad.json','w'),separators=(',',':')); json.dump(ly,open('layout3.json','w'))
import os; print('KB',os.path.getsize('ciudad.json')//1024,'casas',len(OUT),'paredes a la vista',sum(bin(o['v']).count('1') for o in OUT))
