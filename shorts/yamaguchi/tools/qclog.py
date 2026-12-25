"""The faults in the qc.log of film.mjs, shot by shot (the newest line of a frame counts):   python3 shorts/yamaguchi/tools/qclog.py out/yamaguchi/pv/qc.log"""
import re, collections, sys, os
T = {k: int(v) for k, v in re.findall(r"(\w+):\s*(\d+)", re.search(r"T = \{([\s\S]*?)\}", open(os.path.join(os.path.dirname(__file__), "../timing.ts")).read()).group(1))}
S = sorted((v, k) for k, v in T.items()); shot = lambda f: [k for v, k in S if v <= f][-1]; last, D = {}, collections.defaultdict(set)
for l in open(sys.argv[1]):
    m = re.search(r" f(\d+)", l)
    if m: last[int(m.group(1))] = l
for f, l in last.items():
    for x in re.findall(r"((?:FACE_CUT|FACE_IN_FRAME|FACE_TOWARD_CAM|FACE_VS_CAPTION|HAND_CUT|ZFIGHT|FACE_BLOCKED|FACE_OVERLAP|SAFE_AREA)[^;]*)", l): D[(shot(f), re.sub(r"\(.*|@.*", "", x).strip()[:60])].add(f)
for k, v in sorted(D.items(), key=lambda q: min(q[1])): print(k[0], k[1], f"{min(v)}-{max(v)}", len(v))
