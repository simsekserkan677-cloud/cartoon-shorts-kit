# looks at the finished frames in order: black/empty frames, frozen pairs, and one-frame flashes (a block that jumps away and comes straight back)
#   python3 shorts/violet/tools/check_frames.py <png dir> [first] [last]
import sys, os
import numpy as np
from PIL import Image
d = sys.argv[1]; a = int(sys.argv[2]) if len(sys.argv) > 2 else 0; b = int(sys.argv[3]) if len(sys.argv) > 3 else max(int(n[1:5]) for n in os.listdir(d) if n.endswith(".png"))
def load(f):
    im = Image.open(f"{d}/f{f:04d}.png"); assert im.size == (1080, 1920)
    return np.asarray(im.convert("RGB").reduce(4)).astype(np.float32)      # 270 x 480
def blocks(x): x = x.mean(2) if x.ndim == 3 else x; return x[:480, :270].reshape(48, 10, 27, 10).mean((1, 3))
p2 = p1 = None; bad = 0
for f in range(a, b + 1):
    if not os.path.exists(f"{d}/f{f:04d}.png"): print(f"f{f}: MISSING"); bad += 1; p2 = p1 = None; continue
    x = load(f)
    if x.mean() < 25 or x.std() < 18: print(f"f{f}: BLACK/EMPTY mean {x.mean():.0f} std {x.std():.0f}"); bad += 1
    if p1 is not None:
        m = np.abs(x - p1).mean()
        if m < 0.05: print(f"f{f}: FROZEN (diff {m:.3f})"); bad += 1
        if p2 is not None:   # flash at f-1: it differs from both neighbours, which agree with each other
            k = np.minimum(blocks(np.abs(p1 - x)), blocks(np.abs(p1 - p2))) - 1.5 * blocks(np.abs(x - p2)); n = int((k > 14).sum())
            if n >= 1: y, q = np.unravel_index(k.argmax(), k.shape); print(f"f{f-1}: FLASH {n} blocks, worst {k.max():.0f} at x {q*40+20} y {y*40+20}"); bad += 1
    p2, p1 = p1, x
print(f"checked f{a}-f{b}: {bad} findings")
