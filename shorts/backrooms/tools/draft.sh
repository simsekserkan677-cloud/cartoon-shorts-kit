#!/bin/bash
# small silent draft of the named shots (all without names) and one sheet with 6 pictures a second for each:  draft.sh [shot …]
M=shorts/backrooms; L=${*:-01_run 02_chase 03_lean 04_out 05_rise 06_look 07_corner}
printf '%s\n' $L | xargs -P 4 -n 1 timeout 280 node $M/tools/clip.mjs $M/film.ts out/bk/film 0.35
for n in $L; do ffmpeg -y -loglevel error -i out/bk/film/$n.mp4 -vf "select=not(mod(n\,5)),scale=230:-1,tile=9x2" -fps_mode vfr -frames:v 1 out/bk/film/$n.jpg & done; wait
