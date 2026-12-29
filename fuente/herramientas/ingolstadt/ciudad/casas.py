# casas: planta, tejado de verdad (cumbreras y limas por esqueleto recto), fachadas a la calle y medianeras
import json,sys,pickle,random
import numpy as np
from math import *
from shapely.geometry import Polygon,LineString,Point,MultiPolygon,box
from shapely.ops import unary_union,polygonize,split
from shapely import make_valid
from shapely.strtree import STRtree
import shapely
sys.path[:0]=['/home/claude/ing/v2','/home/claude/ing']; import eje,fichas
from eje import LINEA,sd,mundo,ancho
from compas_cgal.straight_skeleton_2 import interior_straight_skeleton
FOTO={q['id']:q for q in json.load(open('/home/claude/ing/casas2.json'))}; VIS={k['id'] if isinstance(k,dict) else k[0] for k in json.load(open('/home/claude/ing/visibles.json'))}
ALA=.42
def limpia(g,tol=.3):
    g=make_valid(g.simplify(tol)); 
    if g.geom_type!='Polygon': g=max([q for q in g.geoms if q.geom_type=='Polygon'],key=lambda q:q.area)
    P=list(g.exterior.coords)[:-1]
    if not g.exterior.is_ccw: P=P[::-1]
    ch=True
    while ch and len(P)>4: # fuera los vértices casi en línea
        ch=False
        for i in range(len(P)):
            a,b,c=P[i-1],P[i],P[(i+1)%len(P)]; l=hypot(c[0]-a[0],c[1]-a[1]) or 1; h=abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))/l
            if h<.16 or hypot(b[0]-a[0],b[1]-a[1])<.35: del P[i]; ch=True; break
    return Polygon(P)
def esqueleto(g):
    """caras del tejado: por cada lado de la planta, el polígono de su faldón"""
    P=list(g.exterior.coords)[:-1]
    pts,idx,ed,ty=interior_straight_skeleton([(x,y,0) for x,y in P],as_graph=False)
    pts=np.asarray(pts)[:,:2]; idx=list(np.asarray(idx).ravel()); pos={int(i):tuple(pts[k]) for k,i in enumerate(idx)}; L=[]
    for a,b in np.asarray(ed):
        a,b=pos[int(a)],pos[int(b)]
        if dist(a,b)>1e-7: L.append(LineString([a,b]))
    F=list(polygonize(unary_union(L))); out=[]
    for i in range(len(P)):
        a,b=P[i],P[(i+1)%len(P)]; m=Point((a[0]+b[0])/2,(a[1]+b[1])/2); f=min(F,key=lambda f:f.distance(m)); out.append(f)
    return P,out
def altura(p,a,b): l=dist(a,b); return ((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]))/l
SOL=np.array([sin(radians(167))*cos(radians(55)),cos(radians(167))*cos(radians(55)),sin(radians(55))])
from PIL import Image,ImageDraw
Image.MAX_IMAGE_PIXELS=None
MO=np.asarray(Image.open('/home/claude/ing/mosaico.png')).astype(np.float32).mean(-1); OS=np.load('/home/claude/ing/osc.npy'); S4=4; X0,Y1=-516,1112
def pix(poly):
    x0,y0,x1,y1=poly.bounds; i0,i1=int((x0-X0)*S4),int((x1-X0)*S4)+2; j0,j1=int((Y1-y1)*S4),int((Y1-y0)*S4)+2
    if i0<0 or j0<0 or i1>=MO.shape[1] or j1>=MO.shape[0]: return np.array([])
    im=Image.new('L',(i1-i0,j1-j0),0); ImageDraw.Draw(im).polygon([((x-X0)*S4-i0,(Y1-y)*S4-j0) for x,y in poly.exterior.coords],fill=1); m=(np.asarray(im)>0)&~OS[j0:j1,i0:i1]; return MO[j0:j1,i0:i1][m]
def luz(a,b,inc): # luz que recibe un faldón que sube desde el lado a-b (hacia dentro, a la izquierda)
    l=dist(a,b); nx,ny=(b[1]-a[1])/l,-(b[0]-a[0])/l; n=np.array([nx*sin(inc),ny*sin(inc),cos(inc)]); return .42+max(0,float(n@SOL))
def hastiales(P,F,inc,forma,ga,frente):
    """qué extremos son hastial (pared hasta la cumbrera) y cuáles faldón. Se mira en la foto si el extremo tiene su propia luz"""
    n=len(P); R=set(); LU=[pix(f.buffer(-.35)) if f.area>6 and not f.buffer(-.35).is_empty and f.buffer(-.35).geom_type=='Polygon' else np.array([]) for f in F]
    for i in range(n):
        a,b=P[i],P[(i+1)%n]; q=[p for p in list(F[i].exterior.coords)[:-1] if altura(p,a,b)>.05]
        if len(q)!=1 or dist(a,b)>(26 if forma in('2','E','C') and inc>.8 else 17): continue
        N=q[0]; t=((N[0]-a[0])*(b[0]-a[0])+(N[1]-a[1])*(b[1]-a[1]))/dist(a,b)**2
        if not .2<t<.8: continue
        # los dos lados vecinos han de ser casi perpendiculares
        c,d=P[i-1],P[(i+2)%n]; u=lambda p,q:((q[0]-p[0])/dist(p,q),(q[1]-p[1])/dist(p,q)); ab=u(a,b)
        if abs(sum(x*y for x,y in zip(ab,u(c,a))))>.6 or abs(sum(x*y for x,y in zip(ab,u(b,d))))>.6: continue
        if forma in('4','M','P'): continue
        if forma in('2','E','C','D'): R.add(i); continue
        # a falta de ficha: ¿la foto dice faldón?
        l,r=(i-1)%n,(i+1)%n; hip=False
        if len(LU[i])>14 and len(LU[l])>25 and len(LU[r])>25:
            mi,ml,mr=[float(np.median(LU[k])) for k in (i,l,r)]; fl,fr,fi=luz(P[l],P[(l+1)%n],inc),luz(P[r],P[(r+1)%n],inc),luz(a,b,inc); esc=(ml+mr)/(fl+fr); pre=esc*fi; med=(ml+mr)/2
            hip=abs(mi-pre)+6<abs(mi-med) and abs(pre-med)>14
        if not hip: R.add(i)
    return R
def tejado(g,h,inc,forma,ga=0,frente=None):
    """devuelve vértices (x,y,z), caras y lados que suben hasta la cumbrera [(lado, punto alto)]"""
    e=g.buffer(ALA,join_style='mitre',mitre_limit=2.2); 
    if e.geom_type!='Polygon' or e.interiors: e=Polygon(e.exterior) if e.geom_type=='Polygon' else g
    e=limpia(e,.05) if len(e.exterior.coords)>len(g.exterior.coords)+1 else Polygon(list(e.exterior.coords) if e.exterior.is_ccw else list(e.exterior.coords)[::-1]); P,F=esqueleto(e); n=len(P); T=tan(inc); G=hastiales(P,F,inc,forma,ga,frente); mueve={}; HA=[]
    for i in G:
        a,b=P[i],P[(i+1)%n]; N=[p for p in list(F[i].exterior.coords)[:-1] if altura(p,a,b)>.05][0]
        # la cumbrera sigue en línea hasta la pared: el otro extremo es el vecino de N que no es a ni b
        l,r=(i-1)%n,(i+1)%n; La,Lb=(P[l],P[(l+1)%n]),(P[r],P[(r+1)%n]); da=((La[1][0]-La[0][0])/dist(*La),(La[1][1]-La[0][1])/dist(*La)); db=((Lb[1][0]-Lb[0][0])/dist(*Lb),(Lb[1][1]-Lb[0][1])/dist(*Lb)); dx,dy=da[0]-db[0],da[1]-db[1]; m=hypot(dx,dy) or 1; dx,dy=dx/m,dy/m # hacia el lado i
        ex,ey=b[0]-a[0],b[1]-a[1]; den=dx*ey-dy*ex
        if abs(den)<1e-6: continue
        t=((a[0]-N[0])*ey-(a[1]-N[1])*ex)/den; M=(N[0]+dx*t,N[1]+dy*t); k=((M[0]-a[0])*ex+(M[1]-a[1])*ey)/(ex*ex+ey*ey)
        if t<0 or t>14 or not .12<k<.88: continue
        mueve[i]=(N,M)
    cl=lambda p:(round(p[0],3),round(p[1],3)); V=[]; Id={}; C=[]; zc={}
    # altura de cada vértice interior: por su distancia al lado de su faldón
    for i in range(n):
        for p in list(F[i].exterior.coords)[:-1]:
            z=max(0,altura(p,P[i],P[(i+1)%n])); zc[cl(p)]=max(zc.get(cl(p),0),z)
    def perfil(d): # con mansarda, primero muy empinado y luego tendido
        if forma=='M': return min(d,1.25)*2.15+max(0,d-1.25)*.5
        return d*T
    for i in mueve: N,M=mueve[i]; zc[cl(M)]=zc[cl(N)]
    z0=h-perfil(ALA)
    def vid(p,z): k=(cl(p),round(z,2)); 
    def ver(p):
        k=cl(p); 
        if k not in Id: Id[k]=len(V); V.append((p[0],p[1],z0+perfil(zc[k])))
        return Id[k]
    for i in range(n):
        if i in mueve: continue
        q=list(F[i].exterior.coords)[:-1]; a,b=P[i],P[(i+1)%n]
        if not F[i].exterior.is_ccw: q=q[::-1]
        o=min(range(len(q)),key=lambda k:dist(q[k],a)); q=q[o:]+q[:o]
        for j in mueve: 
            N,M=mueve[j]
            if j in((i-1)%n,(i+1)%n): q=[M if dist(p,N)<1e-3 else p for p in q]
            else: # caras que tocan ese punto sin ser vecinas del hastial
                q=[p for p in q]
        if forma=='M':
            bajo=[]; alto=[]
            m=len(q)
            for k in range(m):
                p,r=q[k],q[(k+1)%m]; dp,dr=zc[cl(p)],zc[cl(r)]
                (bajo if dp<=1.25+1e-6 else alto).append(p); 
                if abs(dp-1.25)<1e-6: alto.append(p)
                if (dp-1.25)*(dr-1.25)<-1e-9: t=(1.25-dp)/(dr-dp); x=(p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t); zc[cl(x)]=1.25; bajo.append(x); alto.append(x)
            for z in (bajo,alto):
                if len(z)>2: C.append(([ver(p) for p in z],i))
        else: C.append(([ver(p) for p in q],i))
    return V,C,[(i,mueve[i][1],z0+perfil(zc[cl(mueve[i][1])])) for i in mueve],P
MUY=[] # partes añadidas a mano: casas que el mapa abierto une o no tiene
def aparte(T):
    X=lambda i:next(q for q in T if q['id'].split('#')[0]==i)
    # Spitalstraße 2 y el edificio gris de al lado vienen unidos
    q=X('179136746'); a,b=mundo(2335.5,-3),mundo(2335.5,40); C=[g for g in split(q['g'],LineString([a,b])).geoms]; C.sort(key=lambda g:LINEA.project(g.centroid)); print('Spitalstraße',[round(g.area) for g in C])
    T.remove(q); T.append({**q,'id':'spital2','g':C[0]}); T.append({**q,'id':'spital4','g':C[-1]})
    fichas.H['spital2']=dict(n=3,h=10.6,c='#e6cf9a',e='q',b='E',r='M',t='#3f4346',g=5); fichas.H['spital4']=dict(n=3,h=10.8,c='#d9d8d3',e='m',b='-',r='2',t='#8b8e90',g=0,inc=34)
    # el hotel de la Roßmühlstraße, que no está en el mapa abierto: planta de la foto aérea
    for k,(p,f) in enumerate([([(712.8,206.3),(745.3,121.3),(768.3,128.3),(766.8,137.3),(810.5,154),(805.4,172.7),(753.4,154.4),(733,209)],dict(n=1,h=5.3,c='#d9caae',e='h',b='H',r='P',t='#cdbfa4')),([(723.1,199.4),(745.9,134.7),(810.7,157.5),(805.4,172.7),(753.4,154.4),(735.7,203.9)],dict(n=6,h=18.6,c='#dccdb2',e='h',b='-',r='4',t='#6a4f44',inc=30,g=18))]): g=Polygon(p); g=g if g.exterior.is_ccw else Polygon(p[::-1]); T.append(dict(id='hotel%d'%k,t='building',g=g,mov=0,cort=0,s=1230,dist=9)); fichas.H['hotel%d'%k]=f
    # el castillo: el gran palacio de cumbrera alta; las torres van aparte
    q=X('29354864'); q['g']=Polygon([(638.9,166.5),(648.8,125.4),(672.1,127.8),(661.7,168.7)]); q['id']='palacio'; fichas.H['palacio']=dict(n=3,h=17,c='#f5f2ea',e='c',b='-',r='2',t='#93503a',inc=50)
    # Casa Murcia y Casa Primos: planta del catastro
    q=X('52572655'); q['g']=Polygon([(262.8,191.3),(265.9,169.9),(278.4,170.8),(279.8,176.1),(274.9,193.1)]); q['id']='murcia'; T.append({**q,'id':'murcia2','g':Polygon([(258.3,190.8),(261.6,169.5),(265.9,169.9),(262.8,191.3)])}); fichas.H['murcia']=dict(n=4,h=12,c='#f0dcae',e='v',b='E',r='2',t='#bb6a47',g=3); fichas.H['murcia2']=dict(n=4,h=11.4,c='#e9e4d6',e='v',b='P',r='2',t='#a85c42')
    q=X('43706877'); q['g']=Polygon([(1150.5,615.4),(1143.5,603.7),(1152.2,598.5),(1159.3,610.0)]); q['id']='primos'; fichas.H['primos']=dict(n=2,h=6.1,c='#dcd4c3',e='z',b='-',r='4',t='#9a6a55',inc=42)
    # El Castillo (Wagnerwirtsgasse 14 y 12)
    q=X('188584162'); g=make_valid(Polygon([(52.0,-262.3),(47.6,-272.6),(36.8,-299.9),(46.3,-305),(49.1,-290.4),(58.1,-269.4),(63.0,-266.9)])); q['g']=g if g.geom_type=='Polygon' else max(g.geoms,key=lambda z:z.area); q['id']='castillo'; fichas.H['castillo']=dict(n=4,h=11.2,c='#f5f4ef',e='m',b='P',r='P')
    return T
def todas():
    T=[q for q in pickle.load(open('/home/claude/ing/v2/plantas.pkl','rb'))]; T=aparte(T); PAS=pickle.load(open('/home/claude/ing/v2/pasillo.pkl','rb')); random.seed(5)
    for q in T: 
        if q['g'].intersects(PAS): g=q['g'].difference(PAS.buffer(.05)); q['g']=g if g.geom_type=='Polygon' else max(g.geoms,key=lambda z:z.area)
        q['g']=limpia(q['g'],.22); q['dist']=q['g'].distance(LINEA)
    G=[q['g'] for q in T]; tr=STRtree(G); out=[]
    vj=lambda x,y:x<640 and not(y>330)   # casco viejo
    for q in T:
        g=q['g']; i=q['id']; f=fichas.H.get(i) or fichas.H.get(i.split('#')[0]) or {}; fo=FOTO.get(i,{}); x,y=g.centroid.x,g.centroid.y; A=g.area; viejo=x<610 and y<335
        if g.area<9 or len(g.exterior.coords)<4: continue
        rojo=fo.get('rojo'); al=fo.get('h') or {}; rgb=fo.get('rgb'); med=al.get('h'); 
        hm=None
        if med and al.get('n',0)>=7: hm=med[1]*1.13+.9
        n=f.get('n')
        if n is None:
            n=max(1,min(5,round((hm-.5)/3.0))) if hm else (3 if viejo and A>75 else 2 if A>55 else 1)
            if A<34: n=1
            if viejo and A>110: n=max(n,2)
        h=f.get('h') or (n*2.98+(.9 if viejo else .5))
        plano=rojo is not None and rojo<.2 and fo.get('kv',0)<26 and fo.get('ku',0)<26
        forma=f.get('r') or ('P' if plano or (rgb is None and A>900) or A<22 else 'auto')
        col=f.get('t')
        if not col:
            if rgb and forma!='P':
                r_,g_,b_=rgb; m=(r_+g_+b_)/3; k=1.0 if m>95 else 95/m
                if rojo and rojo>.35: col=random.choice(fichas.TEJAS) if not rgb else '#%02x%02x%02x'%tuple(int(max(0,min(255,v))) for v in (r_*k*1.16+8,g_*k*.80,b_*k*.62))
                else: col='#%02x%02x%02x'%tuple(int(max(0,min(255,v*k*.9))) for v in rgb)
            else: col=random.choice(fichas.TEJAS) if forma!='P' else '#9a9994'
        inc=radians(f.get('inc') or (47 if viejo else 38)); wall=f.get('c') or random.choice(fichas.VIEJO if viejo else fichas.NUEVO if A>600 else fichas.BARRIO); est=f.get('e') or ('v' if viejo else 'm' if A>600 else 'b'); ba=f.get('b') or ('P' if A>40 else 'k'); 
        # el tejado no pasa de una altura razonable
        lado=sqrt(A); an=g.minimum_rotated_rectangle; r=list(an.exterior.coords); w=min(dist(r[0],r[1]),dist(r[1],r[2])); 
        tope=14.5 if f.get('inc',0)>=48 else 9.5
        if forma!='P' and w/2*tan(inc)>tope: inc=atan(tope/(w/2))
        V,C,HA,PE=[],[],[],None
        if forma!='P':
            try: V,C,HA,PE=tejado(g,h,inc,forma)
            except Exception as e: forma='P'
        P=list(g.exterior.coords)[:-1]; nl=len(P); E=[]
        for k in range(nl): # qué es cada pared
            a,b=P[k],P[(k+1)%nl]; l=dist(a,b); nx,ny=(b[1]-a[1])/l,-(b[0]-a[0])/l; tapa=0; cer=99
            for t in (.2,.5,.8):
                px,py=a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t
                for j in tr.query(Point(px,py).buffer(4)):
                    if G[j] is g or T[j]['id']==i or i[:5]=='hotel'==T[j]['id'][:5]: continue
                    hv=(fichas.H.get(T[j]['id'].split('#')[0]) or {}).get('h') or 8
                    if hv<h*.72 and l>5: continue   # el vecino es más bajo: la fachada asoma por encima
                    for d in (.35,.8,1.6,2.8):
                        if G[j].contains(Point(px+nx*d,py+ny*d)): cer=min(cer,d); break
            m=Point((a[0]+b[0])/2,(a[1]+b[1])/2); s=LINEA.project(m); u=LINEA.interpolate(s); vx,vy=u.x-m.x,u.y-m.y; dd=hypot(vx,vy) or 1; mira=(vx*nx+vy*ny)/dd
            ti=0 if cer<=.8 and l>.8 else 1 if cer<=2.8 or l<1.5 else 3 if mira>.5 and q['dist']<16 and dd<22 else 2
            if ti==0 and q['dist']<30: ti=1   # medianera: se ve por encima de una casa más baja
            E.append(ti)
        out.append(dict(id=i,P=P,h=h,n=n,c=wall,bc=f.get('bc'),e=est,b=ba,r=forma,t=col,V=V,C=C,HA=HA,PE=PE,E=E,g=f.get('g'),mir=f.get('mir',0),d=q['dist'],s=float(LINEA.project(g.centroid)),A=A,viejo=viejo,inc=inc))
    return out
if __name__=='__main__':
    O=todas(); pickle.dump(O,open('/home/claude/ing/v2/casas.pkl','wb')); import collections
    print(len(O),'tejados',collections.Counter(o['r'] for o in O),'hastiales',sum(len(o['HA']) for o in O),'caras',sum(len(o['C']) for o in O),'vértices',sum(len(o['V']) for o in O)); print('cerca <45',sum(o['d']<45 for o in O),'<90',sum(o['d']<90 for o in O)); print('sin ficha a <13 m:',[(o['id'],round(o['s'])) for o in O if o['d']<13 and o['id'].split('#')[0] not in fichas.H])
