# suelo de alrededor a partir de la foto aérea oficial: sin sombras, sin coches ni tejados
import numpy as np,cv2,pickle,sys
from PIL import Image,ImageDraw
sys.path[:0]=['/home/claude/ing/v2','/home/claude/ing']; import eje
Image.MAX_IMAGE_PIXELS=None
S=4; X0,Y1=-516,1112; F=3   # 0,75 m por punto
M=np.asarray(Image.open('/home/claude/ing/mosaico.png')).astype(np.float32); O=np.load('/home/claude/ing/osc.npy'); V=np.load('/home/claude/ing/ver.npy')
h,w=M.shape[0]//F*F,M.shape[1]//F*F; M,O,V=M[:h,:w],O[:h,:w],V[:h,:w]
gris=(np.abs(M-M[...,:1]).max(-1)<2)&(np.abs(M[...,0]-np.median(M[-30:,:200,0]))<3)   # sin foto
print('sin foto',gris.mean())
im=Image.new('L',(w,h),0); g=ImageDraw.Draw(im); T=pickle.load(open('/home/claude/ing/v2/plantas.pkl','rb')); 
from via import casas
for i,t,p in casas():
    if t!='leisure' and len(p)>2: g.polygon([((x-X0)*S,(Y1-y)*S) for x,y in p],fill=1)
casa=cv2.dilate(np.asarray(im).copy(),np.ones((7,7),np.uint8))>0; som=cv2.dilate(O.astype(np.uint8),np.ones((5,5),np.uint8))>0
ok=~(casa|som|gris)
m=ok.astype(np.float32); den=m.reshape(h//F,F,w//F,F).mean((1,3)); num=(M*m[...,None]).reshape(h//F,F,w//F,F,3).mean((1,3)); C=num/np.maximum(den,1e-3)[...,None]; val=(den>.45).astype(np.float32)
# coches y rayas: mediana solo donde hay datos
B=np.where(val[...,None]>0,C,0).astype(np.uint8); med=np.stack([cv2.medianBlur(B[...,k],5) for k in range(3)],-1).astype(np.float32); vm=cv2.medianBlur(val.astype(np.uint8),5)>0; C=np.where((val>0)[...,None]&vm[...,None],med,C); 
# rellena los huecos con lo que hay alrededor (de lejos a cerca)
def rellena(C,v):
    P=[(C*v[...,None],v)]
    while min(P[-1][1].shape)>4:
        c,a=P[-1]; P.append((cv2.resize(c,(c.shape[1]//2,c.shape[0]//2),interpolation=cv2.INTER_AREA),cv2.resize(a,(a.shape[1]//2,a.shape[0]//2),interpolation=cv2.INTER_AREA)))
    c,a=P[-1]; r=c/np.maximum(a,1e-4)[...,None]
    for c,a in reversed(P[:-1]):
        r=cv2.resize(r,(a.shape[1],a.shape[0]),interpolation=cv2.INTER_LINEAR); q=np.clip(a*1.6,0,1)[...,None]; r=c/np.maximum(a,1e-4)[...,None]*q+r*(1-q)
    return r
def tope(C,v): # media general para donde no hay nada
    return (C*v[...,None]).sum((0,1))/max(1,v.sum())
def llena(C,v):
    g=tope(C,v); e=1e-5; return rellena(np.where(v[...,None]>0,C,g),np.maximum(v,e))
fv=(V&ok).astype(np.float32).reshape(h//F,F,w//F,F).mean((1,3))/np.maximum(den,1e-3); es=((C[...,1]>C[...,0]+3)&(C[...,1]>C[...,2]+3)&(fv>.16)).astype(np.float32)
DU=((C[...,2]>C[...,0]+6)&(C.mean(-1)<95)).astype(np.float32)   # restos de sombra o agua
val=val*(1-DU); vh=val*(1-es); vv=val*es; sat=C.max(-1)-C.min(-1); vh=vh*(sat<48)   # los colores chillones (toldos, contenedores) no son suelo
Hh=llena(C,vh); Gg=llena(C,vv); mez=llena(np.stack([es]*3,-1),val)[...,0]
# donde no hay foto manda el mapa: parques y riberas verdes; el casco viejo, pavimentado
hh,ww=es.shape; nd=gris.reshape(h//F,F,w//F,F).mean((1,3))>.5; im=Image.new('L',(ww,hh),1); g=ImageDraw.Draw(im); VI=[(640,335),(560,345),(470,430),(330,520),(0,560),(-330,420),(-420,100),(-330,-40),(-215,-165),(-100,-240),(0,-310),(40,-400),(150,-430),(330,-300),(430,-160),(560,20),(650,110)]
g.polygon([((x-X0)*S/F,(Y1-y)*S/F) for x,y in VI],fill=0); mez=np.where(nd,np.asarray(im).astype(np.float32),mez)
im=Image.new('L',(ww,hh),0); g=ImageDraw.Draw(im); import json
for q in json.load(open('/home/claude/ing/poli_tum.json')):
    if q['t'] in('forest','natural') and 'p' in q: g.polygon([((x-678000-X0)*S/F,(Y1-(y-5404000))*S/F) for x,y in q['p']],fill=1)
mez=np.maximum(mez,np.asarray(im)*(nd|(den<.2))*.9); mez=np.clip((cv2.GaussianBlur(mez,(0,0),.8)-.38)/.24,0,1)
L=Gg.mean(-1); G2=np.stack([.60*Gg[...,1]+.10*Gg[...,0],1.0*Gg[...,1],.40*Gg[...,1]+.08*Gg[...,2]],-1)*np.clip(1.28-.12*(L[...,None]/80),1,1.3)   # verdes de hierba, no azulados
lh=Hh.mean(-1,keepdims=True); H2=lh+(Hh-lh)*.9+np.array([5,1,-6])   # grises algo cálidos
R=H2*(1-mez[...,None])+G2*mez[...,None]; R=cv2.GaussianBlur(R,(0,0),.55)
# lejos del circuito, borroso: pesa menos y no se ve
hh,ww=R.shape[:2]; xs=X0+(np.arange(ww)+.5)*F/S; ys=Y1-(np.arange(hh)+.5)*F/S; Q=eje.Q[::8]; lej=np.full((hh,ww),1e9,np.float32)
for x,y in Q: lej=np.minimum(lej,(xs[None]-x)**2+(ys[:,None]-y)**2)
lej=np.sqrt(lej); k=np.clip((lej-110)/60,0,1)[...,None]; R=R*(1-k)+cv2.GaussianBlur(R,(0,0),9)*k
np.save('/home/claude/ing/v2/foto.npy',R.astype(np.uint8)); im=Image.fromarray(R.astype(np.uint8)); im.save('/home/claude/ing/v2/foto.png')
for q in (45,60): im.save(f'/tmp/m/foto{q}.webp',quality=q,method=6); import os; print(q,os.path.getsize(f'/tmp/m/foto{q}.webp')//1024,'KB',im.size)
im.crop((500,700,2560,1936)).resize((1648,988),Image.LANCZOS).save('/tmp/m/foto2.jpg',quality=88); im.resize((im.width*2//3,im.height*2//3),Image.LANCZOS).save('/tmp/m/foto.jpg',quality=85)
