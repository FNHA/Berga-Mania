# junta todo y lo escribe para el juego: src/ciudad-datos.js
import json,sys,pickle,base64,random,re
import numpy as np
from math import *
from PIL import Image
from shapely.geometry import Point,Polygon,LineString
sys.path[:0]=['/home/claude/ing/v2','/home/claude/ing']; import eje,calles as C,detalles as D
from eje import mundo,sd,LINEA,ancho,L
E0,N0=500.,350.
G=lambda x,y:(x-E0,-(y-N0))    # al plano del juego: x al este, z al sur
b64=lambda a,t='<i2':base64.b64encode(np.asarray(a,dtype=t).tobytes()).decode()
def i16(L):
    a=np.round(np.asarray(L,float)); assert np.abs(a).max()<32767,np.abs(a).max(); return b64(a)
O={}
# franjas del suelo (d a la izquierda)
R=pickle.load(open('/home/claude/ing/v2/franjas.pkl','rb')); CALZ={C.ASF,C.ASF2}; LADO={C.ACERA,C.LOSA,C.CLARO,C.CESPED,C.TIERRA,C.PATIO,C.LOSAL,C.ADOQ2,C.BLOQUE}
def bordillos(r): # entre la calzada y lo demás, una piedra de 15 cm
    c=list(r['c']); d=np.array(r['d']); q=0
    while q<len(c)-1:
        a,b=c[q],c[q+1]
        if a in LADO and b in CALZ and a not in(C.ADOQ2,): x=d[:,q+1]; n=np.minimum(x+.16,d[:,q]-.01); d=np.insert(d,q+1,n,1); c.insert(q+1,C.BORD); q+=2; continue
        if a in CALZ and b in LADO and b not in(C.ADOQ2,): x=d[:,q+1]; n=np.maximum(x-.16,d[:,q+2]+.01); d=np.insert(d,q+2,n,1); c.insert(q+1,C.BORD); q+=2; continue
        q+=1
    return c,d
f=[len(R)]
for r in R:
    c,d=bordillos(r); f+=[len(c),len(r['s']),*c]
    for s,q in zip(r['s'],d): f+=[s*10,*(q*100)]
O['franjas']=i16(f)
O['marcas']=[[[round(x*100) if j else round(x*10) for p in m['p'] for j,x in enumerate(p)],round(m['a']*100),round(m['t']*100),round(m['h']*100)] for m in C.M]
O['flechas']=[[s,d,k,t] for s,d,k,t in C.FL]; O['bus']=C.BUS; O['bici']=C.BICI
O['bloques']=[D.BLOQ[1],D.BLOQ[-1]]
# casas
T=pickle.load(open('/home/claude/ing/v2/casas.pkl','rb')); FUERA={'223646813','330684623','219042875','52508269'}; pal=[]; 
def col(h):
    h=h.lower(); 
    if h not in pal: pal.append(h)
    return pal.index(h)
EST='k v o p m b h r l c x q g n z'.split(); BAJ='- E A P G T H k'.split(); FOR='P 2 4 M E C D auto'.split(); casas=[]; nom={}; k=0
T=[t for t in T if t['id'].split('#')[0] not in FUERA and (t['d']<130 or t['A']>400 and t['d']<200)]; T.sort(key=lambda t:t['s'])
for t in T:
    m=np.mean(t['P'],0)
    if t['V'] and max(hypot(x-m[0],y-m[1]) for x,y,z in t['V'])>150 or max(hypot(x-m[0],y-m[1]) for x,y in t['P'])>300: print('fuera',t['id'],round(t['s']),round(t['A'])); continue
    ox,oz=G(*np.mean(t['P'],0)); ox,oz=round(ox,1),round(oz,1); lejos=t['d']>55
    q=lambda p:[ (G(*p)[0]-ox)*100,(G(*p)[1]-oz)*100 ]
    V=t['V']; n=len(t['P']); ha={i:(M,z) for i,M,z in t['HA']}; same=len(t['PE'])==n if t['PE'] else False
    g=t['g']; g=-1 if g is None else g
    casas+=[ox*10,oz*10,n,t['h']*100,t['n'],col(t['c']),col(t['bc']) if t['bc'] else -1,EST.index(t['e']),BAJ.index(t['b'] if t['b'] in BAJ else '-'),FOR.index(t['r']),col(t['t']),len(V),len(t['C']),g,(1 if lejos else 0)+(2 if t['viejo'] else 0)+(4 if t['mir'] else 0),min(3200,t['d']*10)]
    for i,p in enumerate(t['P']):
        casas+=[*q(p),t['E'][i]]
        if same and i in ha: M,z=ha[i]; casas+=[*q(M),z*100]
        else: casas+=[0,0,0]
    for x,y,z in V: casas+=[*q((x,y)),z*100]
    for c,i in t['C']: casas+=[len(c),i,*c]
    nom[t['id']]=k; k+=1
O['casas']=i16([k,*casas]); O['pal']=pal; print('casas',len(T),'colores',len(pal),'enteros',len(casas)); O['ids']={k:nom[k] for k in nom if not re.match(r'^\d',k) or k in('palacio','52508268','52508289','52513441','168959395','52566669','29354956','168960237','184065642','43543938','43543937')}
# árboles: los de cerca y, de la otra orilla del río, los que se ven desde la Schloßlände
OTRA=LineString(D.SUR[:9]).buffer(75).difference(Polygon(D.SUR[:9]+[(760,800),(1400,800)]).buffer(0)) if 0 else LineString(D.SUR[:9]).buffer(75,single_sided=False)
A=[a for a in pickle.load(open('/home/claude/ing/v2/arboles.pkl','rb')) if LINEA.distance(Point(a[0],a[1]))<150 or a[2]>2.2 and OTRA.contains(Point(a[0],a[1]))]; 
random.seed(21); _s=LineString(D.SUR[:9]); _q=12.
while _q<_s.length-20: # la otra orilla no sale en la foto: hilera y corros de árboles a ojo, como en el parque que hay allí
    p=_s.interpolate(_q); o=_s.interpolate(_q+1); ux,uy=o.x-p.x,o.y-p.y; z=random.choice((9,14,22,34,48)); x,y=p.x-uy*z,p.y+ux*z
    if hypot(ux,uy)>0 and OTRA.contains(Point(x,y)) and not any(hypot(x-b[0],y-b[1])<6 for b in A): A.append([x,y,random.uniform(2.6,4.6),'orilla'])
    _q+=random.uniform(4,15)
A=sorted(A,key=lambda a:LINEA.project(Point(a[0],a[1]))); a=[]
FOSO=Polygon([(672,206),(691,206),(700,182),(705,160),(711,143),(717,136),(692,136),(686,150),(674,165),(667,190)])   # el foso del castillo: ahí la vegetación es baja y no tapa la vista (vistas de la calle)
for x,y,r,de in A:
    if FOSO.contains(Point(x,y)): r=min(r,1.3)
    if hypot(x-1151,y-607)<19 and r>1.6: r=1.35+(r-1.6)*.32   # junto a Casa Primos las copas son más pequeñas que lo que parece desde el aire (fotos de la calle)
    u,v=G(x,y); a+=[u*10,v*10,r*100]
O['arboles']=i16(a); print('árboles',len(A))
P=lambda s,d:[round(v,2) for v in G(*[float(q) for q in mundo(s,d)])]
def linea(p,paso=2.5): # una línea de (s,d,…) pasada al plano, siguiendo la curva de la calle
    o=[]
    for a,b in zip(p,p[1:]):
        n=max(1,ceil(abs(b[0]-a[0])/paso)); o+=[[*P(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n),*[round(u+(w-u)*i/n,2) for u,w in zip(a[2:],b[2:])]] for i in range(n)]
    o.append([*P(p[-1][0],p[-1][1]),*p[-1][2:]]); return o
O['setos']=[[linea([(a,d),(b,d)]),h,g] for a,b,d,h,g in D.SETOS]; O['muros']=[[linea(p),t,c,g] for p,t,c,g in D.MUROS]+[[[[*[round(v,2) for v in G(x,y)],h] for x,y,h in p],t,c,g] for p,t,c,g in D.MUROSXY]; O['tinte']=json.load(open('/home/claude/ing/v2/tinte.json')); O['verjas']=[[linea(p),h,c,t] for p,h,c,t in D.VERJAS]
def rumbo(s): x,y,c,n=eje.base(s); return atan2(float(c),-float(n))   # giro alrededor de y para mirar hacia la marcha (x, z del juego)
random.seed(11); O['coches']=[[*P(s,d),round(rumbo(s)+radians(g)+(pi if random.random()<.45 else 0),3),random.randrange(9)] for s,d,g in D.COCHES if abs(d)>float(ancho(s))+1.0]
O['farolas']=[[*P(s,d),round(rumbo(s),3),t,1 if d>0 else -1] for s,d,t in D.FAROLAS]; O['semaforos']=[[*P(s,d),round(rumbo(s),3),k] for s,d,k in D.SEMAFOROS]; O['rotulos']=[[*P(s,k*(float(ancho(s))+.75)),round(rumbo(s),3),n] for s,n,k in D.ROTULOS]
# torres: (x, y, lado, giro, alto, tejado, alto del tejado, pared, color del tejado, detalle)
TOR=[(234.4,-152.5,3.1,0,12.6,'esquina',3,'#e6cf9a','#4a5254',''),(678.0,118.6,13.2,-.53,30,'corte',12.6,'#f5f2ea','#a4573c','castillo'),(649.2,121.5,7.4,.02,24,'aguja',13.5,'#f5f2ea','#a4573c','castillo'),(637,171,8,.25,21,'aguja',12.5,'#f5f2ea','#a4573c','castillo'),(663,176.3,12.4,.25,20,'aguja',10,'#f5f2ea','#9c5338',''),(655.5,191.8,6.6,.3,13,'redonda',4,'#f5f2ea','#a4573c',''),(563.5,203,6.8,.3,9,'redonda',5,'#f3efe4','#a4573c',''),
 (175.1,-2.4,7.8,-.12,40,'pfeif',22,'#efe9dc','#7fa596',''),(200,22,7,.1,34,'aguja',27,'#e8c9b4','#6f9a8a',''),(173.2,141,6.2,.17,20.5,'linterna',9,'#e8b53c','#7a8f88',''),(-138,-199,8.8,-.62,19.5,'escalones',7,'#f2f1ec','#a35c42','arco'),(-211.6,-119.2,11,-.52,11.5,'campana',7.5,'#efd596','#74463a','')]
O['torres']=[[*[round(v,2) for v in G(x,y)],l,round(-a,3),h,t,ht,c,ct,ex] for x,y,l,a,h,t,ht,c,ct,ex in TOR]
O['tren']=[[*G(*[float(v) for v in mundo(s,d)])] for s,d in ((777.8,60),(777.8,-60),(784,60),(784,-60),(791,60),(791,-60))]
O['fuentes']=[[*G(202,-59),0],[*G(538.5,162),1]]
O['rio']=[[ [round(v,1) for v in G(*p)] for p in D.NORTE],[ [round(v,1) for v in G(*p)] for p in D.SUR]]
im=Image.open('/home/claude/ing/v2/foto.png'); X0,Y1,F=-516,1112,.75; O['foto']=[*G(X0,Y1),*G(X0+im.width*F,Y1-im.height*F)]
im.save('/tmp/foto.webp',quality=55,method=6); O['fotoB']=base64.b64encode(open('/tmp/foto.webp','rb').read()).decode()
s='window.CIUDAD='+json.dumps(O,ensure_ascii=False,separators=(',',':'))+';'; open('/home/claude/gasolina/src/ciudad-datos.js','w').write(s)
import gzip; print('archivo',len(s)//1024,'KB; comprimido',len(gzip.compress(s.encode()))//1024,'KB',{k:len(json.dumps(v))//1024 for k,v in O.items()})
