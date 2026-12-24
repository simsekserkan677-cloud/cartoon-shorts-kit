#!/bin/bash
# the whole final, resumable frame by frame (finished frames are never drawn again). Stages one after the other, each with its own number of lanes: heavy places first.
#   SHORT=<folder> kit/cards/tools/final.sh <outdir> <frames> <approved preview.mp4> [lanes:first-last …]      e.g. 2:167-652 3:0-2026   (default: 3 lanes, all frames)
# Memory on 16 GB: a place with a big sea, a town and ships takes about 6 GB per lane at 2160x3840 (2 lanes), any other place about 4 GB (3 lanes). Over 14 GB the WebGL context is lost.
# Then: check_frames.py, compare.py, encode.sh, check_mp4.py (docs/ARACLAR.md).
set -e
O=$1; N=$2; P=$3; shift 3; cd "$(dirname "$0")/../../.."; V=shorts/violet/tools; : "${SHORT:?say which short: SHORT=<folder>}"; mkdir -p "$O/png"; export SHORT REF="$O/ref.npy"
exec 9>"$O/lock"; flock -n 9 || { echo "already running"; exit 0; }
[ -f "$REF" ] || python3 - "$P" "$REF" "$N" <<'P'
import subprocess as sp, sys, numpy as np
x = np.frombuffer(sp.check_output(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-vf", "scale=108:192:flags=area", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"]), np.uint8).reshape(-1, 192, 108, 3)
assert len(x) == int(sys.argv[3]), f"the preview has {len(x)} frames"; np.save(sys.argv[2], x)
P
missing() { local n=0 f; for ((f = $1; f <= $2; f++)); do [ -f "$O/png/$(printf 'f%04d.png' $f)" ] || n=$((n + 1)); done; echo $n; }
[ $# -gt 0 ] || set -- "3:0-$((N - 1))"
for s in "$@"; do L=${s%%:*}; R=${s#*:}; A=${R%-*}; B=${R#*-}
  while [ "$(missing $A $B)" -gt 0 ]; do node $V/final.mjs "$O" $L 40 $A $B >> "$O/run.log" 2>&1 9>&- || true; sleep 5; done; echo "$(date +%T) frames $A-$B there" | tee -a "$O/run.log"; done
echo ALL | tee -a "$O/run.log"
