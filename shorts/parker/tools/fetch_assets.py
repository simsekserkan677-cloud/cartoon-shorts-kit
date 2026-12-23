"""Downloads the free CC0 Poly Haven textures and models this short adds to those of the Violet short into public/ph (git-ignored).
  python3 shorts/parker/tools/fetch_assets.py            (skips files that are already there)"""
import concurrent.futures as cf, importlib.util, os
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../violet/tools/fetch_assets.py")
TEX = """granite_wall granite_tile_03 medieval_blocks_05 castle_brick_07 large_sandstone_blocks_01 cobblestone_floor_08 cobblestone_floor_04 brick_wall_006 red_brick_03
worn_brick_wall painted_brick whitewashed_brick rusty_metal_02 rusty_metal_04 green_metal_rust metal_plate_02 snow_02 snow_03 snow_floor stone_floor concrete_block_wall_02 rough_plaster_brick_02""".split()
MODELS = """WoodenTable_02 vintage_suitcase wicker_basket_01 wicker_basket_02 wooden_barrels_01 wine_barrel_01 wooden_bucket_01 wooden_bucket_02 old_bed_frame wooden_stool_01 barrel_stove
hanging_picture_frame_01 hanging_picture_frame_02 magnifying_glass_01 vintage_pocket_watch ornate_mirror_01 CashRegister_01 WoodenChair_01 wooden_lantern_01 postcard_set_01
hand_truck metal_office_desk vintage_cabinet_01 street_lamp_02 brass_vase_01 leather_cleaner_can metal_stool_01 wooden_broom hatchet""".split()
SKY = "belfast_sunset_puresky industrial_sunset_puresky qwantani_late_afternoon_puresky qwantani_mid_morning_puresky qwantani_sunset_puresky kloofendal_overcast_puresky snow_field_puresky syferfontein_18d_clear_puresky".split()
if __name__ == "__main__":
    g = {"__file__": P}; exec(compile(open(P).read().split("jobs = [")[0], P, "exec"), g)
    jobs = [("tex", t) for t in TEX] + [("model", t) for t in MODELS] + [("skyjpg", t) for t in SKY]; bad = 0
    with cf.ThreadPoolExecutor(8) as ex:
        fs = {ex.submit(g[k], n): (k, n) for k, n in jobs}
        for q in cf.as_completed(fs):
            if q.exception(): bad += 1; print("FAILED", fs[q], q.exception())
    print(len(jobs) - bad, "ok,", bad, "failed")
