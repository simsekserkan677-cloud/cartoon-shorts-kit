// Hodges short · compositions: the cast sheets (step 1). The film, its shots (B-<place>, as long as the whole film) and the tests follow after the approval.
import React from "react";
import { Composition } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import * as C from "./places/cast";
import { FPS } from "./timing";
const sheet = (id: string, build: PlaceBuilder, w: number, h: number, n: number) => <Composition key={id} id={id} component={() => <Stage build={build} from={0} words={[]} />} durationInFrames={n} fps={FPS} width={w} height={h} />;
export const Root: React.FC = () => (<>{sheet("Line", C.line, 2400, 840, 8)}{sheet("Body", C.body, 1600, 900, 22)}{sheet("Faces", C.faces, 2400, 600, 22)}</>);
