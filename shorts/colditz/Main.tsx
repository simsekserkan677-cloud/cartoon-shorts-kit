// Colditz short · THE CUT: one <Sequence> per place (mounted only while it is on screen), the captions on top.
import React from "react";
import { AbsoluteFill, Freeze, Sequence, useCurrentFrame } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { Captions } from "./Captions";
import { FRAMES, words } from "./timing";
import { atticPlaceOf } from "./places/attic";
import { s1, S1 } from "./scenes/s1";
export const PLACES: { id: string; from: number; to: number; build: PlaceBuilder }[] = [
  { id: "s1", from: 0, to: S1.end, build: atticPlaceOf(undefined, s1) },
]; void FRAMES;
export const CUTS: (readonly [number, number])[] = [];
export const Main: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0B0E16" }}>
    {PLACES.map((p) => <Sequence key={p.id} from={p.from} durationInFrames={p.to - p.from} name={p.id}><Stage build={p.build} from={p.from} words={words} /></Sequence>)}
    <Captions />
  </AbsoluteFill>
);
/** first, middle and last frame of every shot of one place, one after the other (for the check by eye) */
export const BEATS = PLACES.map((p) => ({ ...p, beats: CUTS.filter(([a, b]) => a >= p.from && b <= p.to).flatMap(([a, b]) => [a, Math.floor((a + b) / 2), b - 1]) }));
export const Beats: React.FC<{ id: string }> = ({ id }) => { const i = useCurrentFrame(), p = BEATS.find((q) => q.id === id)!; return <Freeze frame={p.beats[Math.min(i, p.beats.length - 1)]}><AbsoluteFill style={{ backgroundColor: "#0B0E16" }}><Sequence from={p.from} durationInFrames={p.to - p.from}><Stage build={p.build} from={p.from} words={words} /></Sequence><Captions /></AbsoluteFill></Freeze>; };
