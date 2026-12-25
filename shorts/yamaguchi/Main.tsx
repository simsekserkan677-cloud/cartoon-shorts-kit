// Yamaguchi short · THE CUT: one <Sequence> per place (mounted only while it is on screen), the captions on top.
import React from "react";
import { AbsoluteFill, Freeze, Sequence, useCurrentFrame } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { Captions } from "./Captions";
import { T, words } from "./timing";
import { buildField } from "./places/field"; import { buildRuins } from "./places/ruins"; import { buildNagasaki } from "./places/nagasaki"; import { buildFall } from "./places/fall"; import { buildHome } from "./places/home"; import { buildOffice } from "./places/office"; import { buildTunnel } from "./places/tunnel"; import { buildStill } from "./places/still";
import { ditchField } from "./tests/t3"; import { blastField } from "./tests/t4"; import { rollingStation } from "./tests/t5";
import { played, whitened } from "./scenes/kit"; import { a1, a2, a3, b, c4, leap, sky, up, whiteAfter } from "./scenes/s1"; import { at4, blast, h1, i1, naga, ride, roll, station } from "./scenes/s2"; import { buildM, m12, n1 } from "./scenes/s3"; import { broken, buildT, r1, r2, tunnel } from "./scenes/s4";
/** one entry per place: a place is built once and stays while its shots run */
export const PLACES: { id: string; from: number; to: number; build: PlaceBuilder }[] = [
  { id: "a1", from: T.a1, to: T.a2, build: buildField(true, a1) },
  { id: "a2", from: T.a2, to: T.a3, build: buildRuins(a2) },
  { id: "a3", from: T.a3, to: T.b1, build: buildNagasaki(a3) },
  { id: "b", from: T.b1, to: T.c1, build: played(ditchField(b), (f) => f - T.b3 + 2) },
  { id: "c1", from: T.c1, to: T.c2, build: up },
  { id: "c2", from: T.c2, to: T.c4, build: sky },
  { id: "c4", from: T.c4, to: T.d1, build: buildFall(c4) },
  { id: "d1", from: T.d1, to: T.e1, build: whitened(played(ditchField(leap), (f) => f - 378), whiteAfter) },
  { id: "e", from: T.e1, to: T.h1, build: blastField(blast, at4) },
  { id: "h1", from: T.h1, to: T.i1, build: buildHome(false, h1) },
  { id: "i1", from: T.i1, to: T.j1, build: buildRuins(i1) },
  { id: "j", from: T.j1, to: T.k1, build: rollingStation(station, roll) },
  { id: "k1", from: T.k1, to: T.l1, build: ride },
  { id: "l", from: T.l1, to: T.m1, build: buildNagasaki(naga) },
  { id: "m1", from: T.m1, to: T.n1, build: buildOffice(m12) },
  { id: "n1", from: T.n1, to: T.m3, build: buildRuins(n1) },
  { id: "m3", from: T.m3, to: T.p1, build: buildM },
  { id: "p", from: T.p1, to: T.q1, build: buildHome(true, broken) },
  { id: "q", from: T.q1, to: T.r1, build: buildTunnel(tunnel) },
  { id: "r1", from: T.r1, to: T.r2, build: buildNagasaki(r1) },
  { id: "r2", from: T.r2, to: T.r3, build: buildStill(r2) },
  { id: "r3", from: T.r3, to: T.t1, build: buildTunnel(tunnel) },
  { id: "t", from: T.t1, to: T.end, build: buildT },
];
/** every shot: first frame, frame after the last */
export const CUTS: (readonly [number, number])[] = (() => { const l = Object.values(T); return l.slice(0, -1).map((a, i) => [a, l[i + 1]] as const); })();
/** the end does not stop hard: the picture melts into warm light */
export const SoftEnd: React.FC = () => { const f = useCurrentFrame(), k = Math.min(1, Math.max(0, (f - (T.end - 16)) / 15)), a = k * k * (3 - 2 * k); return a > 0 ? <AbsoluteFill style={{ backgroundColor: "#FFF3DC", opacity: 0.97 * a }} /> : null; };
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
