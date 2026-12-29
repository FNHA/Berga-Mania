# Último paso, después de exporta2.py: nada metido en la pista ni cruzando la valla.
# Usa pista.json (el trazado del juego: [x, z, medio ancho, s] por punto) y reescribe src/ciudad-datos.js
import json,base64,sys,numpy as np
from math import *
from shapely.geometry import Point,Polygon,LineString
from shapely.ops import unary_union
from shapely import make_valid
AQUI=__file__.rsplit('/',1)[0]
RUTA=sys.argv[1] if len(sys.argv)>1 else '/home/claude/gasolina/src/ciudad-datos.js'
s=open(RUTA).read(); D=json.loads(s[s.index('=')+1:].rstrip(';\n'))
P=np.array(json.load(open(AQUI+'/pista.json'))['pts']); X,Z,W,S=P.T
def fuera(x,z):   # metros que sobran entre el punto y el borde de la pista (la valla va a 0,25)
    d=np.hypot(X-x,Z-z)-W; return float(d.min())
def alejar(x,z):
    i=int((np.hypot(X-x,Z-z)-W).argmin()); dx,dz=x-X[i],z-Z[i]; n=hypot(dx,dz) or 1; return dx/n,dz/n
a=np.frombuffer(base64.b64decode(D['casas']),'<i2').astype(float); p=1; H=[]
for q in range(int(a[0])):
    ox,oz,n=a[p:p+3]; nv,nf=int(a[p+11]),int(a[p+12]); n=int(n); p+=16
    H.append(make_valid(Polygon([(ox/10+a[p+6*i]/100,oz/10+a[p+6*i+1]/100) for i in range(n)]))); p+=6*n+3*nv
    for i in range(nf): p+=2+int(a[p])
# coches: se apartan hacia fuera lo justo; si no caben sin meterse en una casa o en otro coche, fuera
MARGEN=.55
def huella(x,z,an,i):
    dx,dz=sin(an),cos(an); v=(i*7%5)/5; hw=.90*(.98+v*.05); hl=2.12*(.93+v*.15)
    return [(x+dx*u*hl+dz*w*hw,z+dz*u*hl-dx*w*hw) for u,w in ((1,1),(1,0),(1,-1),(0,-1),(-1,-1),(-1,0),(-1,1),(0,1))]
puestos=[]; C=[]; movidos=quitados=0
for i0,(x,z,an,k) in enumerate(D['coches']):
    i=len(C)   # el tamaño de cada coche depende de su número en la lista
    for paso in np.arange(0,1.55,.05):
        ux,uz=alejar(x,z); nx,nz=round(float(x+ux*paso),2),round(float(z+uz*paso),2); h=huella(nx,nz,an,i)
        if min(fuera(*q) for q in h)>=MARGEN: break
    else: quitados+=1; continue
    g=Polygon(h)
    if paso and (any(g.intersection(c).area>.25 for c in H if g.intersects(c)) or any(g.intersection(o).area>.2 for o in puestos)): quitados+=1; continue
    movidos+=paso>0; puestos.append(g); C.append([nx,nz,an,k])
D['coches']=C; print('coches',len(C),'apartados',movidos,'quitados',quitados)
# setos, muros y verjas: se cortan donde pisan la pista
def corta(lista,nombre):
    out=[]; n=0
    for e in lista:
        L=e[0]; fino=[]
        for u,v in zip(L,L[1:]):
            m=max(1,ceil(hypot(v[0]-u[0],v[1]-u[1])/.5))
            fino+=[([round(u[j]+(v[j]-u[j])*t/m,2) for j in range(len(u))],t==0) for t in range(m)]
        fino.append((L[-1],True))
        if all(fuera(q[0],q[1])>=.45 for q,_ in fino): out.append(e); continue
        n+=1; tramo=[]
        for q,orig in fino+[(None,False)]:
            if q is not None and fuera(q[0],q[1])>=.45: tramo.append((q,orig))
            else:
                if len(tramo)>1: out.append([[t for j,(t,o) in enumerate(tramo) if o or j in(0,len(tramo)-1)],*e[1:]])
                tramo=[]
    print(nombre,'cortados',n); return out
for k in ('setos','muros','verjas'): D[k]=corta(D[k],k)
n=0
for q in D['semaforos']+D['farolas']:
    if fuera(q[0],q[1])<.45:
        ux,uz=alejar(q[0],q[1]); d=.45-fuera(q[0],q[1]); q[0]=round(float(q[0]+ux*d),2); q[1]=round(float(q[1]+uz*d),2); n+=1
print('semáforos y farolas apartados',n)
open(RUTA,'w').write('window.CIUDAD='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';')
