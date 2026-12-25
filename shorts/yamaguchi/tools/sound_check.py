"""Does the voice lie untouched and on time in the finished film?   python3 shorts/yamaguchi/tools/sound_check.py <voice.mp3> <film.mp4 | mix.wav>
Slides the voice over the sound of the film in windows of 4 s and prints the shift (ms); compares caption times with the energy of the voice."""
import json, os, re, subprocess, sys
import numpy as np
from scipy import signal
SR = 16000
def rd(p): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
v, m = rd(sys.argv[1]), rd(sys.argv[2]); print(f"voice {len(v) / SR:.3f} s, film {len(m) / SR:.3f} s"); out = []
for t in [*range(0, int(len(v) / SR) - 4, 4), *([int(len(v) / SR) - 4] if len(v) / SR > 5 else [])]:
    a = v[t * SR:(t + 4) * SR]; s0 = max(0, t * SR - 1600); b = m[s0:(t + 4) * SR + 1600]; c = signal.correlate(b, a, "valid", "fft"); k = int(np.argmax(c)) + s0 - t * SR; r = c.max() / (np.linalg.norm(a) * np.linalg.norm(b[np.argmax(c):np.argmax(c) + len(a)]) + 1e-9); out.append((t, k / SR * 1000, r))
print("shift of the voice in ms (start of window, shift, likeness):", " ".join(f"{t}s:{k:+.1f}({r:.2f})" for t, k, r in out))
G = re.search(r"VOICE_GAP = \{ at: ([\d.]+), add: ([\d.]+) \}", open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../timing.ts")).read())   # the longer pause: give it voice_gap.wav, made by music.py
W = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../words_en.json"))); W = [w if not G or w["a"] < float(G[1]) or len(v) / SR < 67.5 else {**w, "a": w["a"] + float(G[2]), "b": w["b"] + float(G[2])} for w in W]; h = SR // 100; e = np.sqrt(np.convolve(v ** 2, np.ones(h * 3) / (h * 3), "same"))[::h]; e /= np.percentile(e, 95); bad = []
for i, w in enumerate(W):   # a word that starts in silence, or a silence that is captioned
    a, b = int(w["a"] * 100), int(w["b"] * 100); loud = e[a:max(b, a + 6)].max() if a < len(e) else 0
    if loud < 0.12: bad.append(f"{w['w']}@{w['a']:.2f}")
print("captions over silence:", bad or "none", "| words", len(W))
