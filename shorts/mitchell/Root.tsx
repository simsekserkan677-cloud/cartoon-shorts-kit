// Mitchell short · compositions: the short with captions, the same frames without captions (for checkers/flaw_scan.py).
import React from "react";
import { Composition } from "remotion";
import { Main } from "./Main";
import { Stage } from "./lib/stage";
import { buildCast } from "./places/castsheet";
import { buildStudy } from "./places/study";
import type { Place } from "./lib/stage";
import { FPS, FRAMES, WIDTH, HEIGHT } from "./timing";

/** DEV: the armchair of scene 11b from the side and from above, for checking that nothing goes through it */
const chairSide = async (...a: Parameters<typeof buildStudy>): Promise<Place> => { const p = await buildStudy(...a), V: [number, number, number][] = [[0.0, 0.75, 2.1], [-3.15, 1.0, 1.75], [-0.55, 0.45, 1.3], [-1.2, 2.6, 0.9]]; return { frame: (f) => ({ ...p.frame(1210), cam: { pos: V[f % 4], target: [-1.6, 0.55, 0.2], fov: 46 } }) }; };

export const Root: React.FC = () => (
  <>
    <Composition id="Mitchell" component={Main} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ captions: true }} />
    <Composition id="MitchellNoCaptions" component={Main} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ captions: false }} />
    <Composition id="ChairSide" component={() => <Stage build={chairSide} from={0} />} durationInFrames={4} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="CastSheet" component={() => <Stage build={buildCast} from={0} />} durationInFrames={4} fps={FPS} width={WIDTH} height={HEIGHT} />
  </>
);
