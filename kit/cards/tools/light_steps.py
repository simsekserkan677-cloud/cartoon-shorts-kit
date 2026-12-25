# a light that is missing for a whole run of frames (compare.py sees only its two ends): every frame of the final against the approved preview in fields of
# 120 px, SIGNED difference; reports runs whose light differs from the rest of the same shot, and steps between two neighbours that the preview does not have.
#   python3 kit/cards/tools/light_steps.py <png dir> <preview.mp4> [limit=2.0]
import os, subprocess as sp, sys
import numpy as np
from PIL import Image
D, P, L = sys.argv[1], sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 2.0
W, H, B = 270, 480, 30
ref = np.frombuffer(sp.check_output(["ffmpeg", "-v", "error", "-i", P, "-vf", f"scale={W}:{H}:flags=area", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"]), np.uint8).reshape(-1, H, W, 3)
f8 = lambda a: a.astype(float).mean(2).reshape(H // B, B, W // B, B).mean((1, 3))
N = len(ref); d = {}
for n in range(N):
    p = f"{D}/f{n:04d}.png"
    if os.path.exists(p): d[n] = f8(np.asarray(Image.open(p).convert("RGB").resize((W, H), Image.BOX))) - f8(ref[n])
k = sorted(d); print(f"{len(k)} of {N} frames · whole frame, final minus preview: median {np.median([d[n].mean() for n in k]):.2f}")
run = None
for a in k:                                                                                   # frames whose mean light is off
    off = abs(d[a].mean()) > L
    if off: run = [run[0], a, max(run[2], abs(d[a].mean()))] if run and a - run[1] == 1 else ((print(f"LIGHT f{run[0]}-f{run[1]}: up to {run[2]:.1f} off") if run else None), [a, a, abs(d[a].mean())])[1]
if run: print(f"LIGHT f{run[0]}-f{run[1]}: up to {run[2]:.1f} off")
for a, b in zip(k, k[1:]):                                                                    # steps the preview does not have, in many fields at once
    if b - a == 1:
        e = np.abs(d[b] - d[a]); c = int((e > 2.5).sum())
        if c >= 12: print(f"STEP f{a} > f{b}: {c} fields of {e.size}, mean {np.mean(d[b] - d[a]):+.1f}")
