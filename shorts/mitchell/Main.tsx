// Mitchell short · THE CUT: one <Sequence> per place (mounted only while it is on screen), the captions on top.
import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { Captions } from "./Captions";
import { SCENES } from "./timing";
import { buildBoardroom } from "./places/boardroom";
import { buildSea } from "./places/sea";
import { buildAirfield } from "./places/airfield";
import { buildCourt } from "./places/courtroom";
import { buildStudy } from "./places/study";
import { buildHarbor } from "./places/harbor";

/** places on the timeline; one place may hold several scenes of the brief (the meeting room holds scenes 1–3) */
export const PLACES: { id: string; from: number; to: number; build: PlaceBuilder }[] = [
  { id: "boardroom", from: SCENES.s01[0], to: SCENES.s04[1], build: buildBoardroom },
  { id: "pier", from: SCENES.s05[0], to: SCENES.s05[1], build: buildSea },
  { id: "airfield", from: SCENES.s06[0], to: SCENES.s06[1], build: buildAirfield },
  { id: "courtroom", from: SCENES.s10[0], to: SCENES.s10[1], build: buildCourt },
  { id: "study", from: SCENES.s11[0], to: SCENES.s11[1], build: buildStudy },
  { id: "harbor", from: SCENES.s12[0], to: SCENES.s12[1], build: buildHarbor },
  { id: "b25", from: SCENES.s13[0], to: SCENES.s13[1], build: buildAirfield },
  { id: "bombing", from: SCENES.s07[0], to: SCENES.s08[1], build: buildSea },
  { id: "boardroom-again", from: SCENES.s09[0], to: SCENES.s09[1], build: buildBoardroom },
];
export const Main: React.FC<{ captions?: boolean }> = ({ captions = true }) => (
  <AbsoluteFill style={{ backgroundColor: "#141012" }}>
    <AbsoluteFill style={{ filter: "contrast(1.05) saturate(1.08)" }}>
      {PLACES.map((p) => <Sequence key={p.id} from={p.from} durationInFrames={p.to - p.from} name={p.id}><Stage build={p.build} from={p.from} /></Sequence>)}
    </AbsoluteFill>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 88% 78% at 50% 44%, rgba(0,0,0,0) 62%, rgba(18,12,20,0.3) 100%)", pointerEvents: "none" }} />
    {captions && <Captions />}
  </AbsoluteFill>
);
