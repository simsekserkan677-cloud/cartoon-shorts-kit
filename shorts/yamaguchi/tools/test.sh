#!/bin/bash
# one test of a hard move as a short silent clip, plus contact sheets of 6 pictures a second:   shorts/yamaguchi/tools/test.sh <name> <Comp> <scale> <frames> [lanes=2]     (DRAFT=1 = quick look)
#   -> out/t/<name>.mp4 (no sound track), out/t/<name>_1.jpg …, faults per frame in out/t/<name>/qc.log. Parts that are finished are kept: remove out/t/<name> after a change. Never more than 2 lanes in all: memory.
cd "$(dirname "$0")/../../.." || exit 1
n=$1; d=out/t/$n; mkdir -p "$d"
SHORT=yamaguchi node shorts/colditz/tools/lanes.mjs "$d" "$2" "$3" 0 $(($4 - 1)) "${5:-2}" 2>&1 | grep -E "DONE|rror" | tail -4
p=($(ls "$d"/p*.mp4 | grep -v tmp)); a=(); for q in "${p[@]}"; do a+=(-i "$q"); done
ffmpeg -v error -y "${a[@]}" -filter_complex "concat=n=${#p[@]}:v=1:a=0" -an -c:v libx264 -profile:v high -crf "${CRF:-16}" -preset slow -pix_fmt yuv420p -movflags +faststart "out/t/$n.mp4"
rm -f "out/t/${n}"_*.jpg; kit/cards/tools/six.sh "out/t/$n.mp4" "out/t/$n.jpg" 7 "${W:-290}" 2; sort -u "$d/qc.log" 2>/dev/null | head -20; echo "ready $n"
