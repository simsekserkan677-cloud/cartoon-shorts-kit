# old / new side by side: python3 shorts/backrooms2/tools/pair.py <old.png> <new.png> <out.png>
import sys
from PIL import Image, ImageDraw, ImageFont
a, b, o = sys.argv[1:4]; s = Image.new("RGB", (2184, 1920), "#14100A"); d = ImageDraw.Draw(s, "RGBA"); F = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 46)
for p, x, t in ((a, 0, "ESKİ"), (b, 1104, "YENİ")):
    s.paste(Image.open(p).convert("RGB").resize((1080, 1920), Image.LANCZOS), (x, 0)); w = d.textlength(t, font=F); d.rounded_rectangle((x + 30, 30, x + 74 + w, 104), 18, fill=(15, 10, 4, 215)); d.text((x + 52, 38), t, font=F, fill="#FFFFFF")
s.save(o)
