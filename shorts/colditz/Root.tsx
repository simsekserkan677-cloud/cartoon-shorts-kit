// Colditz short · compositions. Step 1: the cast sheets (landscape). Later: the film (Colditz), first/middle/last frame of every shot (B-<place>), the tests (T…).
// B-… must be as long as the whole film: Remotion cuts a <Sequence> at the end of its composition, a shorter one shows the same frame again and again.
import React from "react";
import { Composition } from "remotion";
import { Stage, type PlaceBuilder } from "./lib/stage";
import { BEATS, Beats, Main } from "./Main";
import { ALL, PRISONERS, TEN, Y2000 } from "./cast";
import { buildBills, buildBody, buildFaces, buildHands, buildLine } from "./places/cast";
import { CROWD } from "./crowd";
import { castlePlace } from "./places/castle";
import { atticPlace, atticPlaceOf } from "./places/attic";
import { roomPlace, roomPlaceOf } from "./places/room";
import { SNOW_N, tsnow } from "./takes/tsnow";
import { DOOR_N, tdoor } from "./takes/tdoor";
import { PLAN_N, tplan } from "./takes/tplan";
import { FLY_N } from "./takes/tfly";
import { flyPlace } from "./places/fly";
import { fieldPlace } from "./places/field";
import { museumPlace } from "./places/museum";
import { planPlace, planPlaceOf } from "./places/plan";
import { roofPlace } from "./places/roof";
import { planePlace } from "./places/plane";
import { FPS, FRAMES, HEIGHT, WIDTH } from "./timing";
const sheet = (id: string, build: PlaceBuilder, n = 2, w = 1920, h = 1080) => <Composition key={id} id={id} component={() => <Stage build={build} from={0} words={[]} />} durationInFrames={n} fps={FPS} width={w} height={h} />;
export const Root: React.FC = () => (<><Composition id="Colditz" component={Main} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />{BEATS.map((b) => <Composition key={b.id} id={`B-${b.id}`} component={Beats} defaultProps={{ id: b.id }} durationInFrames={FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />)}
  {sheet("Ten", buildLine(TEN, 2.4), 2, 2592, 1080)}{sheet("Prisoners", buildLine(PRISONERS))}{sheet("Y2000", buildLine(Y2000))}{sheet("Crowd", buildLine(CROWD), 2, 2592, 1080)}{sheet("Body", buildBody, ALL.length)}{sheet("Faces", buildFaces, ALL.length, 2400, 640)}{sheet("Hands", buildHands, ALL.length * 2)}{sheet("Bills", buildBills, 3)}
  {/* step 2: the plane (landscape) and the places (9:16) */}
  {sheet("Plane", planePlace, 20)}{sheet("Attic", atticPlace, 8, 1080, 1920)}{sheet("Roof", roofPlace, 8, 1080, 1920)}{sheet("Plan", planPlace, 8, 1080, 1920)}{sheet("Museum", museumPlace, 8, 1080, 1920)}{sheet("Field", fieldPlace, 8, 1080, 1920)}{sheet("Today", castlePlace("today"), 8, 1080, 1920)}{sheet("Room", roomPlace, 8, 1080, 1920)}{sheet("Winter", castlePlace("winter"), 8, 1080, 1920)}{sheet("Spring", castlePlace("spring"), 8, 1080, 1920)}
  {/* step 3: tests of the hard moves */}
  {sheet("TSnow", roomPlaceOf({ take: tsnow }), SNOW_N, 1080, 1920)}{sheet("TDoor", atticPlaceOf(tdoor), DOOR_N, 1080, 1920)}{sheet("TPlan", planPlaceOf(tplan), PLAN_N, 1080, 1920)}{sheet("TFly", flyPlace, FLY_N, 1080, 1920)}</>);
