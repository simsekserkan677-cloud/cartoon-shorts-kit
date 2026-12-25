// the movement of test 3 for tools without drawing (motion_qc.mjs, arms_qc.mjs)
import { him3, N3 } from "../tests/t3";
export const t3 = { frames: N3, play: (f: number) => ({ cast: [him3(f).a] }), slides: () => false };
