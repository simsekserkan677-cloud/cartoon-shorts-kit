// CARDS · one door to everything a new short may use again. How to use it: docs/ARACLAR.md. What went wrong before and why: docs/DERSLER.md.
//   import { Stage, act, film, openAir, AIR } from "../../kit/cards";
// The code itself lives in the finished shorts (they are frozen: never edit it there). If a new short needs a change, copy that one file into its own lib/ and change it there.
// NOT exported on purpose: the finished casts (Parker, the buyer, …) and their clothes. Every video gets new characters.

// ---- characters: a Member is data (look, body, clothes); buildMember draws it, the round hands are built in ----
export { buildMember, stand, flat, painted, INKB, HAND, TALL, hatTop, hipOf, side, E, BLANK } from "../../shorts/parker/lib/chars";
export type { Member, Extras, Hand, Shoe } from "../../shorts/parker/lib/chars";
export { flushAt, flushOf, mixCol } from "../../shorts/parker/lib/face";
export type { Look, Expr } from "../../shorts/parker/lib/face";
export { Brush, skirt } from "../../shorts/parker/lib/cloth";
export type { Paint, Tube, Weave } from "../../shorts/parker/lib/cloth";
export type { Body } from "../../shorts/parker/lib/rig";
export { drawProps } from "../../shorts/parker/lib/props";
export type { Prop } from "../../shorts/parker/lib/props";

// ---- movement: pure functions of the frame (tools/film_qc.mjs and motion_qc.mjs measure them without drawing) ----
export { clamp, sm, ramp, mix, mixV, tr, tv, bump, footOf, mixF, steps, body, joints, headM, stance, onCloth, trunk } from "../../shorts/parker/lib/move";
export type { V3, Foot, Gait, HandAt, Body3 } from "../../shorts/parker/lib/move";
export { act, laughing, crowd, film, hold, glide, knock, rest } from "../../shorts/parker/lib/play";
export type { Who, Act, Walk, Cut } from "../../shorts/parker/lib/play";
export { walk } from "./walk";   // the feet do not slide when somebody stops
export { who, headAt, contact, cam, shot, toD, D3, M3 } from "../../shorts/parker/lib/act";
export type { At } from "../../shorts/parker/lib/act";
export type { Take, Shot, Feet, Hooks } from "../../shorts/parker/lib/take";

// ---- stage, camera, light ----
export { Stage, D_SCALE, keyLight, bigSun, setEnv, move, orbit, easeInOut, easeIn, easeOut, smooth } from "../../shorts/parker/lib/stage";
export type { Cam, Actor, Keep, Place, PlaceBuilder, FrameOut } from "../../shorts/parker/lib/stage";
export { openAir } from "../../shorts/parker/lib/world";
export type { Air, World } from "../../shorts/parker/lib/world";
export { AIR, SITE, lampRoom, coldRoom } from "./light";

// ---- surfaces and places ----
export { ashlar, boards, steelPlate, weather, worldUV, cv, rep } from "../../shorts/parker/lib/surface";
export { wires, hang } from "../../shorts/parker/lib/wires";
export type { Wire } from "../../shorts/parker/lib/wires";
export { town, rows, spire, domeHouse, twinHouse } from "../../shorts/parker/lib/city";
export { steamer, tug, ferry, tallShip, hull } from "../../shorts/parker/lib/ships";
export { bridge, tower, granite, lampPost, flag, deckY, cableY } from "../../shorts/parker/lib/bridge";
export { tollBooth, carpentry } from "../../shorts/parker/lib/toll";
export { wagon, SEAT } from "../../shorts/parker/lib/wagon";
export { horse, horsePoints } from "../../shorts/parker/lib/horse";
export { model, pbr, hdr, place, sizeOf, fontsReady } from "../../shorts/goddard/lib/assets";
export { std, mesh, rbox, rand, room, daylightWindow, lightShaft, motes, paperStack, coatStand } from "../../shorts/goddard/lib/set";
export { Bag } from "../../shorts/mitchell/lib/bag";
export { bollard, ropeCoil, trunk as seaChest, suitcase, lifebuoy, bunting, bench, hen } from "../../shorts/violet/lib/dress";

// ---- effects and things ----
export { puffs, prints } from "../../shorts/parker/lib/puff";
export { gull, sacks, fishBox, gasLamp, snowfall, beam, sheet, framed, cityMap } from "../../shorts/parker/lib/things";
export { soldSign, soldMark, coinRain } from "../../shorts/parker/lib/signs";
export { coat, hatCard } from "../../shorts/parker/lib/coat";
export { plume } from "../../shorts/violet/lib/smoke";
export { sea, seaY, seaTilt } from "../../shorts/violet/lib/sea";
export { berg, iceBits, iceMat } from "../../shorts/violet/lib/ice";
