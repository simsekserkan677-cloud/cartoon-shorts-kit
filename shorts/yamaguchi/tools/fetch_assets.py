"""Downloads the extra free CC0 Poly Haven assets of the Yamaguchi short into public/ph (git-ignored): models 1k, textures 2k, skies.
  python3 shorts/yamaguchi/tools/fetch_assets.py          (skips files that are already there; run the Violet, Parker and Colditz loaders first)"""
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


TEX = """japanese_stone_wall japanese_wooden_wall japanese_cedar_planks hinoki_planks tatami_mat bamboo_wall bamboo_veneer grey_roof_tiles ceramic_roof_01 clay_roof_tiles_02
concrete_debris rubble burned_ground_01 broken_wall gravel_ground_01 gravel_stones farm_furrows dry_ground_01 brown_mud_dry stacked_stone_wall leafy_grass rocky_terrain_02 bark_brown_02
damaged_plaster rough_plaster_broken clay_plaster wood_floor_worn wood_planks_dirt box_profile_metal_sheet brown_leather japanese_cedar_bark dirt rock_wall_08 plastered_wall_02 smooth_concrete_floor grass_path_2 rough_linen""".split()
MODELS = """grass_medium_01 grass_medium_02 shrub_01 shrub_03 fern_02 weed_plant_02 jug_01 ceramic_pot wooden_broom ceramic_vase_02 WoodenTable_01 wooden_stool_02 round_spectacles rusted_spade_01 wooden_bowl_01 dandelion_01 periwinkle_plant
dead_tree_trunk tree_stump_01 rock_moss_set_01 stone_01 namaqualand_stones_01 pocket_watch small_wooden_table_01 planter_pot_clay wooden_ladder_02 brass_pot_01 street_lamp_01 modular_wooden_pier outdoor_table_chair_set_01 island_tree_02 jacaranda_tree tree_small_02 watering_can_metal_01 brass_candleholders""".split()
SKIES = "syferfontein_0d_clear_puresky qwantani_noon_puresky qwantani_morning_puresky kloppenheim_02_puresky overcast_soil_puresky mpumalanga_veld_puresky".split()


def sky(i):
    get(meta(i)["tonemapped"]["url"], f"{OUT}/skyjpg/{i}.jpg")


if __name__ == "__main__":
    with cf.ThreadPoolExecutor(6) as ex:
        jobs = {ex.submit(f, i): i for f, l in ((tex, TEX), (model, MODELS), (sky, SKIES)) for i in l}
        for j in cf.as_completed(jobs):
            e = j.exception()
            print(jobs[j], "ok" if e is None else f"FAILED {e}")
