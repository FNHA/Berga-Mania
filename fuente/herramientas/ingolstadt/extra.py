# río, puente, muralla y monumentos: puntos sacados del plano, pasados al juego
import json
from math import *
from geo import m,CEN
from ciudad import juego,corta
CEN['Z']=(48.76500,11.43050)
def z16(x,y):
    from geo import utm,E0,N0,K,YC; PX=256*2**16/360*K; la,lo=CEN['Z']; ym=log(tan(pi/4+radians(la)/2))-radians((y-YC)/PX); e,n=utm(degrees(2*atan(exp(ym))-pi/2),lo+(x-763.5)/PX); return e-E0,n-N0
g=lambda p:[round(v,1) for v in juego(*corta(*p))]
rio=[m('C',1190,789),m('C',1290,700),m('C',1400,560),m('C',1500,470),m('D',330,785),m('D',470,705),m('D',560,672),m('D',690,622),m('D',800,563),m('D',900,553),m('D',1060,550),m('D',1400,557),m('D',1527,562)]
orilla=[z16(620,789),z16(700,700),z16(760,615),z16(860,545),z16(960,488),z16(1130,480),z16(1300,489),z16(1527,520)]
print('rio',[g(p) for p in rio]); print('sur',[g(p) for p in orilla])
print('tren',g(m('D',985,330)),g(m('D',985,470)),g(m('D',1005,740)))
print('munster',g(z16(390,453)),g(z16(372,455)),g(z16(410,450)))
print('taschen',g(m('E',645,463)),'muralla',[g(m('E',*q)) for q in [(655,475),(700,500),(745,530),(800,575),(850,610),(900,650),(950,678),(1000,700)]])
print('castillo',g(m('B',1380,500)),g(m('B',1185,320)),g(m('B',1310,480)))
json.dump(dict(rio=[g(p) for p in rio],sur=[g(p) for p in orilla],tren=[g(m('D',985,330)),g(m('D',1005,740))],tasca=g(m('E',645,463)),muro=[g(m('E',*q)) for q in [(655,475),(700,500),(745,530),(800,575),(850,610),(900,650),(950,678),(1000,700)]],mun=[g(z16(367,453)),g(z16(413,450))],cas=g(m('B',1380,500))),open('extra.json','w'))
