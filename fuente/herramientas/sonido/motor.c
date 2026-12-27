// Motor de Carreritas: V8 imaginario sintetizado por tubos (ondas que van y vienen por colectores, silencioso y admisión).
// uso: motor rpm carga segundos salida.f32   (mono 48 kHz, bucle sin costura)
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define FS 96000
#define NC 8
static unsigned long long S = 88172645463325252ULL;
static double rnd(void) { S ^= S << 13; S ^= S >> 7; S ^= S << 17; return (double)(S >> 11) / 9007199254740992.0 * 2 - 1; }
typedef struct { double b[4096]; int w; } Linea;
static void mete(Linea *l, double x) { l->b[l->w] = x; l->w = (l->w + 1) & 4095; }
static double lee(Linea *l, double d) { double p = l->w - 1 - d; while (p < 0) p += 4096; int i = (int)p; double f = p - i; return l->b[i & 4095] * (1 - f) + l->b[(i + 1) & 4095] * f; }
typedef struct { double y; } LP; static double lp(LP *f, double x, double fc) { double a = 1 - exp(-2 * M_PI * fc / FS); return f->y += a * (x - f->y); }
typedef struct { double x1, x2, y1, y2; } BQ;
static double bp(BQ *q, double x, double f, double Q) { double w = 2 * M_PI * f / FS, al = sin(w) / (2 * Q), c = cos(w), a0 = 1 + al, y = (al * x - al * q->x2 + 2 * c * q->y1 - (1 - al) * q->y2) / a0; q->x2 = q->x1; q->x1 = x; q->y2 = q->y1; q->y1 = y; return y; }
int main(int n, char **a) {
  double rpm = atof(a[1]), L = atof(a[2]), seg = atof(a[3]);
  double ciclo = 120.0 / rpm; int M = (int)ceil(seg / ciclo), K = (int)ceil(.12 / ciclo), W = (int)ceil(.5 / ciclo) + 2;
  long nl = lround(M * ciclo * FS), nk = lround(K * ciclo * FS), nw = lround(W * ciclo * FS), N = nw + nl + nk; double *o = calloc(N, sizeof(double));
  static Linea ida[NC], vue[NC], cole[2], colv[2], sil[4], adm[NC]; static LP rc[NC], rt[2], rs[4], ra[NC], tur[NC], fin, gra, mec1; static BQ v1, v2, v3, cuerpo, form, form2; static LP fin2; 
  // orden de encendido de cigüeñal cruzado a medias: bancadas desiguales = ronquido; ajustes finos por cilindro
  double fase[NC] = {0, 90, 180, 270, 360, 450, 540, 630}; int banco[NC] = {0, 1, 1, 0, 1, 0, 0, 1};
  double gc[NC], dc[NC], len[NC], var[NC]; for (int i = 0; i < NC; i++) { gc[i] = 1 + .10 * rnd(); dc[i] = 2.2 * rnd(); len[i] = .52 + .055 * (i % 4) + .012 * rnd(); var[i] = 1; }
  double ct = 560 + 60 * L, vuelta = 0, ant = 0, d1 = 0, jit = 0;
  for (long t = 0; t < N; t++) {
    vuelta += (1 + jit * .0012) * 720.0 / (ciclo * FS); if (vuelta >= 720) { vuelta -= 720; for (int i = 0; i < NC; i++) var[i] = 1 + (.05 + .07 * (1 - L)) * rnd(); jit = rnd(); }
    double suma[2] = {0, 0}, aspira = 0;
    for (int i = 0; i < NC; i++) {
      double x = fmod(vuelta - fase[i] - dc[i] + 1440, 720), f = 0, ab = 0;
      if (x < 250) { ab = sin(M_PI * x / 250); double s = x < 14 ? x / 14 : exp(-(x - 14) / (34 + 14 * L)); f = (.16 + .84 * L) * s * 1.25 + (.10 + .22 * L) * ab; }
      f *= gc[i] * var[i]; f += lp(&tur[i], rnd(), 2200) * (.05 + .34 * L) * fabs(f) * 2.4;
      double D = len[i] / ct * FS, r = lee(&vue[i], D); mete(&ida[i], f + r * (ab > .15 ? .30 : .80)); double lleg = lee(&ida[i], D); suma[banco[i]] += lleg;
      mete(&vue[i], -.50 * lp(&rc[i], lleg, 4200));
      // admisión
      double y = fmod(vuelta - fase[i] + 1440 - 340, 720), as = y < 240 ? sin(M_PI * y / 240) : 0; double q = -as * (.35 + .65 * L) * (1 + .5 * rnd() * (.25 + L)); double rr = lee(&adm[i], 2 * .31 / 343 * FS); double z = q + rr * -.55; mete(&adm[i], lp(&ra[i], z, 3000)); aspira += z;
    }
    double sale = 0;
    for (int b = 0; b < 2; b++) { double D = (1.05 + .16 * b) / (ct * .92) * FS, r = lee(&colv[b], D), x = suma[b] * .42; x = x + (.25 + .35 * L) * x * fabs(x); x = tanh(x * 1.5) / 1.5; mete(&cole[b], x + r * .22); double y = lee(&cole[b], D); mete(&colv[b], -.46 * lp(&rt[b], y, 2600)); sale += y; }
    double s2 = sale; const double ls[4] = {.31, .43, .59, .77}; for (int i = 0; i < 4; i++) { double y = lee(&sil[i], 2 * ls[i] / 480 * FS); mete(&sil[i], lp(&rs[i], sale + y * -.34, 3400)); s2 += .33 * y; }
    double rad = s2 - .93 * ant; ant = s2; rad *= 3.2; rad += .9 * bp(&cuerpo, s2, 620, .9) + .85 * bp(&form, s2, 1350, 1.0) + .4 * bp(&form2, s2, 2500, 1.2); // radiación por la boca: realza agudos
    double ruido = rnd(), giro = vuelta * M_PI / 180, mec = bp(&v1, ruido, 3100, 1.4) * (.5 + .5 * pow(fabs(sin(giro * 2)), 6)) * .5 + bp(&v2, ruido, 5200, 1.8) * .22 + .05 * sin(giro * 14.5) + .035 * sin(giro * 23) + .03 * sin(giro * 8);
    double g = lp(&gra, s2, 140), adms = bp(&v3, aspira, 420 + rpm * .03, .8);
    double y = rad * (1.0 + .55 * L) + .34 * g + adms * (.10 + .40 * L) + mec * (.05 + .05 * L) * (.4 + rpm / 9000);
    y = lp(&fin2, lp(&fin, y, 5200 + 1800 * L), 7000 + 2000 * L); y = tanh(y * .9); o[t] = y; (void)d1; (void)cuerpo; (void)mec1;
  }
  // costura: los ciclos de sobra se funden con el principio
  double *q = o + nw; for (long i = 0; i < nk; i++) { double k = (double)i / nk, w = .5 - .5 * cos(M_PI * k), c = sqrt(w * w + (1 - w) * (1 - w)); q[i] = (q[i] * w + q[nl + i] * (1 - w)) / c; }
  // a 48 kHz con filtro
  FILE *f = fopen(a[4], "wb"); static double h[63]; double sh = 0; for (int i = 0; i < 63; i++) { double x = i - 31, s = x == 0 ? .46 : sin(M_PI * .46 * x) / (M_PI * x); h[i] = s * (.54 + .46 * cos(M_PI * x / 31)); sh += h[i]; }
  double med = 0; for (long i = 0; i < nl; i++) med += q[i]; med /= nl;
  for (long i = 0; i < nl; i += 2) { double s = 0; for (int j = 0; j < 63; j++) s += h[j] / sh * (q[((i + j - 31) % nl + nl) % nl] - med); float v = (float)s; fwrite(&v, 4, 1, f); } fclose(f); printf("%ld\n", nl / 2); return 0;
}
