# reads "<4K png>\t<1080 png>" lines, shrinks with Lanczos (two source pixels per pixel), checks the size, deletes the 4K file, answers "ok <path>"
import os, sys
from PIL import Image
for line in sys.stdin:
    a, b = line.rstrip("\n").split("\t")
    im = Image.open(a).convert("RGB")
    assert im.size == (2160, 3840), im.size
    im.resize((1080, 1920), Image.LANCZOS, reducing_gap=None).save(b + ".tmp.png", compress_level=3)
    os.replace(b + ".tmp.png", b); os.remove(a); print("ok", b, flush=True)
