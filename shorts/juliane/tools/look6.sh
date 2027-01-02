#!/bin/bash
# the finished parts of the film as contact sheets, every n-th frame:  look6.sh <partdir> <out.jpg> <first> <last> [step=5] [width=190] [columns=12]
d=$1; o=$2; A=$3; B=$4; s=${5:-5}; w=${6:-190}; c=${7:-12}; t=$(mktemp -d)
for p in "$d"/p[0-9][0-9][0-9][0-9].mp4; do a=$((10#$(basename "$p" | cut -c2-5))); [ $a -gt $B ] && continue; n=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$p"); [ $((a + n - 1)) -lt $A ] && continue
  ffmpeg -v error -i "$p" -vf "select='not(mod(n+$a,$s))*gte(n+$a,$A)*lte(n+$a,$B)',scale=$w:-2" -fps_mode passthrough -frame_pts 1 "$t/x%05d.png"; for f in "$t"/x*.png; do [ -f "$f" ] && mv "$f" "$t/$(printf %04d $((a + 10#$(basename "$f" .png | tr -d x)))).png"; done; done
montage -label '%t' "$t"/[0-9]*.png -tile ${c}x -geometry +2+2 "$o"; ls "$t" | wc -l; rm -rf "$t"
