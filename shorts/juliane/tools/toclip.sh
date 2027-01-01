#!/bin/bash
# the pictures of seq.mjs as one silent clip:  toclip.sh <dir> <out.mp4>
ffmpeg -v error -y -framerate 30 -pattern_type glob -i "$1/f*.png" -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart "$2" && ffprobe -v error -show_entries stream=width,height,nb_frames,duration -of csv=p=0 "$2"
