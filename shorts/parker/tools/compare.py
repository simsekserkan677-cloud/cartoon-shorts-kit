# frames of the final that differ from the approved preview more than their neighbours do, in fields of 120 px: finds small faults (a floor that jumps for
# one frame) that the mean of the whole frame hides. Around 6-8 on a caption or a cut is normal; look at everything above 8.
#   python3 shorts/parker/tools/compare.py <png dir> <preview.mp4> [how many=30]
import os, subprocess as sp, sys
import numpy as np
from PIL import Image
D, P, K = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 30
W, H, B = 270, 480, 30
ref = np.frombuffer(sp.check_output(["ffmpeg", "-v", "error", "-i", P, "-vf", f"scale={W}:{H}:flags=area", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"]), np.uint8).reshape(-1, H, W, 3)
N = len(ref); d = np.full((N, H // B, W // B), np.nan)
for n in range(N):
    p = f"{D}/f{n:04d}.png"
    if os.path.exists(p): d[n] = np.abs(np.asarray(Image.open(p).convert("RGB").resize((W, H), Image.BOX)).astype(int) - ref[n]).mean(2).reshape(H // B, B, W // B, B).mean((1, 3))
ok = ~np.isnan(d[:, 0, 0]); out = []
for n in np.where(ok)[0]:
    k = [j for j in range(max(0, n - 6), min(N, n + 7)) if j != n and ok[j]]
    if len(k) > 2: e = d[n] - np.median(d[k], 0); y, x = np.unravel_index(e.argmax(), e.shape); out.append((e.max(), n, x * 120 + 60, y * 120 + 60, int((e > 4).sum())))
print(f"{ok.sum()} of {N} frames")
for e, n, x, y, c in sorted(out, reverse=True)[:K]: print(f"f{n}: {e:.1f} more than its neighbours at x {x} y {y} ({c} fields over 4)")
