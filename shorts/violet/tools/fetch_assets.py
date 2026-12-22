"""Downloads the free CC0 Poly Haven assets this short uses into public/ph (git-ignored). Uses curl (works behind the proxy).
  python3 shorts/violet/tools/fetch_assets.py            (skips files that are already there)"""
import concurrent.futures as cf
import json
import os
import subprocess
import sys

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../public/ph")
API = "https://api.polyhaven.com/files/"
MODELS = """ArmChair_01 Chandelier_01 fancy_picture_frame_01 mantel_clock_01 book_encyclopedia_set_01 GothicCabinet_01
wooden_bookshelf_worn potted_plant_01 potted_plant_02 tea_set_01 dining_chair_02 GreenChair_01 side_table_01 marble_bust_01 vintage_grandfather_clock_01
seadogs_compass vintage_binocular brass_goblets stationery_supplies brass_candleholders wall_clock desk_lamp_arm_01
lifebuoy Barrel_01 wooden_crate_01 wooden_crate_02 metal_jerrycan_green wooden_ladder metal_toolbox life_jacket Lantern_01 painted_wooden_bench old_tyre wooden_military_crate
street_lamp_01 mid_century_lounge_chair vintage_oil_lamp portable_searchlight tool_cart drawer_cabinet Rockingchair_01 side_table_tall_01""".split()
TEX = """herringbone_parquet american_walnut_veneer rosewood_veneer1 painted_plaster_wall plastered_wall_04 dirty_carpet velour_velvet dark_wooden_planks
weathered_planks wood_floor_deck concrete_floor_worn_001 grass_path_3 sparse_grass corrugated_iron plank_flooring_02 concrete_pavement marble_01 asphalt_02 aerial_grass_rock aerial_beach_01""".split()
HDRI = {"brown_photostudio_01": "1k", "kloofendal_48d_partly_cloudy_puresky": "4k", "kloppenheim_06_puresky": "4k"}


def meta(i):
    return json.loads(subprocess.run(["curl", "-sSf", "--retry", "4", API + i], capture_output=True, check=True).stdout)


def get(url, dest):
    if os.path.exists(dest) and os.path.getsize(dest) > 0:
        return
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    subprocess.run(["curl", "-sSf", "--retry", "4", "-o", dest + ".part", url], check=True)
    os.replace(dest + ".part", dest)


def model(i):
    d = f"{OUT}/models/{i}"
    if os.path.exists(f"{d}/{i}.gltf"):
        return
    g = meta(i)["gltf"]["1k"]["gltf"]
    for k, v in g["include"].items():
        p = os.path.normpath(k)
        assert not p.startswith(("..", "/")), k
        get(v["url"], f"{d}/{p}")
    get(g["url"], f"{d}/{i}.gltf")


def tex(i):
    if all(os.path.exists(f"{OUT}/tex/{i}_{s}.jpg") for s in ("diff", "nor", "rough")):
        return
    m = meta(i)
    for key, s in (("Diffuse", "diff"), ("nor_gl", "nor"), ("Rough", "rough")):
        get(m[key]["1k"]["jpg"]["url"], f"{OUT}/tex/{i}_{s}.jpg")


def hdri(i, r):
    get(f"https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/{r}/{i}_{r}.hdr", f"{OUT}/hdri/{i}_{r}.hdr")


# tone-mapped sky domes (CC0) of the Violet short: lib/sky.ts reads public/ph/skyjpg/<name>.jpg
SKYJPG = ["kloofendal_48d_partly_cloudy_puresky", "table_mountain_1_puresky", "wasteland_clouds_puresky", "mud_road_puresky"]
def skyjpg(i):
    get(f"https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/{i}.jpg", f"{OUT}/skyjpg/{i}.jpg")
jobs = [(model, (i,)) for i in MODELS] + [(tex, (i,)) for i in TEX] + [(hdri, kv) for kv in HDRI.items()] + [(skyjpg, (i,)) for i in SKYJPG]
bad = 0
with cf.ThreadPoolExecutor(8) as ex:
    fs = {ex.submit(f, *a): a for f, a in jobs}
    for f in cf.as_completed(fs):
        try:
            f.result()
        except Exception as e:  # noqa: BLE001
            bad += 1
            print("FAILED", fs[f], e)
print("done,", len(jobs) - bad, "ok,", bad, "failed")
sys.exit(bool(bad))
