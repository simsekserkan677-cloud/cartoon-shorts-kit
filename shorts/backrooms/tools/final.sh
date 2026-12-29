#!/bin/bash
# the final drawing: 2160x3840 PNG -> Lanczos 1080x1920 -> H.264 High CRF 14, 30 fps, silent. Start it again and it goes on where it stopped.
M=shorts/backrooms; mkdir -p out/bk/final
printf '%s\n' 07_corner 03_lean 01_run 06_look 02_chase 05_rise 04_out | xargs -P 3 -n 1 node $M/tools/clip.mjs $M/film.ts out/bk/final final || exit 1
ffmpeg -y -loglevel warning -framerate 30 -i out/bk/final/%05d.png -an -vf "scale=in_range=pc:out_range=tv:out_color_matrix=bt709:flags=lanczos+accurate_rnd+full_chroma_int,format=yuv420p,setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709" -c:v libx264 -profile:v high -preset slow -crf 14 -pix_fmt yuv420p -r 30 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart out/bk/backrooms_15s.mp4 && echo ENCODED
