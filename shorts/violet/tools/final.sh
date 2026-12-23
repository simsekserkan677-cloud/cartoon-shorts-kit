#!/bin/bash
# the whole final: starts final.mjs again until every frame is there (finished frames are never drawn again), also after a restart of the machine
#   [SHORT=<folder> NIGHT=a-b,c-d] shorts/violet/tools/final.sh <outdir> <frames> <approved preview.mp4>      then check_frames.py, encode.sh, check_mp4.py
set -e
O=$1; N=$2; P=$3; T=$(cd "$(dirname "$0")" && pwd); cd "$T/../../.."; mkdir -p "$O/png"
exec 9>"$O/lock"; flock -n 9 || { echo "already running"; exit 0; }
[ -f "$O/ref.npy" ] || python3 - "$P" "$O/ref.npy" "$N" <<'P'
import subprocess as sp, sys, numpy as np
x = np.frombuffer(sp.check_output(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-vf", "scale=108:192:flags=area", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"]), np.uint8).reshape(-1, 192, 108, 3)
assert len(x) == int(sys.argv[3]), f"the preview has {len(x)} frames"; np.save(sys.argv[2], x)
P
while [ "$(ls "$O/png" | grep -c '^f[0-9]*\.png$')" -lt "$N" ]; do REF="$O/ref.npy" HEAVY=${HEAVY:-1} node "$T/final.mjs" "$O" "${LANES:-3}" 40 0 $((N - 1)) >> "$O/run.log" 2>&1 9>&- || true; sleep 5; done
echo ALL | tee -a "$O/run.log"
