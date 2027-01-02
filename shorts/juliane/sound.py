"""Juliane short · SOUND: the voice untouched + quiet effects of wind, weather, animals and water. NO music, no human sound. Levels are measured against the voice.
  python3 shorts/juliane/sound.py <voice.mp3> <out dir>"""
import os, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../kit/cards/tools"))
from sound import SR, bp, db_to_gain, hp, integrated, lp, momentary_max, read_audio, signal, true_peak, tt, write_wav  # noqa: E402
rng = np.random.default_rng(1971); FR = 1784; N = int(FR / 30 * SR); W = lambda n: rng.standard_normal(n)
def slow(n, hz, lo, hi):  # a soft random curve between lo and hi
    k = max(4, int(n / SR * hz) + 4); return lo + (hi - lo) * np.interp(np.arange(n), np.linspace(0, n, k), np.convolve(rng.random(k + 2), [0.25, 0.5, 0.25], "valid"))
def pair(mk): return np.stack([mk(), mk()])
def wind(n, lo=180, hi=900): return pair(lambda: bp(lo, hi, W(n)) * slow(n, 1.2, 0.5, 1.2) + 0.5 * lp(160, W(n)) * slow(n, 0.8, 0.4, 1.2) + 0.12 * bp(900, 2600, W(n)) * slow(n, 2.5, 0, 1))
def rain(n): return pair(lambda: 0.7 * hp(2200, W(n)) + 0.5 * bp(500, 2200, W(n)) * slow(n, 3, 0.7, 1.1))
def props(n, f=82):  # turboprops: blades, far and round
    t = tt(n); s = sum(a * np.sin(2 * np.pi * f * k * t + 0.6 * np.sin(2 * np.pi * 0.7 * t) * k) for k, a in ((1, 1), (2, 0.6), (3, 0.3), (4, 0.16))); return np.stack([s, np.roll(s, 300)]) * (0.85 + 0.15 * np.sin(2 * np.pi * 1.3 * t)) + 0.5 * pair(lambda: bp(150, 700, W(n)))
def insects(n, f=4700, rate=17, dense=1.0):
    t = tt(n); a = bp(f - 350, f + 350, W(n)) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * rate * t)) * 0.6) * slow(n, 0.7, 0.4, 1.0); b = np.sin(2 * np.pi * (f * 0.72) * t) * (np.sin(2 * np.pi * (rate * 1.7) * t) > 0.2) * (np.sin(2 * np.pi * 0.45 * t) > -0.2) * 0.25; b = lp(6000, b); return np.stack([a + 0.6 * b, 0.7 * bp(f - 500, f + 200, W(n)) * slow(n, 0.7, 0.4, 1) + b]) * dense
def brook(n):
    s = pair(lambda: bp(350, 1800, W(n)) * slow(n, 6, 0.3, 1.0) + 0.35 * bp(1800, 4200, W(n)) * slow(n, 9, 0.1, 1))
    for _ in range(int(n / SR * 9)):  # bubbles
        m = int(0.07 * SR); u = tt(m); f0 = 420 + 900 * rng.random(); b = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 3.5 * u)) / SR) * np.exp(-u * 60) * (0.4 + rng.random()); i = int(rng.random() * (n - m)); s[:, i:i + m] += np.outer([0.4 + 0.6 * rng.random(), 0.4 + 0.6 * rng.random()], b) * 0.9
    return s
def lake(n): return pair(lambda: bp(200, 900, W(n)) * slow(n, 1.6, 0.0, 1.0) ** 2)
def motor(n):  # a small river boat, far away: putt-putt
    s = np.zeros(n); i = 0.0
    while i < n / SR - 0.1: m = int(0.09 * SR); u = tt(m); k = int(i * SR); s[k:k + m] += (np.sin(2 * np.pi * (95 + 20 * rng.random()) * u) + 0.5 * bp(200, 900, W(m))) * np.exp(-u * 45) * (0.8 + 0.3 * rng.random()); i += 0.118 + 0.006 * rng.random()
    return np.stack([0.7 * s, s])
# ---- single things ----
def thunder(l=2.6, near=0.0):
    n = int(l * SR); t = tt(n); s = lp(150, W(n)) * 3.0 * np.exp(-t * 1.5) * slow(n, 7, 0.3, 1.2) * np.clip(t / (0.02 + 0.1 * (1 - near)), 0, 1) + lp(420, W(n)) * np.exp(-t * 2.6) * slow(n, 9, 0.2, 1)
    return s + near * (1.2 * hp(900, W(n)) * np.exp(-t * 26) + 0.8 * bp(300, 2500, W(n)) * np.exp(-t * 11))
def breaking():
    n = int(1.7 * SR); t = tt(n); s = lp(200, W(n)) * 2.2 * np.exp(-t * 3) + bp(250, 1600, W(n)) * np.exp(-t * 4.5) * slow(n, 24, 0, 1.3)
    for f, d in ((171, 3), (263, 3.6), (437, 4.6), (731, 6), (1190, 8)): s += 0.16 * np.sin(2 * np.pi * f * t * (1 - 0.03 * t) + f) * np.exp(-t * d)
    return s
def bird(kind):
    if kind == 0: k, L, f0, f1 = 4, 0.07, 3100, 4200
    elif kind == 1: k, L, f0, f1 = 2, 0.22, 2300, 1750
    elif kind == 2: k, L, f0, f1 = 7, 0.045, 4400, 3700
    else: k, L, f0, f1 = 3, 0.13, 1500, 2100
    out = []
    for j in range(k): m = int(L * SR); u = tt(m) / L; f = f0 + (f1 - f0) * u + 160 * np.sin(2 * np.pi * 3 * u); out += [np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * u) ** 1.2 * (1 - 0.1 * j), np.zeros(int(L * 0.7 * SR))]
    s = np.concatenate(out + [np.zeros(int(0.5 * SR))]); e = int(0.11 * SR); r = s.copy(); r[e:] += 0.3 * s[:-e]; r[2 * e:] += 0.14 * s[:-2 * e]; return lp(5200, r)
def splash(l=0.5): n = int(l * SR); t = tt(n); return bp(400, 2600, W(n)) * np.sin(np.pi * np.clip(t / l, 0, 1)) ** 1.5 + 0.4 * lp(300, W(n)) * np.exp(-t * 9)
def step(): n = int(0.12 * SR); t = tt(n); return lp(420, W(n)) * np.exp(-t * 42)
def pour(l):
    n = int(l * SR); t = tt(n); s = 0.4 * bp(900, 3200, W(n)) * slow(n, 14, 0.4, 1); i = 0.0
    while i < l - 0.1: m = int(0.08 * SR); u = tt(m); k = int(i * SR); s[k:k + m] += np.sin(2 * np.pi * np.cumsum((330 + 500 * i / l) * (1 + 2.2 * u)) / SR) * np.exp(-u * 42); i += 0.085 + 0.05 * rng.random()
    return s * np.clip(t / 0.08, 0, 1) * np.clip((l - t) / 0.15, 0, 1)

def main(voice, out):
    v, _ = read_audio(voice, SR); v = np.atleast_2d(v); v = np.vstack([v, v]) if len(v) == 1 else v; v = v[:, :N] if v.shape[1] >= N else np.pad(v, ((0, 0), (0, N - v.shape[1]))); lv = integrated(v); fx = np.zeros((2, N))
    # beds: first and last frame, sound, dB against the voice, soft start and end (frames)
    BED = [(0, 272, wind, -17, 4, 14), (262, 470, props, -25, 14, 14), (262, 470, lambda n: insects(n, 3900, 13, 0.7), -31, 14, 14), (463, 588, props, -23, 8, 6), (463, 650, rain, -20, 8, 12), (463, 650, wind, -20, 8, 14), (583, 650, wind, -16, 4, 14),
           (643, 1276, insects, -27, 12, 12), (1266, 1430, insects, -27, 12, 12), (1420, 1560, insects, -28, 12, 12), (900, 1096, brook, -25, 12, 12), (1091, 1274, brook, -21, 8, 12), (1366, 1430, brook, -26, 10, 10), (1424, 1490, brook, -23, 10, 12),
           (1483, 1672, lake, -25, 10, 12), (1484, 1640, motor, -22, 12, 50), (1550, 1784, lambda n: insects(n, 3600, 11, 0.8), -29, 16, 20), (1664, 1784, lake, -22, 12, 20)]
    for a, b, mk, db, i, o in BED:
        n = int((b - a) / 30 * SR); s = mk(n); s = s * db_to_gain(lv + db - integrated(s)); t = np.arange(n) / SR * 30; e = np.clip(t / i, 0, 1) * np.clip((b - a - t) / o, 0, 1); k = int(a / 30 * SR); m = min(n, N - k); fx[:, k:k + m] += (s * np.sin(np.pi / 2 * e) ** 2)[:, :m]
    ONE = [(468, lambda: thunder(2.4), -12, -0.4), (512, lambda: thunder(1.8), -16, 0.5), (545, lambda: thunder(2.6, 1), -6, 0.1), (584, breaking, -7, 0), (612, lambda: thunder(2.4), -13, 0.4)]
    ONE += [(f, step, -23, p) for f, p in zip(range(272, 460, 17), [-0.2, 0.15] * 9)]
    ONE += [(f, (lambda k=k: bird(k)), d, p) for f, k, d, p in ((652, 1, -20, -0.6), (690, 0, -21, 0.6), (715, 3, -20, 0.3), (764, 2, -23, -0.5), (813, 1, -20, 0.6), (884, 0, -21, -0.3), (906, 3, -20, 0.5), (952, 0, -20, -0.6), (1001, 1, -20, 0.5), (1034, 2, -23, -0.2), (1078, 3, -20, 0.4), (1140, 1, -20, -0.5), (1206, 0, -23, 0.6), (1252, 3, -21, -0.6), (1310, 1, -21, 0.5), (1361, 2, -24, -0.5), (1410, 0, -21, 0.4), (1478, 3, -21, -0.5), (1540, 1, -22, 0.5))]
    ONE += [(1153, splash, -19, 0.1), (1166, splash, -20, -0.1), (1179, splash, -19, 0.1), (1193, lambda: splash(0.8), -16, 0), (1209, lambda: splash(0.8), -17, 0.1), (1236, lambda: splash(0.9), -18, -0.5), (1334, lambda: pour(0.95), -16, 0), (1380, lambda: pour(1.3), -18, -0.1)]
    for f, mk, db, p in ONE:
        s = np.asarray(mk(), float); q = np.stack([np.pad(s, SR // 5)] * 2); s = s * db_to_gain(lv + db - momentary_max(q)); th = (p + 1) * np.pi / 4; k = int(f / 30 * SR); m = min(len(s), N - k); fx[:, k:k + m] += np.sqrt(2) * np.array([[np.cos(th)], [np.sin(th)]]) * s[:m]
    e = int(0.35 * SR); fx[:, -e:] *= np.linspace(1, 0, e) ** 1.5
    raw = v + fx; thr = db_to_gain(-2.7); k = thr * 0.8; lim = lambda x: np.where(np.abs(x) > k, np.sign(x) * (k + (thr - k) * np.tanh((np.abs(x) - k) / (thr - k))), x); g = db_to_gain(-14.0 - integrated(raw))
    for _ in range(4): used = g; g = used * db_to_gain(-14.0 - integrated(lim(raw * used)))
    o = lim(raw * used); os.makedirs(out, exist_ok=True); write_wav(f"{out}/mix.wav", o); write_wav(f"{out}/fx.wav", fx)
    print(f"voice {lv:.1f} LUFS · effects {integrated(fx) - lv:+.1f} dB against it · mix {integrated(o):.1f} LUFS, peak {true_peak(o):.1f} dBTP, {N / SR:.3f} s")
    # second by second: how far the effects lie under the voice while he speaks
    r = lambda x, a: 20 * np.log10(np.sqrt(np.mean(x[:, int(a * SR):int((a + 1) * SR)] ** 2)) + 1e-9); print("effects under the voice, each second:", " ".join(f"{r(fx, a) - r(v, a):+.0f}" for a in range(59)))
    print("speech band 300-4000 Hz:", " ".join(f"{r(bp(300, 4000, fx), a) - r(bp(300, 4000, v), a):+.0f}" for a in range(59)))
main(*sys.argv[1:3])
