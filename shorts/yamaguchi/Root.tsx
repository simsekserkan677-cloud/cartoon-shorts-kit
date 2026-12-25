// Yamaguchi short · compositions. Step 1: the cast sheets. (The film itself, B-<place> and the tests T… come with the next steps.)
// B-… must be as long as the whole film: Remotion cuts a <Sequence> at the end of its composition, a shorter one shows the same frame again and again.
import React from "react";
import { Composition } from "remotion";
import { ALL, TSUTOMU, TSUTOMUS } from "./cast";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { buildBody, buildFaces, buildHands, buildLine, buildPortrait, buildTsutomu } from "./places/cast";
import { FPS } from "./timing";
const sheet = (id: string, build: PlaceBuilder, n: number, w: number, h: number) => <Composition key={id} id={id} component={() => <Stage build={build} from={0} words={[]} />} durationInFrames={n} fps={FPS} width={w} height={h} />;
export const Root: React.FC = () => (<>{sheet("Line", buildLine([TSUTOMU, ...ALL.filter((m) => !TSUTOMUS.includes(m))], 3.2), 2, 2400, 750)}{sheet("Four", buildTsutomu(16 / 9), 1, 1920, 1080)}{sheet("FourFaces", buildTsutomu(3), 5, 2400, 800)}{sheet("Body", buildBody, ALL.length, 1920, 1080)}{sheet("Faces", buildFaces, ALL.length, 1920, 600)}{sheet("Portrait", buildPortrait, ALL.length, 1200, 1200)}{sheet("Hands", buildHands, ALL.length * 2, 720, 720)}</>);
