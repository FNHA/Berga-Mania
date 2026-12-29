# resumen de las superficies de cada edificio detallado
import re,glob,json,collections
from xml.etree import ElementTree as ET
B='/home/claude/datos-ingol/tum/models/building/lod3/individual/citygml/'
G='{http://www.opengis.net/gml}'
tot=collections.Counter(); por={}
for f in sorted(glob.glob(B+'*/*.xml')):
    c=collections.Counter(); r=ET.parse(f).getroot()
    def rec(e,t):
        n=e.tag.split('}')[1]
        if n in('WallSurface','RoofSurface','GroundSurface','OuterCeilingSurface','OuterFloorSurface','ClosureSurface','Window','Door','BuildingInstallation'): t=n
        if n=='Polygon': c[t]+=1
        for k in e: rec(k,t)
    rec(r,None); por[f.split('/')[-1][:-4]]=dict(c); tot+=c
print(tot); print(list(por.items())[:6])
