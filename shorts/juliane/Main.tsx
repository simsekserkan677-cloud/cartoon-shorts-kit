// Juliane short · THE CUT: one <Sequence> per place (mounted only while it is on screen), the captions on top. Scenes 1-3 run on their own frames, exactly as approved.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { Captions } from "./Captions";
import { T, words } from "./timing";
import { fall } from "./places/fall";
import { film as storm } from "./places/storm";
import { PITCH } from "./lib/seats";
import { alone, boarding, foundFilm, fuelFilm, lastFilm, memoryFilm, waterFilm } from "./places/live";
const PLACES: { id: string; from: number; to: number; build: PlaceBuilder; own?: boolean }[] = [
  { id: "1", from: T.a1, to: T.b1, build: fall, own: true }, { id: "2", from: T.b1, to: T.c1, build: boarding, own: true }, { id: "3", from: T.c1, to: T.d1, build: storm, own: true },
  { id: "4", from: T.d1, to: T.e1, build: alone(PITCH) }, { id: "5", from: T.e1, to: T.f1, build: memoryFilm }, { id: "6", from: T.f1, to: T.g1, build: waterFilm }, { id: "7", from: T.g1, to: T.g3, build: fuelFilm },
  { id: "7b", from: T.g3, to: T.h1, build: memoryFilm }, { id: "8a", from: T.h1, to: T.h2, build: waterFilm }, { id: "8", from: T.h2, to: T.i1, build: foundFilm }, { id: "9", from: T.i1, to: T.end, build: lastFilm },
];
/** the end does not stop hard: the picture melts into warm light */
const SoftEnd: React.FC = () => { const f = useCurrentFrame(), k = Math.min(1, Math.max(0, (f - (T.end - 13)) / 12)), a = k * k * (3 - 2 * k); return a > 0 ? <AbsoluteFill style={{ backgroundColor: "#FFEBC4", opacity: 0.97 * a }} /> : null; };
export const Main: React.FC = () => (<AbsoluteFill style={{ backgroundColor: "#0B0E16" }}>{PLACES.map((p) => <Sequence key={p.id} from={p.from} durationInFrames={p.to - p.from} name={p.id}><Stage build={p.build} from={p.own ? 0 : p.from} words={p.own ? words.map((w) => ({ ...w, a: w.a - p.from / 30, b: w.b - p.from / 30 })).filter((w) => w.a >= -0.5) : words} /></Sequence>)}<SoftEnd /><Captions /></AbsoluteFill>);
