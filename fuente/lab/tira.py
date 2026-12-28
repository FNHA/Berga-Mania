import cv2, numpy as np, sys
n=sys.argv[1]; a=[cv2.imread(f'/tmp/m/{x}.jpg') for x in sys.argv[2:]]; w=int(960)
cv2.imwrite(f'/tmp/m/{n}.jpg', np.vstack([cv2.resize(x,(w,int(x.shape[0]*w/x.shape[1])),interpolation=cv2.INTER_AREA) for x in a]), [1,86])
