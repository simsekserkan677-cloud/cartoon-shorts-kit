"""The scene frames with a line under each: scene, second, what the narrator says there.   python3 shorts/colditz/tools/labels.py <frames dir> <out dir>
One picture per scene (its frames side by side) and one overview."""
import glob, os, re, sys, textwrap
from PIL import Image, ImageDraw, ImageFont
SRC, OUT = sys.argv[1:3]; os.makedirs(OUT, exist_ok=True); FPS = 30
SCENES = [(0, 252), (252, 557), (557, 741), (741, 884), (884, 1005), (1005, 1153), (1153, 1384), (1384, 1548), (1548, 1650), (1650, 1837), (1837, 2000)]
SAYS = [(0, "In World War Two, British prisoners secretly built a real plane..."), (134, "in their prison's attic!"), (184, "And the guards never noticed."), (252, "The prison is Colditz, a German castle."), (338, "It holds officers who keep escaping from other camps."), (424, "They dig tunnels."), (466, "They dress up as guards."), (509, "They keep getting caught."),
        (557, "Then a pilot named Bill looks out the window."), (648, "The snow isn't falling."), (697, "It's flying up!"), (741, "The rising wind could carry a glider,"), (817, "a plane with no engine, to freedom."), (884, "In the attic, they hide a workshop behind a fake wall."), (1005, "Floorboards become wings."), (1054, "Bed sheets become skin,"), (1090, "sealed with boiled porridge."),
        (1153, "To launch it, they'll drop a bathtub full of concrete off the roof."), (1270, "As it falls, a rope pulls the plane into the air!"), (1380, "By spring 1945, it's ready."), (1463, "But American soldiers free the castle first."), (1548, "The plane disappears,"), (1585, "and the prison is now a museum."), (1650, "Fifty-five years later,"), (1692, "a team builds a copy from Bill's drawings."), (1768, "Bill, now eighty-three, watches."),
        (1850, "The rope pulls tight..."), (1896, "the glider races forward..."), (1951, "and the plane flies!")]
F = "/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf"
big, small = ImageFont.truetype(F % "-Bold", 25), ImageFont.truetype(F % "", 23)
files = {int(re.search(r"(\d+)\.png$", p).group(1)): p for p in glob.glob(SRC + "/*.png")}
W, H, PAD, LAB = 540, 960, 14, 128; tiles = []
for n, (a, b) in enumerate(SCENES, 1):
    fs = sorted(f for f in files if a <= f < b); row = []
    for i, f in enumerate(fs):
        name = "BAŞ" if i == 0 else "SON" if i == len(fs) - 1 else "ORTA"; t = Image.new("RGB", (W, H + LAB), "#14161B"); t.paste(Image.open(files[f]).convert("RGB").resize((W, H), Image.LANCZOS), (0, 0)); d = ImageDraw.Draw(t)
        d.text((12, H + 10), f"SAHNE {n} · {name} · {f / FPS:.1f} sn".replace(".", ","), font=big, fill="#FFD25E"); d.multiline_text((12, H + 46), "\n".join(textwrap.wrap("“" + [s for q, s in SAYS if q <= f][-1] + "”", 40)), font=small, fill="white", spacing=6); row.append(t)
    S = Image.new("RGB", (len(row) * (W + PAD) + PAD, H + LAB + 2 * PAD), "#2A2E37")
    for i, t in enumerate(row): S.paste(t, (PAD + i * (W + PAD), PAD))
    S.save(f"{OUT}/sahne_{n:02d}.jpg", quality=92); tiles += row
    print(n, [round(f / FPS, 1) for f in fs])
c = 7; r = -(-len(tiles) // c); w, h = W // 2, (H + LAB) // 2; A = Image.new("RGB", (c * (w + 8) + 8, r * (h + 8) + 8), "#2A2E37")
for i, t in enumerate(tiles): A.paste(t.resize((w, h), Image.LANCZOS), (8 + (i % c) * (w + 8), 8 + (i // c) * (h + 8)))
A.save(f"{OUT}/butun_sahneler.jpg", quality=92); print(A.size, len(tiles))
