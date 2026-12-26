"""the one control picture of step 4: start, middle, end of every shot -> out/m/5_sahneler.jpg"""
import re
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 21); s = open("shorts/morgan/film.ts").read(); N = re.findall(r'\["(\d\d_[a-z0-9_]*)"', s[s.index("const CUT"):s.index("export const SHOTS")])
w, h, C = 230, 409, 3; R = -(-len(N) // C); W = Image.new("RGB", (C * (3 * w + 18) + 18, R * (h + 40) + 10), "#FBF6EC"); d = ImageDraw.Draw(W); P = lambda n, k: Image.open(f"out/m/film/{n}_{k}.png").convert("RGB").resize((w, h), Image.LANCZOS)
for i, n in enumerate(N):
    x, y = 18 + i % C * (3 * w + 18), 6 + i // C * (h + 40); d.text((x, y + 2), n.replace("_", " "), fill="#2A1C1E", font=F)
    for j, k in enumerate("abc"): W.paste(P(n, k), (x + j * w, y + 28))
W.save("out/m/5_sahneler.jpg", quality=90)
