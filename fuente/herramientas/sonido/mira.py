# resumen de timbre de un bucle: reparto por octavas, brillo, picos aislados, costura
import numpy as np, sys
def mira(x, fs, nom):
    n=len(x); S=np.abs(np.fft.rfft(np.tile(x,2)))**2; f=np.fft.rfftfreq(2*n,1/fs); tot=S.sum()
    b=[(31,63),(63,125),(125,250),(250,500),(500,1000),(1000,2000),(2000,4000),(4000,8000),(8000,16000)]
    o=[10*np.log10(S[(f>=a)&(f<c)].sum()/tot+1e-9) for a,c in b]
    # picos sobre el entorno suavizado (1/3 de octava)
    e=10*np.log10(S+1e-9); lf=np.log2(np.maximum(f,20)); pk=0
    g=[(np.mean(S[(f>=c/1.12)&(f<c*1.12)]) if ((f>=c/1.12)&(f<c*1.12)).any() else 0) for c in 60*2**(np.arange(0,49)/6)]; g=10*np.log10(np.array(g)+1e-9); res=max(g[i]-(g[i-2]+g[i+2])/2 for i in range(2,len(g)-2))
    j=np.abs(x[0]-x[-1]); print(f"{nom:14s} dur {n/fs:.2f} rms {np.sqrt(np.mean(x**2)):.3f} brillo {np.sqrt(S*f*f/tot).sum() if 0 else (S*f).sum()/tot:5.0f} Hz  oct "+' '.join(f'{v:4.0f}' for v in o)+f"  resonancia {res:.0f} dB costura {j:.3f}")
if __name__=='__main__':
    for a in sys.argv[1:]:
        x=np.fromfile(a,np.float32); mira(x,48000,a.split('/')[-1])
