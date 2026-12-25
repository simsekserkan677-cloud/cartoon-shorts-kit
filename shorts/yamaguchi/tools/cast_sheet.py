"""Yamaguchi short · puts the drawn cast frames together to pages for the user (step 1).
   python3 shorts/yamaguchi/tools/cast_sheet.py <folder with the frames> <out folder> [folder with the crops of the faults]"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont
src, out = sys.argv[1:3]; W = 2400; os.makedirs(out, exist_ok=True)
F = lambda n, s: ImageFont.truetype(next(p for p in (f"/usr/share/fonts/truetype/dejavu/DejaVuSans{n}.ttf", f"/usr/share/fonts/truetype/liberation/LiberationSans-{n.strip('-') or 'Regular'}.ttf") if os.path.exists(p)), s)
INK, BG = "#2B1820", "#F4EFE6"
im = lambda n, f: Image.open(f"{src}/{n}{f:03d}.png").convert("RGB")
fit = lambda a, w: a if a.width == w else a.resize((w, round(a.height * w / a.width)), Image.LANCZOS)
cut = lambda a, k=0.2: a.crop((0, int(a.height * k), a.width, a.height))
def cols(names, size=38, bold=True, xs=None):
    c = Image.new("RGB", (W, int(size * 1.9)), BG); d = ImageDraw.Draw(c)
    for i, s in enumerate(names): d.text((xs[i] if xs else W * (i + 0.5) / len(names), c.height / 2), s, font=F("-Bold" if bold else "", size), fill=INK, anchor="mm")
    return c
head, note = (lambda s: cols([s], 60)), (lambda s: cols([s], 38, False))
def row(ims, gap=12):
    w = (W - gap * (len(ims) - 1)) // len(ims); a = [fit(i, w) for i in ims]; c = Image.new("RGB", (W, max(i.height for i in a)), BG)
    for k, i in enumerate(a): c.paste(i, (k * (w + gap), 0))
    return c
def page(name, parts):
    c = Image.new("RGB", (W, sum(p.height for p in parts) + 24), BG); y = 0
    for p in parts: c.paste(p, (0, y)); y += p.height
    c.save(f"{out}/{name}.jpg", quality=92, subsampling=0); print(name, c.size)
MEN = [("Tsutomu, 29 · işe giderken", "tsutomu_1_ise_giderken"), ("Tsutomu · patlamadan sonra", "tsutomu_2_isli"), ("Tsutomu · ofiste, temiz sargılı", "tsutomu_3_ofiste"), ("Tsutomu, 93", "tsutomu_4_93_yasinda"), ("Patron", "patron"), ("Eşi ve bebeği", "esi_ve_bebek"), ("Ofis 1 · genç çizimci", "ofis_1"), ("Ofis 2 · muhasebeci", "ofis_2"), ("Ofis 3 · teknik ressam", "ofis_3"), ("Tren 1 · yaşlı kadın", "tren_1"), ("Tren 2 · çiftçi", "tren_2"), ("Tren 3 · okul çocuğu", "tren_3")]
page("01_dort_tsutomu", [head("DÖRT TSUTOMU · AYNI ADAM"), cut(fit(im("Four", 0), W), 0.1), cols(["29 · işe giderken", "Patlamadan sonra", "Ofiste, sargılı", "93 yaşında"], xs=[343, 961, 1508, 2118]), note("Aynı ifadeyle yan yana: yüz çizimi dördünde de aynı"), fit(im("FourFaces", 1), W), note("Baş yana dönük"), fit(im("FourFaces", 3), W), note("Diğer yana"), fit(im("FourFaces", 4), W)])
page("02_herkes", [head("BÜTÜN KARAKTERLER"), fit(cut(im("Line", 0)), W), cols(["Tsutomu", "Patron", "Eşi, bebek", "Ofis 1", "Ofis 2", "Ofis 3", "Tren 1", "Tren 2", "Tren 3"], 34, xs=[150, 445, 700, 957, 1210, 1480, 1711, 1980, 2235]), note("Sadece gölgeleri: herkes şeklinden tanınıyor"), fit(cut(im("Line", 1)), W)])
for i, (t, n) in enumerate(MEN):
    page(f"{i + 3:02d}_{n}", [head(t), fit(im("Body", i), W), note("Yüz · sağ el · sol el"), row([im("Portrait", i), im("Hands", 2 * i), im("Hands", 2 * i + 1)]), note("İfadeler"), fit(im("Faces", i), W)])
if len(sys.argv) > 3:
    d = sys.argv[3]; L = json.load(open(f"{d}/list.json")); parts = [head("BULDUĞUM VE DÜZELTTİĞİM HATALAR"), cols(["ÖNCE", "SONRA", "ÖNCE", "SONRA"])]
    for a in range(0, len(L), 2):
        two = L[a:a + 2]; r = Image.new("RGB", (W, 590), BG)
        for k, (n, _) in enumerate(two):
            for j, s in enumerate("ab"): r.paste(Image.open(f"{d}/{n}_{s}.png").convert("RGB").resize((590, 590), Image.LANCZOS), (k * 1206 + j * 598, 0))
        parts += [r, cols([t for _, t in two] + [""] * (2 - len(two)), 32)]
    page("15_duzeltilen_hatalar", parts)
