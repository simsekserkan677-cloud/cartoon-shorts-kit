"""final frames + captions + the melt into the first frame:  python3 shorts/morgan/tools/compose.py  -> out/m/final_c/f0000.png … (1080 x 1920; same timing as preview.py)"""
import json, os
from multiprocessing import Pool
from PIL import Image
import numpy as np
w, h, END, MELT = 1080, 1920, 1431, 14; T = json.load(open("shorts/morgan/words_en.json")); start = [round(x["a"] * 30) for x in T]
for i in range(1, len(start)): start[i] = max(start[i], start[i - 1] + 2)
till = [min(start[i + 1] if i + 1 < len(T) else END, max(round(T[i]["b"] * 30) + 8, start[i] + 6)) for i in range(len(T))]; load = lambda f: Image.open(f"out/m/final/{f:05d}.png").convert("RGB")
def one(f):
    im = load(f); assert im.size == (w, h); k = (f - (END - 1 - MELT)) / (MELT + 1)
    if k > 0: k = k * k * (3 - 2 * k); im = Image.fromarray(np.rint(np.asarray(im) * (1 - k) + np.asarray(load(0)) * k).astype(np.uint8))
    i = next((i for i in range(len(T)) if start[i] <= f < till[i]), None)
    if i is not None: c = Image.open(f"out/m/cap1080/{i}.png"); z = [0.82, 1.06, 1.02][f - start[i]] if f - start[i] < 3 else 1; c = c.resize((round(c.width * z), round(c.height * z)), Image.LANCZOS) if z != 1 else c; im.paste(c, ((w - c.width) // 2, round(h * 0.67 - c.height / 2)), c)
    im.save(f"out/m/final_c/f{f:04d}.png", compress_level=1)
if __name__ == "__main__":
    os.makedirs("out/m/final_c", exist_ok=True); miss = [f for f in range(END) if not os.path.exists(f"out/m/final/{f:05d}.png")]
    if miss: raise SystemExit(f"{len(miss)} frames missing: {miss[:10]}")
    with Pool(4) as p: p.map(one, range(END), 8)
    print(END, "frames")
