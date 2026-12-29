# del pasillo real al circuito: línea central suave y medio ancho en cada punto
import json,sys
import numpy as np
from math import *
from shapely.geometry import LineString,Point
from shapely.ops import nearest_points
sys.path.insert(0,'/home/claude/ing'); from limites import G
V=LineString(json.load(open('/home/claude/ing/via2.json')))
def pt(s,d):
    a,b=V.interpolate(max(0,s-2)),V.interpolate(min(V.length,s+2)); l=hypot(b.x-a.x,b.y-a.y); ux,uy=(b.x-a.x)/l,(b.y-a.y)/l; p=V.interpolate(s); return (p.x-uy*d,p.y+ux*d)
I=[];D=[]
for g in G:
    if g[0]=='s': I.append(pt(g[1],g[2])); D.append(pt(g[1],-g[3]))
    else: I.append(g[1]); D.append(g[2])
I=np.array(I);D=np.array(D); M=(I+D)/2
def dens(P,h=1.0):
    L=LineString(P); n=int(L.length/h); return np.array([L.interpolate(i*L.length/n).coords[0] for i in range(n+1)])
LI,LD=LineString(I),LineString(D)
# curva B cúbica uniforme: nudos cada H metros, ajustada a los puntos medios con penalización de la variación de curvatura
def bases(u):
    i=np.clip(np.floor(u).astype(int),0,None); t=u-i; return i,np.stack([(1-t)**3/6,(3*t**3-6*t**2+4)/6,(-3*t**3+3*t**2+3*t+1)/6,t**3/6],1)
def ajusta(M,H=5.0,lam=60.,it=6):
    P=dens(M,1.0); s=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(P,axis=0).T))]); n=int(s[-1]/H); C=None; W=np.ones(len(P))
    for k in range(it):
        u=s/s[-1]*n*(1-1e-9); i,b=bases(u); m=n+3; A=np.zeros((len(P),m)); 
        for j in range(4): A[np.arange(len(P)),i+j]+=b[:,j]
        D3=np.zeros((m-3,m)); 
        for q in range(m-3): D3[q,q:q+4]=[-1,3,-3,1]
        D2=np.zeros((m-2,m))
        for q in range(m-2): D2[q,q:q+3]=[1,-2,1]
        AA=(A*W[:,None]).T@A+lam*D3.T@D3+lam*.02*D2.T@D2; C=np.linalg.solve(AA,(A*W[:,None]).T@P)
        # vuelve a medir el recorrido sobre la curva para que los nudos queden repartidos por igual
        uu=np.linspace(0,n*(1-1e-9),len(P)*2); i,b=bases(uu); Q=sum(C[i+j]*b[:,j:j+1] for j in range(4)); ss=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(Q,axis=0).T))])
        LQ=LineString(Q); s=np.array([LQ.project(Point(p)) for p in P]); s=np.maximum.accumulate(s); s=np.clip(s,0,ss[-1]); s=np.interp(s,ss,uu)/n*s[-1] if False else s
    return C,n
def eval_(C,n,h=.5):
    uu=np.linspace(0,n*(1-1e-9),n*20); i,b=bases(uu); Q=sum(C[i+j]*b[:,j:j+1] for j in range(4)); s=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(Q,axis=0).T))]); k=int(s[-1]/h); S=np.arange(k+1)*h; return np.stack([np.interp(S,s,Q[:,0]),np.interp(S,s,Q[:,1])],1),S
def geom(Q,h=.5):
    T=np.gradient(Q,h,axis=0); T/=np.hypot(*T.T)[:,None]; a=np.unwrap(np.arctan2(T[:,1],T[:,0])); return T,np.gradient(a,h)
def anchos(Q,T):
    W=np.zeros((len(Q),2))
    for k,(p,t) in enumerate(zip(Q,T)):
        P=Point(p); W[k]=LI.distance(P),LD.distance(P)
    return W
if __name__=='__main__':
    lam=float(sys.argv[1]) if len(sys.argv)>1 else 60.
    C,n=ajusta(M,5.0,lam); Q,S=eval_(C,n); T,K=geom(Q); W=anchos(Q,T); w=W.min(1)
    json.dump(dict(C=C.tolist(),n=n),open('/home/claude/ing/curva.json','w')); np.savez('/home/claude/ing/curva.npz',Q=Q,S=S,T=T,K=K,W=W)
    print('largo',S[-1],'nudos',n)
    for a in range(0,len(S),40):
        z=slice(a,a+40); km=np.abs(K[z]).max(); print(f"{S[a]:6.0f} ({Q[a][0]:7.1f},{Q[a][1]:7.1f}) R mín {1/max(km,1e-4):6.0f}  libre izq {W[z,0].min():4.1f} der {W[z,1].min():4.1f}")
