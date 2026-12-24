#!/bin/bash
# contact sheets of a clip at 6 pictures a second (every 5th frame): the check by eye of every shot that moves
#   kit/cards/tools/six.sh <clip.mp4> <out.jpg> [columns=6] [width of one picture=300] [rows=4]      → out_1.jpg, out_2.jpg …
ffmpeg -v error -y -i "$1" -vf "select=not(mod(n\,5)),scale=${4:-300}:-1,tile=${3:-6}x${5:-4}" -vsync 0 -q:v 3 "${2%.jpg}_%d.jpg" && ls "${2%.jpg}"_*.jpg
