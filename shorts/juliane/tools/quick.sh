#!/bin/bash
# one place, a few frames:  quick.sh <outdir> <scale> <composition> <frames…>
cd "$(dirname "$0")/../../.." || exit 1
o=$1; s=$2; c=$3; shift 3; SHORT=juliane JOBS=${JOBS:-2} timeout 570 node shorts/violet/tools/stills.mjs "$o" "$s" "$c" "$@" 2>&1 | cut -c1-900
