# step B: all frames on one page: python3 board.py <folder of the stills> <out.jpg>
import sys
from PIL import Image, ImageDraw, ImageFont
d, out = sys.argv[1:3]; W, H, G, T = 540, 960, 18, 54
L = [("First000", "İLK KARE"), ("First090", "1 · Twice!"), ("S2000", "2 · Otel salonu"), ("S3000", "3 · Lustig ortaya çıkar"), ("S4000", "4 · Şüphe"), ("S5000", "5 · RÜŞVET"), ("S6000", "6 · Lustig yok"), ("S7000", "7 · Kafe"), ("S8a000", "8 · İkinci alıcı"), ("S8b000", "8 · Polis"), ("S9a000", "9 · Gemi"), ("S9b000", "9 · Capone"), ("S10000", "10 · Alcatraz"), ("S11a000", "11 · Belge"), ("S11b000", "11 · Hücre duvarı")]
N = 5; R = -(-len(L) // N); p = Image.new("RGB", (N * (W + G) + G, R * (H + G + T) + G), "#1b1b20"); x = ImageDraw.Draw(p); f = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 32)
for i, (n, t) in enumerate(L):
    X, Y = G + i % N * (W + G), G + i // N * (H + G + T); x.text((X + 4, Y + 6), t, fill="#ffd23a", font=f); p.paste(Image.open(f"{d}/{n}.png").convert("RGB").resize((W, H), Image.LANCZOS), (X, Y + T))
p.save(out, quality=93)
