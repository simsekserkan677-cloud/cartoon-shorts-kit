"""Parker short: an original, synthesized ragtime score, the sound effects the user asked for, and the mix.

  music.py <voice.mp3> <out_music.wav> <out_sfx.wav> <out_mix.wav>        (needs numpy and scipy)

Score (C minor / E flat, times from the words; tuba and banjo stride, clarinet, muted trumpet, xylophone, pizzicato):
  0.0 the swindler's theme · 5.6 the harbour, light · 13.6 sly pizzicato · 18.5 the laugh: trombone falls · 21.9 the office, on tiptoe, a sour chord on "fake"
  30.7 the laugh dies: one held string · 34.9 the toll booth: a march that turns into a gallop · 45.5 the theme again, far away · 50.0 locked up · 54.3 tiptoe
  57.7 the guard: everything holds its breath, then the gallop · 60.2 prison, slow · 62.7 the theme, last button on the wink
Mix: the voice is untouched; the music is HALF the voice level (-6 dB, integrated and ridden per 3 s), no ducking, no compression; the effects stay under the voice; -14 LUFS, peak limit -1 dBTP."""
import os, sys
import numpy as np
from scipy import signal
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../audio"))
from loudness import SR, db_to_gain, integrated, momentary_max, read_audio, true_peak, write_wav  # noqa: E402
FR = 2027; DUR = FR / 30; N = int(DUR * SR); rng = np.random.default_rng(1883)
hz = lambda m: 440.0 * 2 ** ((m - 69) / 12)
tt = lambda n: np.arange(n) / SR
bp = lambda lo, hi, x, o=2: signal.sosfilt(signal.butter(o, [lo, hi], "bandpass", fs=SR, output="sos"), x)
lp = lambda f, x: signal.sosfilt(signal.butter(2, f, "lowpass", fs=SR, output="sos"), x)
hp = lambda f, x: signal.sosfilt(signal.butter(2, f, "highpass", fs=SR, output="sos"), x)


def adsr(n, a, s, r, hold):
    t = np.arange(n) / SR
    return np.clip(t / a, 0, 1) * (s + (1 - s) * np.exp(-t * 9)) * np.clip(1 - (t - hold) / r, 0, 1)


class Bus:
    def __init__(self, pan, level): self.x = np.zeros(N + 5 * SR); self.pan, self.level = pan, level
    def add(self, t, s):
        i = max(0, int(t * SR)); j = min(len(self.x), i + len(s))
        if j > i: self.x[i:j] += s[: j - i]
    def st(self): th = (self.pan + 1) * np.pi / 4; return self.level * np.sqrt(2) * np.stack([self.x[:N] * np.cos(th), self.x[:N] * np.sin(th)])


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


B = {k: Bus(p, l) for k, p, l in (("tuba", 0.0, 0.42), ("banjo", -0.35, 0.13), ("pizz", 0.25, 0.3), ("clar", 0.2, 0.2), ("horn", -0.2, 0.26), ("xylo", 0.4, 0.2), ("str", 0.0, 0.62), ("pno", -0.1, 0.26), ("perc", 0.08, 0.3))}
# chords: root (bass), fifth, notes of the after-beat
C = {"Cm": (36, 43, (60, 63, 67)), "G7": (43, 38, (59, 62, 65)), "Fm": (41, 36, (60, 65, 68)), "Ab": (44, 39, (60, 63, 68)), "Eb": (39, 46, (58, 63, 67)), "Bb7": (46, 41, (58, 62, 68)), "D7": (38, 45, (60, 66, 69)), "Dim": (42, 36, (60, 63, 66)), "C7": (36, 43, (58, 64, 67)), "F7": (41, 36, (57, 63, 69))}
# the swindler's theme: (beat, length, note); 8 bars of 2 beats, syncopated
TH = [(0, .5, 72), (.5, .25, 75), (.75, .5, 79), (1.25, .5, 78), (1.75, .25, 79), (2, .5, 80), (2.5, .25, 79), (2.75, 1, 75), (4, .25, 74), (4.25, .25, 75), (4.5, .25, 74), (4.75, .5, 71), (5.25, .75, 67), (6, .25, 71), (6.25, .5, 74), (6.75, 1, 72),
      (8, .5, 75), (8.5, .25, 79), (8.75, .5, 84), (9.25, .5, 82), (9.75, .25, 80), (10, .5, 79), (10.5, .25, 77), (10.75, 1, 75), (12, .25, 72), (12.25, .25, 74), (12.5, .25, 75), (12.75, .5, 78), (13.25, .75, 79), (14, .25, 74), (14.25, .5, 71), (14.75, 1, 72)]
CH = ["Cm", "Fm", "G7", "Cm", "Cm", "Ab", "D7", "G7"]
# the harbour: brighter, in E flat
TH2 = [(0, .25, 79), (.25, .25, 82), (.5, .5, 87), (1, .25, 86), (1.25, .5, 84), (1.75, .25, 82), (2, .5, 80), (2.5, .5, 84), (3, .5, 82), (3.5, .5, 79), (4, .25, 77), (4.25, .25, 79), (4.5, .5, 80), (5, .25, 79), (5.25, .5, 77), (5.75, .25, 74), (6, .75, 75), (7, .5, 82)]
CH2 = ["Eb", "Ab", "Bb7", "Eb"]
# on tiptoe
TI = [(0, .5, 60), (.5, .5, 63), (1, .5, 66), (1.5, .5, 67), (2.5, .5, 66), (3, .5, 63), (3.5, .5, 62), (4, .5, 59), (4.5, .5, 62), (5, .5, 65), (5.5, .5, 68), (6.5, .5, 67), (7, .5, 65), (7.5, .5, 63)]
CT = ["Cm", "Cm", "G7", "G7"]


def stride(t0, t1, bt, ch, v=1.0, drums=True, fast=False):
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


cl = lambda v: lambda t, l, n: B["clar"].add(t, clar(n, l, v, -0.7 if l > 0.3 else 0))
xy = lambda v: lambda t, l, n: B["xylo"].add(t, xylo(n, v))
tp = lambda v: lambda t, l, n: B["horn"].add(t, horn(n - 12, l, v))
pz = lambda v: lambda t, l, n: (B["pizz"].add(t, pizz(n, v)), B["pizz"].add(t, pizz(n - 12, v * 0.7)))
bt = 60 / 122
stride(0.0, 5.45, bt, CH); tune(0.0, 5.45, bt, TH, 16, cl(1.0)); tune(0.0, 5.45, bt, TH, 16, tp(0.55)); B["perc"].add(0, cym(0.8))
stride(5.6, 13.45, bt, CH2, 0.85, False); tune(5.6, 13.45, bt, TH2, 8, xy(1.0)); tune(9.55, 13.45, bt, TH2, 8, cl(0.6), -12)
tune(13.65, 18.4, bt, TI, 8, pz(1.0)); [B["tuba"].add(13.65 + 2 * bt * i, tuba(C[CT[i % 4]][0], bt * 0.5, 0.8)) for i in range(5)]; [B["perc"].add(13.65 + bt * (i + 0.5), block(800 if i % 2 else 1050, 0.6)) for i in range(9)]; tune(15.6, 18.4, bt, TI, 8, cl(0.55), 12)
for i, (t, n) in enumerate(((18.55, 58), (19.0, 57), (19.45, 56))): B["horn"].add(t, horn(n, 0.4, 1.0, -0.6, 1))
B["horn"].add(19.9, horn(55, 1.0, 1.1, -5, 1)); [B["xylo"].add(20.7 + 0.055 * i, xylo(90 - 2 * i, 0.7)) for i in range(14)]; stride(18.55, 21.6, bt, ["Dim", "G7"], 0.6, False)
tune(21.95, 28.2, bt, TI, 8, pz(1.0)); stride(24.2, 28.2, bt, ["Cm", "Cm", "Ab", "G7"], 0.7, False); tune(24.2, 28.2, bt, TH, 16, cl(0.75), -12); [B["perc"].add(21.95 + bt * (i + 0.5), block(800 if i % 2 else 1050, 0.55)) for i in range(12)]
for n in (48, 54, 59, 65): B["horn"].add(29.7, horn(n, 0.75, 0.5, -1.2, 1))
tune(28.4, 29.6, bt, TI, 8, pz(0.9)); B["str"].add(30.75, strings((60, 63), 2.0, 0.5, 1)); B["str"].add(32.7, strings((59, 65, 68), 1.7, 0.6, 1)); [B["xylo"].add(33.45 + 0.07 * i, xylo(79 + (0, 3, 7, 12)[i % 4] + 5 * (i // 4), 0.6)) for i in range(10)]
g = 60 / 132; stride(35.0, 38.75, g, CH2, 1.0); tune(35.0, 38.75, g, TH2, 8, tp(0.9), 0); tune(35.0, 38.75, g, TH2, 8, xy(0.5))
g = 60 / 152; stride(38.85, 45.3, g, CH, 1.0, True, True); tune(38.85, 45.3, g, TH, 16, cl(1.0)); tune(38.85, 45.3, g, TH, 16, xy(0.6)); tune(41.3, 45.3, g, TH, 16, tp(0.6)); B["perc"].add(38.85, cym(0.9))
stride(45.65, 49.85, bt, CH2, 0.75, False); tune(45.65, 49.85, bt, TH2, 8, cl(0.8), -12); tune(47.6, 49.85, bt, TH2, 8, xy(0.6))
B["str"].add(50.0, strings((36, 48, 55, 60, 63), 1.6, 1.0, 0, 0.04)); B["tuba"].add(50.0, tuba(36, 1.2, 1.0)); B["perc"].add(50.7, drum(1.2)); B["horn"].add(50.75, horn(51, 0.8, 0.8, -3, 1))
tune(51.75, 53.4, bt, TI, 8, pz(0.8)); g = 60 / 128; stride(53.5, 57.6, g, ["Cm", "Fm", "G7", "Cm"], 0.7, False); tune(53.5, 57.6, g, TH, 16, cl(0.8), -12); tune(53.5, 57.6, g, TI, 8, pz(0.7))
B["str"].add(57.72, strings((59, 62, 65, 68), 0.75, 0.9, 1, 0.03)); B["horn"].add(58.55, horn(67, 0.18, 0.8)); B["horn"].add(58.75, horn(72, 0.7, 0.8)); B["str"].add(58.55, strings((60, 64, 67), 0.9, 0.6))
g = 60 / 160; stride(59.6, 60.25, g, ["Eb"], 1.0, True, True); [B["xylo"].add(59.6 + 0.06 * i, xylo(75 + 2 * i, 0.7)) for i in range(10)]
B["str"].add(60.35, strings((48, 55, 60, 63), 1.0, 0.8)); B["str"].add(61.4, strings((44, 51, 60, 63), 1.2, 0.8)); [B["pno"].add(t, piano(n, 0.8)) for t, n in ((60.4, 72), (60.8, 75), (61.2, 79), (61.6, 78), (62.0, 75), (62.4, 72))]
stride(62.8, 66.85, bt, CH, 1.0); tune(62.8, 66.85, bt, TH, 16, cl(1.0)); tune(62.8, 66.85, bt, TH, 16, tp(0.5)); tune(62.8, 66.85, bt, TH, 16, xy(0.4))
for t, r in ((66.95, "G7"), (67.2, "Cm")): B["tuba"].add(t, tuba(C[r][0], 0.16, 1.2)); [B["banjo"].add(t, banjo(n, 1.3)) for n in C[r][2]]; [B["horn"].add(t, horn(n, 0.14, 0.4)) for n in C[r][2]]; B["perc"].add(t, drum(1)); B["perc"].add(t, snare(0.7))
music = sum(b.st() for b in B.values()); ir_t = tt(int(1.1 * SR))
for ch in range(2): ir = rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 5) * 0.05; ir[0] = 1.0; music[ch] = signal.fftconvolve(music[ch], ir)[:N]
music[:, -int(0.12 * SR):] *= np.linspace(1, 0, int(0.12 * SR))


# ---- effects ----
def e_stamp(): n = int(0.4 * SR); t = tt(n); return np.sin(2 * np.pi * np.cumsum(60 + 110 * np.exp(-t * 40)) / SR) * np.exp(-t * 15) + 1.6 * bp(300, 1600, rng.standard_normal(n)) * np.exp(-t * 55)
def e_knock(f=420): n = int(0.25 * SR); t = tt(n); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 32) + 0.6 * np.sin(2 * np.pi * f * 2.3 * t) * np.exp(-t * 48) + bp(800, 4000, rng.standard_normal(n)) * np.exp(-t * 90))
def e_nail(): n = int(0.3 * SR); t = tt(n); return e_knock(300)[: n].copy().__add__(0) if False else np.pad(e_knock(300), (0, n - int(0.25 * SR))) + 0.45 * sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, d in ((2350, 22), (3720, 30), (5230, 40)))
def e_coin():
    n = int(0.5 * SR); t = tt(n); f = 3300 + 2300 * rng.random(); return sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * d) for k, a, d in ((1, 1, 12), (1.51, 0.6, 16), (2.37, 0.4, 24)))
def e_coins(l, r):
    s = np.zeros(int((l + 0.6) * SR))
    for _ in range(int(l * r)): i = int(rng.random() * l * SR); c = e_coin() * (0.3 + 0.7 * rng.random()); s[i:i + len(c)] += c[: len(s) - i]
    return s
def e_laugh(f0, l, rate, seed):
    """a voice that laughs without words: falling bursts through the vowels of 'ha'"""
    r = np.random.default_rng(seed); n = int(l * SR); t = tt(n); out = np.zeros(n); i = 0.0; k = 0
    while i < l - 0.2:
        m = int(0.15 * SR); u = tt(m); f = f0 * (1.35 - 0.05 * (k % 6)) * (1 + 0.05 * r.standard_normal()) * (1 - 0.9 * u); p = np.cumsum(f) / SR; src = (2 * (p % 1) - 1) + 0.5 * r.standard_normal(m) * np.exp(-u * 45); y = sum(g * bp(c * 0.88, c * 1.12, src) for c, g in ((780, 1.0), (1240, 0.7), (2600, 0.35))) * np.sin(np.pi * np.clip(u / 0.15, 0, 1)) ** 0.7; a = int(i * SR); out[a:a + m] += y[: n - a] * (0.6 + 0.4 * r.random()); i += 1 / rate * (1 + 0.12 * r.standard_normal()); k += 1
        if k % 7 == 6: i += 0.16
    return out
def e_crowd(l, k=8): return sum(np.pad(e_laugh(f, l - 0.1 * (i % 3), 5 + 0.25 * i, i + 3), (int(SR * 0.1 * (i % 3)), 0))[: int(l * SR) - 5] for i, f in enumerate((118, 290, 150, 240, 100, 330, 180, 205)[:k]))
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


# frame, sound, dB against the voice, pan
FX = [(f, e_stamp, -2, 0) for f in (57, 73, 87)] + [(138, e_ting, -13, 0.2), (172, e_horn, -11, 0.35), (196, e_gull, -15, -0.4), (208, e_gull, -17, -0.2), (330, e_gull, -18, 0.5), (443, e_pop, -14, 0), (513, lambda: e_coins(1.1, 26), -10, 0), (560, lambda: e_laugh(118, 1.25, 5.2, 3), -8, 0.1), (597, lambda: e_crowd(1.85), -8, 0), (728, e_stamp, -2, -0.1), (737, e_stamp, -3, -0.1), (745, e_stamp, -2, -0.1), (749, lambda: e_whoosh(0.3, 1500, 6000), -15, 0), (889, lambda: e_creak(0.35), -13, 0.3), (898, e_knock, -7, 0.3), (921, lambda: e_laugh(118, 0.5, 5, 9), -12, 0), (1001, lambda: e_coins(0.35, 26), -10, 0.1), (1013, lambda: e_coins(0.3, 20), -13, 0.1)]
FX += [(f, e_nail, -6, 0.1) for f in (1054, 1064, 1074, 1084)] + [(1092, e_ting, -13, 0), (1165, e_stamp, -5, -0.2), (1177, e_neigh, -5, 0), (1217, lambda: e_whoosh(0.8, 700, 4200), -9, 0), (1243, lambda: e_whistle(0.22), -9, 0), (1251, lambda: e_whistle(0.4), -8, 0), (1265, e_pop, -9, 0), (1267, lambda: e_whoosh(0.4), -12, 0), (1284, lambda: e_coins(0.6, 16), -11, 0), (1399, lambda: e_whoosh(0.7, 300, 1800), -13, 0), (1521, e_slam, 0, 0), (1553, lambda: e_creak(0.9), -8, -0.3), (1592, e_knock, -13, 0.2), (1611, lambda: e_whoosh(0.4, 500, 3000), -12, 0), (1651, e_knock, -15, 0), (1735, lambda: e_whoosh(0.25), -13, 0), (1757, e_pop, -14, 0), (1882, lambda: e_crowd(1.7, 5), -8, 0), (1975, lambda: e_whoosh(0.35, 600, 2500), -13, 0), (1989, e_knock, -8, 0), (2006, e_ting, -10, 0.1)]
FX += [(1202 + 3.4 * i, lambda: e_step(1300), -12, (-0.2, 0.2)[i % 2]) for i in range(5)] + [(1792 + 5.6 * i, lambda: e_step(3500), -11, 0) for i in range(3)] + [(1677 + 9 * i, lambda: e_step(3500), -16, 0) for i in range(6)]


# No human laughter in the sound (user, 24 December 2026): people laugh with face and body only. The four laughs are still counted for the master gain, so nothing else got louder.
LAUGHS = (560, 597, 921, 1882)


def effects(lv, laughs=False):
    """the effects; with laughs=True only the laughs that were taken out"""
    fx = np.zeros((2, N))
    for f, mk, db, pan in FX:
        if (f in LAUGHS) != laughs: continue
        s = np.asarray(mk(), float); s = np.concatenate([np.zeros(SR // 5), s, np.zeros(SR // 5)]); st = np.stack([s, s]); st = st * db_to_gain(lv + db - momentary_max(st)); th = (pan + 1) * np.pi / 4; i = int(f / 30 * SR) - SR // 5; a = max(0, -i); i = max(0, i); j = min(N, i + st.shape[1] - a); fx[:, i:j] += st[:, a:a + j - i] * np.array([[np.cos(th)], [np.sin(th)]]) * np.sqrt(2)
    return fx


def main():
    voice_p, music_p, sfx_p, mix_p = sys.argv[1:5]; v, _ = read_audio(voice_p, SR); v = np.atleast_2d(v); v = np.vstack([v, v]) if v.shape[0] == 1 else v; v = v[:, :N] if v.shape[1] >= N else np.pad(v, ((0, 0), (0, N - v.shape[1]))); lv = integrated(v)
    m = music * db_to_gain((lv - 6.0) - integrated(music)); hop, win = int(0.25 * SR), int(3.0 * SR); cs, gs = [], []
    for c in range(0, N, hop):
        a, b = max(0, c - win // 2), min(N, c + win // 2); lm, lvv = integrated(m[:, a:b]), integrated(v[:, a:b]); cs.append(c); gs.append(float(np.clip((lvv - 6.0) - lm, -8, 3)) if np.isfinite(lm) and np.isfinite(lvv) else 0.0)
    gs = np.convolve(np.pad(gs, 3, mode="edge"), np.ones(7) / 7, mode="same")[3:-3]; m = m * db_to_gain(np.interp(np.arange(N), cs, gs))[None, :]; m = m * db_to_gain((lv - 6.0) - integrated(m)); write_wav(music_p, m); fx = effects(lv); write_wav(sfx_p, fx)
    raw = v + m + fx + effects(lv, True); thr = db_to_gain(-2.7); k = thr * 0.8; gain = db_to_gain(-14.0 - integrated(raw))   # -2.7: AAC adds up to 1.4 dB to the peaks
    limit = lambda x: np.where(np.abs(x) > k, np.sign(x) * (k + (thr - k) * np.tanh((np.abs(x) - k) / (thr - k))), x)
    for _ in range(3): used = gain; gain = used * db_to_gain(-14.0 - integrated(limit(raw * used)))
    mix = limit((v + m + fx) * used)
    write_wav(mix_p, mix)
    print(f"voice {lv:.1f} LUFS · music {integrated(m) - lv:+.1f} dB, effects {integrated(fx) - lv:+.1f} dB vs voice · mix {integrated(mix):.1f} LUFS, true peak {true_peak(mix):.1f} dBTP, {mix.shape[1] / SR:.3f} s")
    q = np.arange(0, DUR - 3, 3.0); print("music against voice per 3 s:", " ".join(f"{integrated(m[:, int(x * SR):int((x + 3) * SR)]) - integrated(v[:, int(x * SR):int((x + 3) * SR)]):+.0f}" for x in q))


if __name__ == "__main__":
    main()
