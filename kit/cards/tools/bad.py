# white, black or suddenly dark frames in clips (a lost WebGL context draws parts white or black):  python3 kit/cards/tools/bad.py <clip.mp4> [...]
import subprocess, sys
import numpy as np
for f in sys.argv[1:]:
    a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-vf", "scale=54:96,format=gray", "-f", "rawvideo", "-"], capture_output=True, check=True).stdout, np.uint8).reshape(-1, 96, 54)
    m, d, w = a.mean((1, 2)), (a < 14).mean((1, 2)), (a > 250).mean((1, 2)); bad = [i for i in range(len(a)) if w[i] > .6 or m[i] < 8]; dark = [i for i in range(1, len(a)) if d[i] - d[i - 1] > .12]
    print(f, len(a), "frames", f"BAD {bad[:12]}" if bad else "ok", f"suddenly darker at {dark}" if dark else "")
