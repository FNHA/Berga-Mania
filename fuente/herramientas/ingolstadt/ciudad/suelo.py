# pinta el suelo de las calles puesto en recto y lo reparte en franjas; comprueba el resultado junto a la foto
import sys,pickle,json
import numpy as np
from math import *
from PIL import Image,ImageDraw
import shapely
from shapely.geometry import Polygon
from shapely.ops import unary_union
sys.path[:0]=['/home/claude/ing/v2','/home/claude/ing']; import eje,calles as C
from eje import mundo,ancho,curva,L
KS,KD,D=4,20,14.0  # muestras por metro a lo largo y a lo ancho
W=int(L*KS); H=int(2*D*KD)
def raster():
    im=Image.new('L',(W*2,H),0); g=ImageDraw.Draw(im)
    for c,p in C.F: g.polygon([(s*KS*2-.5,(D-d)*KD-.5) for s,d in p],fill=c)
    A=np.asarray(im)[:,::2].copy()
    # aceras de losa a ras pegadas a las casas, en las calles del casco viejo
    T=pickle.load(open('/home/claude/ing/v2/plantas.pkl','rb')); U=unary_union([q['g'] for q in T if q['dist']<25]).buffer(1.15); shapely.prepare(U)
    for a,b in C.ORILLA:
        i=np.arange(a*KS,b*KS); s=(i+.5)/KS; j=np.arange(H); d=D-(j+.5)/KD; X,Y=mundo(s[None,:],d[:,None]); M=shapely.contains_xy(U,X,Y); Z=A[:,a*KS:b*KS]; Z[M&np.isin(Z,(C.ADOQ,C.ADOQ2))]=C.LOSA
    return A
CALZ={C.ASF,C.ASF2}; ALTO={C.ACERA,C.LOSA,C.CLARO,C.CESPED,C.TIERRA,C.PATIO,C.LOSAL}
def alcance(s):
    """hasta dónde se dibuja la franja a cada lado: más allá de la valla, sin doblarse sobre sí misma en las curvas"""
    k=float(curva(s)); w=float(ancho(s)); a=b=min(D-.1,w+8.5)
    if k>1e-4: a=min(a,max(w+.6,.82/k))
    if k<-1e-4: b=min(b,max(w+.6,.82/-k))
    return a,b
def franjas(A):
    """por cada columna, los cortes entre suelos; se agrupan las columnas con los mismos suelos y se quedan solo los puntos que hacen falta"""
    R=[]; cur=None
    kk=np.array([alcance(s) for s in np.arange(0,L,1.)]);
    # el alcance no puede cambiar de golpe
    for q in range(2):
        z=kk[:,q]
        for i in range(1,len(z)): z[i]=min(z[i],z[i-1]+.5)
        for i in range(len(z)-2,-1,-1): z[i]=min(z[i],z[i+1]+.5)
    for i in range(0,W,1):
        s=(i+.5)/KS; a=float(np.interp(s,np.arange(len(kk)),kk[:,0])); b=float(np.interp(s,np.arange(len(kk)),kk[:,1])); col=A[:,i]; j0=int((D-a)*KD); j1=int((D+b)*KD); v=col[j0:j1]; c=np.flatnonzero(np.diff(v))+1; e=[0,*c,len(v)]; T=[(int(v[x]),D-(j0+x)/KD,D-(j0+y)/KD) for x,y in zip(e,e[1:])]
        # fuera lo más estrecho que un palmo
        n=True
        while n and len(T)>1:
            n=False
            for q,(cl,x,y) in enumerate(T):
                if x-y<.16 and cl!=C.RODERA:
                    if q==0: T[1]=(T[1][0],x,T[1][2])
                    elif q==len(T)-1: T[q-1]=(T[q-1][0],T[q-1][1],y)
                    else: T[q-1]=(T[q-1][0],T[q-1][1],(x+y)/2); T[q+1]=(T[q+1][0],(x+y)/2,T[q+1][2])
                    del T[q]; n=True; break
            for q in range(len(T)-1):
                if T[q][0]==T[q+1][0]: T[q]=(T[q][0],T[q][1],T[q+1][2]); del T[q+1]; n=True; break
        T[0]=(T[0][0],a,T[0][2]); T[-1]=(T[-1][0],T[-1][1],-b); cl=tuple(q[0] for q in T); d=[T[0][1]]+[q[2] for q in T]
        if cur and cur['c']==cl: cur['s'].append(s); cur['d'].append(d)
        else: cur=dict(c=cl,s=[s],d=[d]); R.append(cur)
    def sigue(s,d,m,k): # lleva cada borde hasta el corte con la pendiente que traía
        n=min(len(s)-1,5); q=np.array(d[-1] if k<0 else d[0])
        if n<2: return list(q)
        p=(np.array(d[-1])-np.array(d[-1-n]))/(s[-1]-s[-1-n]) if k<0 else (np.array(d[n])-np.array(d[0]))/(s[n]-s[0]); z=q+np.clip(p,-3,3)*(m-(s[-1] if k<0 else s[0])); return list(np.minimum.accumulate(z))
    J=[(a['s'][-1]+b['s'][0])/2 for a,b in zip(R,R[1:])]; E=[(sigue(a['s'],a['d'],m,-1),sigue(b['s'],b['d'],m,1)) for a,b,m in zip(R,R[1:],J)]
    for a,b,m,(x,y) in zip(R,R[1:],J,E): a['s'].append(m); a['d'].append(x); b['s'].insert(0,m); b['d'].insert(0,y)
    R[0]['s'].insert(0,0.); R[0]['d'].insert(0,R[0]['d'][0]); R[-1]['s'].append(L); R[-1]['d'].append(R[-1]['d'][-1])
    for r in R: # quita puntos que ya caen en la recta entre sus vecinos
        s=np.array(r['s']); d=np.array(r['d']); 
        if len(s)>9: # suaviza el escalón de los píxeles
            for q in range(d.shape[1]): 
                z=np.pad(d[:,q],2,mode='edge'); e=np.convolve(z,[.1,.2,.4,.2,.1],'valid'); d[2:-2,q]=np.where(np.abs(e-d[:,q])<.12,e,d[:,q])[2:-2]
        keep=[0,len(s)-1]; pila=[(0,len(s)-1)]
        while pila:
            a,b=pila.pop()
            if b-a<2: continue
            t=(s[a+1:b]-s[a])/(s[b]-s[a]+1e-9); e=np.abs(d[a+1:b]-(d[a]+(d[b]-d[a])*t[:,None])).max(1); m=int(e.argmax())
            if e[m]>.045: keep.append(a+1+m); pila+=[(a,a+1+m),(a+1+m,b)]
        k=sorted(set(keep)); r['s']=s[k]; r['d']=d[k]
    return R
COL=[(170,166,158),(92,94,99),(186,184,176),(176,170,156),(150,146,138),(160,157,150),(196,186,166),(110,140,80),(120,104,78),(188,182,168),(222,216,204),(110,108,106),(196,104,84),(128,130,130),(230,228,220),(70,100,110)]
if __name__=='__main__':
    A=raster(); np.save('/home/claude/ing/v2/suelo.npy',A); R=franjas(A); pickle.dump(R,open('/home/claude/ing/v2/franjas.pkl','wb')); print('franjas',len(R),'cortes',sum(len(r['s']) for r in R),'puntos',sum(r['d'].size for r in R),'tiras',sum((len(r['s'])-1)*len(r['c']) for r in R))
    # hoja de comprobación
    if len(sys.argv)>1:
        a,b=int(sys.argv[1]),int(sys.argv[2]); F=125; K=12; n=ceil((b-a)/F); o=Image.new('RGB',(F*K,n*(336+8)))
        for r in range(n):
            s0=a+r*F; im=Image.new('RGB',(F*K,336),(20,20,20)); g=ImageDraw.Draw(im)
            for q in R:
                for i in range(len(q['s'])-1):
                    if q['s'][i+1]<s0 or q['s'][i]>s0+F: continue
                    x0,x1=(q['s'][i]-s0)*K,(q['s'][i+1]-s0)*K
                    for j,c in enumerate(q['c']): g.polygon([(x0,(14-q['d'][i][j])*K),(x1,(14-q['d'][i+1][j])*K),(x1,(14-q['d'][i+1][j+1])*K),(x0,(14-q['d'][i][j+1])*K)],fill=COL[c])
            for m in C.M:
                p=m['p']; acc=0
                for (x,y),(u,v) in zip(p,p[1:]):
                    l=hypot(u-x,v-y); 
                    if m['t']==0: g.line([((x-s0)*K,(14-y)*K),((u-s0)*K,(14-v)*K)],fill=(255,255,255),width=max(1,round(m['a']*K)))
                    else:
                        t=-(acc%(m['t']+m['h']))
                        while t<l:
                            t0,t1=max(0,t),min(l,t+m['t'])
                            if t1>t0: g.line([((x+(u-x)*t0/l-s0)*K,(14-y-(v-y)*t0/l)*K),((x+(u-x)*t1/l-s0)*K,(14-y-(v-y)*t1/l)*K)],fill=(255,255,255),width=max(1,round(m['a']*K)))
                            t+=m['t']+m['h']
                    acc+=l
            for q in range(0,F*4): 
                s=s0+q/4; w=float(ancho(min(L,s))); g.point([(q*K/4,(14-w)*K),(q*K/4,(14+w)*K)],fill=(255,0,0))
            for q in range(0,F,20): g.text((q*K+2,1),str(s0+q),fill=(255,255,0))
            o.paste(im,(0,r*344))
        o.save(sys.argv[3])
