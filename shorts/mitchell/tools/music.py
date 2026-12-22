"""Billy Mitchell short: an original, synthesized, light music bed that follows the story, and the final mix (PLAN §3).

  music.py <voice.wav> <out_music.wav> <out_mix.wav>

Score (G minor, 108 BPM; times from the scene cuts in timing.ts):
  0.0-18.9  the Navy laughs: pizzicato march, a cheeky bassoon chuckle, a small celesta motif, brushed hats
  18.9-24.5 "Give me a ship": the same march, confident, strings under it
  24.5-30.4 take-off and the bombing: strings climb, soft timpani, then one low chord for "gone"
  30.4-35.7 the angry admirals: grumbling bassoon and pizzicato
  35.7-38.5 the trial: two slow timpani strokes, a low chord on "Guilty"
  38.5-43.5 1936: a lonely piano
  43.5-46.9 Sunday morning: light celesta and pizzicato
  46.9-55.4 Pearl Harbor: a low, held, sober pad; no drums, no comedy
  55.4-61.0 the B-25: the motif in G major, warm strings, a chord that rings out
Mix: the voice is untouched; the music is HALF the voice level (-6 dB, integrated and ridden per 3 s), no ducking, no compression;
one linear master gain to -14 LUFS and a soft peak limit at -1 dBTP.
"""
import os
import sys

import numpy as np
from scipy import signal

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../audio"))
from loudness import SR, db_to_gain, integrated, read_audio, true_peak, write_wav  # noqa: E402

DUR = 61.0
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
# G minor march: two bars each of Gm, Eb, Cm, D (root and fifth)
ROOTS = [(43, 38), (43, 38), (39, 46), (39, 46), (36, 43), (36, 43), (38, 45), (38, 42)]
MOTIF = [(0, 67), (0.5, 70), (1.0, 74), (1.5, 72), (2.0, 70), (2.75, 69), (3.0, 67)]      # G Bb D C Bb A G
CHUCKLE = [(0, 55), (0.33, 54), (0.67, 55), (1.0, 50), (2.0, 55), (2.33, 54), (2.67, 55), (3.0, 48)]


def march(t0, t1, vel=1.0, chuckle=True, motif=True, up=0):
    i, t = 0, t0
    while t < t1 - 0.05:
        r, q = ROOTS[(i // 2) % 8]
        bass.add(t, pizz((r if i % 2 == 0 else q) + up, 0.9 * vel)); hh.add(t + BEAT / 2, hat(0.6 * vel)); hh.add(t, hat(0.22 * vel))
        if i % 4 == 3:
            hh.add(t + BEAT * 0.75, hat(0.4 * vel))
        i += 1; t += BEAT
    bar, t = 0, t0
    while t < t1 - 2.2:
        if bar % 2 == 0 and motif:
            for dt, m in MOTIF:
                cel.add(t + dt * BEAT, celesta(m + 12 + (5 if bar % 8 == 4 else 0), 0.5 * vel))
        elif bar % 2 and chuckle:
            for dt, m in CHUCKLE:
                bsn.add(t + dt * BEAT, bassoon(m - (4 if bar % 4 == 3 else 0), BEAT * 0.24, 0.65 * vel))
        bar += 1; t += 4 * BEAT


march(0.0, 18.9)
march(18.93, 24.4, 0.95, chuckle=False)
for k, ch in enumerate([[55, 62, 67], [51, 58, 67]]):
    strings.add(18.93 + k * 2.7, pad(ch, 2.5, 0.45, 1500, a=0.5, r=0.6))
# take-off and the bombing: a climb in four chords, then the giant is gone
for k, (ch, d) in enumerate([([48, 55, 63], 1.2), ([50, 57, 65], 1.2), ([51, 58, 67], 0.9)]):
    strings.add(24.47 + sum([1.2, 1.2, 0.9][:k]), pad(ch, d, 0.6 + 0.12 * k, 1600 + 600 * k, a=0.12, r=0.3))
i, t = 0, 24.47
while t < 27.2:
    bass.add(t, pizz([48, 50, 51][min(2, int((t - 24.47) / 1.2))] - 12, 0.85)); tim.add(t, timp(43, 0.25 + 0.12 * i)); i += 1; t += BEAT
strings.add(27.4, pad([43, 50, 58], 2.2, 0.6, 1000, a=0.05, r=0.9)); tim.add(27.87, timp(38, 0.7))
for dt, m in [(0, 74), (0.35, 73), (0.7, 74)]:
    cel.add(29.6 + dt, celesta(m, 0.35))
# angry admirals
march(30.5, 35.5, 0.95, motif=False)
# the trial
strings.add(35.73, pad([38, 45, 50], 1.8, 0.55, 900, a=0.4, r=0.4)); tim.add(35.75, timp(38, 0.5)); tim.add(36.7, timp(38, 0.5))
strings.add(37.6, pad([36, 43, 51, 55], 0.9, 0.8, 1300, a=0.03, r=0.8)); tim.add(37.62, timp(36, 0.9))
# 1936
for k, ch in enumerate([[39, 46, 55], [38, 45, 54]]):
    strings.add(38.6 + 2.5 * k, pad(ch, 2.4, 0.4, 850, a=0.6, r=0.9))
for dt, m in [(0.1, 67), (0.8, 70), (1.5, 74), (2.4, 72), (3.1, 70), (3.9, 69), (4.5, 67)]:
    pno.add(38.55 + dt, piano(m, 0.5))
# a quiet Sunday
for k in range(6):
    bass.add(43.55 + k * BEAT, pizz([43, 47, 50, 43, 47, 50][k], 0.6))
for dt, m in [(0, 79), (1, 83), (2, 81), (3, 79), (4, 86)]:
    cel.add(43.55 + dt * BEAT, celesta(m, 0.4))
# Pearl Harbor: sober and still
for k, (ch, d) in enumerate([([38, 45, 53], 2.3), ([36, 43, 51], 2.3), ([34, 46, 53], 2.2), ([38, 45, 54], 1.7)]):
    strings.add(46.9 + sum([2.2, 2.2, 2.1, 1.7][:k]), pad(ch, d, 0.6, 950, a=0.5, r=0.7))
for dt, m in [(0.2, 62), (2.4, 60), (4.6, 58), (6.9, 57), (7.7, 62)]:
    pno.add(46.95 + dt, piano(m, 0.45))
# the B-25: the motif in the major, warm strings
for k, (ch, d) in enumerate([([43, 55, 59, 62], 1.7), ([48, 55, 60, 64], 1.6), ([50, 54, 57, 62], 1.7)]):
    strings.add(55.4 + sum([1.65, 1.6, 1.65][:k]), pad(ch, d, 0.6 + 0.05 * k, 1900, a=0.2, r=0.5))
i, t = 0, 55.45
while t < 60.2:
    bass.add(t, pizz([43, 50, 43, 48, 43, 48, 50, 45, 50][i % 9], 0.8)); hh.add(t + BEAT / 2, hat(0.45)); i += 1; t += BEAT
for dt, m in [(0, 67), (0.5, 71), (1.0, 74), (1.5, 72), (2.0, 71), (3.0, 72), (3.5, 76), (4.0, 79), (5.0, 78), (6.0, 74), (7.0, 78)]:
    cel.add(55.45 + dt * BEAT, celesta(m + 12, 0.45))
strings.add(60.25, pad([43, 50, 55, 59, 62, 67], 0.7, 0.8, 2400, a=0.04, r=0.9)); tim.add(60.27, timp(43, 0.6)); pno.add(60.27, piano(67, 0.45)); pno.add(60.27, piano(71, 0.4)); cel.add(60.27, celesta(91, 0.35))

LEVEL = {"bass": 1.0, "cel": 0.55, "bsn": 0.5, "strings": 0.7, "pno": 0.55, "br": 0.55, "tim": 0.75, "hh": 0.6}
music = sum(LEVEL[k] * T.stereo() for k, T in zip(LEVEL, (bass, cel, bsn, strings, pno, br, tim, hh)))
# a little room: a short stereo reverb tail
ir_n = int(1.6 * SR); ir_t = tt(ir_n)
for ch in range(2):
    ir = rng.standard_normal(ir_n) * np.exp(-ir_t * 3.2) * 0.12; ir[0] = 1.0
    music[ch] = signal.fftconvolve(music[ch], ir)[:N]
fade = int(1.0 * SR); music[:, -fade:] *= np.linspace(1, 0, fade) ** 1.5
music[:, :int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR))


def main():
    voice_p, music_p, mix_p = sys.argv[1:4]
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
    mix = v + m
    g = db_to_gain(-14.0 - integrated(mix))
    mix *= g
    thr = db_to_gain(-1.2); k = thr * 0.8; a = np.abs(mix)
    mix = np.where(a > k, np.sign(mix) * (k + (thr - k) * np.tanh((a - k) / (thr - k))), mix)
    write_wav(mix_p, mix)
    print(f"voice {lv:.1f} LUFS · music {integrated(m):.1f} LUFS ({integrated(m) - lv:+.1f} dB vs voice) · mix {integrated(mix):.1f} LUFS, true peak {true_peak(mix):.1f} dBTP, length {mix.shape[1] / SR:.2f} s")


if __name__ == "__main__":
    main()
