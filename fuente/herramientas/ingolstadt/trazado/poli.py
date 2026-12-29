# saca de los archivos de polígonos lo que cae en la zona (coordenadas UTM reales)
import sys,gzip,json
import xml.etree.ElementTree as ET
p,ox,oy,sal=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),sys.argv[4]; X0,Y0,X1,Y1=677000,5403000,680200,5405900
O=[]
for ev,e in ET.iterparse(gzip.open(p,'rb') if p.endswith('.gz') else open(p,'rb'),events=('end',)):
    if e.tag=='poly':
        P=[(float(a)+ox,float(b)+oy) for a,b in (q.split(',')[:2] for q in e.get('shape').split())]
        if any(X0<x<X1 and Y0<y<Y1 for x,y in P): O.append(dict(id=e.get('id'),t=e.get('type'),f=e.get('fill'),p=[[round(x,2),round(y,2)] for x,y in P]))
        e.clear()
    elif e.tag=='poi':
        if e.get('x'):
            x,y=float(e.get('x'))+ox,float(e.get('y'))+oy
            if X0<x<X1 and Y0<y<Y1: O.append(dict(id=e.get('id'),t=e.get('type'),poi=[round(x,2),round(y,2)]))
        e.clear()
json.dump(O,open(sal,'w')); print(len(O)); import collections; print(collections.Counter((x['t'],'poi' if 'poi' in x else 'p'+str(x['f'])) for x in O).most_common(60))
