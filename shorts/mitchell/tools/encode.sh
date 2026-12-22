#!/bin/bash
# final encode of the 1080x1920 PNG frames:  shorts/mitchell/tools/encode.sh <png dir> <mix.wav> <out.mp4>
set -e
ffmpeg -hide_banner -loglevel warning -y -framerate 30 -i "$1/f%04d.png" -i "$2" -map 0:v -map 1:a \
  -vf "scale=in_range=pc:out_range=tv:out_color_matrix=bt709:flags=lanczos+accurate_rnd+full_chroma_int,format=yuv420p,setparams=range=tv:color_primaries=bt709:color_trc=bt709:colorspace=bt709" \
  -c:v libx264 -profile:v high -preset slow -crf 14 -pix_fmt yuv420p -r 30 \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 320k -ar 48000 -movflags +faststart "$3"
