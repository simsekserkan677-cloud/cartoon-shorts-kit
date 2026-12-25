"""Downloads the extra free CC0 Poly Haven assets of the Colditz short into public/ph (git-ignored): models 1k, textures 2k.
  python3 shorts/colditz/tools/fetch_assets.py            (skips files that are already there; run the Violet and Parker loaders first)"""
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


MODELS = """rock_moss_set_01 rock_face_01 rock_face_02 mountainside namaqualand_cliff_01 boulder_01 shrub_02 fern_02 dandelion_01 dry_branches_medium_01 tree_stump_01
bench_vice_01 hand_plane_no4 handsaw_wood cross_pein_hammer vintage_hand_drill wooden_hammer_01 wooden_ladder_02 pot_enamel_01 wooden_bowl_01 wooden_spoon brass_pot_01 WoodenTable_01 WoodenTable_03 wooden_table_02 small_wooden_table_01
large_castle_door large_iron_gate caged_hanging_light lantern_chandelier_01 wooden_candlestick chess_set painted_wooden_shelves Shelf_01 old_military_crate vintage_radio_transceiver rubber_boots sledgehammer_01 metal_jug jug_01 standing_chalkboard_01
wooden_display_shelves_01 wooden_picnic_table folding_wooden_stool planter_box_01 planter_pot_clay potted_plant_04 round_wooden_table_01 wooden_stool_02 painted_wooden_chair_01 scandinavian_masonry_heater hanging_picture_frame_03 fancy_picture_frame_02
compost_bags cement_bag wooden_axe rusted_spade_01 Camera_01 ceramic_pot clipboard vintage_day_bed watering_can_metal_01 hanging_industrial_lamp covered_car""".split()
TEX = """cliff_side rock_face_03 rock_face_04 grey_roof_tiles_02 roof_slates_02 roof_slates_03 clay_roof_tiles_02 clay_roof_tiles_03 red_slate_roof_tiles_01 snow_field_aerial snow_04 snow_05 white_rough_plaster worn_plaster_wall rough_plaster_broken
plastered_stone_wall white_plaster_rough_02 worn_mossy_plasterwall medieval_wall_01 castle_wall_varriation old_stone_wall_02 monastery_stone_floor cobblestone_floor_09 leafy_grass grass_ground bark_brown_02 rough_wood old_planks_02 old_wooden_floor_02 wood_planks_grey medieval_wood
raw_plank_wall rocky_terrain_02 yellow_plaster""".split()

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
