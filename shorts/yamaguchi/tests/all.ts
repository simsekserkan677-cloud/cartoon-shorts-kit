// TESTS · all of them for the check without drawing (tools/tests_qc.mjs): name, frames, view, height of the ground
import { landY } from "../places/field"; import type { Look } from "../lib/view";
import { N3, view3 } from "./t3"; import { N4, view4 } from "./t4"; import { N5, view5 } from "./t5"; import { N6, view6 } from "./t6"; import { N7, view7 } from "./t7";
export const TESTS: [string, number, (f: number) => Look, ((x: number, z: number) => number)?][] = [["T3", N3, view3, landY], ["T4", N4, view4, landY], ["T5", N5, view5], ["T6", N6, view6], ["T7", N7, view7]];
