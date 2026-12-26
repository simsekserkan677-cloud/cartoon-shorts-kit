// Hodges short · THE CUT: one <Sequence> per place (mounted only while it is on screen), the captions on top.
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { Captions } from "./Captions";
import { T, words } from "./timing";
import { courtOf, museumOf } from "./places/inside";
import { doorOf, fieldOf, newHomeOf, yardOf } from "./places/outside";
import { courtShot, doorShot, farm, fieldShot, homeShot, museumShot, roofShot, room, skyShot, space, yardAfter, yardQuiet } from "./scenes/film";
const quiet = yardOf({}, yardQuiet), after = yardOf({ hole: true, police: true }, yardAfter), home = newHomeOf(homeShot);
export const PLACES: { id: string; from: number; to: number; build: PlaceBuilder }[] = [
  { id: "a1", from: T.a1, to: T.a2, build: room }, { id: "a2", from: T.a2, to: T.a3, build: skyShot }, { id: "a3", from: T.a3, to: T.b1, build: room },
  { id: "b", from: T.b1, to: T.c1, build: quiet }, { id: "c1", from: T.c1, to: T.c2, build: roofShot }, { id: "cde", from: T.c2, to: T.s1, build: room }, { id: "s1", from: T.s1, to: T.f1, build: space },
  { id: "f", from: T.f1, to: T.g1, build: after }, { id: "g1", from: T.g1, to: T.h1, build: fieldOf(fieldShot) }, { id: "h", from: T.h1, to: T.i1, build: after }, { id: "ij", from: T.i1, to: T.j2, build: courtOf(courtShot) },
  { id: "j2", from: T.j2, to: T.k1, build: quiet }, { id: "k1", from: T.k1, to: T.k2, build: doorOf(doorShot) }, { id: "k2", from: T.k2, to: T.l1, build: museumOf(museumShot) },
  { id: "l", from: T.l1, to: T.m1, build: farm }, { id: "m1", from: T.m1, to: T.n1, build: home }, { id: "n1", from: T.n1, to: T.n2, build: room }, { id: "n2", from: T.n2, to: T.end, build: home },
];
/** the end does not stop hard: the picture melts into warm light */
const SoftEnd: React.FC = () => { const f = useCurrentFrame(), k = Math.min(1, Math.max(0, (f - (T.end - 12)) / 11)), a = k * k * (3 - 2 * k); return a > 0 ? <AbsoluteFill style={{ backgroundColor: "#FFF3DC", opacity: 0.97 * a }} /> : null; };
export const Main: React.FC = () => (<AbsoluteFill style={{ backgroundColor: "#0B0E16" }}>{PLACES.map((p) => <Sequence key={p.id} from={p.from} durationInFrames={p.to - p.from} name={p.id}><Stage build={p.build} from={p.from} words={words} /></Sequence>)}<SoftEnd /><Captions /></AbsoluteFill>);
