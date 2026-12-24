// Template short · compositions: the film (Template), first/middle/last frame of every shot (B-<place>), the tests of the hard moves (T…)
// B-… must be as long as the whole film: Remotion cuts a <Sequence> at the end of its composition, a shorter one shows the same frame again and again.
import React from "react";
import { Composition } from "remotion";
import { Stage, type PlaceBuilder } from "../../kit/cards";
import { BEATS, Beats, Main } from "./Main";
import { yardPlace } from "./places/yard";
import { hello } from "./takes/hello";
import { FPS, FRAMES, HEIGHT, WIDTH } from "./timing";
const test = (id: string, build: PlaceBuilder, n: number) => <Composition key={id} id={id} component={() => <Stage build={build} from={0} words={[]} />} durationInFrames={n} fps={FPS} width={WIDTH} height={HEIGHT} />;
export const Root: React.FC = () => (<><Composition id="Template" component={Main} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />{BEATS.map((b) => <Composition key={b.id} id={`B-${b.id}`} component={Beats} defaultProps={{ id: b.id }} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />)}{test("THello", yardPlace(hello), hello.frames)}</>);
