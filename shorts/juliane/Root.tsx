// Juliane short · compositions: the cast sheets (the film is added after the approval)
import React from "react";
import { Composition } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import * as C from "./places/cast";
import * as A from "./places/fall";
import * as B from "./places/board";
import { FPS, WIDTH, HEIGHT } from "./timing";
const sheet = (id: string, build: PlaceBuilder, w: number, h: number, n: number) => <Composition key={id} id={id} component={() => <Stage build={build} from={0} words={[]} />} durationInFrames={n} fps={FPS} width={w} height={h} />;
export const Root: React.FC = () => (<>{sheet("Line", C.line, 3200, 1200, 2)}{sheet("Body", C.body, 2400, 1344, 7)}{sheet("Faces", C.faces, 3600, 900, 7)}{sheet("Fall", A.still, WIDTH, HEIGHT, 90)}{sheet("Board", B.still, WIDTH, HEIGHT, 90)}{sheet("BoardSee", B.check, WIDTH, HEIGHT, 3)}{sheet("S1", A.fall, WIDTH, HEIGHT, 266)}</>);
