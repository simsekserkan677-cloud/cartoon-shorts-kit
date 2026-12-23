#!/bin/bash
# joins the parts of tools/clip.mjs in film order, lays the mix under them and checks the result (a preview only, never the final)
#   shorts/parker/tools/preview.sh <mix.wav> <out.mp4> <part dir> [<part dir> ...]
set -e
mix=$1; out=$2; shift 2
# the concat FILTER (not the demuxer): parts with another time base would stand still
mapfile -t parts < <(for d in "$@"; do ls "$d"/p[0-9][0-9][0-9][0-9].mp4; done | awk -F/ '{print $NF" "$0}' | sort | cut -d" " -f2-)
in=(); for f in "${parts[@]}"; do in+=(-i "$f"); done; n=${#parts[@]}
g=$(for ((i = 0; i < n; i++)); do printf "[%d:v]" $i; done)
ffmpeg -v error -y "${in[@]}" -i "$mix" -filter_complex "${g}concat=n=$n:v=1:a=0[v]" -map "[v]" -map $n:a -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 320k -ar 48000 -movflags +faststart -shortest "$out"
echo "frames $(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$out")"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration,sample_rate,bit_rate -of compact "$out"
ffmpeg -v info -i "$out" -vf "blackdetect=d=0.03:pic_th=0.98,freezedetect=n=0.0005:d=0.35" -af silencedetect=n=-45dB:d=1.2 -f null - 2>&1 | grep -E "black_start|freeze_start|freeze_dur|silence_start" || echo "no black frame, no frozen picture, no gap in the sound"
