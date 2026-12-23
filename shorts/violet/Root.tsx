// Violet short · compositions
import React from "react";
import { Composition } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { buildFaces, buildLineup } from "./places/lineup";
import { buildSeaDay, buildSeaNight, buildShips, buildSmokeTest } from "./places/ships";
import { buildGive, buildHands, buildHens } from "./places/hands";
import { Main } from "./Main";
import { FPS, FRAMES, HEIGHT, WIDTH } from "./timing";
const sheet = (id: string, build: PlaceBuilder, w = 1920, h = 1080, n = 8) => <Composition key={id} id={id} component={() => <Stage build={build} from={0} />} durationInFrames={n} fps={FPS} width={w} height={h} />;
const A = buildLineup("A", 2.1), B = buildLineup("B", 2.1), C = buildLineup("C", 1.78), D = buildLineup("D", 2.0);
export const Root: React.FC = () => (<><Composition id="Violet" component={Main} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />{sheet("CastA", A)}{sheet("CastB", B)}{sheet("CastC", C)}{sheet("CastD", D)}{sheet("Faces", buildFaces)}{sheet("Ships", buildShips)}{sheet("SeaDay", buildSeaDay, 1080, 1920)}{sheet("SeaNight", buildSeaNight, 1080, 1920)}{sheet("Hands", buildHands, 1080, 1920, 10)}{sheet("Give", buildGive, 1080, 1920, 47)}{sheet("Hens", buildHens, 1080, 1920, 150)}{sheet("SmokeTest", buildSmokeTest, 1080, 1920, 270)}</>);
