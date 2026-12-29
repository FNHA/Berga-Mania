# junta los datos de la ciudad y el circuito y los deja en src/
import json
G='/home/claude/gasolina/src/'
c=json.load(open('ciudad.json')); c['extra']=json.load(open('extra.json')); L=json.load(open('layout3.json')); c['nombres']=[n for _,n in L[0][2]['cps']]
open(G+'ciudad-datos.js','w').write('window.CIUDAD='+json.dumps(c,separators=(',',':'),ensure_ascii=False)+';\n')
C=json.load(open(G+'circuitos.json')); k=[c['nombre'] for c in C].index('Ingolstadt'); C[k]=dict(C[k],layout=L)
open(G+'circuitos.json','w').write('[\n'+',\n'.join(json.dumps(x,separators=(',',':'),ensure_ascii=False) for x in C)+'\n]\n')
