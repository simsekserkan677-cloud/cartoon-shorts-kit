// the movement of test 7 for tools without drawing (motion_qc.mjs, arms_qc.mjs)
import { view7, N7 } from "../tests/t7";
export const t7 = { frames: N7, play: (f: number) => ({ cast: view7(f).walkers! }) };
