"""some frames of a folder side by side:   python3 shorts/colditz/tools/row.py <dir> <out.jpg> <frame> …   (a part of each: FRAME@x0,y0,x1,y1 as shares of the picture)"""
import glob, re, sys
from PIL import Image
files = {int(re.search(r"(\d+)\.png$", p).group(1)): p for p in glob.glob(sys.argv[1] + "/*.png")}; a = []
for q in sys.argv[3:]:
    f, _, box = q.partition("@"); m = Image.open(files[int(f)]).convert("RGB")
    if box: x0, y0, x1, y1 = map(float, box.split(",")); m = m.crop((int(x0 * m.width), int(y0 * m.height), int(x1 * m.width), int(y1 * m.height)))
    a.append(m)
h = max(m.height for m in a); a = [m if m.height == h else m.resize((round(m.width * h / m.height), h), Image.LANCZOS) for m in a]
S = Image.new("RGB", (sum(m.width + 8 for m in a) - 8, h), "white"); x = 0
for m in a: S.paste(m, (x, 0)); x += m.width + 8
S.save(sys.argv[2], quality=92); print(S.size)
