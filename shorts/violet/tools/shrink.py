# reads "<4K png>\t<1080 png>" lines, shrinks with Lanczos (two source pixels per pixel), checks the size, deletes the 4K file, answers "ok <path>"
# with REF=<frames.npy> (the approved preview, n x 192 x 108 x 3) a frame that does not look like the preview is not kept: answer "bad <difference> <path>"
import os, re, sys
import numpy as np
from PIL import Image
ref = np.load(os.environ["REF"], mmap_mode="r") if os.environ.get("REF") else None
for line in sys.stdin:
    a, b = line.rstrip("\n").split("\t")
    im = Image.open(a).convert("RGB")
    assert im.size == (2160, 3840), im.size
    s = im.resize((1080, 1920), Image.LANCZOS, reducing_gap=None); d = 0.0
    if ref is not None:
        x = np.abs(np.asarray(s.resize((108, 192), Image.BOX)).astype(np.float32) - ref[int(re.search(r"f(\d+)\.png$", b)[1])]).mean(2); d = max(x.mean(), x.reshape(12, 16, 9, 12).mean((1, 3)).max() / 6)   # whole picture, and the worst of 12 x 9 fields
        if d > float(os.environ.get("MAXDIFF", "10")): os.replace(a, b.replace("/png/", "/bad/")); print("bad", f"{d:.2f}", b, flush=True); continue
    s.save(b + ".tmp.png", compress_level=3)
    os.replace(b + ".tmp.png", b); os.remove(a); print("ok", f"{d:.2f}", b, flush=True)
