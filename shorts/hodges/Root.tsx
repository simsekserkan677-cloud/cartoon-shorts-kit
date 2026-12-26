// Hodges short · compositions: the cast sheets (step 1), the places (step 2). The film, its shots (B-<place>, as long as the whole film) and the tests follow after the approval.
import React from "react";
import { Composition } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import * as C from "./places/cast";
import * as I from "./places/inside";
import * as O from "./places/outside";
import * as T from "./places/tests";
import { FPS, FRAMES } from "./timing";
import { Main } from "./Main";
const sheet = (id: string, build: PlaceBuilder, w: number, h: number, n: number) => <Composition key={id} id={id} component={() => <Stage build={build} from={0} words={[]} />} durationInFrames={n} fps={FPS} width={w} height={h} />;
export const Root: React.FC = () => (<><Composition id="Hodges" component={Main} durationInFrames={FRAMES} fps={FPS} width={1080} height={1920} />{sheet("Line", C.line, 2400, 840, 8)}{sheet("Body", C.body, 1600, 900, 22)}{sheet("Faces", C.faces, 2400, 600, 22)}{([["RoomA", I.roomPlace(false), 1], ["RoomB", I.roomPlace(true), 2], ["Yard", O.yardPlace, 2], ["Field", O.fieldPlace, 1], ["Court", I.courtPlace, 1], ["Door", O.doorPlace, 1], ["Museum", I.museumPlace, 1], ["Farm", O.farmPlace, 1], ["NewHome", O.newHomePlace, 1], ["Things", I.thingsPlace, 1], ["T-Roof", T.roofTest, 80], ["T-Room", T.roomTest, 150], ["T-Ears", T.earTest, 12], ["T-Blow", T.blowTest, 90], ["T-Mules", T.muleTest, 150]] as [string, PlaceBuilder, number][]).map(([id, b, n]) => sheet(id, b, 1080, 1920, n))}</>);
