"""Lustig short · one page for the approval of step A: python3 shorts/lustig/tools/cast_sheet.py <folder> <out.jpg>"""
import sys
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1:3]; INK, BG = "#2B1820", "#F4EFE6"
F = lambda s: ImageFont.truetype("/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf", s)
R = [Image.open(f"{src}/Cast{i:03d}.png").convert("RGB") for i in range(3)]; W = R[0].width; z = W / 2400
def words(l, size):
    c = Image.new("RGB", (W, int(size * 1.7 * z)), BG); d = ImageDraw.Draw(c)
    for i, s in enumerate(l): d.text((W * (i + 0.5) / len(l), c.height / 2), s, font=F(int(size * z)), fill=INK, anchor="mm")
    return c
P = [R[0], words(["Lustig: ayakta", "Lustig: bavullu", "Lustig: mahkûm", "Kurban hurdacı"], 46), R[1], words(["sinsi", "ciddi", "şaşkın", "gülen"], 46), R[2], words(["şüpheli", "rahatlamış", "utanmış"], 46)]
c = Image.new("RGB", (W, sum(p.height for p in P)), BG); y = 0
for p in P: c.paste(p, (0, y)); y += p.height
c.save(out, quality=93, subsampling=0); print(c.size)
