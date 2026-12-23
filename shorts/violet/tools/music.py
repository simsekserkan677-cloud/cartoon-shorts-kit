"""Violet short: an original, synthesized music bed that follows the story, two sound effects, and the final mix.

  music.py <voice.mp3> <out_music.wav> <out_sfx.wav> <out_mix.wav>

Score (G minor, G major at the end; times from the words):
  0.0-7.3   three disasters: low strings, slow timpani, a lonely piano motif
  7.3-12.6  1911, the Olympic: a light pizzicato step with celesta
  12.6-16.3 the warship: a climb, one low stroke on "into", then two shy celesta notes
  16.3-20.1 joining the Titanic: warm strings over the step
  20.1-28.1 iceberg and lifeboat: a low stroke, then a dark, slow pulse
  28.1-32.8 the stranger's baby, the crying woman: piano and thin strings
  32.8-39.6 "Not Violet", the Britannic: a determined step
  39.6-45.6 the explosion and the propellers: a low chord, then a climb over a timpani roll
  45.6-48.6 the jump: the bed stops just before the blow and comes back as a dull, held chord
  48.6-52.1 the doctor: a curious bassoon
  52.1-57.0 three ships: three strokes, strings that rise
  57.0-61.5 back to the Olympic: the motif in the major
  61.5-66.4 the hens: celesta and pizzicato, a last warm chord
Sound effects (the only ones the user asked for): a dull thud when her head meets the ship (frame 1405) and the splash after it.
Mix: the voice is untouched; the music is HALF the voice level (-6 dB, integrated and ridden per 3 s), no ducking, no compression;
the effects stay under the voice; one linear master gain to -14 LUFS and a soft peak limit at -1 dBTP.
"""
import os
import sys

import numpy as np
from scipy import signal

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../audio"))
from loudness import SR, db_to_gain, integrated, momentary_max, read_audio, true_peak, write_wav  # noqa: E402

DUR = 1991 / 30
N = int(DUR * SR)
BEAT = 60.0 / 108
rng = np.random.default_rng(11)


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def env(n, a, d, s, r, sus_len):
    """ADSR in samples; sus_len = samples held before the release"""
    a, d, r = max(1, int(a * SR)), max(1, int(d * SR)), max(1, int(r * SR))
    e = np.zeros(n)
    e[:a] = np.linspace(0, 1, a)[: n]
    i = a
    if i < n:
        k = min(d, n - i); e[i:i + k] = np.linspace(1, s, d)[:k]; i += k
    hold = max(0, sus_len - i)
    if i < n:
        k = min(hold, n - i); e[i:i + k] = s; i += k
    if i < n:
        k = min(r, n - i); e[i:i + k] = np.linspace(s, 0, r)[:k]
    return e


class Track:
    def __init__(self, pan=0.0):
        self.x = np.zeros(N + SR * 4)
        self.pan = pan

    def add(self, t, sig):
        i = int(t * SR)
        if i >= len(self.x):
            return
        j = min(len(self.x), i + len(sig))
        self.x[i:j] += sig[: j - i]

    def stereo(self):
        th = (self.pan + 1) * np.pi / 4
        y = self.x[:N]
        return np.stack([y * np.cos(th), y * np.sin(th)]) * np.sqrt(2)


def tt(n):
    return np.arange(n) / SR


# ---- instruments ----
def pizz(m, vel=1.0):
    n = int(0.7 * SR); t = tt(n); f = hz(m)
    s = sum((0.6 ** k) * np.sin(2 * np.pi * f * (k + 1) * t) for k in range(5))
    return vel * s * np.exp(-t * 7.0) * (1 - np.exp(-t * 400))


def celesta(m, vel=1.0):
    n = int(1.4 * SR); t = tt(n); f = hz(m)
    s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 4.0 * t) * np.exp(-t * 9) + 0.15 * np.sin(2 * np.pi * f * 2 * t)
    return vel * s * np.exp(-t * 3.2) * (1 - np.exp(-t * 600))


def bassoon(m, length, vel=1.0):
    n = int((length + 0.08) * SR); t = tt(n); f = hz(m)
    ph = 2 * np.pi * f * t
    s = sum((1.0 / (k + 1)) * np.sin((k + 1) * ph) * (0.6 if k % 2 else 1.0) for k in range(8))
    e = env(n, 0.02, 0.05, 0.7, 0.06, int(length * SR))
    return vel * 0.5 * s * e


def piano(m, vel=1.0):
    n = int(3.0 * SR); t = tt(n); f = hz(m)
    s = sum((0.5 ** k) * np.sin(2 * np.pi * f * (k + 1) * (1 + 0.0004 * k * k) * t) * np.exp(-t * (1.2 + k * 0.8)) for k in range(6))
    return vel * s * (1 - np.exp(-t * 800))


def pad(ms, length, vel=1.0, bright=1500, a=1.2, r=1.5):
    """detuned saw strings, low-passed"""
    n = int((length + r) * SR); t = tt(n); s = np.zeros(n)
    for m in ms:
        for det in (-0.12, 0.0, 0.11):
            f = hz(m + det)
            ph = (f * t + rng.random()) % 1.0
            s += 2 * ph - 1
    sos = signal.butter(2, bright, "lowpass", fs=SR, output="sos")
    s = signal.sosfilt(sos, s) / (3 * len(ms))
    return vel * s * env(n, a, 0.3, 0.9, r, int(length * SR))


def brass(ms, length, vel=1.0):
    n = int((length + 1.0) * SR); t = tt(n); s = np.zeros(n)
    sweep = np.clip(t / max(length, 0.1), 0, 1)
    for m in ms:
        for det in (-0.06, 0.06):
            ph = (hz(m + det) * t + rng.random()) % 1.0
            s += 2 * ph - 1
    # a filter that opens as the swell grows
    out = np.zeros(n); blk = 2048; zi = None
    for i in range(0, n, blk):
        fc = 400 + 2600 * sweep[i] ** 1.5
        sos = signal.butter(2, fc, "lowpass", fs=SR, output="sos")
        if zi is None:
            zi = signal.sosfilt_zi(sos) * 0
        out[i:i + blk], zi = signal.sosfilt(sos, s[i:i + blk], zi=zi)
    return vel * out / (2 * len(ms)) * env(n, length * 0.85, 0.1, 1.0, 1.0, int(length * SR))


def timp(m, vel=1.0):
    n = int(1.6 * SR); t = tt(n); f = hz(m)
    s = np.sin(2 * np.pi * f * t * (1 + 0.04 * np.exp(-t * 20))) + 0.4 * np.sin(2 * np.pi * f * 1.5 * t) * np.exp(-t * 4)
    noise = rng.standard_normal(n) * np.exp(-t * 40) * 0.3
    return vel * (s * np.exp(-t * 2.6) + noise) * (1 - np.exp(-t * 900))


def hat(vel=1.0):
    n = int(0.12 * SR); t = tt(n)
    s = signal.sosfilt(signal.butter(2, 7000, "highpass", fs=SR, output="sos"), rng.standard_normal(n))
    return vel * 0.25 * s * np.exp(-t * 45)


def roll(t0, t1, m, v0, v1, T):
    """timpani roll: fast strokes, rising"""
    t = t0
    while t < t1:
        k = (t - t0) / (t1 - t0)
        T.add(t, timp(m, (v0 + (v1 - v0) * k) * (0.85 + 0.3 * rng.random())))
        t += 0.07


# ---- the score ----
bass, cel, bsn, strings, pno, br, tim, hh = (Track(-0.15), Track(0.3), Track(-0.3), Track(0.0), Track(0.2), Track(0.0), Track(-0.05), Track(0.25))
MINOR = [(43, 38), (39, 46), (36, 43), (38, 45)]          # Gm, Eb, Cm, D (root, fifth)
MAJOR = [(43, 38), (40, 47), (36, 43), (38, 45)]          # G, Em, C, D
CH_MIN = [[55, 58, 62], [51, 58, 63], [48, 55, 63], [50, 54, 62]]
CH_MAJ = [[55, 59, 62], [52, 59, 64], [48, 55, 64], [50, 57, 66]]
MOTIF_MIN = [(0, 67), (1, 70), (1.5, 74), (2.5, 72), (3, 70)]
MOTIF_MAJ = [(0, 67), (1, 71), (1.5, 74), (2.5, 76), (3, 74)]


def step(t0, t1, roots, vel=1.0, hats=0.5):
    """a light walking bass, two beats on every chord"""
    i, t = 0, t0
    while t < t1 - 0.05:
        r, q = roots[(i // 4) % 4]
        bass.add(t, pizz(r if i % 2 == 0 else q, 0.8 * vel))
        if hats:
            hh.add(t + BEAT / 2, hat(hats * vel))
        i += 1; t += BEAT


def tune(t0, t1, motif, vel=0.45, up=12, T=None, ins=None):
    T, ins = T or cel, ins or celesta
    t, b = t0, 0
    while t < t1 - 1.2:
        for d, m in motif:
            if t + d * BEAT < t1 - 0.2:
                T.add(t + d * BEAT, ins(m + up - (2 if b % 2 else 0), vel))
        t += 4 * BEAT * 1.5; b += 1


def chords(t0, seq, vel=0.5, bright=1100, a=0.5, r=0.8):
    t = t0
    for ch, d in seq:
        strings.add(t, pad(ch, d, vel, bright, a=a, r=r)); t += d


# three disasters
chords(0.0, [([43, 50, 58], 2.9), ([39, 46, 55], 2.3), ([38, 45, 54], 2.0)], 0.55, 850, a=0.25)
for t in (0.05, 1.06, 2.0, 4.32, 6.3):
    tim.add(t, timp(38 if t > 4 else 43, 0.5))
for d, m in [(0.1, 67), (0.75, 70), (1.4, 74), (2.95, 72), (3.6, 70), (4.3, 69), (5.4, 67), (6.3, 66)]:
    pno.add(d, piano(m, 0.45))
# 1911, the biggest ship
step(7.3, 12.5, MINOR, 0.95); tune(7.45, 12.4, MOTIF_MIN, 0.42)
# the warship
chords(12.6, [([48, 55, 63], 0.75), ([50, 57, 65], 0.8)], 0.6, 1700, a=0.1, r=0.2)
for k in range(4):
    tim.add(12.7 + k * 0.36, timp(43, 0.25 + 0.12 * k))
tim.add(14.2, timp(36, 0.8)); chords(14.2, [([36, 43, 51], 1.9)], 0.6, 800, a=0.04, r=0.6)
for d, m in [(15.3, 74), (15.75, 79)]:
    cel.add(d, celesta(m, 0.32))
# she joins the Titanic
step(16.45, 20.0, MAJOR, 0.85); chords(16.45, [([55, 59, 62], 1.8), ([52, 59, 64], 1.7)], 0.42, 1500)
tune(16.5, 20.0, MOTIF_MAJ, 0.38)
# iceberg, lifeboat
tim.add(20.2, timp(38, 0.6)); tim.add(20.7, timp(36, 0.75)); chords(20.15, [([38, 45, 53], 1.7), ([36, 43, 51], 2.1), ([39, 46, 55], 2.1), ([38, 45, 54], 2.0)], 0.52, 850, a=0.3)
t = 21.8
while t < 27.9:
    bass.add(t, pizz(38, 0.45)); t += BEAT * 2
# the stranger's baby in the cold, the crying woman
chords(26.0, [([43, 58, 62], 2.4), ([39, 55, 58], 2.2), ([38, 54, 57], 2.1)], 0.36, 1000, a=0.7)
for d, m in [(26.1, 74), (26.8, 70), (27.5, 67), (28.3, 72), (29.0, 70), (29.7, 69), (30.4, 70), (31.2, 74), (32.0, 72)]:
    pno.add(d, piano(m, 0.42))
# not Violet; the Britannic
step(32.9, 39.5, MINOR, 1.0, 0.6); chords(34.35, [([43, 55, 58], 1.25), ([39, 55, 58], 1.3), ([36, 55, 60], 1.3), ([38, 54, 57], 1.2)], 0.42, 1500, a=0.15, r=0.4)
tune(35.7, 39.4, MOTIF_MIN, 0.4)
# boom, the propellers
tim.add(39.65, timp(31, 1.0)); chords(39.65, [([31, 43, 50], 2.0), ([36, 43, 51], 1.25)], 0.65, 800, a=0.03, r=0.5)
chords(42.95, [([38, 50, 53], 0.9), ([39, 51, 55], 0.9), ([41, 53, 57], 0.8)], 0.55, 1700, a=0.1, r=0.15); roll(43.6, 45.5, 38, 0.06, 0.34, tim)
i, t = 0, 42.95
while t < 45.5:
    bass.add(t, pizz([50, 51, 53][min(2, i // 3)], 0.7)); i += 1; t += BEAT / 2
# the jump, silence, the dull chord after the blow
for d, m in [(45.6, 79), (45.85, 78), (46.1, 75), (46.35, 72)]:
    cel.add(d, celesta(m, 0.36))
strings.add(47.1, pad([38, 45, 53], 1.2, 0.5, 520, a=0.5, r=0.6))
# the doctor
for d, m in [(48.7, 55), (49.05, 54), (49.4, 55), (49.75, 50), (50.5, 55), (50.85, 57), (51.2, 58), (51.55, 54)]:
    bsn.add(d, bassoon(m, 0.26, 0.6))
step(48.65, 51.9, MINOR, 0.6, 0)
# three ships
for d in (52.15, 53.27, 53.9):
    tim.add(d, timp(38, 0.55))
chords(52.13, [([43, 50, 58], 1.15), ([39, 46, 55], 1.3), ([36, 43, 51, 55], 1.3), ([38, 45, 54, 57], 1.15)], 0.5, 1000, a=0.15, r=0.4)
# back to the Olympic
step(57.05, 61.4, MAJOR, 1.0, 0.6); chords(57.05, [([43, 55, 59, 62], 1.3), ([40, 55, 59, 64], 1.1), ([36, 55, 60, 64], 1.1), ([38, 54, 57, 62], 0.95)], 0.55, 1900, a=0.12, r=0.35)
tune(57.1, 61.3, MOTIF_MAJ, 0.45)
# the hens
step(61.5, 65.0, MAJOR, 0.8, 0.45); chords(61.5, [([55, 59, 62], 1.8), ([52, 55, 60], 1.7)], 0.32, 1500)
for d, m in [(0, 79), (0.5, 83), (1, 86), (1.75, 83), (2.5, 84), (3, 83), (3.5, 81), (4.5, 79), (5, 81), (5.5, 83)]:
    cel.add(61.55 + d * BEAT, celesta(m, 0.4))
strings.add(65.2, pad([43, 50, 55, 59, 62, 67], 0.5, 0.6, 2200, a=0.05, r=0.6)); tim.add(65.22, timp(43, 0.4)); pno.add(65.22, piano(67, 0.42)); cel.add(65.22, celesta(91, 0.32))

LEVEL = {"bass": 1.0, "cel": 0.55, "bsn": 0.5, "strings": 0.7, "pno": 0.55, "br": 0.55, "tim": 0.75, "hh": 0.6}
music = sum(LEVEL[k] * T.stereo() for k, T in zip(LEVEL, (bass, cel, bsn, strings, pno, br, tim, hh)))
# a little room: a short stereo reverb tail
ir_n = int(1.6 * SR); ir_t = tt(ir_n)
for ch in range(2):
    ir = rng.standard_normal(ir_n) * np.exp(-ir_t * 3.2) * 0.12; ir[0] = 1.0
    music[ch] = signal.fftconvolve(music[ch], ir)[:N]
fade = int(0.7 * SR); music[:, -fade:] *= np.linspace(1, 0, fade) ** 1.5
music[:, :int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))


HIT = 1405 / 30          # her head meets the plating (places/s13.ts, HIT)
# the bed holds its breath for the blow
q = np.arange(N) / SR; music *= 1 - 0.85 * np.clip((q - (HIT - 0.16)) / 0.12, 0, 1) * np.clip(1 - (q - (HIT + 0.18)) / 0.35, 0, 1)


def thud():
    """a head against thick steel plate: a short, round low knock, the hull humming very softly after it"""
    n = int(0.9 * SR); t = tt(n); f = 52 + 70 * np.exp(-t * 34); body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11)
    knock = signal.sosfilt(signal.butter(2, [120, 520], "bandpass", fs=SR, output="sos"), rng.standard_normal(n)) * np.exp(-t * 42) * 2.2
    hum = sum(a * np.sin(2 * np.pi * g * t + p) * np.exp(-t * d) for g, a, d, p in [(96, 0.16, 5, 0), (163, 0.10, 6.5, 1), (247, 0.05, 8, 2)])
    return (body + knock + hum) * (1 - np.exp(-t * 900)) * np.clip((0.9 - t) / 0.2, 0, 1)


def splash():
    """water shooting up along the plate, then drops falling back"""
    n = int(1.9 * SR); t = tt(n); s = np.zeros((2, n))
    for ch in range(2):
        z = rng.standard_normal(n); low = signal.sosfilt(signal.butter(2, [350, 2600], "bandpass", fs=SR, output="sos"), z); high = signal.sosfilt(signal.butter(2, [2600, 8000], "bandpass", fs=SR, output="sos"), z)
        gr = 1 + 0.5 * np.interp(t, np.arange(0, 2, 0.018), rng.standard_normal(112)); e = (1 - np.exp(-t * 38)) * (np.exp(-t * 4.6) + 0.25 * np.exp(-((t - 0.62) / 0.26) ** 2))
        s[ch] = (low * 1.0 + high * 0.42 * np.exp(-t * 1.5)) * e * gr
        for _ in range(46):          # single drops: tiny rising blips
            a, g, m = 0.28 + 1.35 * rng.random() ** 1.2, 700 + 1500 * rng.random(), int(0.045 * SR); u = tt(m); i = int(a * SR); d = np.sin(2 * np.pi * (g * u + g * 5 * u * u)) * np.exp(-u * 95) * 0.22 * rng.random(); j = min(n, i + m); s[ch, i:j] += d[: j - i]
    return s * np.clip((1.9 - t) / 0.5, 0, 1)


def effects(lv):
    """levels measured against the voice: the blow is felt, the words stay in front"""
    fx = np.zeros((2, N)); k = thud(); k = np.stack([k, k]) * db_to_gain(lv - 3.0 - momentary_max(k)); s = splash(); s = s * db_to_gain(lv - 6.5 - momentary_max(s))
    for x, at in ((k, HIT), (s, HIT + 0.07)):
        i = int(at * SR); j = min(N, i + x.shape[1]); fx[:, i:j] += x[:, : j - i]
    return fx


def main():
    voice_p, music_p, sfx_p, mix_p = sys.argv[1:5]
    v, _ = read_audio(voice_p, SR)
    v = np.atleast_2d(v)
    if v.shape[0] == 1:
        v = np.vstack([v, v])
    v = v[:, :N] if v.shape[1] >= N else np.pad(v, ((0, 0), (0, N - v.shape[1])))
    lv = integrated(v)
    m = music * db_to_gain((lv - 6.0) - integrated(music))           # HALF the voice level: -6 dB
    # ride the level so every stretch stays at about half the voice (the climaxes must not cover the narration):
    # 3 s loudness windows every 0.25 s, gain = (voice - 6) - music, limited to -8..+3 dB, smoothed over ~1.5 s
    hop, win = int(0.25 * SR), int(3.0 * SR)
    cs, gs = [], []
    for c in range(0, N, hop):
        a, b = max(0, c - win // 2), min(N, c + win // 2)
        try:
            lm, lvv = integrated(m[:, a:b]), integrated(v[:, a:b])
        except Exception:
            lm = lvv = float("nan")
        g = 0.0 if not (np.isfinite(lm) and np.isfinite(lvv)) else float(np.clip((lvv - 6.0) - lm, -8, 3))
        cs.append(c); gs.append(g)
    gs = np.convolve(np.pad(gs, 3, mode="edge"), np.ones(7) / 7, mode="same")[3:-3]
    m = m * db_to_gain(np.interp(np.arange(N), cs, gs))[None, :]
    m = m * db_to_gain((lv - 6.0) - integrated(m))
    write_wav(music_p, m)
    fx = effects(lv); write_wav(sfx_p, fx)
    mix = v + m + fx
    g = db_to_gain(-14.0 - integrated(mix))
    mix *= g
    thr = db_to_gain(-1.2); k = thr * 0.8; a = np.abs(mix)
    mix = np.where(a > k, np.sign(mix) * (k + (thr - k) * np.tanh((a - k) / (thr - k))), mix)
    write_wav(mix_p, mix)
    print(f"voice {lv:.1f} LUFS · music {integrated(m):.1f} LUFS ({integrated(m) - lv:+.1f} dB vs voice) · mix {integrated(mix):.1f} LUFS, true peak {true_peak(mix):.1f} dBTP, length {mix.shape[1] / SR:.2f} s")


if __name__ == "__main__":
    main()
