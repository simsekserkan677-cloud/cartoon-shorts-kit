"""Hodges short · pages for the user (step 1) out of the drawn sheets:  python3 shorts/hodges/tools/cast_sheet.py <out/h> <out folder> <old frames for before/after>"""
import glob, os, sys
from PIL import Image, ImageDraw, ImageFont
src, out, old = sys.argv[1:4]; W = 2400; os.makedirs(out, exist_ok=True); INK, BG = "#2B1820", "#F4EFE6"
font = lambda s: ImageFont.truetype(next(p for p in glob.glob("/usr/share/fonts/truetype/**/*Sans*Bold.ttf", recursive=True) if "Oblique" not in p and "Italic" not in p), s)
im = lambda p: Image.open(p).convert("RGB"); fit = lambda a, w: a.resize((w, round(a.height * w / a.width)), Image.LANCZOS)
def text(names, size=34):
    c = Image.new("RGB", (W, int(size * 1.8)), BG); d = ImageDraw.Draw(c)
    for i, s in enumerate(names): d.text((W * (i + .5) / len(names), c.height / 2), s, font=font(size), fill=INK, anchor="mm")
    return c
def row(a, gap=10):
    w = (W - gap * (len(a) - 1)) // len(a); a = [fit(i, w) for i in a]; c = Image.new("RGB", (W, max(i.height for i in a) + gap), BG)
    for k, i in enumerate(a): c.paste(i, (k * (w + gap), 0))
    return c
def page(name, parts):
    c = Image.new("RGB", (W, sum(p.height for p in parts)), BG); y = 0
    for p in parts: c.paste(p, (0, y)); y += p.height
    c.save(f"{out}/{name}.jpg", quality=90); print(name, c.size)
N = "Ann|Ann, tozlu|Ann, mahkemede|Ev sahibesi Birdie|Polis şefi|Hava Kuvvetleri subayı|Yargıç|Avukat|Eugene, Ann'in kocası|Çiftçi Julius|Mabel, çiftçinin eşi|Müzeci|Alıcı|Komşu|Genç kız|Oğlan|Küçük kız|Dede|Deri ceketli genç|Gazeteci|Postacı|Kasabalı çiftçi".split("|")
L = lambda f: im(f"{src}/e1l/Line{f:03d}.png")
page("1_herkes", [text(["BÜTÜN KARAKTERLER"], 60)] + sum([[row([L(f)]), text(n)] for f, n in enumerate([[N[0], N[1], N[2], N[3], "Eugene (kocası)", N[4]], ["Subay", "Avukat", "Yargıç", "Müzeci", "Alıcı", "Julius", "Mabel"], N[13:18], N[18:22]])], []) + [text(["YALNIZ GÖLGELERİ"], 50), row([L(50), L(51)]), row([L(52), L(53)])])
for p, (a, b) in enumerate([(0, 8), (8, 16), (16, 22)]):
    parts = [text([f"YÜZ VE VÜCUT · {p + 1}/3"], 60)]
    for i in range(a, b, 2): parts += [text([N[k] for k in range(i, i + 2)], 40), row([im(f"{src}/e2/Portrait{k:03d}.png") for k in (i, i + 1)]), row([im(f"{src}/e1/Body{k:03d}.png") for k in (i, i + 1)])]
    page(f"{p + 2}_yuz_ve_vucut", parts)
page("5_ifadeler", [text(["İFADELER"], 60)] + sum([[text([N[i], N[i + 1]], 34), row([im(f"{src}/e3/Faces{k:03d}.png") for k in (i, i + 1)])] for i in range(0, 22, 2)], []))
P = [("Topuk paçayı deliyordu", 8, (1500, 900, 1800, 1040), (1500, 900, 1800, 1040)), ("Diz yaması yana kaymıştı", 9, (560, 560, 860, 900), (610, 560, 910, 900)), ("Çanta karton gibiydi", 20, (200, 500, 440, 694), (200, 500, 440, 694)), ("Dedenin askısı ve beli bozuktu", 17, (80, 240, 440, 480), (80, 240, 440, 480))]
parts = [text(["BULDUĞUM VE DÜZELTTİĞİM HATALAR"], 60), text(["ÖNCE", "SONRA"] * 2, 40)]
for i in range(0, 4, 2): parts += [row(sum([[im(f"{old}/Body{f:03d}.png").crop(a).resize((594, 480), Image.LANCZOS), im(f"{src}/e1/Body{f:03d}.png").crop(b).resize((594, 480), Image.LANCZOS)] for _, f, a, b in P[i:i + 2]], [])), text([t for t, *_ in P[i:i + 2]], 38)]
page("6_duzeltilen_hatalar", parts)
