"""Hodges short · THE BONES OF THE FACES. Takes the head and neck of the free MakeHuman base mesh with its shape targets (CC0) and packs them into one small file,
public/people/heads.bin. Every person of the short is mixed out of it in lib/people.ts (age, weight, nose, jaw, ears ...), so no two faces are alike.
  pip download anny --no-deps -d <dir>      (the package carries the CC0 data of MakeHuman / MPFB in anny/data/mpfb2 and the 52 face units)
  python3 shorts/hodges/tools/bake_people.py <dir>/anny-*.whl"""
import gzip, io, json, os, struct, sys, zipfile
import numpy as np
from PIL import Image
Z = zipfile.ZipFile(sys.argv[1]); R = "anny/data/"; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../public/people/heads.bin")
v, t, f, g = [], [], [], ""
for l in Z.read(R + "mpfb2/3dobjs/base.obj").decode().splitlines():
    p = l.split()
    if not p: continue
    if p[0] == "v": v.append([float(x) for x in p[1:4]])
    elif p[0] == "vt": t.append([float(x) for x in p[1:3]])
    elif p[0] == "g": g = p[1]
    elif p[0] == "f": f.append((g, [tuple(int(k) - 1 for k in q.split("/")[:2]) for q in p[1:]]))
v, t = np.array(v), np.array(t)
def target(path):
    raw = Z.read(path); raw = gzip.decompress(raw) if path.endswith(".gz") else raw; i, d = [], []
    for l in raw.decode().splitlines():
        q = l.split()
        if len(q) >= 4 and not q[0].startswith("#"): i.append(int(q[0])); d.append([float(x) for x in q[1:4]])
    return np.array(i, int), np.array(d, float).reshape(-1, 3)
keep = lambda q: all(v[a][1] > 5.0 and abs(v[a][0]) < 2.0 for a, _ in q)
F = {"skin": [q for n, q in f if n == "body" and keep(q)]}
for n in ("helper-l-eye", "helper-r-eye", "helper-l-eyelashes-1", "helper-l-eyelashes-2", "helper-r-eyelashes-1", "helper-r-eyelashes-2", "helper-upper-teeth", "helper-lower-teeth", "helper-tongue"): F[n[7:]] = [q for m, q in f if m == n]
used = sorted({a for q in F["skin"] for a, _ in q}); rest = sorted({a for n, qs in F.items() if n != "skin" for q in qs for a, _ in q}); order = used + rest; new = {a: i for i, a in enumerate(order)}
# masks of the vertices: lips, lids, ears (pictures of MPFB) and the inside of the mouth (its own island of the uv map)
uvs = {}
for q in F["skin"]:
    for a, b in q: uvs.setdefault(a, []).append(t[b])
def mask(n):
    im = np.asarray(Image.open(io.BytesIO(Z.read(R + f"mpfb2/textures/mpfb_{n}.jpg"))).convert("L"), float) / 255; H, W = im.shape
    return np.array([np.mean([im[min(H - 1, int((1 - q[1]) * H)), min(W - 1, int(q[0] * W))] for q in uvs[a]]) for a in used])
lips, lids, ears = mask("lips"), mask("eyelids"), mask("ears"); inn = np.array([float(np.mean([q[1] < 0.16 and 0.7 < q[0] < 0.95 for q in uvs[a]]) > 0.5) for a in used])
# lashes are strips of 15 x 4 points: how far from the rim of the lid (0 root .. 1 tip) and how far along it (0 inner .. 1 outer corner)
from collections import deque
lash = {}
for n in F:
    if "lash" not in n: continue
    qs = [[a for a, _ in q] for q in F[n]]; nb, ed, cnt = {}, {}, {}
    for q in qs:
        for k in range(len(q)): a, b = q[k], q[(k + 1) % len(q)]; nb.setdefault(a, set()).add(b); nb.setdefault(b, set()).add(a); e = (min(a, b), max(a, b)); ed[e] = ed.get(e, 0) + 1; cnt[a] = cnt.get(a, 0) + 1
    corner = [a for a in cnt if cnt[a] == 1]; bn = {}
    for (a, b), c in ed.items():
        if c == 1: bn.setdefault(a, []).append(b); bn.setdefault(b, []).append(a)
    sides, seen = [], set()
    for c in corner:
        for s0 in bn[c]:
            path = [c, s0]
            while path[-1] not in corner: path.append([x for x in bn[path[-1]] if x != path[-2]][0])
            if frozenset(path) not in seen: seen.add(frozenset(path)); sides.append(path)
    eye = v[14598:14670].mean(0) if n.startswith("l") else v[14670:14742].mean(0); sides.sort(key=len); dist = lambda p: np.mean([np.linalg.norm(v[a] - eye) for a in p])
    def bfs(src):
        d = {a: 0 for a in src}; q = deque(src)
        while q:
            a = q.popleft()
            for b in nb[a]:
                if b not in d: d[b] = d[a] + 1; q.append(b)
        return d
    root = min(sides[2:], key=dist); inner = min(sides[:2], key=lambda p: np.mean([abs(v[a][0]) for a in p])); t0, s0 = bfs(root), bfs(inner); mt, ms = max(t0.values()), max(s0.values())
    for a in t0: lash[a] = (t0[a] / mt, s0[a] / ms)
    print(n, len(t0), "points,", mt + 1, "rows,", ms + 1, "columns")
names = [n for n in Z.namelist() if n.endswith((".target", ".target.gz"))]; pick = {}
for n in names:
    b = os.path.basename(n).split(".")[0]; d = os.path.dirname(n)
    if d.endswith("macrodetails") and b.split("-")[0] in ("universal", "african", "caucasian"): pick["m/" + b] = n
    elif d.split("/")[-1] in ("head", "cheek", "chin", "ears", "eyebrows", "eyes", "forehead", "mouth", "nose", "neck") and "mpfb2" in d: pick["d/" + b] = n
    elif d.endswith("faceunits"): pick["e/" + b] = n
Q = 1e-4; blob, table = bytearray(), {}
for k, n in sorted(pick.items()):
    i, d = target(n); a = [(new[j], x) for j, x in zip(i, d) if j in new and np.abs(x).max() > 4e-4]
    if not a: continue
    ii = np.array([x[0] for x in a], "<u2"); dd = np.clip(np.round(np.array([x[1] for x in a]) / Q), -32767, 32767).astype("<i2"); table[k] = [len(blob), len(ii)]; blob += ii.tobytes() + dd.tobytes()
pos = v[order].astype("<f4").tobytes(); att = np.concatenate([np.stack([lips, lids, ears, inn], 1), np.array([[*lash.get(a, (0, 0)), 0, 0] for a in rest])]).astype("<f4").tobytes(); quads = {n: [new[a] for q in qs for a, _ in (q if len(q) == 4 else q + [q[2]])] for n, qs in F.items()}
qb = bytearray(); qt = {}
for n, l in quads.items(): qt[n] = [len(qb), len(l)]; qb += np.array(l, "<u2").tobytes()
J = {n: v[13380:][0].tolist() for n in ()}; groups = json.loads(Z.read(R + "mpfb2/mesh_metadata/basemesh_vertex_groups.json")); J = {n[6:]: v[groups[n][0][0]:groups[n][0][1] + 1].mean(0).round(4).tolist() for n in ("joint-neck", "joint-head", "joint-head-2", "joint-l-eye", "joint-r-eye", "joint-jaw", "joint-mouth", "joint-l-shoulder", "joint-l-clavicle", "joint-spine-1")}
# how open to the light every point is (rays over the half sphere, near things count most): the soft dark of eye sockets, nostrils, ears, under the chin
import trimesh
from trimesh.ray.ray_pyembree import RayMeshIntersector
qs = np.array(quads["skin"] + quads["l-eye"] + quads["r-eye"]).reshape(-1, 4); tri = np.concatenate([qs[:, [0, 1, 2]], qs[:, [0, 2, 3]]]); M = trimesh.Trimesh(v[order], tri, process=False); RI = RayMeshIntersector(M); ns = len(used); P0, N0 = v[order][:ns], M.vertex_normals[:ns]
rg = np.random.default_rng(3); ao = np.zeros(ns); K = 160
for k in range(K):
    d = rg.normal(size=(ns, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; d += N0 * 1.02; d /= np.linalg.norm(d, axis=1)[:, None]; o3 = P0 + N0 * 0.006
    loc, ir, _ = RI.intersects_location(o3, d, multiple_hits=False); occ = np.zeros(ns); occ[ir] = np.clip(1 - np.linalg.norm(loc - o3[ir], axis=1) / 1.4, 0, 1) ** 0.7; ao += occ / K
aoB = (1 - ao).astype("<f4").tobytes(); print("ao", ao.mean().round(3), ao.max().round(3))
pad = lambda b: bytes(b) + b"\0" * (-len(b) % 4); parts, head = [("pos", pos), ("att", att), ("ao", aoB), ("quads", qb), ("targets", blob)], {"nSkin": len(used), "n": len(order), "q": Q, "joints": J, "quads": qt, "table": table}; o = 0; body = b""
for n, b in parts: head[n + "At"] = o; b = pad(b); body += b; o += len(b)
h = json.dumps(head, separators=(",", ":")).encode(); h += b" " * (-len(h) % 4); os.makedirs(os.path.dirname(OUT), exist_ok=True); open(OUT, "wb").write(struct.pack("<I", len(h)) + h + body); print(len(used), "skin points,", len(order), "in all,", len(table), "targets,", os.path.getsize(OUT) // 1024, "KB"); print(J)
