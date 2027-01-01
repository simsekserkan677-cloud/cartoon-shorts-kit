"""Downloads the extra free CC0 Poly Haven assets of the Juliane short (jungle, river, hut) into public/ph (git-ignored): models 1k, textures 2k.
  python3 shorts/juliane/tools/fetch_assets.py            (skips files that are already there; run the Violet and Parker loaders first)"""
import concurrent.futures as cf
import json
import os
import subprocess

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../public/ph")


def meta(i):
    return json.loads(subprocess.run(["curl", "-sSf", "--retry", "4", "https://api.polyhaven.com/files/" + i], capture_output=True, check=True).stdout)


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
        get(m[key]["2k"]["jpg"]["url"], f"{OUT}/tex/{i}_{s}.jpg")


MODELS = """calathea_orbifolia_01 anthurium_botany_01 pachira_aquatica_01 shrub_02 shrub_04 shrub_sorrel_01 nettle_plant root_cluster_01 root_cluster_02 single_root dead_tree_trunk_02
rock_moss_set_02 moss_01 boulder_01 metal_jerrycan barrel_03 rock_07 rock_09 wooden_lantern_01""".split()
TEX = """forest_leaves_02 forest_leaves_03 brown_mud_leaves_01 forest_ground_04 mud_forest brown_mud_03 bark_willow_02 tree_bark_03 bark_platanus moss_wood thatch_roof_angled reed_roof_03 ganges_river_pebbles""".split()
HDRI = "rainforest_trail stream mossy_forest".split()


SKY = ["kloppenheim_06_puresky"]   # evening sky of the last shot


def skyjpg(i):
    get(f"https://dl.polyhaven.org/file/ph-assets/HDRIs/extra/Tonemapped%20JPG/{i}.jpg", f"{OUT}/skyjpg/{i}.jpg")


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    jobs = [(model, i) for i in MODELS] + [(tex, i) for i in TEX] + [(skyjpg, i) for i in SKY]
    with cf.ThreadPoolExecutor(10) as ex:
        res = {ex.submit(f, i): i for f, i in jobs}
        for r in cf.as_completed(res):
            if r.exception():
                print("FAILED", res[r], r.exception())
    print("ok")
for h in HDRI:  # light and reflections only
    get(meta(h)["hdri"]["1k"]["hdr"]["url"], f"{OUT}/hdri/{h}_1k.hdr")
