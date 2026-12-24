// Template short · THE CUT: one <Sequence> per place (mounted only while it is on screen), the captions on top.
import React from "react";
import { AbsoluteFill, Freeze, Sequence, useCurrentFrame } from "remotion";
import { Stage, type PlaceBuilder } from "../../kit/cards";
import { Captions } from "./Captions";
import { PL, words } from "./timing";
import { yardPlace } from "./places/yard";
import { yardFilm } from "./film/yard";
export const PLACES: { id: string; from: number; to: number; build: PlaceBuilder }[] = [{ id: "yard", from: PL.yard, to: PL.end, build: yardPlace(yardFilm) }];
export const CUTS = [yardFilm].flatMap((f) => f.cuts.map((c) => [c.from, c.to] as const));
export const Main: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0B0E16" }}>
    {PLACES.map((p) => <Sequence key={p.id} from={p.from} durationInFrames={p.to - p.from} name={p.id}><Stage build={p.build} from={p.from} words={words} /></Sequence>)}
    <Captions />
  </AbsoluteFill>
);
/** first, middle and last frame of every shot of one place, one after the other (for the check by eye) */
export const BEATS = PLACES.map((p) => ({ ...p, beats: CUTS.filter(([a, b]) => a >= p.from && b <= p.to).flatMap(([a, b]) => [a, Math.floor((a + b) / 2), b - 1]) }));
export const Beats: React.FC<{ id: string }> = ({ id }) => { const i = useCurrentFrame(), p = BEATS.find((q) => q.id === id)!; return <Freeze frame={p.beats[Math.min(i, p.beats.length - 1)]}><AbsoluteFill style={{ backgroundColor: "#0B0E16" }}><Sequence from={p.from} durationInFrames={p.to - p.from}><Stage build={p.build} from={p.from} words={words} /></Sequence><Captions /></AbsoluteFill></Freeze>; };
