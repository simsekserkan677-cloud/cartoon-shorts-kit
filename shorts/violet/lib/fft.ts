// Violet short · THE WAVE SPECTRUM (no three.js, no React): a wind sea after Tessendorf, summed by FFT. Four patches of very different
// size (743, 163, 37, 9.3 m) each carry their own band of wave lengths; together they never show a repeating pattern.
// Everything is a pure function of time, so any frame can be drawn on its own.
export const N = 256, PATCH = [743, 163, 37, 9.3], NC = PATCH.length;
const TAU = Math.PI * 2, G = 9.81;
const cuts = [0, (6 * TAU) / PATCH[1], (6 * TAU) / PATCH[2], (6 * TAU) / PATCH[3], 1e9];
/** seeded random numbers with a normal distribution */
const gauss = (seed: number) => { let s = seed >>> 0; const u = () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; return () => Math.sqrt(-2 * Math.log(Math.max(1e-9, u()))) * Math.cos(TAU * u()); };
// ---- a plain radix-2 transform on interleaved rows
const rev = new Uint16Array(N), cosT = new Float64Array(N / 2), sinT = new Float64Array(N / 2); { const b = Math.log2(N); for (let i = 0; i < N; i++) { let r = 0; for (let k = 0; k < b; k++) if (i & (1 << k)) r |= 1 << (b - 1 - k); rev[i] = r; } for (let i = 0; i < N / 2; i++) { cosT[i] = Math.cos((TAU * i) / N); sinT[i] = Math.sin((TAU * i) / N); } }
const lr = new Float64Array(N), li = new Float64Array(N);
const line = (re: Float64Array, im: Float64Array, o: number, st: number) => { for (let i = 0; i < N; i++) { const j = o + rev[i] * st; lr[i] = re[j]; li[i] = im[j]; } for (let s = 2; s <= N; s <<= 1) { const h = s >> 1, q = N / s; for (let i = 0; i < N; i += s) for (let k = 0; k < h; k++) { const c = cosT[k * q], n = sinT[k * q], a = i + k, b = a + h, x = lr[b] * c - li[b] * n, y = lr[b] * n + li[b] * c; lr[b] = lr[a] - x; li[b] = li[a] - y; lr[a] += x; li[a] += y; } } for (let i = 0; i < N; i++) { const j = o + i * st; re[j] = lr[i]; im[j] = li[i]; } };
const ifft2 = (re: Float64Array, im: Float64Array, used: number) => { for (let r = 0; r < N; r++) if (r <= used || r >= N - used) line(re, im, r * N, 1); for (let c = 0; c < N; c++) line(re, im, c, N); };

type Band = { hr: Float64Array; hi: Float64Array; kx: Float64Array; kz: Float64Array; k: Float64Array; w: Float64Array; used: number };
/** wind (m/s) and its direction (rad); swell = a long, low, older sea from another direction */
export type Wind = { v?: number; dir?: number; fetch?: number };
const cache = new Map<string, Band[]>();
export const spectrum = (o: Wind = {}): Band[] => { const V = o.v ?? 10.5, dir = o.dir ?? 0.5, F = o.fetch ?? 180000, key = [V, dir, F].join(); if (cache.has(key)) return cache.get(key)!;
  const wp = 22 * Math.pow((G * G) / (V * F), 1 / 3), al = 0.076 * Math.pow((V * V) / (F * G), 0.22), S = (w: number) => { const s = w <= wp ? 0.07 : 0.09, r = Math.exp(-((w - wp) ** 2) / (2 * s * s * wp * wp)); return ((al * G * G) / w ** 5) * Math.exp(-1.25 * (wp / w) ** 4) * Math.pow(3.3, r); };
  const out = PATCH.map((P, c) => { const g = gauss(101 + c * 977), dk = TAU / P, hr = new Float64Array(N * N), hi = new Float64Array(N * N), kx = new Float64Array(N * N), kz = new Float64Array(N * N), kk = new Float64Array(N * N), w = new Float64Array(N * N); let used = 0; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = i < N / 2 ? i : i - N, b = j < N / 2 ? j : j - N, x = a * dk, z = b * dk, k = Math.hypot(x, z), q = j * N + i, r1 = g(), r2 = g(); kx[q] = x; kz[q] = z; kk[q] = k; if (k < 1e-6 || k < cuts[c] || k >= cuts[c + 1] || Math.abs(a) > 108 || Math.abs(b) > 108) continue; used = Math.max(used, Math.abs(b)); const om = Math.sqrt(G * k); w[q] = om; const th = Math.atan2(z, x) - dir, cs = Math.cos(th / 2), sp = Math.max(1.6, 9 * Math.pow(Math.min(wp / om, om / wp), 1.6)), D = Math.pow(cs * cs, sp) * (sp > 5 ? 1.18 : 0.72) * Math.sqrt(sp / Math.PI) * 0.62; const E = S(om) * (0.5 * Math.sqrt(G / k)) / k * D * dk * dk * Math.exp(-((k * 0.012) ** 2)), A = Math.sqrt(E / 2); hr[q] = r1 * A; hi[q] = r2 * A; } return { hr, hi, kx, kz, k: kk, w, used: used + 1 }; }); cache.set(key, out); return out; };

const bufs = Array.from({ length: 8 }, () => new Float64Array(N * N));
/** patch c at time t (s): heights, sideways pull, slopes, squeeze; chop = how sharp the crests are */
export type Field = { h: Float64Array; dx: Float64Array; dz: Float64Array; sx: Float64Array; sz: Float64Array; jx: Float64Array; jz: Float64Array; jc: Float64Array };
const build = (b: Band, t: number, full: boolean): Field => { const [ar, ai, br, bi, cr, ci, dr, di] = bufs; for (const q of bufs) q.fill(0); const n2 = N * N; for (let j = 0; j < N; j++) { const jm = (N - j) % N; if (j > b.used && j < N - b.used) continue; for (let i = 0; i < N; i++) { const q = j * N + i, m = jm * N + ((N - i) % N), w = b.w[q]; if (!w && !b.w[m]) continue; const om = w || b.w[m], c = Math.cos(om * t), s = Math.sin(om * t), x = b.hr[q], y = b.hi[q], u = b.hr[m], v = b.hi[m], hr = x * c + y * s + (u * c + v * s), hi = y * c - x * s - (v * c - u * s), kx = b.kx[q], kz = b.kz[q], ik = 1 / b.k[q];
  // each transform carries two real fields: F = A + iB
  { const dxr = hi * kx * ik, dxi = -hr * kx * ik; ar[q] = hr - dxi; ai[q] = hi + dxr; void dxr; }                                              // h + i·Dx
  { const dzr = hi * kz * ik, dzi = -hr * kz * ik, jcR = (kx * kz * ik) * hr, jcI = (kx * kz * ik) * hi; br[q] = dzr - jcI; bi[q] = dzi + jcR; }        // Dz + i·dDx/dz
  { const a = kx * kx * ik, d = kz * kz * ik; cr[q] = a * hr - d * hi; ci[q] = a * hi + d * hr; }                                                    // dDx/dx + i·dDz/dz
  if (full) { const sxr = -hi * kx, sxi = hr * kx, szr = -hi * kz, szi = hr * kz; dr[q] = sxr - szi; di[q] = sxi + szr; } } }                          // dh/dx + i·dh/dz
  void n2; ifft2(ar, ai, b.used); ifft2(br, bi, b.used); ifft2(cr, ci, b.used); if (full) ifft2(dr, di, b.used); return { h: ar, dx: ai, dz: br, jc: bi, jx: cr, jz: ci, sx: dr, sz: di }; };
export const field = (sp: Band[], c: number, t: number) => build(sp[c], t, true);
/** white water: where the crests were squeezed together during the last seconds (it stays for a while and thins out) */
export const squeeze = (sp: Band[], c: number, t: number, chop: number, lags: number[], out: Float32Array) => { out.fill(0); for (const l of lags) { const f = build(sp[c], t - l, false), k = Math.exp(-l / 2.6); for (let i = 0; i < N * N; i++) { const j = (1 - chop * f.jx[i]) * (1 - chop * f.jz[i]) - (chop * f.jc[i]) ** 2, v = (1 - j) * k; if (v > out[i]) out[i] = v; } } return out; };
