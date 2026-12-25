// the movement of test 4 for tools without drawing (the turn of the whole body is applied to the drawing only; tests_qc.mjs measures it with the turn)
import { him4, N4 } from "../tests/t4";
export const t4 = { frames: N4, play: (f: number) => ({ cast: [him4(f).w.a] }) };
