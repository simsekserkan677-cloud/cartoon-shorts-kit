#!/bin/bash
# 6 pictures a second of finished preview parts, all in one sheet:   shorts/yamaguchi/tools/sixfilm.sh <part dir> <out.jpg> <columns> p0000 p0031 …
cd "$(dirname "$0")/../../.." || exit 1
d=$1; o=$2; c=$3; shift 3; t=$(mktemp -d); i=0
for p in "$@"; do ffmpeg -v error -y -i "$d/$p.mp4" -vf "select=not(mod(n\,5)),scale=${W:-230}:-1" -vsync 0 -q:v 2 "$t/$p-%03d.jpg"; done
python3 - "$t" "$o" "$c" <<'P'
import glob, sys
from PIL import Image, ImageDraw
f = sorted(glob.glob(sys.argv[1] + "/*.jpg")); c = int(sys.argv[3]); a = [Image.open(p) for p in f]; w, h = a[0].size; S = Image.new("RGB", (c * (w + 4), -(-len(a) // c) * (h + 4)), "white")
for i, (p, m) in enumerate(zip(f, a)): b = p.split("/")[-1][:-4]; n = int(b[1:5]) + 5 * (int(b[6:]) - 1); ImageDraw.Draw(m).text((4, 3), f"{n}  {n / 30:.1f}s", fill="yellow"); S.paste(m, ((i % c) * (w + 4), (i // c) * (h + 4)))
S.save(sys.argv[2], quality=90); print(S.size, len(a))
P
rm -rf "$t"
