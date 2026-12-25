// Colditz short · THE CUT: one <Sequence> per place (mounted only while it is on screen), the captions on top.
import React from "react";
import { AbsoluteFill, Freeze, Sequence, useCurrentFrame } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { Captions } from "./Captions";
import { T, words } from "./timing";
import { atticPlaceOf } from "./places/attic";
import { castlePlace } from "./places/castle";
import { yardPlace } from "./places/yard";
import { s1 } from "./scenes/s1";
import { roomPlaceOf } from "./places/room";
import { outsidePlace } from "./places/outside";
import { s2a, yardWinter } from "./scenes/s2";
import { s3a, s4room } from "./scenes/s3";
import { s56, s6b } from "./scenes/s56";
import { s7a, s7c } from "./scenes/s7";
import { s89attic, s9b, s9c, yardSpring } from "./scenes/s8";
import { s10ab, s10c } from "./scenes/s10";
import { roofPlaceOf } from "./places/roof";
import { planPlaceOf } from "./places/plan";
import { museumPlaceOf } from "./places/museum";
import { shop2000 } from "./places/shop2000";
import { fieldPlaceOf } from "./places/field";
import { flyPlace } from "./places/fly";
import { flightPlace } from "./places/flight";
import { tplan } from "./takes/tplan";
import { tsnow } from "./takes/tsnow";
/** an approved test, frame by frame as it was shown: its frame 0 is film frame `from` */
const played = (build: PlaceBuilder, at: (f: number) => number): PlaceBuilder => async (scene, gl) => { const p = await build(scene, gl); return { ...p, frame: (f) => p.frame(at(f)) }; };
export const PLACES: { id: string; from: number; to: number; build: PlaceBuilder }[] = [
  { id: "s1", from: 0, to: T.s2a, build: atticPlaceOf(undefined, s1) },
  { id: "s2a", from: T.s2a, to: T.s2b, build: castlePlace("winter", s2a) },
  { id: "s2b", from: T.s2b, to: T.s3a, build: yardPlace("winter", yardWinter) },
  { id: "s3a", from: T.s3a, to: T.s3b, build: roomPlaceOf({ film: s3a }) },
  { id: "s3b", from: T.s3b, to: T.s4a, build: played(roomPlaceOf({ take: tsnow }), (f) => f - T.s3b) },
  { id: "s4a", from: T.s4a, to: T.s4b, build: roomPlaceOf({ up: true, film: s4room }) },
  { id: "s4b", from: T.s4b, to: T.s4c, build: outsidePlace(T.s4b, T.s4c) },
  { id: "s4c", from: T.s4c, to: T.s5a, build: roomPlaceOf({ up: true, film: s4room }) },
  { id: "s5", from: T.s5a, to: T.s6b, build: atticPlaceOf(undefined, s56) },
  { id: "s6b", from: T.s6b, to: T.s6c, build: roomPlaceOf({ idea: true, film: s6b }) },
  { id: "s6c", from: T.s6c, to: T.s7a, build: atticPlaceOf(undefined, s56) },
  { id: "s7a", from: T.s7a, to: T.s7b, build: roofPlaceOf(s7a) },
  { id: "s7b", from: T.s7b, to: T.s7c, build: played(planPlaceOf(tplan), (f) => f - T.s7b) },
  { id: "s7c", from: T.s7c, to: T.s8a, build: planPlaceOf(tplan, s7c) },
  { id: "s8a", from: T.s8a, to: T.s8b, build: atticPlaceOf(undefined, s89attic) },
  { id: "s8b", from: T.s8b, to: T.s9a, build: yardPlace("spring", yardSpring) },
  { id: "s9a", from: T.s9a, to: T.s9b, build: atticPlaceOf(undefined, s89attic) },
  { id: "s9b", from: T.s9b, to: T.s9c, build: castlePlace("today", s9b) },
  { id: "s9c", from: T.s9c, to: T.s10a, build: museumPlaceOf(s9c) },
  { id: "s10a", from: T.s10a, to: T.s10c, build: shop2000(s10ab, { wL: [0, 0.9], wR: [0, 2.6], body: [2.02, 0.46], tail: true }) },
  { id: "s10c", from: T.s10c, to: T.s11, build: fieldPlaceOf(s10c) },
  { id: "s11", from: T.s11, to: T.s11a, build: played(flyPlace, (f) => f - T.s11) },
  { id: "s11a", from: T.s11a, to: T.s11c, build: flightPlace(false) },
  { id: "s11c", from: T.s11c, to: T.end, build: flightPlace(true) },
];
/** every shot: first frame, frame after the last */
export const CUTS: (readonly [number, number])[] = (() => { const l = Object.values(T); return l.slice(0, -1).map((a, i) => [a, l[i + 1]] as const); })();
/** the end does not stop hard: the picture melts into the golden light of the sun */
export const SoftEnd: React.FC = () => { const f = useCurrentFrame(), k = Math.min(1, Math.max(0, (f - (T.end - 17)) / 16)), a = k * k * (3 - 2 * k); return a > 0 ? <AbsoluteFill style={{ backgroundColor: "#FFDFA0", opacity: 0.96 * a }} /> : null; };
export const Main: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0B0E16" }}>
    {PLACES.map((p) => <Sequence key={p.id} from={p.from} durationInFrames={p.to - p.from} name={p.id}><Stage build={p.build} from={p.from} words={words} /></Sequence>)}
    <SoftEnd />
    <Captions />
  </AbsoluteFill>
);
/** first, middle and last frame of every shot of one place, one after the other (for the check by eye) */
export const BEATS = PLACES.map((p) => ({ ...p, beats: CUTS.filter(([a, b]) => a >= p.from && b <= p.to).flatMap(([a, b]) => [a, Math.floor((a + b) / 2), b - 1]) }));
export const Beats: React.FC<{ id: string }> = ({ id }) => { const i = useCurrentFrame(), p = BEATS.find((q) => q.id === id)!; return <Freeze frame={p.beats[Math.min(i, p.beats.length - 1)]}><AbsoluteFill style={{ backgroundColor: "#0B0E16" }}><Sequence from={p.from} durationInFrames={p.to - p.from}><Stage build={p.build} from={p.from} words={words} /></Sequence><Captions /></AbsoluteFill></Freeze>; };
