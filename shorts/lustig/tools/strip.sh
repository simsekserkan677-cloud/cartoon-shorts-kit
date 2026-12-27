#!/bin/bash
# film frames out of the drawn parts on one sheet:  strip.sh <partdir> <out.jpg> <width> <columns> <frame> [frame ...]
d=$1; o=$2; w=$3; n=$4; shift 4; t=$(mktemp -d); parts=($(ls "$d"/p[0-9][0-9][0-9][0-9].mp4)); l=()
for f in "$@"; do b=; for p in "${parts[@]}"; do s=$((10#$(basename "$p" | tr -dc 0-9 | cut -c1-4))); [ "$s" -le "$f" ] && { b=$p; q=$s; }; done
  g=$(printf "$t/%04d.png" "$f"); ffmpeg -v error -y -i "$b" -vf "select=eq(n\,$((f - q)))" -frames:v 1 "$g" && [ -s "$g" ] && l+=("$g"); done
montage -label '%t' "${l[@]}" -tile "${n}x" -geometry "${w}x+3+3" "$o"; rm -rf "$t"
