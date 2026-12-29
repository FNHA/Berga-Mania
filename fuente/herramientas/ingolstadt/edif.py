import cv2,numpy as np,json
from geo import *
from ruta import P
from shapely.geometry import Polygon,LineString,Point
from shapely.ops import unary_union
L=LineString(P); out=[]
VENT={'A':(280,45,1494,788),'B':(280,45,1494,772),'C':(280,45,1494,772),'D':(280,45,1494,772),'E':(280,45,1494,772)}
for k in 'CBAED':
    b=cv2.imread(f'mask{k}.png',0); b=(b>0).astype(np.uint8); im=cv2.cvtColor(cv2.imread(k+'.jpg'),cv2.COLOR_BGR2RGB).astype(int)
    # iglesias: tono más oscuro
    ig=(np.abs(im-np.array([198,184,172])).max(2)<6).astype(np.uint8); ig=cv2.morphologyEx(ig,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    x0,y0,x1,y1=VENT[k]
    for ma,tipo in ((b,'casa'),(ig,'iglesia')):
        n,lab,st,_=cv2.connectedComponentsWithStats(ma,connectivity=4)
        for i in range(1,n):
            x,y,w,h,a=st[i]
            if a<(90 if tipo=='casa' else 1500) : continue
            c=np.zeros((h+24,w+24),np.uint8); c[12:-12,12:-12]=(lab[y:y+h,x:x+w]==i)*255
            c=cv2.morphologyEx(c,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15)))
            oc=np.zeros_like(c); 
            yy0,xx0=max(0,y-12),max(0,x-12); sub=lab[yy0:y+h+12,xx0:x+w+12]; o=((sub>0)&(sub!=i)&(np.isin(sub,np.where(st[:,4]>60)[0]))).astype(np.uint8)
            oy,ox=yy0-(y-12),xx0-(x-12); oc[oy:oy+o.shape[0],ox:ox+o.shape[1]]=o*255; c[cv2.dilate(oc,np.ones((3,3),np.uint8))>0]=0
            cs,_=cv2.findContours(c,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
            if not cs: continue
            q=max(cs,key=cv2.contourArea)
            if cv2.contourArea(q)<90: continue
            q=cv2.approxPolyDP(q,1.6,True)[:,0,:]+np.array([x-12,y-12])
            if len(q)<3: continue
            borde=(q[:,0].min()<=x0+1 or q[:,0].max()>=x1-1 or q[:,1].min()<=y0+1 or q[:,1].max()>=y1-1)
            pol=Polygon([m(k,float(u)+.5,float(v)+.5) for u,v in q]).buffer(.35,join_style=2)
            if not pol.is_valid: pol=pol.buffer(0)
            if pol.is_empty or pol.geom_type!='Polygon': continue
            out.append((k,tipo,borde,pol))
# de los repetidos entre imágenes, se queda el que no esté cortado
res=[]
for r in sorted(out,key=lambda r:(r[2],-r[3].area)):
    if any(r[3].intersection(q[3]).area>.3*min(r[3].area,q[3].area) for q in res if q[3].distance(r[3])<.1): continue
    res.append(r)
res=[r for r in res if r[3].distance(L)<95]
json.dump([dict(tipo=t,corte=bool(c),p=[[round(x,2),round(y,2)] for x,y in p.simplify(.35).exterior.coords[:-1]]) for k,t,c,p in res],open('casas.json','w'))
print(len(res), sum(r[1]=='iglesia' for r in res))
