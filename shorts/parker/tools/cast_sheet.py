#!/usr/bin/env python3
"""Cast sheets of step 1: cast_sheet.py <folder of sheets.mjs stills> <outdir> <font.ttf>  (bodies, faces and hands of every member on one page)"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
SRC, OUT, FONT = sys.argv[1:4]; os.makedirs(OUT, exist_ok=True); W = 2400; BG = (214, 236, 244); INK = (46, 28, 40); G = 14
NAMES = ["GEORGE C. PARKER, the swindler", "THE BUYER", "THE YOUNG BUYER", "THE RICH LADY", "THE OLD WORKER", "THE TALL POLICEMAN", "THE SHORT POLICEMAN", "THE SHERIFF", "THE PRISON GUARD"]
FACES = [["sly", "wink", "happy", "dreaming", "shocked", "worried"], ["hopeful", "happy", "proud", "shocked", "sad", "crying"], ["friendly", "happy", "dreaming", "shocked", "scared", "sad"], ["proud", "laughing", "shocked", "angry", "furious", "snooty"], ["friendly", "happy", "doubtful", "shocked", "angry", "sad"], ["sleepy", "yawning", "doubtful", "shocked", "laughing", "stern"], ["stern", "whistling", "furious", "shocked", "doubtful", "laughing"], ["stern", "calm", "friendly", "angry", "shocked", "laughing"], ["friendly", "happy", "worried", "shocked", "tired", "laughing"]]
f = lambda s: ImageFont.truetype(FONT, s)
def load(n): return Image.open(f"{SRC}/{n}.png").convert("RGB")
def fit(im, w): return im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
def label(d, x, y, t, s=44, anchor="mm"): d.text((x, y), t, font=f(s), fill=INK, anchor=anchor)
def rows(im, x0=0.0, x1=1.0, m=0.02):
    """the band of the picture that holds the figures: rows that differ from the wall, above the floor"""
    w, h = im.size; s = im.resize((192, 108)); bg = s.getpixel((1, 1)); top = next((y for y in range(108) if any(sum(abs(a - b) for a, b in zip(s.getpixel((x, y)), bg)) > 60 for x in range(int(x0 * 192), int(x1 * 192)))), 0); return max(0, int((top / 108 - m) * h))
def line(name, out, title, bottom):
    im = load(name); t = rows(im); c = fit(im.crop((0, t, im.width, int(bottom * im.height))), 3200); s = Image.new("RGB", (3200, c.height + 110), BG); s.paste(c, (0, 110)); label(ImageDraw.Draw(s), 1600, 58, title, 64); s.save(f"{OUT}/{out}.png")
line("Nine000", "01_lineup", "THE NINE", 0.76); line("Nine001", "02_shapes", "SHAPES ONLY", 0.76); line("Crowd000", "12_crowd", "THE CROWD", 0.8); line("Variants000", "13_variants", "THE SHERIFF WITHOUT HAT AND COAT   ·   PARKER IN THE SHERIFF'S HAT AND COAT", 1.0)
for i, n in enumerate(NAMES):
    b = load(f"Body{i:03d}"); b = fit(b.crop((0, max(0, rows(b)), b.width, b.height)), W); fc = load(f"Faces{i:03d}"); t = rows(fc); fw = fc.width // 6; fs = [fit(fc.crop((k * fw, t, (k + 1) * fw, t + int(fw * 0.98))), W // 3) for k in range(6)]; fh = fs[0].height + 80
    h = [load(f"Hands{i * 2 + k:03d}") for k in (0, 1)]; hs = []
    for im in h: w, H = im.size; hs.append(fit(im.crop((int(w * 0.18), 0, int(w * 0.82), H)), (W - G) // 2))
    y = 110; S = Image.new("RGB", (W, 110 + b.height + 70 + 2 * fh + hs[0].height + 10), BG); d = ImageDraw.Draw(S); label(d, W / 2, 58, n, 64); S.paste(b, (0, y)); y += b.height
    for k, t2 in enumerate(["front", "three-quarter", "side"]): label(d, W * (0.245 + 0.262 * k), y + 34, t2, 40)
    y += 70
    for k, t2 in enumerate(FACES[i]): S.paste(fs[k], ((k % 3) * W // 3, y + (k // 3) * fh)); label(d, W * (k % 3 + 0.5) / 3, y + (k // 3) * fh + fh - 44, t2, 40)
    y += 2 * fh; S.paste(hs[0], (0, y)); S.paste(hs[1], ((W + G) // 2, y)); S.save(f"{OUT}/{i + 3:02d}_{['parker','buyer','young_buyer','lady','worker','cop_tall','cop_short','sheriff','guard'][i]}.png")
