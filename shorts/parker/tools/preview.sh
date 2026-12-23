#!/bin/bash
# joins the parts of tools/clip.mjs in film order, lays the mix under them and checks the result (a preview only, never the final)
#   shorts/parker/tools/preview.sh <mix.wav> <out.mp4> <part dir> [<part dir> ...]
set -e
mix=$1; out=$2; shift 2; list=$(mktemp)
for d in "$@"; do ls "$d"/p[0-9][0-9][0-9][0-9].mp4; done | awk -F/ '{print $NF" "$0}' | sort | while read -r _ f; do echo "file '$(realpath "$f")'"; done > "$list"
ffmpeg -v error -y -f concat -safe 0 -i "$list" -i "$mix" -map 0:v -map 1:a -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -ar 48000 -movflags +faststart -shortest "$out"
rm "$list"
echo "frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$out")"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration,sample_rate,bit_rate -of compact "$out"
ffmpeg -v info -i "$out" -vf "blackdetect=d=0.03:pic_th=0.98,freezedetect=n=0.0005:d=0.35" -af silencedetect=n=-45dB:d=1.2 -f null - 2>&1 | grep -E "black_start|freeze_start|freeze_dur|silence_start" || echo "no black frame, no frozen picture, no gap in the sound"
