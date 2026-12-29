# centra la línea en el pasillo real y calcula el medio ancho; dibuja el resultado sobre la foto para revisarlo
import json,sys
import numpy as np
from math import *
from shapely.geometry import LineString,Point
sys.path.insert(0,'/home/claude/ing'); import traza_real as Z
H=4.0
def rayos(Q,T,L,izq,R=16):
    o=np.full(len(Q),float(R))
    for k,(p,t) in enumerate(zip(Q,T)):
        n=(-t[1],t[0]) if izq else (t[1],-t[0]); r=LineString([p,(p[0]+n[0]*R,p[1]+n[1]*R)]); x=r.intersection(L)
        if not x.is_empty: o[k]=Point(p).distance(x)
    return o
def fit(P,lam,w=None):
    P=np.asarray(P); d=np.hypot(*np.diff(P,axis=0).T); s=np.concatenate([[0],np.cumsum(d)]); n=int(round(s[-1]/H)); u=s/s[-1]*n*(1-1e-9); i,b=Z.bases(u); m=n+3; A=np.zeros((len(P),m)); W=np.ones(len(P)) if w is None else w
    for j in range(4): A[np.arange(len(P)),i+j]+=b[:,j]
    D3=np.zeros((m-3,m)); 
    for q in range(m-3): D3[q,q:q+4]=[-1,3,-3,1]
    AA=(A*W[:,None]).T@A+lam*D3.T@D3; return np.linalg.solve(AA,(A*W[:,None]).T@P),n
def corre(it=60,lam=(400,18),verb=True):
    C,n=fit(Z.dens(Z.M,1.0),12); Q,S=Z.eval_(C,n)
    for k in range(it):
        l=lam[0]*(lam[1]/lam[0])**(k/(it-1)); T,K=Z.geom(Q); a,b=rayos(Q,T,Z.LI,1),rayos(Q,T,Z.LD,0); e=np.clip((a-b)/2,-1.2,1.2)*.6; e=np.convolve(np.pad(e,6,mode='edge'),np.ones(13)/13,'valid'); P=Q+np.stack([-T[:,1]*e,T[:,0]*e],1); g=np.clip((4.2/np.maximum((a+b)/2,1.5))**5,1,60); C,n=fit(P[::2],l,g[::2]); Q,S=Z.eval_(C,n)
    T,K=Z.geom(Q); a,b=rayos(Q,T,Z.LI,1),rayos(Q,T,Z.LD,0); return C,n,Q,S,T,K,a,b
if __name__=='__main__':
    lam1=float(sys.argv[1]) if len(sys.argv)>1 else 18
    C,n,Q,S,T,K,a,b=corre(lam=(lam1*2,lam1)); w=np.minimum(a,b)
    # el muro interior de una curva no puede doblarse sobre sí mismo
    lim=np.where(np.abs(K)>1e-3,.80/np.maximum(np.abs(K),1e-3),99); w=np.minimum(w,lim)
    # suaviza: nunca más ancho que el hueco, y sin cambios bruscos
    m=w.copy()
    for k in range(1,len(m)): m[k]=min(m[k],m[k-1]+.5*.14)
    for k in range(len(m)-2,-1,-1): m[k]=min(m[k],m[k+1]+.5*.14)
    q=np.convolve(np.pad(m,8,mode='edge'),np.ones(17)/17,'valid'); q=np.minimum(q,m+.05); q=np.minimum(q,7.5)
    np.savez('/home/claude/ing/pista.npz',Q=Q,S=S,T=T,K=K,a=a,b=b,w=q); json.dump(dict(C=C.tolist(),n=n,H=H),open('/home/claude/ing/pista.json','w')); json.dump(Q[::2].round(2).tolist(),open('/home/claude/ing/eje3.json','w'))
    print('largo',round(S[-1],1),'nudos',n,'ancho medio',round(2*q.mean(),1),'mínimo',round(2*q.min(),1))
    for z0 in range(0,len(S),40):
        z=slice(z0,z0+40); km=np.abs(K[z]).max()
        if 1/max(km,1e-4)<60 or q[z].min()<3.2: print(f"{S[z0]:6.0f} ({Q[z0][0]:7.1f},{Q[z0][1]:7.1f}) R mín {1/max(km,1e-4):6.1f}  libre izq {a[z].min():4.1f} der {b[z].min():4.1f} medio ancho {q[z].min():4.1f}")
