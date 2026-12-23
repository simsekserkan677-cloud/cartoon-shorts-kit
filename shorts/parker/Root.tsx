// Parker short · compositions
import React from "react";
import { Composition } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { CROWD, NINE, PARKER_COAT, SHERIFF_BARE } from "./lib/chars";
import { ALL, buildBody, buildCop, buildFaces, buildHands, buildLine } from "./places/cast";
import { buildBridge } from "./places/bridge";
import { buildHarbour } from "./places/harbour";
import { buildOffice } from "./places/office";
import { buildPrison } from "./places/prison";
import { FPS } from "./timing";
const sheet = (id: string, build: PlaceBuilder, n = 2, w = 1920, h = 1080) => <Composition key={id} id={id} component={() => <Stage build={build} from={0} />} durationInFrames={n} fps={FPS} width={w} height={h} />;
const A = buildLine(NINE, [2.2, 2.35, 1.95, 2.35, 2.35, 1.95, 2.3, 2.6]), B = buildLine(CROWD, [1.85, 1.75, 1.65, 1.5, 1.4, 1.6, 1.75, 1.95]), V = buildLine([SHERIFF_BARE, PARKER_COAT], [2.8]);
export const Root: React.FC = () => (<>{sheet("Nine", A)}{sheet("Crowd", B)}{sheet("Variants", V)}{sheet("Body", buildBody, ALL.length)}{sheet("Cop", buildCop, 4)}{sheet("Faces", buildFaces, ALL.length)}{sheet("Bridge", buildBridge, 3, 1080, 1920)}{sheet("Harbour", buildHarbour, 2, 1080, 1920)}{sheet("Office", buildOffice, 2, 1080, 1920)}{sheet("Prison", buildPrison, 2, 1080, 1920)}{sheet("Hands", buildHands, ALL.length * 2)}</>);
