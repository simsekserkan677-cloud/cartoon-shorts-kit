// Juliane short · compositions: the cast sheets (the film is added after the approval)
import React from "react";
import { Composition } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import * as C from "./places/cast";
import * as A from "./places/fall";
import * as B from "./places/boarding";
import * as D from "./places/storm";
import * as F from "./places/awake";
import * as G from "./places/river";
import { Main } from "./Main";
import { FPS, WIDTH, HEIGHT, FRAMES } from "./timing";
const sheet = (id: string, build: PlaceBuilder, w: number, h: number, n: number) => <Composition key={id} id={id} component={() => <Stage build={build} from={0} words={[]} />} durationInFrames={n} fps={FPS} width={w} height={h} />;
export const Root: React.FC = () => (<>{sheet("Line", C.line, 3200, 1200, 2)}{sheet("Body", C.body, 2400, 1344, 7)}{sheet("Faces", C.faces, 3600, 900, 7)}{sheet("Fall", A.still, WIDTH, HEIGHT, 90)}{sheet("Board", B.still, WIDTH, HEIGHT, 90)}{sheet("Storm", D.still, WIDTH, HEIGHT, 2)}{sheet("S3", D.film, WIDTH, HEIGHT, 180)}{sheet("Awake", F.still, WIDTH, HEIGHT, 90)}{sheet("Memory", G.memory, WIDTH, HEIGHT, 90)}{sheet("Wade", G.wade, WIDTH, HEIGHT, 90)}{sheet("Treat", G.treat, WIDTH, HEIGHT, 90)}{sheet("Found", G.found, WIDTH, HEIGHT, 90)}{sheet("Only", G.only, WIDTH, HEIGHT, 90)}<Composition id="Juliane" component={Main} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />{sheet("S1", A.fall, WIDTH, HEIGHT, 266)}</>);
