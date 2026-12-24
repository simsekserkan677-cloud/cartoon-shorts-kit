#!/bin/bash
# waits for the final without disturbing it: ends when <n> frames are there, after 3 new retries, or when the render is gone; prints the state
#   kit/cards/tools/watch.sh <outdir> <n>        (start it in the background: it can take an hour)
D=$1; n=$2; tries() { local r; r=$(grep -c RETRY "$D/time.log" 2>/dev/null); echo "${r:-0}"; }; r0=$(tries)
for i in $(seq 400); do c=$(ls "$D/png" | grep -c '^f[0-9]*\.png$'); [ "$c" -ge "$n" ] && { echo reached; break; }; [ $(($(tries) - r0)) -ge 3 ] && { echo "3 retries: memory? (free -m)"; break; }; flock -n "$D/lock" true && { echo "render not running"; break; }; sleep 15; done
date; echo "$c frames"; grep RETRY "$D/time.log" | tail -5; grep -v PASS "$D/qc.log" | tail -5; free -m | sed -n 2p; df -h "$D" | tail -1
