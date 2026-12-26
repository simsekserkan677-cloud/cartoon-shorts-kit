"""shots + captions + the melt into the first frame + sound:  python3 shorts/morgan/tools/preview.py  -> out/m/6_onizleme.mp4 (540 x 960)"""
import json, re, subprocess, numpy as np
from PIL import Image
w, h, END, MELT = 540, 960, 1431, 14; s = open("shorts/morgan/film.ts").read(); names = re.findall(r'\["(\d\d_[a-z0-9_]*)"', s[s.index("const CUT"):s.index("export const SHOTS")]); T = json.load(open("shorts/morgan/words_en.json"))
start = [round(x["a"] * 30) for x in T]
for i in range(1, len(start)): start[i] = max(start[i], start[i - 1] + 2)   # two words heard as one: each is still seen
till = [min(start[i + 1] if i + 1 < len(T) else END, max(round(T[i]["b"] * 30) + 8, start[i] + 6)) for i in range(len(T))]; cap = [Image.open(f"out/m/cap/{i}.png") for i in range(len(T))]
enc = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-r", "30", "-i", "-", "-i", "out/m/mix.wav", "-c:v", "libx264", "-crf", "19", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", "out/m/6_onizleme.mp4"], stdin=subprocess.PIPE); f, first = 0, None
for n in names:
    raw = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"out/m/film/{n}.mp4", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout, np.uint8).reshape(-1, h, w, 3)
    for x in raw:
        if first is None: first = x.copy()
        k = (f - (END - 1 - MELT)) / (MELT + 1)
        if k > 0: k = k * k * (3 - 2 * k); x = (x * (1 - k) + first * k).astype(np.uint8)
        im = Image.fromarray(x); i = next((i for i in range(len(T)) if start[i] <= f < till[i]), None)
        if i is not None: c = cap[i]; z = [0.82, 1.06, 1.02][f - start[i]] if f - start[i] < 3 else 1; c = c.resize((round(c.width * z), round(c.height * z)), Image.LANCZOS) if z != 1 else c; im.paste(c, ((w - c.width) // 2, round(h * 0.67 - c.height / 2)), c)
        enc.stdin.write(im.tobytes()); f += 1
enc.stdin.close(); enc.wait(); print(f, "frames", "ok" if f == END else "WRONG LENGTH")
