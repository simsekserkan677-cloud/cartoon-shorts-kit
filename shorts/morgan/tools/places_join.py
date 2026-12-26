"""the one control picture of step 2: out/m/yer/*.png -> out/m/3_mekanlar.jpg"""
from PIL import Image
N = ["1_yol", "2_kaza", "3_kabin", "4_koma", "5_uyanis", "6_teklif", "7_bayi", "8_araba", "9_tv"]; W = Image.new("RGB", (1620 + 20, 3 * 970 + 330), "#FBF6EC")
for i, n in enumerate(N): W.paste(Image.open(f"out/m/yer/{n}.png").convert("RGB").resize((540, 960), Image.LANCZOS), (i % 3 * 550, i // 3 * 970))
e = Image.open("out/m/yer/esya.png").convert("RGB"); W.paste(e.resize((1640, 330), Image.LANCZOS), (0, 2910)); W.save("out/m/3_mekanlar.jpg", quality=92)
