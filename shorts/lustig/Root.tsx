// Lustig short · compositions: the cast sheets and the film
import React from "react";
import { Composition } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import * as C from "./places/cast";
import { Main } from "./Main";
import { FPS, FRAMES, WIDTH, HEIGHT } from "./timing";
const sheet = (id: string, build: PlaceBuilder, w: number, h: number, n: number) => <Composition key={id} id={id} component={() => <Stage build={build} from={0} words={[]} />} durationInFrames={n} fps={FPS} width={w} height={h} />;
export const Root: React.FC = () => (<>{sheet("Cast", C.sheet, 2400, 960, 3)}{sheet("People", (s, g) => C.sheet(s, g).then((p) => ({ ...p, frame: () => p.frame(3) })), 2800, 840, 1)}<Composition id="Lustig" component={Main} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} /></>);
