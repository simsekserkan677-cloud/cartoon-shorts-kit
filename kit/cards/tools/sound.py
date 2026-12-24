"""CARDS · SOUND: instruments, effects of things and animals, and the mix, all made in code (no samples, no licences). Needs numpy and scipy.
How to use it: shorts/_template/music.py (a whole small score) and docs/ARACLAR.md.

Rules that are built in:
- no sound ever comes out of a character: there is no laugh, shout, cry or gasp here, and none may be added. The only human voice is the narrator.
- the voice is never changed; music = half of it (-6 dB, also ridden per 3 s, -8..+3 dB), no ducking; effects stay under the voice; the mix has -14 LUFS.
- the limiter stands at -2.7 dB because AAC adds up to 1.4 dB to the peaks: the finished file then peaks near -2 dB (at -1 it went over 0)."""
import os, sys
import numpy as np
from scipy import signal
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../audio"))
from loudness import SR, db_to_gain, integrated, momentary_max, read_audio, true_peak, write_wav  # noqa: E402
rng = np.random.default_rng(1883)
hz = lambda m: 440.0 * 2 ** ((m - 69) / 12)
tt = lambda n: np.arange(n) / SR
bp = lambda lo, hi, x, o=2: signal.sosfilt(signal.butter(o, [lo, hi], "bandpass", fs=SR, output="sos"), x)
lp = lambda f, x: signal.sosfilt(signal.butter(2, f, "lowpass", fs=SR, output="sos"), x)
hp = lambda f, x: signal.sosfilt(signal.butter(2, f, "highpass", fs=SR, output="sos"), x)


def adsr(n, a, s, r, hold):
    t = np.arange(n) / SR
    return np.clip(t / a, 0, 1) * (s + (1 - s) * np.exp(-t * 9)) * np.clip(1 - (t - hold) / r, 0, 1)


class Bus:
    """one instrument in the room: n = samples of the film, pan -1..1, level"""
    def __init__(self, n, pan, level): self.n = n; self.x = np.zeros(n + 5 * SR); self.pan, self.level = pan, level
    def add(self, t, s):
        i = max(0, int(t * SR)); j = min(len(self.x), i + len(s))
        if j > i: self.x[i:j] += s[: j - i]
    def st(self): th = (self.pan + 1) * np.pi / 4; return self.level * np.sqrt(2) * np.stack([self.x[:self.n] * np.cos(th), self.x[:self.n] * np.sin(th)])


# ---- instruments: tuba(midi, seconds, loudness) … ----
def tuba(m, l, v=1.0):
    n = int((l + 0.1) * SR); t = tt(n); f = hz(m) * (1 - 0.02 * np.exp(-t * 60)); p = 2 * np.pi * np.cumsum(f) / SR
    return v * sum(a * np.sin(k * p) for k, a in ((1, 1), (2, 0.55), (3, 0.3), (4, 0.12), (5, 0.06))) * adsr(n, 0.018, 0.55, 0.08, l)


def banjo(m, v=1.0):
    n = int(0.55 * SR); t = tt(n); f = hz(m)
    return v * (sum((0.72 ** k) * np.sin(2 * np.pi * f * (k + 1) * (1 + 0.0003 * k * k) * t) * np.exp(-t * (8 + 3 * k)) for k in range(9)) + 0.5 * bp(900, 3200, rng.standard_normal(n)) * np.exp(-t * 90)) * (1 - np.exp(-t * 900))


def pizz(m, v=1.0):
    n = int(0.7 * SR); t = tt(n); f = hz(m)
    return v * sum((0.55 ** k) * np.sin(2 * np.pi * f * (k + 1) * t) for k in range(6)) * np.exp(-t * 7.5) * (1 - np.exp(-t * 420))


def clar(m, l, v=1.0, slide=0.0):
    n = int((l + 0.07) * SR); t = tt(n); f = hz(m + slide * np.exp(-t * 28)) * (1 + 0.0045 * np.sin(2 * np.pi * 5.4 * t) * np.clip((t - 0.14) / 0.2, 0, 1)); p = 2 * np.pi * np.cumsum(f) / SR
    return v * sum(a * np.sin(k * p) for k, a in ((1, 1), (2, 0.07), (3, 0.42), (4, 0.06), (5, 0.24), (7, 0.12), (9, 0.05))) * adsr(n, 0.016, 0.75, 0.05, l)


def horn(m, l, v=1.0, slide=0.0, wah=0.0):
    """trumpet or trombone; wah = the hand opens in front of the bell"""
    n = int((l + 0.1) * SR); t = tt(n); f = hz(m + slide * np.clip(t / max(l, 0.05), 0, 1)) * (1 + 0.005 * np.sin(2 * np.pi * 5.8 * t)); p = np.cumsum(f) / SR; s = 2 * (p % 1.0) - 1; lo, hi = lp(700, s), lp(2600, s); k = np.clip(np.sin(np.pi * np.clip(t / max(l, 0.05), 0, 1)), 0, 1) if wah else 0.55
    return v * 0.8 * (lo * (1 - k) + hi * k) * adsr(n, 0.022, 0.8, 0.08, l)


def xylo(m, v=1.0):
    n = int(0.45 * SR); t = tt(n); f = hz(m)
    return v * (np.sin(2 * np.pi * f * t) * np.exp(-t * 11) + 0.4 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 26) + 0.2 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 60)) * (1 - np.exp(-t * 1500))


def strings(ms, l, v=1.0, trem=0.0, a=0.35):
    n = int((l + 0.7) * SR); t = tt(n); s = np.zeros(n)
    for m in ms:
        for d in (-0.1, 0.0, 0.09): s += 2 * ((hz(m + d) * t + rng.random()) % 1.0) - 1
    e = np.clip(t / a, 0, 1) * np.clip(1 - (t - l) / 0.7, 0, 1); return v * lp(1700, s) / (3 * len(ms)) * e * (1 - 0.55 * trem * (0.5 + 0.5 * np.sin(2 * np.pi * 11 * t)))


def piano(m, v=1.0):
    n = int(2.6 * SR); t = tt(n); f = hz(m)
    return v * sum((0.52 ** k) * np.sin(2 * np.pi * f * (k + 1) * (1 + 0.0004 * k * k) * t) * np.exp(-t * (1.4 + 0.9 * k)) for k in range(6)) * (1 - np.exp(-t * 800))


def drum(v=1.0): n = int(0.35 * SR); t = tt(n); return v * np.sin(2 * np.pi * np.cumsum(48 + 70 * np.exp(-t * 30)) / SR) * np.exp(-t * 11)
def snare(v=1.0): n = int(0.16 * SR); t = tt(n); return v * (0.5 * hp(1800, rng.standard_normal(n)) * np.exp(-t * 32) + 0.5 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 40))
def block(f=900, v=1.0): n = int(0.12 * SR); t = tt(n); return v * (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.52 * t)) * np.exp(-t * 48)
def cym(v=1.0): n = int(1.3 * SR); t = tt(n); return v * 0.4 * hp(4500, rng.standard_normal(n)) * np.exp(-t * 4.2)


def orchestra(frames):
    """the buses of a small band for a film of so many frames (30 a second)"""
    n = int(frames / 30 * SR)
    return {k: Bus(n, p, l) for k, p, l in (("tuba", 0.0, 0.42), ("banjo", -0.35, 0.13), ("pizz", 0.25, 0.3), ("clar", 0.2, 0.2), ("horn", -0.2, 0.26), ("xylo", 0.4, 0.2), ("str", 0.0, 0.62), ("pno", -0.1, 0.26), ("perc", 0.08, 0.3))}


# chords: root (bass), fifth, notes of the after-beat
C = {"Cm": (36, 43, (60, 63, 67)), "G7": (43, 38, (59, 62, 65)), "Fm": (41, 36, (60, 65, 68)), "Ab": (44, 39, (60, 63, 68)), "Eb": (39, 46, (58, 63, 67)), "Bb7": (46, 41, (58, 62, 68)), "D7": (38, 45, (60, 66, 69)), "Dim": (42, 36, (60, 63, 66)), "C7": (36, 43, (58, 64, 67)), "F7": (41, 36, (57, 63, 69))}


def stride(B, t0, t1, bt, ch, v=1.0, drums=True, fast=False):
    i, t = 0, t0
    while t < t1 - 0.05:
        r, f, up = C[ch[(i // 2) % len(ch)]]; B["tuba"].add(t, tuba(f if i % 2 else r, bt * 0.42, v))
        for k in ((0.5,) if not fast else (0.5, 0.75)):
            if t + k * bt < t1: [B["banjo"].add(t + k * bt + 0.004 * q, banjo(n, v * (1 if k == 0.5 else 0.6))) for q, n in enumerate(up)]
        if drums: B["perc"].add(t, drum(0.8 * v)); B["perc"].add(t + bt / 2, snare(0.5 * v))
        if fast: B["perc"].add(t + bt / 4, block(1100, 0.35 * v)); B["perc"].add(t + bt * 0.75, block(1100, 0.35 * v))
        i += 1; t += bt


def tune(t0, t1, bt, notes, span, play, tr=0):
    k = 0
    while t0 + k * span * bt < t1:
        for b, l, n in notes:
            t = t0 + (k * span + b) * bt
            if t < t1 - 0.06: play(t, min(l * bt * 0.9, t1 - t), n + tr)
        k += 1


def tune(t0, t1, bt, notes, span, play, tr=0):
    k = 0
    while t0 + k * span * bt < t1:
        for b, l, n in notes:
            t = t0 + (k * span + b) * bt
            if t < t1 - 0.06: play(t, min(l * bt * 0.9, t1 - t), n + tr)
        k += 1


def room(B):
    """all buses together in a small hall"""
    m = sum(b.st() for b in B.values()); t = tt(int(1.1 * SR)); n = m.shape[1]
    for ch in range(2): ir = rng.standard_normal(len(t)) * np.exp(-t * 5) * 0.05; ir[0] = 1.0; m[ch] = signal.fftconvolve(m[ch], ir)[:n]
    m[:, -int(0.12 * SR):] *= np.linspace(1, 0, int(0.12 * SR)); return m


# ---- effects: things and animals only ----
def e_stamp(): n = int(0.4 * SR); t = tt(n); return np.sin(2 * np.pi * np.cumsum(60 + 110 * np.exp(-t * 40)) / SR) * np.exp(-t * 15) + 1.6 * bp(300, 1600, rng.standard_normal(n)) * np.exp(-t * 55)
def e_knock(f=420): n = int(0.25 * SR); t = tt(n); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 32) + 0.6 * np.sin(2 * np.pi * f * 2.3 * t) * np.exp(-t * 48) + bp(800, 4000, rng.standard_normal(n)) * np.exp(-t * 90))
def e_nail(): n = int(0.3 * SR); t = tt(n); return np.pad(e_knock(300), (0, n - int(0.25 * SR))) + 0.45 * sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, d in ((2350, 22), (3720, 30), (5230, 40)))
def e_coin():
    n = int(0.5 * SR); t = tt(n); f = 3300 + 2300 * rng.random(); return sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * d) for k, a, d in ((1, 1, 12), (1.51, 0.6, 16), (2.37, 0.4, 24)))
def e_coins(l, r):
    s = np.zeros(int((l + 0.6) * SR))
    for _ in range(int(l * r)): i = int(rng.random() * l * SR); c = e_coin() * (0.3 + 0.7 * rng.random()); s[i:i + len(c)] += c[: len(s) - i]
    return s
def e_neigh():
    l = 1.25; n = int(l * SR); t = tt(n); f = np.interp(t, (0, 0.15, 0.5, 0.9, 1.25), (650, 1250, 1050, 720, 380)) * (1 + 0.07 * np.sin(2 * np.pi * 13 * t) * np.clip(t / 0.2, 0, 1)); s = 2 * ((np.cumsum(f) / SR) % 1) - 1 + 0.35 * rng.standard_normal(n)
    return (bp(700, 1500, s) + 0.8 * bp(1700, 3300, s)) * np.clip(t / 0.05, 0, 1) * np.clip((l - t) / 0.35, 0, 1) * (1 - 0.35 * np.abs(np.sin(2 * np.pi * 6.5 * t)))
def e_whistle(l): n = int(l * SR); t = tt(n); f = 2700 + 130 * np.sin(2 * np.pi * 34 * t); p = 2 * np.pi * np.cumsum(f) / SR; return (np.sin(p) + 0.25 * np.sin(2 * p) + 0.12 * hp(2500, rng.standard_normal(n))) * (0.65 + 0.35 * np.sin(2 * np.pi * 34 * t)) * np.clip(t / 0.02, 0, 1) * np.clip((l - t) / 0.04, 0, 1)
def e_creak(l=0.8):
    n = int(l * SR); t = tt(n); s = np.zeros(n); i = 0.0
    while i < l - 0.03: a = int(i * SR); m = int(0.02 * SR); u = tt(m); f = 520 + 420 * np.sin(np.pi * i / l); s[a:a + m] += (np.sin(2 * np.pi * f * u) + 0.6 * np.sin(2 * np.pi * f * 2.7 * u)) * np.exp(-u * 160); i += 0.011 + 0.012 * (1 - np.sin(np.pi * i / l)) + 0.002 * rng.random()
    return s
def e_slam(): n = int(1.6 * SR); t = tt(n); return 1.3 * np.sin(2 * np.pi * np.cumsum(46 + 60 * np.exp(-t * 25)) / SR) * np.exp(-t * 7) + 1.2 * bp(200, 1800, rng.standard_normal(n)) * np.exp(-t * 26) + 0.4 * sum(np.sin(2 * np.pi * f * t + f) * np.exp(-t * d) for f, d in ((233, 3), (412, 3.6), (655, 4.4), (1130, 6)))
def e_horn(): n = int(1.5 * SR); t = tt(n); return lp(900, sum(2 * ((f * t) % 1) - 1 for f in (98, 98.6, 147))) * np.clip(t / 0.12, 0, 1) * np.clip((1.5 - t) / 0.4, 0, 1)
def e_gull(): n = int(0.4 * SR); t = tt(n); f = 1500 + 900 * np.sin(np.pi * t / 0.4); return bp(1300, 4200, 2 * ((np.cumsum(f) / SR) % 1) - 1) * np.sin(np.pi * t / 0.4) ** 0.6
def e_whoosh(l=0.4, lo=400, hi=2600): n = int(l * SR); t = tt(n); return bp(lo, hi, rng.standard_normal(n)) * np.sin(np.pi * t / l) ** 2
def e_step(f=900): n = int(0.09 * SR); t = tt(n); return bp(150, f, rng.standard_normal(n)) * np.exp(-t * 50)
def e_pop(): n = int(0.14 * SR); t = tt(n); return np.sin(2 * np.pi * np.cumsum(380 + 5200 * t) / SR) * np.exp(-t * 28)
def e_ting(): n = int(0.9 * SR); t = tt(n); return sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in ((2093, 1, 6), (4186, 0.4, 9), (6270, 0.2, 14)))


def effects(FX, lv, n):
    """FX = (frame, sound, dB against the voice, pan); lv = loudness of the voice; n = samples"""
    fx = np.zeros((2, n))
    for f, mk, db, pan in FX:
        s = np.asarray(mk(), float); s = np.concatenate([np.zeros(SR // 5), s, np.zeros(SR // 5)]); st = np.stack([s, s]); st = st * db_to_gain(lv + db - momentary_max(st)); th = (pan + 1) * np.pi / 4; i = int(f / 30 * SR) - SR // 5; a = max(0, -i); i = max(0, i); j = min(n, i + st.shape[1] - a)
        if j > i: fx[:, i:j] += st[:, a:a + j - i] * np.array([[np.cos(th)], [np.sin(th)]]) * np.sqrt(2)
    return fx


def mix(voice_path, music, FX, out_mix, out_music=None, out_sfx=None):
    """voice untouched + music at half its level + effects → one file at -14 LUFS; prints the levels, because nobody here can listen"""
    n = music.shape[1]; v, _ = read_audio(voice_path, SR); v = np.atleast_2d(v); v = np.vstack([v, v]) if v.shape[0] == 1 else v; v = v[:, :n] if v.shape[1] >= n else np.pad(v, ((0, 0), (0, n - v.shape[1]))); lv = integrated(v)
    m = music * db_to_gain((lv - 6.0) - integrated(music)); hop, win = int(0.25 * SR), int(3.0 * SR); cs, gs = [], []
    for c in range(0, n, hop):
        a, b = max(0, c - win // 2), min(n, c + win // 2); lm, lvv = integrated(m[:, a:b]), integrated(v[:, a:b]); cs.append(c); gs.append(float(np.clip((lvv - 6.0) - lm, -8, 3)) if np.isfinite(lm) and np.isfinite(lvv) else 0.0)
    gs = np.convolve(np.pad(gs, 3, mode="edge"), np.ones(7) / 7, mode="same")[3:-3]; m = m * db_to_gain(np.interp(np.arange(n), cs, gs))[None, :]; m = m * db_to_gain((lv - 6.0) - integrated(m)); fx = effects(FX, lv, n)
    raw = v + m + fx; thr = db_to_gain(-2.7); k = thr * 0.8; gain = db_to_gain(-14.0 - integrated(raw)); limit = lambda x: np.where(np.abs(x) > k, np.sign(x) * (k + (thr - k) * np.tanh((np.abs(x) - k) / (thr - k))), x)
    for _ in range(3): used = gain; gain = used * db_to_gain(-14.0 - integrated(limit(raw * used)))
    out = limit(raw * used); write_wav(out_mix, out)
    for p, x in ((out_music, m), (out_sfx, fx)):
        if p: write_wav(p, x)
    print(f"voice {lv:.1f} LUFS · music {integrated(m) - lv:+.1f} dB vs voice" + (f", effects {integrated(fx) - lv:+.1f} dB" if FX else "") + f" · mix {integrated(out):.1f} LUFS, true peak {true_peak(out):.1f} dBTP, {n / SR:.3f} s")
    print("music against voice per 3 s:", " ".join(f"{integrated(m[:, int(x * SR):int((x + 3) * SR)]) - integrated(v[:, int(x * SR):int((x + 3) * SR)]):+.0f}" for x in np.arange(0, n / SR - 3, 3.0)))
