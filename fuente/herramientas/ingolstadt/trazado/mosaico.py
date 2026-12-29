# une las fotos aéreas (Bayerische Vermessungsverwaltung, CC BY 4.0) en un mosaico de 0,25 m por punto
import sys,glob,re
from PIL import Image
S=4 # puntos por metro
X0,Y0,X1,Y1=-516,-340.4,1404,1112
M=Image.new('RGB',(int((X1-X0)*S),int((Y1-Y0)*S)),(90,90,90))
for f in sorted(glob.glob(sys.argv[1]+'/t_*.png')):
    x,y=map(float,re.search(r't_(-?[\d.]+)_(-?[\d.]+)\.png',f).groups()); im=Image.open(f).convert('RGB').resize((int(384*S),round(198.4*S)),Image.LANCZOS)
    M.paste(im,(round((x-X0)*S),round((Y1-y-198.4)*S)))
M.save(sys.argv[2]); print(M.size)
