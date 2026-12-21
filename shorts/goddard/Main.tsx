// Goddard short · THE CUT: one <Sequence> per place (the place mounts only while it is on screen), the captions on top.
import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { Captions } from "./Captions";
import { SCENES, type SceneId } from "./timing";
import { buildPress } from "./places/press";
import { buildOffice1, buildOffice2 } from "./places/office";
import { buildClassroom } from "./places/classroom";
import { buildStreet } from "./places/street";
import { buildWorkshop } from "./places/workshop";
import { buildField, buildSpectators } from "./places/field";
import { buildDesert } from "./places/desert";
import { buildLaunch } from "./places/launch";
import { buildCorrection } from "./places/correction";
import { buildMoon } from "./places/moon";

export const PLACES: Partial<Record<SceneId, PlaceBuilder>> = { press: buildPress, laugh1: buildOffice1, classroom: buildClassroom, laugh2: buildOffice2, street: buildStreet, workshop: buildWorkshop, field: buildField, spectators: buildSpectators, desert: buildDesert, launch: buildLaunch, correction: buildCorrection, moon: buildMoon };

export const Main: React.FC<{ captions?: boolean }> = ({ captions = true }) => (
  <AbsoluteFill style={{ backgroundColor: "#141012" }}>
    {(Object.keys(SCENES) as SceneId[]).map((id) => { const [a, b] = SCENES[id], B = PLACES[id];
      return B ? <Sequence key={id} from={a} durationInFrames={b - a} name={id}><Stage build={B} from={a} /></Sequence> : null; })}
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 85% 75% at 50% 46%, rgba(0,0,0,0) 64%, rgba(30,16,10,0.26) 100%)", pointerEvents: "none" }} />
    {captions && <Captions />}
  </AbsoluteFill>
);
