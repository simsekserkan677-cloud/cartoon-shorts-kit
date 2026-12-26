#!/bin/bash
# the final drawing: 2160 x 3840 PNG -> Lanczos -> out/m/final/00000.png …, three lanes, one browser per shot; start again and it goes on where it stopped
grep -o '\["[0-9][0-9]_[a-z0-9_]*"' shorts/morgan/film.ts | tr -d '["' | sort -u | xargs -P 3 -n 1 node shorts/morgan/tools/clip.mjs shorts/morgan/film.ts out/m/final final
