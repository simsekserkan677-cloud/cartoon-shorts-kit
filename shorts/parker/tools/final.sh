#!/bin/bash
# the whole final of this short, resumable frame by frame (finished frames are never drawn again); the same picture as violet/tools/final.sh.
# One harbour page needs about 6 GB at 2160x3840, any other place about 4: the harbour is drawn first with 2 lanes, everything else with 3.
#   shorts/parker/tools/final.sh <outdir> <frames> <approved preview.mp4>      then violet/tools: check_frames.py, encode.sh, check_mp4.py
set -e
O=$1; N=$2; P=$3; cd "$(dirname "$0")/../../.."; V=shorts/violet/tools; mkdir -p "$O/png"; export SHORT=parker REF="$O/ref.npy"
exec 9>"$O/lock"; flock -n 9 || { echo "already running"; exit 0; }
[ -f "$REF" ] || python3 - "$P" "$REF" "$N" <<'P'
import subprocess as sp, sys, numpy as np
x = np.frombuffer(sp.check_output(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-vf", "scale=108:192:flags=area", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"]), np.uint8).reshape(-1, 192, 108, 3)
assert len(x) == int(sys.argv[3]), f"the preview has {len(x)} frames"; np.save(sys.argv[2], x)
P
missing() { local n=0 f; for ((f = $1; f <= $2; f++)); do [ -f "$O/png/$(printf 'f%04d.png' $f)" ] || n=$((n + 1)); done; echo $n; }
draw() { while [ "$(missing $2 $3)" -gt 0 ]; do node $V/final.mjs "$O" $1 40 $2 $3 >> "$O/run.log" 2>&1 9>&- || true; sleep 5; done; echo "$(date +%T) frames $2-$3 there" | tee -a "$O/run.log"; }
draw 2 167 652; draw 3 0 $((N - 1)); echo ALL | tee -a "$O/run.log"
