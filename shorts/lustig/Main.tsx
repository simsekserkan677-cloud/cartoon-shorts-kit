// Lustig short · THE CUT: one <Sequence> per place (mounted only while it is on screen), the captions on top.
import React from "react";
import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { Captions } from "./Captions";
import { Title } from "./Title";
import { T, words } from "./timing";
import * as R from "./places/rooms";
import * as O from "./places/outside";
export const PLACES: { id: string; from: number; to: number; build: PlaceBuilder }[] = [
  { id: "a1", from: T.a1, to: T.a3, build: O.terrace }, { id: "a3", from: T.a3, to: T.b1, build: R.ashamed }, { id: "b1", from: T.b1, to: T.b2, build: O.terrace }, { id: "b2", from: T.b2, to: T.b3, build: R.doorway }, { id: "b3", from: T.b3, to: T.c1, build: R.meeting },
  { id: "c1", from: T.c1, to: T.c2, build: R.unlit }, { id: "c2", from: T.c2, to: T.d1, build: R.reveal }, { id: "d", from: T.d1, to: T.e1, build: R.trap }, { id: "e", from: T.e1, to: T.f1, build: R.bribe }, { id: "f1", from: T.f1, to: T.f2, build: R.pile }, { id: "f2", from: T.f2, to: T.g1, build: R.gone },
  { id: "g1", from: T.g1, to: T.g2, build: O.cafe }, { id: "g2", from: T.g2, to: T.h1, build: R.ashamed }, { id: "h1", from: T.h1, to: T.h3, build: O.terrace }, { id: "h3", from: T.h3, to: T.h4, build: O.caller }, { id: "h4", from: T.h4, to: T.i1, build: O.whistle }, { id: "i1", from: T.i1, to: T.i2, build: O.deck }, { id: "i2", from: T.i2, to: T.j1, build: R.chicago },
  { id: "j", from: T.j1, to: T.k1, build: R.alcatraz }, { id: "k", from: T.k1, to: T.l1, build: R.paperwork }, { id: "l", from: T.l1, to: T.end, build: R.wallArt },
];
/** the last frames are the first frame itself, so the film begins again without a seam */
const Loop: React.FC = () => { const f = useCurrentFrame(), a = Math.min(1, Math.max(0, (f - (T.end - 9)) / 4)); return f >= T.end - 14 ? <AbsoluteFill style={{ opacity: a }}><Img src={staticFile("ph/lustig_first.png")} style={{ width: "100%", height: "100%" }} /></AbsoluteFill> : null; };
export const Main: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ backgroundColor: "#0B0E16" }}>{PLACES.map((p) => <Sequence key={p.id} from={p.from} durationInFrames={p.to - p.from} name={p.id}><Stage build={p.build} from={p.from} words={words} /></Sequence>)}{f < 45 && <Title />}<Loop /><Captions /></AbsoluteFill>; };
