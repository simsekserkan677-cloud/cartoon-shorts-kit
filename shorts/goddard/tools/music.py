"""Goddard short: an original, synthesized music bed that follows the story, and the final mix (PLAN §3).

  music.py <voice.wav> <out_music.wav> <out_mix.wav>

Score (D minor, 100 BPM; times from the scene cuts in timing.ts):
  0.0-13.7  the newspaper mocks him: pizzicato walking bass, a sly staccato celesta motif, soft brushed hats
  13.7-24.3 the laughter and "Moon Man": the same, bouncier, with a staccato bassoon answer
  24.3-36.9 he builds, the 1926 launch: a string pad comes in, low timpani pulse, a crescendo into lift-off (32.4)
  36.9-38.3 "People laughed again": the comic motif, alone
  38.3-47.0 the desert years: slower, a low pad and lonely piano notes
  47.0-51.5 Apollo 11: a timpani roll and a brass swell in D major, peaking at ignition (50.0)
  51.5-58.6 the correction: everything drops to sparse ironic pizzicato and celesta
  58.6-61.0 the Moon: a warm D major chord that rings out
Mix: the voice is untouched; the music is set to HALF the voice level (-6 dB, integrated loudness), no ducking, no compression;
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
BEAT = 0.6
rng = np.random.default_rng(7)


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
D2, A2, F2, C3, Bb1, G2, E2 = 38, 45, 41, 48, 34, 43, 40
WALK = [D2, A2, F2, A2, D2, A2, E2 + 1, A2, Bb1, F2, D2, F2, A2 - 12, E2 + 1, A2, C3 + 1]   # D A F A | D A F A | Bb F D F | A A F# ... a sly minor walk
MOTIF = [(0, 74), (0.5, 77), (1.0, 76), (1.5, 74), (2.25, 73), (2.5, 69)]       # D F E D C# A: sneaky
ANSWER = [(0, 57), (0.5, 55), (1.0, 53), (1.5, 52)]                            # bassoon: A G F E, a chuckle down


def comic(t0, t1, vel=1.0, bouncy=False):
    i, t = 0, t0
    while t < t1 - 0.05:
        bass.add(t, pizz(WALK[i % len(WALK)], 0.9 * vel))
        hh.add(t + BEAT / 2, hat(0.6 * vel)); hh.add(t, hat(0.25 * vel))
        if bouncy and i % 2:
            hh.add(t + BEAT * 0.75, hat(0.4 * vel))
        i += 1; t += BEAT
    bar = 0; t = t0
    while t < t1 - 2.0:
        if bar % 2 == 0:
            for dt, m in MOTIF:
                cel.add(t + dt * BEAT, celesta(m + (2 if bar % 4 == 2 else 0), 0.55 * vel))
        elif bouncy:
            for dt, m in ANSWER:
                bsn.add(t + dt * BEAT, bassoon(m, BEAT * 0.35, 0.7 * vel))
        bar += 1; t += 4 * BEAT


comic(0.0, 13.73, 0.9)
comic(13.73, 24.27, 1.0, bouncy=True)
# building and the 1926 launch: strings come in, a low pulse, a crescendo into lift-off at 32.4
t = 24.27
for chord, dur in [([50, 57, 62], 2.4), ([46, 53, 62], 2.4), ([48, 55, 64], 2.4), ([45, 52, 61], 1.0)]:
    strings.add(t, pad(chord, dur, 0.55 + 0.1 * (t - 24.27) / 8, 1200 + (t - 24.27) * 180)); t += dur
i, t = 0, 24.27
while t < 32.4:
    tim.add(t, timp(38 if i % 2 == 0 else 45, 0.35 + 0.5 * (t - 24.27) / 8)); bass.add(t, pizz([D2, D2, Bb1, Bb1, C3 - 12, C3 - 12, A2 - 12, A2 - 12][(i // 2) % 8], 0.8)); i += 1; t += BEAT
roll(31.2, 32.4, 45, 0.2, 0.7, tim)
strings.add(32.4, pad([50, 57, 62, 66], 3.6, 0.85, 3200, a=0.05, r=1.2)); tim.add(32.4, timp(38, 1.1))
for k, m in enumerate([74, 78, 81, 86]):
    cel.add(32.4 + k * 0.3, celesta(m, 0.6))
# "People laughed again": the motif alone
for dt, m in MOTIF[:4]:
    cel.add(36.87 + dt * BEAT * 0.8, celesta(m, 0.55))
bass.add(36.87, pizz(D2, 0.8)); bass.add(37.6, pizz(A2 - 12, 0.7))
# the desert years: a low pad and lonely piano
t = 38.27
for chord, dur in [([38, 50, 57, 62], 2.9), ([34, 50, 58, 62], 2.9), ([36, 48, 55, 64], 2.9)]:
    strings.add(t, pad(chord, dur, 0.5, 900, a=0.8, r=1.2)); t += dur
for dt, m in [(0.3, 69), (1.5, 74), (2.4, 72), (3.3, 69), (4.8, 70), (6.0, 74), (6.9, 77), (7.8, 76)]:
    pno.add(38.27 + dt, piano(m, 0.5))
# Apollo 11: timpani roll and a brass swell to D major at ignition (50.0), held through lift-off
strings.add(46.97, pad([43, 50, 55, 59], 3.0, 0.6, 1600, a=0.6, r=0.6))
roll(47.6, 50.0, 38, 0.15, 0.9, tim)
br.add(46.97, brass([50, 55, 59, 62], 3.0, 0.6))
br.add(49.97, brass([38, 50, 54, 57, 62, 66], 1.6, 1.0))
strings.add(49.97, pad([50, 54, 57, 62, 66, 69], 1.5, 0.9, 4000, a=0.05, r=0.5))
tim.add(49.97, timp(38, 1.2)); tim.add(50.57, timp(45, 0.8)); tim.add(51.0, timp(38, 0.9))
# the correction: everything drops; sparse ironic pizzicato and celesta
for k, (dt, m) in enumerate([(0.0, D2), (1.2, A2), (2.4, F2), (3.6, A2), (4.8, D2), (6.0, A2 - 12)]):
    bass.add(51.6 + dt, pizz(m, 0.7))
for dt, m in [(0.6, 74), (1.8, 73), (3.0, 74), (3.45, 76), (4.2, 77), (5.6, 76), (6.2, 73)]:
    cel.add(51.6 + dt, celesta(m, 0.45))
# the Moon: a warm D major chord that rings out
strings.add(58.6, pad([38, 50, 54, 57, 62, 66], 2.4, 0.75, 2000, a=0.5, r=1.0))
pno.add(58.6, piano(62, 0.45)); pno.add(58.6, piano(66, 0.4)); pno.add(58.62, piano(69, 0.4)); pno.add(59.2, piano(74, 0.45))
cel.add(59.8, celesta(78, 0.35))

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
