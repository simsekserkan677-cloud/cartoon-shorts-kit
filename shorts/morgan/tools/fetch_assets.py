"""Morgan short · textures and skies (Poly Haven, CC0) into public/ph, once per container:  python3 shorts/morgan/tools/fetch_assets.py"""
import concurrent.futures as cf, json, os, sys, urllib.request
OUT = "public/ph"
TEX = "red_sand asphalt_02 sparse_grass interior_tiles painted_plaster_wall oak_wood_planks red_brick_03 square_tiles_02 concrete_pavers wood_floor terrazzo_tiles white_planks_clean withered_grass laminate_floor_02".split()
HDRI = ["kloofendal_48d_partly_cloudy_puresky_2k", "belfast_sunset_puresky_2k", "studio_small_09_1k"]
def get(u, p):
    if os.path.exists(p): return
    os.makedirs(os.path.dirname(p), exist_ok=True)
    d = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()
    open(p + ".part", "wb").write(d); os.replace(p + ".part", p)
def tex(i):
    m = json.load(urllib.request.urlopen(urllib.request.Request(f"https://api.polyhaven.com/files/{i}", headers={"User-Agent": "Mozilla/5.0"}), timeout=60))
    for k, s in (("Diffuse", "diff"), ("nor_gl", "nor"), ("Rough", "rough")): get(m[k]["1k"]["jpg"]["url"], f"{OUT}/tex/{i}_{s}.jpg")
def hdri(i):
    n, r = i.rsplit("_", 1); get(f"https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/{r}/{i}.hdr", f"{OUT}/hdri/{i}.hdr")
with cf.ThreadPoolExecutor(8) as ex:
    fs = {ex.submit(tex, i): i for i in TEX} | {ex.submit(hdri, i): i for i in HDRI}; bad = 0
    for f in cf.as_completed(fs):
        if f.exception(): bad += 1; print("FAILED", fs[f], f.exception())
print("ok" if not bad else f"{bad} failed"); sys.exit(bool(bad))
