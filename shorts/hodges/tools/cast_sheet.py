"""Hodges short · the one page for the approval of the cast: the older style beside the new people, then everybody.
   python3 shorts/hodges/tools/cast_sheet.py <old line.png> <folder with Line000-003.png> <out.jpg>"""
import sys
from PIL import Image, ImageDraw, ImageFont
old, src, out = sys.argv[1:4]; W, INK, BG = 2400, "#2B1820", "#F4EFE6"
F = lambda s: ImageFont.truetype("/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf", s)
def words(l, size, w=W):
    c = Image.new("RGB", (w, int(size * 1.7)), BG); d = ImageDraw.Draw(c)
    for i, s in enumerate(l): d.text((w * (i + 0.5) / len(l), c.height / 2), s, font=F(size), fill=INK, anchor="mm")
    return c
R = [Image.open(f"{src}/Line{i:03d}.png").convert("RGB") for i in range(4)]
O = Image.open(old).convert("RGB"); k = O.width / 4800
parts = [words(["ESKİ TARZ (Yamaguchi)", "YENİ KARAKTERLER"], 58)]
top = Image.new("RGB", (W, 700), BG); h = 700; a = O.crop([round(v * k) for v in (60, 440, 1766, 1440)]).resize((1194, h), Image.LANCZOS)
n = Image.new("RGB", (1194, h)); r = R[2].crop((0, 30, 1210, 30 + 709)).resize((1194, h), Image.LANCZOS); n.paste(r)
top.paste(a, (0, 0)); top.paste(n, (1206, 0)); parts.append(top)
N = [["Ann", "Ann, tozlu", "Ann, mahkemede", "Ev sahibesi Birdie", "Eugene (kocası)", "Polis şefi"], ["Subay", "Avukat", "Yargıç", "Müzeci", "Alıcı"], ["Julius", "Mabel", "Komşu", "Genç kız", "Oğlan", "Küçük kız"], ["Dede", "Deri ceketli genç", "Gazeteci", "Postacı", "Kasabalı çiftçi"]]
parts.append(words(["BÜTÜN KARAKTERLER"], 58))
for r, l in zip(R, N): parts += [r, words(l, 36)]
c = Image.new("RGB", (W, sum(p.height for p in parts)), BG); y = 0
for p in parts: c.paste(p, (0, y)); y += p.height
c.save(out, quality=92, subsampling=0); print(c.size)
