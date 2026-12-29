import glob,json,sys,collections
from xml.etree import ElementTree as ET
sys.path.insert(0,'/home/claude/ing')
B='/home/claude/datos-ingol/tum/models/building/lod3/individual/citygml/'
T=lambda e:e.tag.split('}')[1]
SUP={'WallSurface','RoofSurface','GroundSurface','OuterCeilingSurface','OuterFloorSurface','ClosureSurface'}
out={}
for f in sorted(glob.glob(B+'*/*.xml')):
    r=ET.parse(f).getroot(); L=[]; k=[0]; mat={}
    for x in r.iter():
        if T(x)=='X3DMaterial':
            col=next((c.text for c in x if T(c)=='diffuseColor'),None)
            for c in x:
                if T(c)=='target': mat[c.text.strip().lstrip('#')]=[round(float(v),2) for v in col.split()] if col else None
        elif T(x)=='ParameterizedTexture':
            im=next((c.text for c in x if T(c)=='imageURI'),'')
            for c in x:
                if T(c)=='target': mat[(c.get('uri') or c.text or '').strip().lstrip('#')]=im.split('/')[-1]
    def rec(e,t,g):
        n=T(e)
        if n in SUP or n in('Window','Door','BuildingInstallation'): t=n; k[0]+=1; g=k[0]
        if n=='Polygon':
            an=[]
            for c in e:
                if T(c) in('exterior','interior'):
                    p=[float(v) for q in c.iter() if T(q)=='posList' for v in q.text.split()] or [float(v) for q in c.iter() if T(q)=='pos' for v in q.text.split()]
                    an.append((T(c),[[round(p[i]-678000,2),round(p[i+1]-5404000,2),round(p[i+2],2)] for i in range(0,len(p)-3,3)]))
            ids=[q.get('{http://www.opengis.net/gml}id') for q in e.iter()]
            m=next((mat[i] for i in ids if i in mat),None)
            L.append([t,g,m,[a for q,a in an if q=='exterior'][0],[a for q,a in an if q=='interior']])
        for c in e: rec(c,t,g)
    rec(r,None,0); out[f.split('/')[-1][:-4]]=L
json.dump(out,open('/home/claude/ing/tum.json','w'))
g=collections.Counter(); w=set()
for b,L in out.items():
    for t,i,m,e,h in L:
        g[t,str(m)]+=1
        if t=='Window': w.add((b,i))
print('ventanas',len(w)); print(g.most_common(40))
