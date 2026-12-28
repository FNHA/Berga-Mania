// Música electrónica de Carreritas, compuesta y sintetizada aquí (sin muestras ajenas). 128 pulsaciones, 16 compases = 30 s justos.
// gcc -O3 -march=native -ffast-math musica.c -lm -o musica && ./musica salida/   -> bateria.f32, bajo.f32, acordes.f32, melodia.f32 (estéreo, 48 kHz)
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define SR 48000
#define BPM 128.0
#define BARS 16
#define N 1440000
#define TAU 6.283185307179586f
typedef struct { float l[N], r[N]; } Pista;
static Pista bat, baj, aco, mel, tmp; static float duck[N];
static unsigned rs = 12345; static inline float az(void) { rs = rs * 1664525u + 1013904223u; return (float)(int)rs / 2147483648.f; }
static const double PASO = 60.0 / BPM / 4 * SR; // semicorchea
static inline float nota(float m) { return 440.f * powf(2.f, (m - 69.f) / 12.f); }
static inline void pon(Pista *p, long i, float l, float r) { i %= N; if (i < 0) i += N; p->l[i] += l; p->r[i] += r; }
// filtro de estado variable (Zavalishin)
typedef struct { float a, b; } Svf; static inline float lp(Svf *s, float x, float fc, float q, float *bp, float *hp) { float g = tanf(3.14159265f * fminf(fc, 21000.f) / SR), k = 1.f / q, a1 = 1.f / (1.f + g * (g + k)), v3 = x - s->b, v1 = a1 * s->a + g * a1 * v3, v2 = s->b + g * v1; s->a = 2 * v1 - s->a; s->b = 2 * v2 - s->b; if (bp) *bp = v1; if (hp) *hp = x - k * v1 - v2; return v2; }
static inline float blep(float t, float dt) { if (t < dt) { t /= dt; return t + t - t * t - 1.f; } if (t > 1.f - dt) { t = (t - 1.f) / dt; return t * t + t + t + 1.f; } return 0.f; }
static inline float sierra(float *f, float dt) { float t = *f, y = 2.f * t - 1.f - blep(t, dt); *f = t + dt; if (*f >= 1.f) *f -= 1.f; return y; }
static inline float cuad(float *f, float dt, float w) { float t = *f, y = t < w ? 1.f : -1.f; y += blep(t, dt); float u = t - w; if (u < 0) u += 1.f; y -= blep(u, dt); *f = t + dt; if (*f >= 1.f) *f -= 1.f; return y; }

static void bombo(double t0, float v) { long i0 = lround(t0); float f = 0; for (int i = 0; i < SR * .42; i++) { float t = i / (float)SR, fr = 51.f + 190.f * expf(-t * 42.f) + 900.f * expf(-t * 420.f); f += fr / SR; float e = expf(-t * 9.5f) * (1.f - expf(-t * 1500.f)), y = tanhf(sinf(TAU * f) * e * 2.8f) * .72f + az() * .30f * expf(-t * 260.f); y *= fminf(1.f, (SR * .42f - i) / 900.f); pon(&bat, i0 + i, y * v, y * v); } }
static void palmada(double t0, float v) { long i0 = lround(t0); Svf a = {0}, b = {0}, c = {0}; for (int i = 0; i < SR * .30; i++) { float t = i / (float)SR, e = 0; static const float G[4] = {0, .011f, .021f, .030f}; for (int k = 0; k < 4; k++) if (t >= G[k]) e = fmaxf(e, expf(-(t - G[k]) * (k == 3 ? 17.f : 160.f))); float n1 = az(), n2 = az(), x, h, y; lp(&a, n1, 1900.f, .8f, &x, NULL); lp(&b, n2, 2200.f, .8f, &y, NULL); lp(&c, n1 * .5f + n2 * .5f, 5200.f, .7f, NULL, &h); x = x * 1.1f + h * .85f; y = y * 1.1f + h * .85f; float cu = sinf(TAU * 192.f * t) * expf(-t * 40.f) * .55f;  pon(&bat, i0 + i, (x * 1.25f * e + cu) * v, (y * 1.25f * e + cu) * v); } }
static void plato(double t0, float v, float dur, float pan) { long i0 = lround(t0); Svf a = {0}; static const float F[6] = {2.0f, 3.0f, 4.16f, 5.43f, 6.79f, 8.21f}; float ph[6] = {0}; int L = (int)(SR * fminf(.5f, dur * 5.f)); for (int i = 0; i < L; i++) { float t = i / (float)SR, m = 0; for (int k = 0; k < 6; k++) { ph[k] += F[k] * 1040.f / SR; ph[k] -= floorf(ph[k]); m += ph[k] < .5f ? 1.f : -1.f; } float h, x = m * .10f + az() * .55f; lp(&a, x, 8200.f, .8f, NULL, &h); float y = h * expf(-t / dur) * v * fminf(1.f, (L - i) / 200.f); pon(&bat, i0 + i, y * (1.f - pan), y * (1.f + pan)); } }
static void redoble(double t0, double t1) { for (double t = t0; t < t1; t += PASO * (t > t0 + (t1 - t0) * .6 ? 1 : 2)) palmada(t, .18f + .42f * (float)((t - t0) / (t1 - t0))); }
static void subida(double t0, double t1, float v) { long a = lround(t0), n = lround(t1 - t0); Svf s = {0}, r = {0}; for (long i = 0; i < n; i++) { float k = i / (float)n, fc = 400.f * powf(24.f, k), x, y; lp(&s, az(), fc, 2.2f, &x, NULL); lp(&r, az(), fc * 1.05f, 2.2f, &y, NULL); float e = k * k * v * fminf(1.f, (n - i) / 400.f); pon(&bat, a + i, x * e, y * e); } }
static void golpeplato(double t0, float v) { long i0 = lround(t0); Svf a = {0}, b = {0}; for (int i = 0; i < SR * 2.2; i++) { float t = i / (float)SR, h, k; lp(&a, az(), 3600.f, .7f, NULL, &h); lp(&b, az(), 3600.f, .7f, NULL, &k); float e = expf(-t * 2.3f) * v * fminf(1.f, (SR * 2.2f - i) / 3000.f); pon(&bat, i0 + i, h * e, k * e); } }

// bajo: dos sierras y una onda cuadrada una octava abajo, con filtro que se abre en cada nota
static void bajo(double t0, float m, float dur, float v, float ab) { long i0 = lround(t0); int L = (int)(dur * PASO), R = 700; float f = nota(m) / SR, a = .1f, b = .6f, c = 0; Svf s = {0}, s2 = {0}; for (int i = 0; i < L + R; i++) { float t = i / (float)SR, e = i < L ? 1.f : 1.f - (i - L) / (float)R, fc = 110.f + ab * (3100.f * expf(-t * 12.f) + 620.f); float x = sierra(&a, f * 1.003f) * .5f + sierra(&b, f * .997f) * .5f, y = lp(&s, tanhf(x * 2.4f), fc, 2.3f, NULL, NULL); y = lp(&s2, y, fc * 2.2f, .7f, NULL, NULL); c += f; float sub = sinf(TAU * c * (m > 36 ? .5f : 1.f)); float o = (tanhf(y * 2.3f) * .66f + sub * .46f) * e * v * fminf(1.f, i / 60.f); pon(&baj, i0 + i, o, o); } }
// pulso: sierra corta y punzante con eco
static void pulso(Pista *p, double t0, float m, float v, float ab, float pan, float dec) { long i0 = lround(t0); int L = (int)(SR * dec * 6); float f = nota(m) / SR, a = 0, b = .37f, c = .71f; Svf s = {0}, q = {0}; for (int i = 0; i < L; i++) { float t = i / (float)SR, fc = 420.f + ab * 11500.f * expf(-t / (dec * .7f)); float x = sierra(&a, f) + sierra(&b, f * 1.0055f) * .8f + cuad(&c, f * .5f, .35f) * .35f, y = lp(&s, x * .5f, fc, 1.7f, NULL, NULL); y = lp(&q, y, fc * 1.6f, .7f, NULL, NULL) * expf(-t / dec) * v * fminf(1.f, (L - i) / 500.f) * fminf(1.f, i / 30.f); pon(p, i0 + i, y * (1.f - pan), y * (1.f + pan)); } }
// acorde: siete sierras desafinadas por nota, a los lados
static void acorde(double t0, const float *ms, int n, float dur, float v, float f0, float f1) { long i0 = lround(t0); int L = (int)(dur * PASO), R = 5000; static const float D[7] = {-.0115f, -.0068f, -.0025f, 0, .0025f, .0068f, .0115f}; float fa[6][7]; for (int k = 0; k < n; k++) for (int j = 0; j < 7; j++) fa[k][j] = az() * .5f + .5f; Svf l = {0}, r = {0}, hl = {0}, hr = {0}; for (int i = 0; i < L + R; i++) { float xl = 0, xr = 0; for (int k = 0; k < n; k++) { float f = nota(ms[k]) / SR; for (int j = 0; j < 7; j++) { float y = sierra(&fa[k][j], f * (1.f + D[j])), w = j / 6.f; xl += y * sqrtf(1.f - w * .85f); xr += y * sqrtf(.15f + w * .85f); } } float u = i / (float)(L + R), fc = f0 * powf(f1 / f0, u), e = i < L ? fminf(1.f, i / 900.f) : 1.f - (i - L) / (float)R; e *= v / sqrtf(n * 7.f); float a, b; lp(&hl, lp(&l, xl, fc, .9f, NULL, NULL), 230.f, .7f, NULL, &a); lp(&hr, lp(&r, xr, fc, .9f, NULL, NULL), 230.f, .7f, NULL, &b); pon(&aco, i0 + i, a * e, b * e); } }
// voz principal: dos cuadradas y una sierra con vibrato
static void voz(double t0, float m, float dur, float v, float desde) { long i0 = lround(t0); int L = (int)(dur * PASO), R = 2600; float a = 0, b = .3f, c = .6f; Svf s = {0}; for (int i = 0; i < L + R; i++) { float t = i / (float)SR, mm = m + (desde - m) * expf(-t * 55.f) + .13f * sinf(TAU * 5.6f * t) * fminf(1.f, t * 3.f), f = nota(mm) / SR, x = cuad(&a, f, .42f) * .5f + cuad(&b, f * 1.006f, .3f) * .4f + sierra(&c, f * .996f) * .6f, e = (i < L ? fminf(1.f, i / 120.f) * (.62f + .38f * expf(-t * 6.f)) : (1.f - (i - L) / (float)R) * .62f) * v, y = lp(&s, x * .55f, 2600.f + 5200.f * expf(-t * 5.f), 1.2f, NULL, NULL) * e; pon(&mel, i0 + i, y * .92f, y * 1.0f); } }

static void eco(Pista *p, float pasos, float re, float mz) { long d = lround(pasos * PASO); memcpy(&tmp, p, sizeof tmp); static float bl[N], br[N]; Svf fl = {0}, fr = {0}, hl = {0}, hr = {0}; memset(bl, 0, sizeof bl); memset(br, 0, sizeof br); for (int vuelta = 0; vuelta < 2; vuelta++) for (long i = 0; i < N; i++) { long j = (i - d + N) % N; float a, b; lp(&hl, lp(&fl, br[j] * re + tmp.l[j], 6500.f, .7f, NULL, NULL), 380.f, .7f, NULL, &a); lp(&hr, lp(&fr, bl[j] * re + tmp.r[j] * .25f, 5800.f, .7f, NULL, NULL), 380.f, .7f, NULL, &b); bl[i] = a; br[i] = b; } for (long i = 0; i < N; i++) { p->l[i] += bl[i] * mz; p->r[i] += br[i] * mz; } }
static void sala(Pista *p, float rt, float mz, float osc) { static const int D[8] = {1423, 1777, 2137, 2557, 3109, 3613, 4177, 4801}; static float B[8][4801]; float lf[8] = {0}; int ix[8] = {0}; memset(B, 0, sizeof B); memcpy(&tmp, p, sizeof tmp); float g[8]; for (int k = 0; k < 8; k++) g[k] = powf(10.f, -3.f * D[k] / (rt * SR)); for (int vuelta = 0; vuelta < 2; vuelta++) for (long i = 0; i < N; i++) { float x[8], s = 0; for (int k = 0; k < 8; k++) { x[k] = B[k][ix[k]]; lf[k] += (x[k] - lf[k]) * osc; x[k] = lf[k] * g[k]; s += x[k]; } s *= .25f; for (int k = 0; k < 8; k++) { B[k][ix[k]] = x[k] - s + (k & 1 ? tmp.r[i] : tmp.l[i]) * .35f; if (++ix[k] >= D[k]) ix[k] = 0; } if (vuelta) { p->l[i] += (x[0] - x[2] + x[4] - x[6]) * mz; p->r[i] += (x[1] - x[3] + x[5] - x[7]) * mz; } } }
static void bombea(Pista *p, float k) { for (long i = 0; i < N; i++) { float g = 1.f - k * duck[i]; p->l[i] *= g; p->r[i] *= g; } }
static void guarda(const char *d, const char *n, Pista *p, float techo) { char f[512]; snprintf(f, sizeof f, "%s/%s.f32", d, n); FILE *o = fopen(f, "wb"); double s = 0; float pk = 0; for (long i = 0; i < N; i++) { float v[2] = {tanhf(p->l[i] * techo), tanhf(p->r[i] * techo)}; s += v[0] * v[0] + v[1] * v[1]; pk = fmaxf(pk, fmaxf(fabsf(v[0]), fabsf(v[1]))); fwrite(v, 4, 2, o); } fclose(o); printf("%s rms %.3f pico %.2f\n", n, sqrt(s / N / 2), pk); }

int main(int c, char **a) {
  const char *sal = c > 1 ? a[1] : "."; const double B = PASO * 16;
  // fa menor. A: Fm Db Ab Eb · B: Bbm Db Eb C(sus)->C
  static const float RAIZ[16] = {29, 29, 25, 25, 32, 32, 27, 27, 34, 34, 25, 25, 27, 27, 24, 24};
  static const float AC[16][4] = {{53, 56, 60, 67}, {53, 56, 60, 67}, {53, 56, 61, 65}, {53, 56, 61, 65}, {51, 56, 60, 63}, {51, 56, 60, 63}, {51, 55, 58, 65}, {51, 55, 58, 65}, {53, 58, 61, 65}, {53, 58, 61, 65}, {53, 56, 61, 65}, {53, 56, 61, 68}, {51, 55, 58, 65}, {51, 55, 58, 67}, {53, 55, 60, 65}, {52, 55, 60, 64}};
  for (int b = 0; b < BARS; b++) { double t = b * B; int fin = b == 7 || b == 15;
    for (int k = 0; k < 4; k++) { if (!(b == 15 && k == 3)) bombo(t + k * 4 * PASO, 1.f); if (k & 1) palmada(t + k * 4 * PASO, .62f); plato(t + (k * 4 + 2) * PASO, .78f, .075f, .12f); }
    for (int k = 0; k < 16; k++) if (k % 4 != 2) plato(t + (k + (k & 1 ? .12 : 0)) * PASO, k % 4 == 0 ? .24f : .36f, .019f, k & 1 ? -.35f : .3f);
    if (b % 2) bombo(t + 14.0 * PASO, .55f); if (fin) { redoble(t + 8 * PASO, t + 16 * PASO); subida(t, t + 16 * PASO, .42f); } if (b % 8 == 0) golpeplato(t, .34f);
    // bajo a contratiempo con saltos de octava
    static const int PB[2][16] = {{0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 2, 0, 0, 1, 2}, {0, 0, 1, 1, 0, 0, 2, 0, 0, 1, 1, 0, 0, 0, 2, 1}}; float r = RAIZ[b]; for (int k = 0; k < 16; k++) { int x = PB[b & 1][k]; if (x) bajo(t + k * PASO, r + (x == 2 ? 24 : 12), k % 2 ? .85f : 1.5f, .74f, x == 2 ? 1.25f : .9f); } bajo(t, r + 12, 1.2f, .62f, .6f);
    // acordes sostenidos que respiran con el bombo
    acorde(t, AC[b], 4, 15.6f, .60f, b % 4 == 3 ? 1900.f : 3200.f, b % 4 == 3 ? 11000.f : 6200.f);
    // arpegio
    static const int PA[16] = {0, 2, 3, 1, 2, 0, 3, 2, 1, 3, 0, 2, 3, 1, 2, 3}; for (int k = 0; k < 16; k++) { float m = AC[b][PA[k]] + (k % 8 > 4 ? 12 : 0) + 12; pulso(&aco, t + k * PASO, m, (k % 4 == 0 ? .21f : .15f), .55f + .40f * (float)b / 15.f, k & 1 ? .45f : -.45f, .085f); } }
  // melodía: pregunta y respuesta de dos compases
  static const float ME[][4] = { // compás, semicorchea, nota, duración
    {0, 0, 72, 3}, {0, 3, 75, 3}, {0, 6, 79, 4}, {0, 11, 77, 2}, {0, 13, 75, 3}, {1, 0, 72, 5}, {1, 6, 70, 2}, {1, 8, 72, 6}, {2, 0, 73, 3}, {2, 3, 77, 3}, {2, 6, 80, 4}, {2, 11, 79, 2}, {2, 13, 77, 3}, {3, 0, 77, 6}, {3, 8, 75, 3}, {3, 11, 73, 4},
    {4, 0, 75, 3}, {4, 3, 80, 3}, {4, 6, 84, 4}, {4, 11, 82, 2}, {4, 13, 80, 3}, {5, 0, 79, 5}, {5, 6, 80, 2}, {5, 8, 75, 6}, {6, 0, 77, 3}, {6, 3, 79, 3}, {6, 6, 82, 4}, {6, 11, 79, 2}, {6, 13, 77, 3}, {7, 0, 75, 4}, {7, 4, 74, 3}, {7, 8, 70, 3}, {7, 11, 71, 2}, {7, 13, 71, 3},
    {8, 0, 73, 3}, {8, 3, 77, 3}, {8, 6, 82, 6}, {8, 13, 80, 3}, {9, 0, 77, 5}, {9, 6, 80, 2}, {9, 8, 82, 7}, {10, 0, 84, 3}, {10, 3, 80, 3}, {10, 6, 77, 5}, {10, 12, 80, 4}, {11, 0, 84, 6}, {11, 6, 85, 2}, {11, 8, 84, 4}, {11, 12, 80, 4},
    {12, 0, 82, 3}, {12, 3, 79, 3}, {12, 6, 75, 5}, {12, 12, 79, 4}, {13, 0, 82, 6}, {13, 6, 84, 2}, {13, 8, 82, 4}, {13, 12, 79, 4}, {14, 0, 77, 6}, {14, 6, 79, 6}, {14, 12, 84, 4}, {15, 0, 76, 6}, {15, 6, 79, 3}, {15, 9, 84, 6}};
  float ant = 72; for (unsigned i = 0; i < sizeof ME / sizeof ME[0]; i++) { double t = (ME[i][0] * 16 + ME[i][1]) * PASO; voz(t, ME[i][2], ME[i][3] * .92f, .34f, ant); pulso(&mel, t, ME[i][2] - 12, .12f, .8f, 0, .11f); ant = ME[i][2]; }
  // el resto baja un momento con cada bombo
  for (long i = 0; i < N; i++) { double q = fmod(i, PASO * 4) / SR; duck[i] = expf(-(float)q * 8.5f) * (1.f - expf(-(float)q * 900.f)); }
  eco(&aco, 3, .42f, .30f); eco(&mel, 3, .45f, .34f); bombea(&baj, .82f); bombea(&aco, .74f); bombea(&mel, .34f); sala(&aco, 1.7f, .24f, .6f); sala(&mel, 1.5f, .24f, .65f); sala(&bat, .7f, .07f, .5f);
  guarda(sal, "bateria", &bat, .80f); guarda(sal, "bajo", &baj, .72f); guarda(sal, "acordes", &aco, 1.25f); guarda(sal, "melodia", &mel, 1.25f); return 0;
}
