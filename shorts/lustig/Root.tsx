// Lustig short · compositions
import React from "react";
import { AbsoluteFill, Composition, Sequence, useCurrentFrame } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { Captions } from "./Captions";
import { Title } from "./Title";
import * as C from "./places/cast";
import * as P from "./places/paris";
import * as R from "./places/rooms";
import * as O from "./places/outside";
import { FPS, FRAMES, WIDTH, HEIGHT, wf } from "./timing";
const sheet = (id: string, build: PlaceBuilder, w: number, h: number, n: number) => <Composition key={id} id={id} component={() => <Stage build={build} from={0} words={[]} />} durationInFrames={n} fps={FPS} width={w} height={h} />;
/** step B: one frame of every scene: composition S, the frame picks the place */
const SHOTS: [string, number, PlaceBuilder][] = [["2", wf(20) + 6, R.meeting], ["3", wf(46) + 6, R.reveal], ["4", wf(56) + 5, R.trap], ["5", wf(71) + 6, R.bribe], ["6", wf(88) + 5, R.gone], ["7", wf(91) + 4, O.cafe], ["8a", wf(111) + 5, O.caller], ["8b", wf(113) + 3, O.whistle], ["9a", wf(117) + 4, O.deck], ["9b", wf(121) + 4, R.chicago], ["10", wf(127) + 5, R.alcatraz], ["11a", wf(133) + 5, R.paperwork], ["11b", wf(136) + 4, R.wallArt]];
export const FRAMES_B = SHOTS.map((s) => s[1]);
const one = ([n, f0, b]: (typeof SHOTS)[number]) => <Composition key={n} id={`S${n}`} component={() => <AbsoluteFill><Stage build={b} from={0} />{<Sequence from={-f0}><Captions /></Sequence>}</AbsoluteFill>} durationInFrames={60} fps={FPS} width={WIDTH} height={HEIGHT} />;
const First: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill><Stage build={P.parisPlace} from={0} />{f < 45 && <Title />}<Captions /></AbsoluteFill>; };
export const Root: React.FC = () => (<>{sheet("Cast", C.sheet, 2400, 960, 3)}{sheet("People", (s, g) => C.sheet(s, g).then((p) => ({ ...p, frame: () => p.frame(3) })), 2800, 840, 1)}<Composition id="First" component={First} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />{SHOTS.map(one)}</>);
