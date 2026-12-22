# contact sheet ~800-1200 px wide from PNGs:  python sheet.py out.jpg cols width f1.png f2.png ...
import sys
from PIL import Image, ImageDraw
out, cols, W = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); fs = sys.argv[4:]
ims = [Image.open(f).convert("RGB") for f in fs]; w = (W - 6 * (cols - 1)) // cols; h = int(ims[0].height * w / ims[0].width)
rows = (len(ims) + cols - 1) // cols; S = Image.new("RGB", (W, rows * (h + 6)), "white"); d = ImageDraw.Draw(S)
for i, (im, f) in enumerate(zip(ims, fs)):
    x, y = (i % cols) * (w + 6), (i // cols) * (h + 6); S.paste(im.resize((w, h)), (x, y)); d.text((x + 6, y + 4), f.split("/")[-1], fill="yellow")
S.save(out, quality=88)
