# árboles de verdad: copas vistas en la foto aérea (sitio y tamaño), y relleno en los bosques donde no hay foto
import numpy as np,cv2,pickle,sys,json,random
from PIL import Image,ImageDraw
from math import *
from shapely.geometry import Polygon,Point
from shapely.ops import unary_union
from shapely import make_valid
import shapely
sys.path[:0]=['/home/claude/ing/v2','/home/claude/ing']; import eje
from eje import LINEA,sd,ancho,mundo
Image.MAX_IMAGE_PIXELS=None
S=4; X0,Y1=-516,1112
M=np.asarray(Image.open('/home/claude/ing/mosaico.png')); O=np.load('/home/claude/ing/osc.npy'); H,W=O.shape
T=pickle.load(open('/home/claude/ing/v2/plantas.pkl','rb')); PAS=pickle.load(open('/home/claude/ing/v2/pasillo.pkl','rb'))
R=M.astype(np.float32); lum=cv2.GaussianBlur(R.mean(-1),(0,0),1.6); r,g,b=[cv2.GaussianBlur(R[...,k],(0,0),1.6) for k in range(3)]
ver=(g>r+7)&(g>b+2)
nit=np.sqrt(np.maximum(0,cv2.blur(R[...,1]**2,(9,9))-cv2.blur(R[...,1],(9,9))**2))   # las copas tienen grano; el césped, no
copa=ver&((lum<96)|((nit>11)&(lum<112))); copa=cv2.morphologyEx(copa.astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5))); copa=cv2.morphologyEx(copa,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))
im=Image.new('L',(W,H),0); d=ImageDraw.Draw(im)
for q in T: d.polygon([((x-X0)*S,(Y1-y)*S) for x,y in q['g'].exterior.coords],fill=1)
casa=np.asarray(im)>0
dt=cv2.distanceTransform(copa,cv2.DIST_L2,5)/S; dt=cv2.GaussianBlur(dt,(0,0),2.2)
U=unary_union([q['g'] for q in T]); shapely.prepare(U); P2=PAS.buffer(.75); shapely.prepare(P2); shapely.prepare(PAS)
# máximos de la distancia al borde de la copa, de mayor a menor, sin amontonarse
k=np.ones((11,11),np.uint8); pk=(dt>=cv2.dilate(dt,k)-1e-4)&(dt>.85); jj,ii=np.nonzero(pk); o=np.argsort(-dt[jj,ii]); A=[]; rej={}
def cerca(x,y,rr,f=.62):
    c=6; cx,cy=int(x//c),int(y//c)
    for u in range(cx-2,cx+3):
        for v in range(cy-2,cy+3):
            for (a,b_,q) in rej.get((u,v),()):
                if hypot(a-x,b_-y)<(q+rr)*f: return True
    return False
def mete(x,y,rr,de):
    rej.setdefault((int(x//6),int(y//6)),[]).append((x,y,rr)); A.append([x,y,rr,de])
R0=170
sys.path[:0]=['/home/claude/ing/v2']; import detalles as DE; from shapely.geometry import LineString
OTRA=LineString(DE.SUR[:9]).buffer(95); shapely.prepare(OTRA); _v=lambda x,y,m=R0: LINEA.distance(Point(x,y))<=m or OTRA.contains(Point(x,y))
for q in o:
    x=(ii[q]+.5)/S+X0; y=Y1-(jj[q]+.5)/S; rr=min(6.2,float(dt[jj[q],ii[q]])*1.18+.35)
    if not _v(x,y) or cerca(x,y,rr): continue
    mete(x,y,rr,'foto')
# grandes manchas de copas: más árboles entre medias
resto=copa.copy()
for x,y,rr,_ in A: cv2.circle(resto,(int((x-X0)*S),int((Y1-y)*S)),int(rr*S*.95),0,-1)
random.seed(7); jj,ii=np.nonzero(cv2.erode(resto,np.ones((7,7),np.uint8))); idx=list(range(len(jj))); random.shuffle(idx)
for q in idx[:90000]:
    x=(ii[q]+.5)/S+X0; y=Y1-(jj[q]+.5)/S; rr=random.uniform(2.6,4.4)
    if _v(x,y) and not cerca(x,y,rr,.72): mete(x,y,rr,'mancha')
n=len(A)
# bosques sin foto
gris=(np.abs(M.astype(int)-M[...,:1]).max(-1)<2)
for q in json.load(open('/home/claude/ing/poli_tum.json')):
    if q['t'] not in('forest',) or 'p' not in q: continue
    p=make_valid(Polygon([(x-678000,y-5404000) for x,y in q['p']])); a,b_,c,e=p.bounds
    for _ in range(int(p.area/26)):
        x,y=random.uniform(a,c),random.uniform(b_,e)
        if not p.contains(Point(x,y)) or LINEA.distance(Point(x,y))>210: continue
        i,j=int((x-X0)*S),int((Y1-y)*S)
        if 0<=i<W and 0<=j<H and not gris[j,i]: continue
        rr=random.uniform(3,5)
        if not cerca(x,y,rr,.8): mete(x,y,rr,'bosque')
# fuera los que pisan casas o el circuito: el tronco nunca dentro; si la copa es de un árbol de acera, el tronco se arrima a la valla
B=[]
for x,y,rr,de in A:
    p=Point(x,y)
    if U.distance(p)<.5: continue
    if P2.contains(p):
        s,dd=sd(x,y); w=float(ancho(s)); e=w+.95-abs(dd)
        if e>1.7 or rr<1.2: B.append([x,y,rr,'QUITA',s,dd]) if False else None; continue
        dd=copysign(w+.95,dd); x,y=[float(v) for v in mundo(s,dd)]
        if U.distance(Point(x,y))<.4: continue
    B.append([x,y,rr,de])
print('copas',n,'bosque',len(A)-n,'quedan',len(B),'a menos de 14 m del borde',sum(PAS.distance(Point(q[0],q[1]))<14 for q in B),'menos de 40',sum(PAS.distance(Point(q[0],q[1]))<40 for q in B))
pickle.dump(B,open('/home/claude/ing/v2/arboles.pkl','wb'))
im=Image.fromarray(M).convert('RGB'); d=ImageDraw.Draw(im)
for x,y,rr,de in B: a,b_=(x-X0)*S,(Y1-y)*S; d.ellipse([a-rr*S,b_-rr*S,a+rr*S,b_+rr*S],outline=(255,255,0) if de=='foto' else (255,120,0),width=2)
Q=eje.Q; w=eje.W
for s in (1,-1): d.line([((x-X0)*S,(Y1-y)*S) for x,y in zip(*mundo(eje.SS[::4],s*ancho(eje.SS[::4])))],fill=(255,0,0),width=2)
def corta(n,x0,y0,x1,y1,k): im.crop([int(v) for v in((x0-X0)*S,(Y1-y1)*S,(x1-X0)*S,(Y1-y0)*S)]).resize((int((x1-x0)*k),int((y1-y0)*k)),Image.LANCZOS).save(n)
corta('/tmp/m/ar1.png',1040,180,1290,480,4); corta('/tmp/m/ar2.png',700,30,1130,240,3.6); corta('/tmp/m/ar3.png',1060,470,1300,850,3.4); corta('/tmp/m/ar4.png',280,120,720,320,3.5); corta('/tmp/m/ar5.png',-360,-300,280,-50,2.6)
