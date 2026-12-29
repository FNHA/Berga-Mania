# el eje del circuito y sus coordenadas (s: metros desde el principio; d: metros a la IZQUIERDA)
import numpy as np, json
from math import *
from shapely.geometry import LineString
P=np.load('/home/claude/ing/pista.npz'); Q=P['Q']; SS=P['S']; W=P['w']; T=P['T']; L=float(SS[-1])
K=np.gradient(np.unwrap(np.arctan2(T[:,1],T[:,0])),SS); _k=np.ones(9)/9; K=np.convolve(np.pad(K,4,mode='edge'),_k,'valid')   # curvatura (+ izquierda)
LINEA=LineString(Q[::2])
def base(s):
    """punto del eje y dirección de la marcha; fuera del circuito sigue recto"""
    s=np.asarray(s,float); c=np.clip(s,0,L); x=np.interp(c,SS,Q[:,0]); y=np.interp(c,SS,Q[:,1]); a=np.unwrap(np.arctan2(T[:,1],T[:,0])); an=np.interp(c,SS,a); e=s-c; return x+np.cos(an)*e,y+np.sin(an)*e,np.cos(an),np.sin(an)
def mundo(s,d):
    x,y,c,n=base(s); d=np.asarray(d,float); return x-n*d,y+c*d
def ancho(s): return np.interp(s,SS,W)
def curva(s): return np.interp(s,SS,K)
def sd(x,y,s0=None):
    """(s,d) de un punto del plano, buscando cerca de s0 si se da"""
    from shapely.geometry import Point
    if s0 is None: s=LINEA.project(Point(x,y))
    else:
        i=np.searchsorted(SS,[s0-60,s0+60]); j=i[0]+int(np.argmin(np.hypot(Q[i[0]:i[1],0]-x,Q[i[0]:i[1],1]-y))); s=SS[j]
    bx,by,c,n=base(s); return float(s+(x-bx)*c+(y-by)*n),float(-(x-bx)*n+(y-by)*c)
