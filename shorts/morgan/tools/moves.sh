#!/bin/bash
# all movement tests: draw in three lanes, join to one silent film with the concat filter:  bash shorts/morgan/tools/moves.sh [clips… | join]
O=out/m/test; T="node shorts/morgan/tools/clip.mjs shorts/morgan/tools/moves.ts $O 0.5"; mkdir -p $O; ALL="1_kamyon 2_clear 3_kalp 4_uyanis 5_teklif 6_kart_verme 7_kazima 8_sevinc"; DO=${*:-$ALL}
[ "$1" = join ] || printf '%s\n' $DO | xargs -P 3 -I{} $T {} || exit 1
I=""; F=""; n=0; for c in $ALL; do I="$I -i $O/$c.mp4"; F="$F[$n:v]"; n=$((n+1)); done; ffmpeg -y -loglevel error $I -filter_complex "${F}concat=n=$n:v=1:a=0[v]" -map "[v]" -an -c:v libx264 -crf 18 -pix_fmt yuv420p -movflags +faststart out/m/4_hareket_testleri.mp4; ffprobe -v error -show_entries stream=codec_type,width,height,nb_frames,duration -of csv out/m/4_hareket_testleri.mp4
