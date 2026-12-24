#!/bin/bash
# stills of some views side by side:  shorts/colditz/tools/look.sh <name> <scale> Comp:frames …   -> out/p2/<name>.jpg
cd "$(dirname "$0")/../../.." || exit 1
n=$1; s=$2; shift 2; d=out/p2/$n; rm -rf "$d"; mkdir -p "$d"
SHORT=colditz JOBS=${JOBS:-3} timeout 280 node kit/cards/tools/sheets.mjs "$d" "$s" "$@" 2>&1 | sort -u | tail -${T:-12} | cut -c1-420
python3 - "$d" "out/p2/$n.jpg" "${COLS:-4}" <<'P'
import sys, glob
from PIL import Image
a = [Image.open(p).convert("RGB") for p in sorted(glob.glob(sys.argv[1] + "/*.png"))]; c = min(int(sys.argv[3]), len(a)); w, h = a[0].size; r = -(-len(a) // c)
S = Image.new("RGB", (c * (w + 8) - 8, r * (h + 8) - 8), "white")
for i, m in enumerate(a): S.paste(m, ((i % c) * (w + 8), (i // c) * (h + 8)))
S.save(sys.argv[2], quality=91); print(S.size)
P
