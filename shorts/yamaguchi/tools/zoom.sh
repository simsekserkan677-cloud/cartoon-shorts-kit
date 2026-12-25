#!/bin/bash
# close-ups out of the finished parts of the preview (no browser):   shorts/yamaguchi/tools/zoom.sh <parts dir> <out.jpg> <y0> <y1> <frame> <frame> …     (y0, y1: which band of the height, 0..1)
P=$1; O=$2; Y0=$3; Y1=$4; shift 4; D=$(mktemp -d); trap 'rm -rf "$D"' EXIT; L=""
for f in "$@"; do b=""; for q in "$P"/p????.mp4; do n=$(basename "$q" .mp4); n=$((10#${n#p})); [ "$n" -le "$f" ] && b=$q && a=$n; done; ffmpeg -v error -y -i "$b" -vf "select=eq(n\,$((f - a)))" -frames:v 1 "$D/$(printf %05d "$f").png" < /dev/null; done
python3 - "$D" "$O" "$Y0" "$Y1" <<'P'
import sys, glob; from PIL import Image, ImageDraw
d, o, a, b = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4]); g = sorted(glob.glob(d + "/*.png")); I = []
for p in g:
    i = Image.open(p).convert("RGB"); W, H = i.size; c = i.crop((0, int(H * a), W, int(H * b))); ImageDraw.Draw(c).text((6, 4), p[-9:-4] + f"  {int(p[-9:-4]) / 30:.1f}s", fill="yellow"); I.append(c)
n = min(5, len(I)); w, h = I[0].size; s = Image.new("RGB", (n * (w + 8), -(-len(I) // n) * (h + 8)), "white")
for k, c in enumerate(I): s.paste(c, (k % n * (w + 8), k // n * (h + 8)))
s.save(o, quality=90)
P
