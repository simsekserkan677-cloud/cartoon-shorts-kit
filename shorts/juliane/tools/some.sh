#!/bin/bash
# several still pictures at the same time, at most 3 browsers:  some.sh <outdir> <scale> <Comp> [<Comp>…]  → <outdir>/<Comp>.png
cd "$(dirname "$0")/../../.." || exit 1
o=$1; s=$2; shift 2; mkdir -p "$o"; i=0
for c in "$@"; do i=$((i+1)); ( sleep $(( (i-1)%3*7 )); JOBS=1 bash shorts/juliane/tools/quick.sh "$o/$c" "$s" "$c" 0 > "$o/$c.log"; if [ -f "$o/$c/f0000.png" ]; then mv "$o/$c/f0000.png" "$o/$c.png"; fi; echo "== $c: $(grep -v frames, "$o/$c.log" | cut -c1-600)" ) & [ $((i%3)) = 0 ] && wait; done; wait
