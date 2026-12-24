#!/bin/bash
# the frames of the scenes (step 4), four browsers, one group of places after the other:  shorts/colditz/tools/frames.sh <dir> <scale> <frame> …
cd "$(dirname "$0")/../../.." || exit 1
d=$1; s=$2; shift 2; mkdir -p "$d"; l=("$@")
for ((i = 0; i < ${#l[@]}; i += 8)); do g=$(IFS=,; echo "${l[*]:i:8}"); SHORT=colditz JOBS=4 node kit/cards/tools/sheets.mjs "$d" "$s" "Colditz:$g" 2>&1 | sort -u | cut -c1-300; done
echo "ready: $(ls "$d"/*.png | wc -l) frames"
