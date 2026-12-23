// Violet short · THE CUT: one <Sequence> per place (mounted only while it is on screen), the captions on top.
import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { Captions } from "./Captions";
import { buildS01, buildS02, buildS03 } from "./places/s01";
import { buildNight } from "./places/night";
import { buildS09 } from "./places/s09";
import { buildS11 } from "./places/s11";
import { buildS13 } from "./places/s13";
import { buildS18 } from "./places/s18";
import { buildS16 } from "./places/s16";
import { buildS15 } from "./places/s15";
import { buildS05, buildS10, buildS17 } from "./places/s05";
export const PLACES: { id: string; from: number; to: number; build: PlaceBuilder }[] = [
  { id: "s01", from: 0, to: 87, build: buildS01 }, { id: "s02", from: 87, to: 224, build: buildS02 }, { id: "s03-04", from: 224, to: 494, build: buildS03 },
  { id: "s05", from: 494, to: 605, build: buildS05 }, { id: "s06-08", from: 605, to: 844, build: buildNight }, { id: "s09", from: 844, to: 986, build: buildS09 }, { id: "s10", from: 986, to: 1068, build: buildS10 }, { id: "s11-12", from: 1068, to: 1287, build: buildS11 }, { id: "s13-14", from: 1287, to: 1459, build: buildS13 }, { id: "s15", from: 1459, to: 1564, build: buildS15 }, { id: "s16", from: 1564, to: 1711, build: buildS16 }, { id: "s17", from: 1711, to: 1845, build: buildS17 }, { id: "s18", from: 1845, to: 1991, build: buildS18 },
];
export const Main: React.FC<{ captions?: boolean }> = ({ captions = true }) => (
  <AbsoluteFill style={{ backgroundColor: "#0B0E16" }}>
    {PLACES.map((p) => <Sequence key={p.id} from={p.from} durationInFrames={p.to - p.from} name={p.id}><Stage build={p.build} from={p.from} /></Sequence>)}
    {captions && <Captions />}
  </AbsoluteFill>
);
