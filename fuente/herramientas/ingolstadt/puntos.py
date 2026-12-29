import json
from ruta import P as Q
from math import *
# se acorta el tramo largo entre la parte nueva y el casco: dos cortes rectos que quitan 170 m y 180 m sin tocar las calles
def corta(x,y):
    if x>1000 and y>460: x,y=x-9,y-170
    elif x>1000 and y>290: k=(y-290)/170; x,y=x-9*k,290
    dx,dy=.927,.375
    if x>960: return x-dx*95, y-dy*95
    if x>780 and y<290:
        k=(x-780)/180; return x-dx*95*k, y-dy*95*k
    return x,y
if __name__=='__main__':
    V=[]  # x,y,radio
    pon=lambda i,r,dx=0,dy=0: V.append([*(round(c+d,1) for c,d in zip(corta(*Q[i]),(dx,dy))),r])
    s=corta(1203,708); V.append([round(s[0],1),round(s[1],1),0])
    pon(2,120); pon(4,60); pon(10,26); pon(12,140); pon(16,24,6,2); pon(18,200); pon(20,150); pon(21,20,0,-2); pon(23,160); pon(24,13,-3,-3); pon(25,13,-1,5); pon(27,200); pon(28,15,2,1); pon(29,15,2,-1); pon(31,160); pon(33,17,1,0); pon(35,120); pon(36,120); pon(38,70); pon(41,15,1,0); pon(44,220); pon(46,90); pon(48,20,4,0); pon(51,300); pon(54,0)
    json.dump(V,open('puntos.json','w')); print(V)
