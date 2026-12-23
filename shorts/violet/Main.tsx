// Violet short · THE CUT: one <Sequence> per place (mounted only while it is on screen), the captions on top.
import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { Captions } from "./Captions";
import { buildS01, buildS02, buildS03 } from "./places/s01";
export const PLACES: { id: string; from: number; to: number; build: PlaceBuilder }[] = [
  { id: "s01", from: 0, to: 87, build: buildS01 }, { id: "s02", from: 87, to: 224, build: buildS02 }, { id: "s03-04", from: 224, to: 494, build: buildS03 },
];
export const Main: React.FC<{ captions?: boolean }> = ({ captions = true }) => (
  <AbsoluteFill style={{ backgroundColor: "#0B0E16" }}>
    {PLACES.map((p) => <Sequence key={p.id} from={p.from} durationInFrames={p.to - p.from} name={p.id}><Stage build={p.build} from={p.from} /></Sequence>)}
    {captions && <Captions />}
  </AbsoluteFill>
);
