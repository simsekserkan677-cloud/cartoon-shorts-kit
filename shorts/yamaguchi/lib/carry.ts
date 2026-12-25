// Yamaguchi short · WHAT EVERYBODY CARRIES, exactly as on the approved sheets (places/cast.ts `own`), given beside the hips: it goes with the person into every place.
import type { At } from "./act";
import type { Prop } from "./chars";
import { SH_S, side } from "./rig";
import { BABY } from "../cast";
import { E } from "./chars";
import { local, type Pose3, type V3 } from "../../../kit/character/skeleton";
export const carry = (m: At["m"]): Partial<At> => { const b = m.body, sh = side(b, SH_S), dir = (p: Pose3, r: number, u: number, d: number): V3 => local([0, 0, 0], p.turn, r, u, d), one = (f: (p: Pose3) => Prop) => (p: Pose3) => [f(p)];
  switch (m.name) {
    case "Tsutomu": return { R: [sh + 0.24, 0.02, 0.16], props: one((p) => ({ t: "bag", hand: "R", yaw: p.turn - 0.55 })) };
    case "Soot": return { R: [sh + 0.12, 0, 0.2], L: [sh + 0.16, 0, 0.38], weight: -1 };
    case "Office": return { L: [0.36, 0.42, 0.6], elbowL: [1.1, -0.5, -0.35] };
    case "Ninety": return { R: [0.32, 0.3, 0.7], L: [sh + 0.16, 0, 0.42], elbowR: [1.35, -0.3, -0.15], weight: -1 };
    case "Boss": return { L: [0.64, 0.34, 0.98], elbowL: [1.4, 0, -0.3], R: [side(b, 0.12) + 0.14, 0.14, 0.12], elbowR: [1.4, 0.1, -0.35], props: one((p) => ({ t: "ledger", hand: "L", yaw: p.turn + 0.12, tilt: 0.08 })) };
    case "Clerk": return { R: [sh + 0.46, 0.2, 0.4], weight: -1, props: one((p) => ({ t: "tsquare", hand: "R", dir: dir(p, 0.3, 1, -0.04), yaw: p.turn })) };
    case "Keeper": return { L: [0.24, 0.44, 0.78], elbowL: [1.4, 0, -0.3], R: [sh + 0.17, 0.06, 0.2], elbowR: [1.2, -0.3, -0.4], props: one((p) => ({ t: "abacus", hand: "L", yaw: p.turn + 0.04, tilt: 0.05 })) };
    case "Draftsman": return { R: [0.42, 0.56, 0.74], elbowR: [1.2, -0.3, -0.3], L: [side(b, 0.1) + 0.12, 0.1, 0.5], elbowL: [1.4, 0, -0.2], weight: -1, props: one(() => ({ t: "cup", hand: "R", dir: 1 })) };
    case "Grandma": return { R: [0.2, 0.34, 0.66], elbowR: [1.2, -0.3, -0.2], L: [sh + 0.36, 0.08, 0.3], over: { handFront: 0.4 }, props: one((p) => ({ t: "bundle", hand: "R", yaw: p.turn })) };
    case "FarmerSeated": case "Farmer": return { L: [sh + 0.4, 0.02, 0.32], R: [sh + 0.1, 0.02, 0.2], weight: -1, props: one((p) => ({ t: "basket", hand: "L", yaw: p.turn })) };
    case "Schoolboy": return { R: [0.2, 0.4, 0.48], elbowR: [1.4, -0.35, -0.15], L: [sh + 0.2, 0.1, 0.3], over: { handFront: 0.4 }, props: () => [{ t: "satchel", side: 1 }] };
    /* the child lies across her front, its head at her left arm: one hand under the foot end, one under the back */ case "Wife": return { R: [0.24, 0.08, 0.88], L: [0.3, 0.34, 0.86], elbowR: [1.9, 0, -0.4], elbowL: [1.7, -0.1, -0.35], over: { handFront: 0.36 }, props: (p) => { const P = (r: number, u: number, d: number): V3 => local(p.hips, p.turn, r, u + (p.handR[1] - p.hips[1] - 0.08), d); return [{ t: "baby", look: BABY, body: P(0.31, 0.28, 0.8), head: P(-0.21, 0.72, 0.8), tilt: -0.5, ex: E.calm, turn: 0 }]; } };
  } return {}; };
