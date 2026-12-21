// Goddard short · compositions: the short with captions, the same frames without captions (for checkers/flaw_scan.py).
import React from "react";
import { Composition } from "remotion";
import { Main } from "./Main";
import { FPS, FRAMES, WIDTH, HEIGHT } from "./timing";

export const Root: React.FC = () => (
  <>
    <Composition id="Goddard" component={Main} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ captions: true }} />
    <Composition id="GoddardNoCaptions" component={Main} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ captions: false }} />
  </>
);
