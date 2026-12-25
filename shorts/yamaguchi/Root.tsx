// Yamaguchi short · compositions. Step 1: the cast sheets. Step 2: P1 … the places, the plane, the things. (The film itself, B-<place> and the tests T… come with the next steps.)
// B-… must be as long as the whole film: Remotion cuts a <Sequence> at the end of its composition, a shorter one shows the same frame again and again.
import React from "react";
import { Composition } from "remotion";
import { ALL, TSUTOMU, TSUTOMUS } from "./cast";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { buildBody, buildFaces, buildHands, buildLine, buildPortrait, buildTsutomu } from "./places/cast";
import { buildField } from "./places/field";
import { buildRuins } from "./places/ruins";
import { moved, stillLooks, finalLooks, tunnelLooks, brokenLooks, homeLooks, officeLooks, fallLooks, nagaLooks, carriageLooks, stationLooks, airLooks, upLooks, fieldLooks, ruinLooks } from "./places/looks";
import { buildStill } from "./places/still";
import { buildFinal } from "./places/final";
import { buildTunnel } from "./places/tunnel";
import { buildHome } from "./places/home";
import { buildOffice } from "./places/office";
import { buildFall } from "./places/fall";
import { buildNagasaki } from "./places/nagasaki";
import { buildCarriage } from "./places/carriage";
import { buildStation } from "./places/station";
import { buildAir, buildUp } from "./places/air";
import { buildSootWalk, buildWalkers } from "./places/dev_walk";
import { buildT1, N1 } from "./tests/t1";
import { buildT2, N2 } from "./tests/t2";
import { buildT3, N3 } from "./tests/t3";
import { buildT4, N4 } from "./tests/t4";
import { buildT5, N5 } from "./tests/t5";
import { buildT6, N6 } from "./tests/t6";
import { buildT7, N7 } from "./tests/t7";
import { FPS, FRAMES, HEIGHT, WIDTH } from "./timing";
import { BEATS, Beats, Main } from "./Main";
const sheet = (id: string, build: PlaceBuilder, n: number, w: number, h: number) => <Composition key={id} id={id} component={() => <Stage build={build} from={0} words={[]} />} durationInFrames={n} fps={FPS} width={w} height={h} />;
/** step 2: one place, frame = view; upright like the film */
const place = (id: string, build: PlaceBuilder, n = 3) => sheet(id, build, n, 1080, 1920);
export const Root: React.FC = () => (<><Composition id="Yamaguchi" component={Main} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />{BEATS.map((b) => <Composition key={b.id} id={`B-${b.id}`} component={Beats} defaultProps={{ id: b.id }} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />)}{place("T1", buildT1, N1)}{place("T2", buildT2, N2)}{place("T3", buildT3, N3)}{place("T4", buildT4, N4)}{place("T5", buildT5, N5)}{place("T7", buildT7, N7)}{place("T6", buildT6, N6)}{place("DevSoot", buildSootWalk, 90)}{sheet("DevWalk", buildWalkers, 300, 1920, 1080)}{place("P1", buildField(false, fieldLooks(false)))}{place("P2", buildField(true, fieldLooks(true)))}{place("P3", buildRuins(ruinLooks))}{([["P1", buildField(false, moved(fieldLooks(false)))], ["P2", buildField(true, moved(fieldLooks(true)))], ["P3", buildRuins(moved(ruinLooks))], ["P4", buildStation(moved(stationLooks))], ["P4b", buildCarriage(moved(carriageLooks))], ["P5", buildNagasaki(moved(nagaLooks))], ["P6", buildOffice(moved(officeLooks))], ["P7", buildHome(false, moved(homeLooks))], ["P7b", buildHome(true, moved(brokenLooks))], ["P8", buildTunnel(moved(tunnelLooks))], ["P9", buildFinal(moved(finalLooks))]] as [string, PlaceBuilder][]).map(([id, b]) => place(`${id}m`, b, 6))}{place("Things", buildStill(stillLooks), 4)}{place("P9", buildFinal(finalLooks))}{place("P8", buildTunnel(tunnelLooks))}{place("P7", buildHome(false, homeLooks))}{place("P7b", buildHome(true, brokenLooks))}{place("P6", buildOffice(officeLooks))}{place("Bomb", buildFall(fallLooks), 40)}{place("P5", buildNagasaki(nagaLooks))}{place("P4b", buildCarriage(carriageLooks))}{place("P4", buildStation(stationLooks))}{place("Plane", buildAir(airLooks), 6)}{place("PlaneUp", buildUp(upLooks), 2)}{sheet("Line", buildLine([TSUTOMU, ...ALL.filter((m) => !TSUTOMUS.includes(m))], 3.2), 2, 2400, 750)}{sheet("Four", buildTsutomu(16 / 9), 1, 1920, 1080)}{sheet("FourFaces", buildTsutomu(3), 5, 2400, 800)}{sheet("Body", buildBody, ALL.length, 1920, 1080)}{sheet("Faces", buildFaces, ALL.length, 1920, 600)}{sheet("Portrait", buildPortrait, ALL.length, 1200, 1200)}{sheet("Hands", buildHands, ALL.length * 2, 720, 720)}</>);
