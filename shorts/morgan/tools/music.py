"""Morgan short · own quiet score + the untouched voice -> out/m/mix.wav, 48 kHz:  python3 shorts/morgan/tools/music.py
tense (0 s) · a breath of warmth when the eyes open · curious plucks for the card · cheerful with the car · held breath · joy to the end. No voices, no effects."""
import json, subprocess, numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
SR, N = 48000, 1431 * 1600; W = json.load(open("shorts/morgan/words_en.json")); at = lambda i: W[i]["a"]; rng = np.random.default_rng(5); mu = np.zeros((N, 2)); hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def add(x, t, pan=0.0, g=1.0):
    i = int(t * SR); n = min(len(x), N - i)
    if n > 0: mu[i:i + n, 0] += x[:n] * g * np.cos((pan + 1) * np.pi / 4); mu[i:i + n, 1] += x[:n] * g * np.sin((pan + 1) * np.pi / 4)
def pad(m, d, bright=3, a=0.8, r=0.9):
    t = np.arange(int((d + r) * SR)) / SR; x = sum(np.sin(2 * np.pi * hz(m) * k * t * (1 + c) + p) / k ** 1.7 for k in range(1, bright + 1) for c, p in ((0.0013, 0), (-0.0012, 1.7))); return x * np.clip(t / a, 0, 1) ** 1.5 * np.clip((d + r - t) / r, 0, 1) ** 1.5 * 0.09
def pluck(m, d=0.7, b=4): t = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * hz(m) * k * t) * np.exp(-t * (5 + 3.2 * k)) / k ** 1.2 for k in range(1, b + 1)) * np.clip(t / 0.004, 0, 1) * np.clip((d - t) / 0.05, 0, 1) * 0.22
def bass(m, d): t = np.arange(int(d * SR)) / SR; return (np.sin(2 * np.pi * hz(m) * t) + 0.35 * np.sin(4 * np.pi * hz(m) * t)) * np.clip(t / 0.01, 0, 1) * np.exp(-t * 2.4) * np.clip((d - t) / 0.06, 0, 1) * 0.22
def tick(g=1.0): n = int(0.06 * SR); return sosfilt(butter(2, [5000, 11000], "band", fs=SR, output="sos"), rng.standard_normal(n)) * np.exp(-np.arange(n) / SR * 90) * 0.12 * g
def ch(ms, t, d, **k):
    for i, m in enumerate(ms): add(pad(m, d, **k), t, (i / max(1, len(ms) - 1) - 0.5) * 0.8)
E, CARD, CAR, SM, WIN, END = at(53), at(66), at(78), at(95), at(103), N / SR
# 1 tense: D minor, a low pulse that walks, stops with the heart and comes back with it
for t, d, c in [(0, 4.5, [50, 57, 62]), (4.5, 3.1, [50, 57, 65]), (7.6, 2.9, [46, 53, 61]), (10.5, 1.9, [45, 52, 61]), (14.4, 2.3, [50, 57, 65]), (16.7, 2.8, [46, 53, 62]), (19.5, 1.9, [43, 55, 62]), (21.3, 1.4, [45, 57, 61])]: ch(c, t, d)
t = 0.35
while t < E - 0.3:
    if not at(27) < t < at(31) - 0.05: add(bass(38, 0.5), t, 0, 0.9); add(bass(38, 0.4), t + 0.22, 0, 0.5)
    t += 0.94
for t0, t1, m in ((4.6, 7.5, [62, 65, 69, 65]), (16.7, 21, [62, 69, 65, 61])):
    for i, t in enumerate(np.arange(t0, t1, 0.36)): add(pluck(m[i % 4], 0.6, 2), t, 0.3 * (-1) ** i, 0.45)
# 2 the eyes, the proposal: F major opens
for t, d, c in [(E, 1.7, [53, 60, 65, 69]), (E + 1.7, 1.3, [58, 62, 65, 70]), (at(63) - 0.1, 1.5, [60, 64, 67, 72])]: ch(c, t, d, a=0.25)
for i, m in enumerate([65, 69, 72, 77, 74, 77, 82, 79, 84]): add(pluck(m, 1.1, 3), E + 0.1 + i * 0.4, 0.4 * (-1) ** i, 0.6)
# 3 groove: chords per bar, plucks, bass, ticks
def groove(t0, t1, step, chords, g=1.0, up=0):
    i, t = 0, t0
    while t < t1 - 0.05:
        c = chords[(i // 8) % len(chords)]
        if i % 4 == 0: add(bass(c[0] - 12, step * 3.4), t, 0, g)
        if i % 8 == 0: ch(c, t, step * 7, a=0.12, r=0.3)
        add(pluck(c[[0, 2, 1, 2, 3, 2, 1, 2][i % 8]] + 12 + up, 0.5), t, 0.35 * (-1) ** i, 0.75 * g); add(tick(1 if i % 2 else 0.5), t, 0.1, g); i += 1; t += step
F, C, D, B = [53, 57, 60, 65], [48, 55, 60, 64], [50, 57, 62, 65], [46, 53, 58, 62]
groove(CARD, CAR - 0.35, 0.21, [D, B], 0.7); groove(CAR, SM - 0.1, 0.19, [F, C, D, B], 0.95)
# 4 held breath: one trembling note climbs, then nothing for a blink, then joy
t = np.arange(int((WIN - SM - 0.25) * SR)) / SR; q = t / t[-1]; add((np.sin(2 * np.pi * np.cumsum(hz(62 + 5 * q)) / SR) + 0.4 * np.sin(2 * np.pi * np.cumsum(hz(69 + 5 * q)) / SR)) * (0.6 + 0.4 * np.sin(2 * np.pi * (6 + 4 * q) * t)) * (0.03 + 0.07 * q) * np.clip((t[-1] - t) / 0.08, 0, 1), SM)
for i, t in enumerate(np.arange(SM, WIN - 0.3, 0.42)): add(pluck([62, 65, 68, 65][i % 4], 0.5, 2), t, 0.3 * (-1) ** i, 0.5)
groove(WIN, at(118), 0.18, [F, B, C, F], 1.0, 0); 
for i, m in enumerate([77, 81, 84, 89]): add(pluck(m, 1.2, 3), WIN + i * 0.07, 0.4 * (-1) ** i, 0.7)
ch(F, at(118), 1.2, a=0.05, r=0.4)
for i, m in enumerate([72, 77, 81, 84]): add(pluck(m, 0.9, 3), at(118) + i * 0.18, 0.3 * (-1) ** i, 0.6)
# a small room, then the level: every 3 s stretch stays far under the voice
ir = rng.standard_normal((int(1.1 * SR), 2)) * np.exp(-np.arange(int(1.1 * SR)) / SR * 5.5)[:, None]; ir = sosfilt(butter(2, [250, 5000], "band", fs=SR, output="sos"), ir, axis=0); ir /= np.sqrt((ir ** 2).sum(0)); mu += 0.22 * np.stack([fftconvolve(mu[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
v = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "out/m/voice/liam.mp3", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float); v = np.pad(v, (0, max(0, N - len(v))))[:N]
def K(x):
    x = sosfilt(butter(2, 60, "high", fs=SR, output="sos"), x, axis=0); return x + 0.58 * sosfilt(butter(1, 1700, "high", fs=SR, output="sos"), x, axis=0)
def level(x, s=1.5):
    p = K(x) ** 2; p = p.sum(1) / 2 if p.ndim == 2 else p; n = int(s * SR); return np.convolve(p, np.ones(n) / n, "same")
pv = K(v) ** 2; blocks = pv[: len(pv) // 4800 * 4800].reshape(-1, 4800).mean(1); VO = blocks[blocks > blocks.max() * 1e-3].mean(); from scipy.ndimage import uniform_filter1d
pm = uniform_filter1d((K(mu) ** 2).sum(1) / 2, int(2 * SR)); UNDER = -13.0; g = np.sqrt(VO * 10 ** (UNDER / 10) / np.maximum(pm, 1e-9)); ref = np.median(g); g = uniform_filter1d(np.clip(g, ref * 0.45, ref * 1.6), int(0.8 * SR)); mu *= g[:, None]
e = np.arange(N) / SR; mu *= (np.clip(e / 0.25, 0, 1) * np.clip((END - e) / 0.45, 0, 1))[:, None]
mix = v[:, None] + mu; import wave
open("out/m/mix.f32", "wb").write(mix.astype(np.float32).tobytes()); r = subprocess.run(["ffmpeg", "-hide_banner", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "out/m/mix.f32", "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr; L = float(r[r.rindex("I:") + 2:].split()[0]); mix *= 10 ** ((-14 - L) / 20); top = 10 ** (-2.7 / 20); a = np.abs(mix); mix = np.sign(mix) * np.where(a > top * 0.8, top * (0.8 + 0.2 * np.tanh((a / top - 0.8) / 0.2)), a)
open("out/m/mix.f32", "wb").write(mix.astype(np.float32).tobytes()); subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "out/m/mix.f32", "-c:a", "pcm_s24le", "out/m/mix.wav"], check=True)
pm = (K(mu) ** 2).sum(1) / 2; print(f"voice gain {-14 - L:+.1f} dB, peak {20 * np.log10(np.abs(mix).max()):.1f} dB; music against the voice, every 3 s:", " ".join(f"{10 * np.log10(pm[i:i + 3 * SR].mean() / VO + 1e-9):.0f}" for i in range(0, N - SR, 3 * SR)))
