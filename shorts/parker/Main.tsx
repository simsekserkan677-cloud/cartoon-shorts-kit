// Parker short · THE CUT: one <Sequence> per place (mounted only while it is on screen), the captions on top.
import React from "react";
import { AbsoluteFill, Freeze, Sequence, useCurrentFrame } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { Captions } from "./Captions";
import { PL, words } from "./timing";
import { bridgePlace } from "./places/bridge";
import { harbourPlace } from "./places/harbour";
import { officePlace } from "./places/office";
import { prisonPlace } from "./places/prison";
import { pierFilm, roadFilm } from "./film/bridge";
import { harbourFilm } from "./film/harbour";
import { officeFilm } from "./film/office";
import { prisonFilm } from "./film/prison";
import type { Take } from "./lib/take";
/** a take that counts the frames of the whole film */
const abs = (t: Take, from: number): Take => ({ ...t, play: (f, h) => t.play(f + from, h) });
export const PLACES: { id: string; from: number; to: number; build: PlaceBuilder }[] = [
  { id: "pier", from: PL.bridge, to: PL.harbour, build: bridgePlace(abs(pierFilm, PL.bridge)) }, { id: "harbour", from: PL.harbour, to: PL.office, build: harbourPlace(abs(harbourFilm, PL.harbour)) },
  { id: "office", from: PL.office, to: PL.road, build: officePlace(abs(officeFilm, PL.office)) }, { id: "road", from: PL.road, to: PL.prison, build: bridgePlace(abs(roadFilm, PL.road)) }, { id: "prison", from: PL.prison, to: PL.end, build: prisonPlace(abs(prisonFilm, PL.prison)) },
];
export const CUTS = [pierFilm, harbourFilm, officeFilm, roadFilm, prisonFilm].flatMap((f) => f.cuts.map((c) => [c.from, c.to] as const));
export const Main: React.FC<{ captions?: boolean }> = ({ captions = true }) => (
  <AbsoluteFill style={{ backgroundColor: "#0B0E16" }}>
    {PLACES.map((p) => <Sequence key={p.id} from={p.from} durationInFrames={p.to - p.from} name={p.id}><Stage build={p.build} from={p.from} words={words} /></Sequence>)}
    {captions && <Captions />}
  </AbsoluteFill>
);
/** first, middle and last frame of every shot of one place, one after the other (for the check by eye) */
export const BEATS = PLACES.map((p) => ({ ...p, beats: CUTS.filter(([a, b]) => a >= p.from && b <= p.to).flatMap(([a, b]) => [a, Math.floor((a + b) / 2), b - 1]) }));
export const Beats: React.FC<{ id: string }> = ({ id }) => { const i = useCurrentFrame(), p = BEATS.find((q) => q.id === id)!; return <Freeze frame={p.beats[Math.min(i, p.beats.length - 1)]}><AbsoluteFill style={{ backgroundColor: "#0B0E16" }}><Sequence from={p.from} durationInFrames={p.to - p.from}><Stage build={p.build} from={p.from} words={words} /></Sequence><Captions /></AbsoluteFill></Freeze>; };
