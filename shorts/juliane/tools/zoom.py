# close-ups of one picture on one sheet:  zoom.py <png> <out> x0,y0,x1,y1 …   (pixels of the picture)
import sys
from PIL import Image
a = Image.open(sys.argv[1]).convert("RGB"); b = [a.crop(tuple(map(int, c.split(",")))).resize((900, 900), Image.LANCZOS) for c in sys.argv[3:]]
n = 2; o = Image.new("RGB", (900 * n, 900 * ((len(b) + 1) // n)))
for i, x in enumerate(b): o.paste(x, (900 * (i % n), 900 * (i // n)))
o.save(sys.argv[2])
