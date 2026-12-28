"""Comprime las cuatro capas de la música en MP3 y las deja en src/musica-datos.js.
gcc -O3 -march=native -ffast-math musica.c -lm -o /tmp/mus/musica && /tmp/mus/musica /tmp/mus && python3 empaqueta.py /tmp/mus ../../src/musica-datos.js"""
import base64
import json
import subprocess
import sys

import numpy as np

FS, M = 48000, 5760  # margen de 0,12 s a cada lado con la propia vuelta, para que el bucle no se note
CAPAS = {'bateria': (15.0, 1, 56, 32000), 'bajo': (30.0, 1, 40, 24000), 'acordes': (30.0, 2, 72, 32000), 'melodia': (30.0, 1, 40, 32000)}
d, sale = sys.argv[1], sys.argv[2]
o, total = {}, 0
for n, (dur, canales, kb, fs) in CAPAS.items():
    x = np.fromfile(f'{d}/{n}.f32', np.float32).reshape(-1, 2)[:int(dur * FS)]
    if canales == 1:
        x = x.mean(1, keepdims=True)
    x = np.concatenate([x[-M:], x, x[:M]])
    y = (np.clip(x, -1, 1) * 32000).astype('<i2').tobytes()
    r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', str(FS), '-ac', str(canales), '-i', '-', '-ar', str(fs), '-c:a', 'libmp3lame', '-b:a', f'{kb}k', '-f', 'mp3', '-'], input=y, capture_output=True, check=True).stdout
    o[n] = {'l': dur, 'd': base64.b64encode(r).decode()}
    total += len(r)
    print(n, len(r) // 1024, 'KB')
with open(sale, 'w') as f:
    f.write('window.MUSICA=' + json.dumps({'m': M / FS, 'c': o}, separators=(',', ':')) + ';')
print('total', total // 1024, 'KB')
