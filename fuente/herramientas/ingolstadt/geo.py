from math import *
import numpy as np
def utm(lat,lon,z=32):
    a=6378137.;f=1/298.257222101;k0=.9996;e2=f*(2-f);ep=e2/(1-e2);p=radians(lat);l=radians(lon-(z*6-183));N=a/sqrt(1-e2*sin(p)**2);T=tan(p)**2;C=ep*cos(p)**2;A=l*cos(p)
    M=a*((1-e2/4-3*e2**2/64-5*e2**3/256)*p-(3*e2/8+3*e2**2/32+45*e2**3/1024)*sin(2*p)+(15*e2**2/256+45*e2**3/1024)*sin(4*p)-35*e2**3/3072*sin(6*p))
    return k0*N*(A+(1-T+C)*A**3/6+(5-18*T+T*T+72*C-58*ep)*A**5/120)+5e5, k0*(M+N*tan(p)*(A*A/2+(5-T+9*C+4*C*C)*A**4/24+(61-58*T+T*T+600*C-330*ep)*A**6/720))
CEN={'A':(48.7682,11.4370),'B':(48.7648,11.4272),'C':(48.762202,11.424499),'D':(48.7653,11.4355),'E':(48.7620,11.4210)}
K=1527/1920; PX=256*2**18/360*K; YC=416.
E0,N0=678000.,5404000.
def m(im,x,y): # pixel de la imagen -> metros UTM locales
    la,lo=CEN[im]; ym=log(tan(pi/4+radians(la)/2))-radians((y-YC)/PX); e,n=utm(degrees(2*atan(exp(ym))-pi/2),lo+(x-763.5)/PX); return e-E0,n-N0
