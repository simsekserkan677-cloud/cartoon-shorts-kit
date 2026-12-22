// Mitchell short · compositions: the short with captions, the same frames without captions (for checkers/flaw_scan.py).
import React from "react";
import { Composition } from "remotion";
import { Main } from "./Main";
import { Stage } from "./lib/stage";
import { buildCast } from "./places/castsheet";
import { FPS, FRAMES, WIDTH, HEIGHT } from "./timing";

export const Root: React.FC = () => (
  <>
    <Composition id="Mitchell" component={Main} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ captions: true }} />
    <Composition id="MitchellNoCaptions" component={Main} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ captions: false }} />
    <Composition id="CastSheet" component={() => <Stage build={buildCast} from={0} />} durationInFrames={4} fps={FPS} width={WIDTH} height={HEIGHT} />
  </>
);
