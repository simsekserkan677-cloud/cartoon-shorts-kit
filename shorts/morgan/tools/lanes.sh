#!/bin/bash
# all shots of the film in three lanes:  lanes.sh qc | stills | <scale>  [shots…]
M=$1; shift; L=${*:-$(grep -o '\["[0-9][0-9]_[a-z0-9_]*"' shorts/morgan/film.ts | tr -d '["' | sort -u)}; mkdir -p out/m/film
printf '%s\n' $L | xargs -P 4 -n 3 timeout 280 node shorts/morgan/tools/clip.mjs shorts/morgan/film.ts out/m/film $M
