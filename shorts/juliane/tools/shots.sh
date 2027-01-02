#!/bin/bash
# first / middle / last frame of the shots on one sheet:  shots.sh <outdir> <scale> <m|all> [shot,shot]
cd "$(dirname "$0")/../../.." || exit 1
o=$1; mkdir -p "$o"; l=$(python3 - "$3" "$4" <<'P'
import re,sys
t=open('shorts/juliane/timing.ts').read(); T=[(a,int(b)) for a,b in re.findall(r'(\w+): (\d+)',re.search(r'T = \{(.*?)\}',t).group(1))]
w=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2] else None; F=[]
for (n,a),(_,b) in zip(T,T[1:]):
    if w and n not in w: continue
    F+= [ (a+b)//2 ] if sys.argv[1]=='m' else [a,(a+b)//2,b-1]
print(','.join(map(str,F)))
P
); DRAFT=${DRAFT:-} SHORT=juliane JOBS=3 timeout 570 node kit/cards/tools/sheets.mjs "$o" "$2" "Juliane:$l" 2>&1 | cut -c1-330 | sort -u
p=(); for f in ${l//,/ }; do p+=("$o/Juliane$(printf %04d "$f").png"); done; montage -label '%t' "${p[@]}" -tile "${N:-9}x" -geometry "${W:-230}x+3+3" "$o/sheet.jpg"
