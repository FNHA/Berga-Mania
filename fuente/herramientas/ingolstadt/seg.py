import cv2,numpy as np
from geo import *
for k in 'ABCDE':
    im=cv2.cvtColor(cv2.imread(k+'.jpg'),cv2.COLOR_BGR2RGB).astype(int)
    if k=='C': print(im[640,560],im[600,470],im[590,590], im[100,800]); 
    d=np.abs(im-np.array([217,208,201])).max(2); b=(d<9).astype(np.uint8)*255; r=(np.abs(im-np.array([184,168,154])).max(2)<14).astype(np.uint8)*255
    cv2.imwrite(f'mask{k}.png',b)
