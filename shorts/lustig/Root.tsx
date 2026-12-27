// Lustig short · compositions
import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { Captions } from "./Captions";
import { Title } from "./Title";
import * as C from "./places/cast";
import * as P from "./places/paris";
import { FPS, FRAMES, WIDTH, HEIGHT } from "./timing";
const sheet = (id: string, build: PlaceBuilder, w: number, h: number, n: number) => <Composition key={id} id={id} component={() => <Stage build={build} from={0} words={[]} />} durationInFrames={n} fps={FPS} width={w} height={h} />;
const First: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill><Stage build={P.parisPlace} from={0} />{f < 45 && <Title />}<Captions /></AbsoluteFill>; };
export const Root: React.FC = () => (<>{sheet("Cast", C.sheet, 2400, 960, 3)}<Composition id="First" component={First} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} /></>);
