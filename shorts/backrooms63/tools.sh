#!/bin/bash
# small draft of the named shots with captions + one sheet with 6 pictures a second for each:  tools.sh shot …
M=shorts/backrooms63; printf '%s\n' "$@" | xargs -P 4 -n 1 timeout 280 node shorts/backrooms/tools/clip.mjs $M/film.ts out/b63/film ${K:-0.35}
for n in "$@"; do ffmpeg -y -loglevel error -i out/b63/film/$n.mp4 -vf "select=not(mod(n\,${E:-7})),scale=210:-1,tile=9x3" -fps_mode vfr -frames:v 1 out/b63/film/$n.jpg & done; wait
