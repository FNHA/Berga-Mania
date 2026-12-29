# escribe el circuito (eje, alturas y anchos) en src/circuitos.json
import json,sys
import numpy as np
from math import *
from shapely.geometry import LineString,Point
sys.path.insert(0,'/home/claude/ing'); import traza_real as Z
E0,N0,H0=500.,350.,360.   # origen y altura de referencia del juego
P=np.load('/home/claude/ing/pista.npz'); J=json.load(open('/home/claude/ing/pista.json')); C=np.array(J['C']); n=J['n']
PL="679334 5404919,679265 5404795,679189 5404671,679173 5404645,679157 5404637,679143 5404622,679127 5404598,679108 5404560,679085 5404504,679101 5404368,679122 5404247,679122 5404223,679128 5404214,679113 5404206,679098 5404207,679064 5404202,679047 5404198,678932 5404149,678813 5404104,678760 5404077,678750 5404077,678749 5404086,678734 5404115,678680 5404282,678610 5404252,678606 5404252,678582 5404292,678499 5404258,678482 5404251,678412 5404239,678362 5404226,678312 5404226,678312 5404195,678315 5404166,678263 5404164,678231 5404167,678203 5404164,678150 5404156,678118 5404146,678133 5404124,678147 5404083,678158 5404039,678158 5404022,678163 5403996,678167 5403986,678239 5403856,678137 5403789,678108 5403774,678080 5403754,678064 5403745,678028 5403746,677986 5403722,677955 5403742,677903 5403786,677868 5403811,677776 5403873,677757 5403886"
LP=LineString([(float(a)-678000,float(b)-5404000) for a,b in (q.split() for q in PL.split(','))]); PF=np.array(json.load(open('/home/claude/ing/perfil.json')))
def fino(k=24):
    uu=np.minimum(np.arange(n*k+1)/k,n-1e-9); i,b=Z.bases(uu); Q=sum(C[i+j]*b[:,j:j+1] for j in range(4)); s=np.concatenate([[0],np.cumsum(np.hypot(*np.diff(Q,axis=0).T))]); return uu,Q,s
uu,Q,s=fino()
def alturas():
    a=np.array([LP.project(Point(q)) for q in Q[::12]]); a=np.maximum.accumulate(a); h=np.interp(a,PF[:,0]*LP.length/PF[-1,0],PF[:,1])-H0; ss=s[::12]; g=np.arange(0,s[-1],1.0); hg=np.interp(g,ss,h); k=np.exp(-.5*(np.arange(-40,41)/14.)**2); k/=k.sum(); hs=np.convolve(np.pad(hg,40,mode='edge'),k,'valid'); return g,hs
def layout(cps,meta):
    g,hs=alturas(); m=n; KA=round(s[-1]/9); KW=round(s[-1]/3)
    ua=np.arange(KA+1)/KA*m; A=np.interp(np.interp(ua,uu,s),g,hs); uw=np.arange(KW+1)/KW*m; W=np.interp(np.interp(uw,uu,s),P['S'],P['w'])
    X=np.round((C[:,0]-E0)*100).astype(int); Zz=np.round(-(C[:,1]-N0)*100).astype(int); eje=[]
    for i in range(len(X)): eje+= [int(X[i]-(X[i-1] if i else 0)),int(Zz[i]-(Zz[i-1] if i else 0))]
    d=lambda V:[int(v) for v in np.diff(np.concatenate([[0],np.round(V*100).astype(int)]))]
    return [['V',round(float(s[-1])),dict(salida=1,calle=1,meta=meta,cps=cps,eje=eje,alto=d(A),ancho=d(W))]]
def en(x,y): # metro del circuito más cercano a un sitio de la ciudad
    return round(float(s[np.argmin(np.hypot(Q[:,0]-x,Q[:,1]-y))]),1)
if __name__=='__main__':
    cps=[[en(1133.5,612),'CASA PRIMOS'],[en(268,166),'CASA MURCIA'],[en(57,-257),'EL CASTILLO']]; meta=en(-208,-133.5); print('largo',round(s[-1],1),cps,'meta',meta)
    f='/home/claude/gasolina/src/circuitos.json'; T=json.load(open(f)); i=next(k for k,c in enumerate(T) if c['nombre']=='Ingolstadt'); c=T[i]; c['layout']=layout(cps,meta); c['y0']=8; c['tema']='ciudad'
    open(f,'w').write('[\n'+',\n'.join(json.dumps(c,ensure_ascii=False,separators=(',',':')) for c in T)+'\n]\n'); print(i,len(json.dumps(c)))
