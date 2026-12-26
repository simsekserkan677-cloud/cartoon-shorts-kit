// Hodges short · compositions: the film (Hodges), first/middle/last frame of every shot (B-<place>), the cast sheets, the tests of the hard moves (T…)
// B-… must be as long as the whole film: Remotion cuts a <Sequence> at the end of its composition, a shorter one shows the same frame again and again.
import React from "react";
import { Composition } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { headTest } from "./places/test";
import * as C from "./places/cast";
import { FPS } from "./timing";
const sheet = (id: string, build: PlaceBuilder, w: number, h: number, n: number) => <Composition key={id} id={id} component={() => <Stage build={build} from={0} words={[]} />} durationInFrames={n} fps={FPS} width={w} height={h} />;
export const Root: React.FC = () => (<>{sheet("Heads", headTest, 2160, 560, 200)}{sheet("Line", C.line, 2400, 840, 100)}{sheet("Faces", C.faces, 2400, 360, 60)}{sheet("Portrait", C.portrait, 2160, 720, 60)}{sheet("Hands", C.hands, 800, 800, 60)}{sheet("Bust", C.bust, 1920, 1000, 200)}{sheet("Body", C.body, 1920, 1080, 60)}</>);
