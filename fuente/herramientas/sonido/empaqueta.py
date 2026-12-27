# monta los bucles del motor (sintetizados con motor.c) y las grabaciones CC0 del kit de Kenney en un solo MP3 + indice
import numpy as np, subprocess, json, base64, sys, os
T='/tmp/son/'; FS=48000; seg=[]; idx={}; off=0; al=[1300,2200,3200,4400,5700,7100,8600]; no=[1300,2800,4700,7200]
def lee(f): return np.fromfile(f,np.float32)
def pon(k,x,bucle,niv):
    global off
    x=x*niv; m=int(.12*FS)
    y=np.concatenate([x[-m:],x,x[:m]]) if bucle else np.concatenate([np.zeros(m),x,np.zeros(m)])
    idx[k]=[round((off+m)/FS,5),round(len(x)/FS,6)]; seg.append(y); seg.append(np.zeros(1500)); off+=len(y)+1500
def rms(x): return np.sqrt(np.mean(x**2))
for t,L,rs in (('a',1,al),('b',.06,no)):
    for r in rs:
        subprocess.run([T+'motor',str(r),str(L),'1.0',T+'x.f32'],check=True,stdout=subprocess.DEVNULL); x=lee(T+'x.f32'); pon(f'{t}{r}',x,True,.17/rms(x))
def rec(f):
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'/tmp/kenney/audio/{f}.ogg','-ac','1','-ar',str(FS),'-f','f32le',T+'y.f32'],check=True); return lee(T+'y.f32')
x=rec('skid'); x=x[int(.15*FS):-int(.1*FS)]; n=int(.5*FS); w=np.linspace(0,1,n); c=x[n:].copy(); c[-n:]=c[-n:]*np.sqrt(1-w)+x[:n]*np.sqrt(w); pon('goma',c,True,.17/rms(c))
x=rec('impact'); pon('golpe',x,False,.8/np.abs(x).max())
y=np.concatenate(seg); y=np.clip(y,-.98,.98); (y*32767).astype(np.int16).tofile(T+'z.s16')
subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(FS),'-ac','1','-i',T+'z.s16','-c:a','libmp3lame','-b:a','96k',T+'sonido.mp3'],check=True)
b=open(T+'sonido.mp3','rb').read(); open(sys.argv[1],'w').write('window.SONIDO='+json.dumps({'i':idx,'d':base64.b64encode(b).decode()},separators=(',',':'))+';'); print(len(y)/FS,'s',len(b)//1024,'KB',idx)
