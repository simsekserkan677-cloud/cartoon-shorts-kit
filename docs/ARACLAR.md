# ARAÇLAR

Parker ve Colditz videolarında (ve öncekilerde) geliştirilen kodların yeni videoda nasıl kullanılacağı. Neden böyle yapıldığı `docs/DERSLER.md`'de, kurallar `CLAUDE.md`'de.

**Üç temel kural**
- **Karakterler hazır değildir.** Kod yeniden kullanılır, kişiler kullanılmaz. `kit/cards` eski kadroları bilerek dışarı vermez.
- **Bitmiş videonun kodu değişmez** (`shorts/goddard, mitchell, violet, parker, colditz`). Motorun bir parçası değişecekse o dosya yeni videonun `lib/` klasörüne kopyalanır ve orada değiştirilir.
- Her şey `../../kit/cards` üzerinden alınır.

## 1. Yeni videoya başlamak

```bash
node scripts/new_short.mjs tesla                 # shorts/tesla/ kurulur (örnek: bir avlu, bir çizim mankeni, iki çekim)
python3 shorts/violet/tools/fetch_assets.py      # yeni kapsayıcıda bir kez: dokular, modeller, gökler (ücretsiz, CC0)
python3 shorts/parker/tools/fetch_assets.py
pip install numpy scipy pillow faster-whisper    # ses ve kontroller için
python3 kit/cards/tools/words.py <ses.mp3> <metin.txt> shorts/tesla/words_en.json   # sözcük zamanları + metinle farklar
```

`words.py` kare sayısını yazar: bunu `timing.ts` ve `music.py` içindeki `FRAMES`'e koy. Farkları elle düzelt; altyazı bu dosyada ne yazıyorsa onu gösterir. Kullanıcının isteği `PLAN.md`'ye kelimesi kelimesine yazılır.

| Dosya | İçinde ne var |
|---|---|
| `cast.ts` | kişiler; **mankeni sil, yenilerini çiz** |
| `places/*.ts` | mekân: set, ışık, hava; bir kez kurulur |
| `film/*.ts` | çekimler (`from`, `to`, `play`) |
| `takes/*.ts` | zor hareketlerin denemeleri |
| `Main.tsx` | mekânların sırası, altyazı |
| `Root.tsx` | kompozisyonlar: film, `B-<mekân>` (her çekimin ilk, orta, son karesi), `T…` denemeler |
| `music.py` | müzik, efekt, karışım |

## 2. Karakter

Kişi bir veridir (`Member`): `look` (baş, göz, kaş, burun, saç, şapka, bıyık, sakal), `body` (bacak, gövde, kol, genişlik, baş; `shape` ile göbek, göğüs, omuz), kıyafet. Örnek: `shorts/_template/cast.ts`.

- **Kıyafet** açılmış bir silindire boyanır: `Brush` ile `fill, weave, poly, both, line, stitch, button, pocket, lapels, tie, bowtie, collar, fold, creases, hem`. Açı 0 = ön, ±π = sırt; yükseklik 1,28 = boyun, 0 = kalça.
  - Kumaşlar: `twill, herring, canvas, leather, knit, cord, velvet, felt, linen`.
- **El** motorun içindedir: yuvarlak top, `handFront` 0,2. Ayrıca çizilmez.
- **İfadeler:** `E.calm, warm, sly, wink, proud, happy, laugh, shock, scared, scream, hope, money, sad, sob, worry, angry, rage, stern, doubt, sleepy, yawn, whistle, dreamy, sniff`.
- **Hafif pembe:** `over: { flush: flushAt(kare, başla, bitir) }`; `look.flush` rengi verir.
- **Elde eşya:** `props: [{ t: "cane" | "suitcase" | "keys" | "whistle" | "stick" | "dog" | "hammer" | "purse" | "papers", hand: "R" }]`.

## 3. Hareket

Hepsi karenin saf fonksiyonu; `D` = 0,5 m, konumlar (`x`, `z`) metre.

| İşlev | Ne yapar |
|---|---|
| `act(c, t, { m, x, z, g, ex, R, L, fwd, tilt, look })` | yerinde duran, nefes alan kişi. `g` = gövdenin yönü |
| `walk(c, t, { m, from, g, v, start, stop })` | basılı ayakla yürür, kaymadan durur |
| `laughing(c, t, { …, how })` | gülme krizi: `belly`, `knee`, `point`, `free` (sessiz) |
| `tr(t, [kare, değer], …)`, `tv` | yumuşak eğri, taşma yok |
| `ramp`, `bump` | 0→1, 0→1→0 |
| `hold(kâğıt, sağEl, solEl, yükseklik)` | düz eşya iki elde |
| `coat(…)`, `hatCard(…)` | askıdan alınıp giyilen palto, tek şapka |
| `horse(…)`, `wagon()` | at ve araba |

El yeri dört yoldan verilir: `{ b: [dışa, kalçadan yukarı, öne] }` gövdenin yanı · `{ m: [x, y, z] }` dünyada metre · `{ w: … }` dünyada D · `{ on: [yükseklik, açı, uzaklık] }` kumaşın üstü.
Dirsek ters dönerse `eR` / `eL` ver. El yetişmiyorsa kişiyi yaklaştır.

## 4. Kamera

- `shot(baş, { az, el, d, fx, fy, fov })`: başı karenin (`fx`, `fy`) noktasına koyar. `d` uzaklık (m).
- `cam(konum, hedef, açı)`, `glide(k, a, b)` iki kamera arası, `knock(c, t, 0.02)` kısa sarsıntı.
- **Başlangıç sayıları:** `fov` 50, `d` 2,2-3,2, `fx` 0,46-0,50, `fy` 0,27-0,42, `near` 0,12.

## 5. Mekân ve ışık

```ts
const w = await openAir(scene, gl, { ...AIR.morning, sea: null });   // AIR.golden, AIR.morning; denizli: sea alanını bırak
lampRoom(scene, [0.76, 1.1, 0.36], [-1.2, 2.1, -2]);                 // sıcak lamba (yeri, mavi pencere)
coldRoom(scene, [0.9, 2.2, -2], [-1.4, 1.1, 0]);                     // soğuk taş oda (küçük pencere, sıcak fener)
```

Bunlar başlangıç noktasıdır; her videonun ışığı kendine göre değişir. `lampRoom` ve `coldRoom` boş bir deneme odasında çizildi: soğuk taş oda iyi, sıcak lamba açık renkli tahtada fazla turuncu. Sıcak odada duvarı koyu ve az doygun seç.

- **Yüzey:** `ashlar` taş, `boards` tahta, `steelPlate` perçinli çelik; `weather(…)` ile ton farkı ve is; `worldUV(geo, boy)` ile uzamayan doku.
- **Parçalar:** `Bag` çok parçayı tek ağa toplar (`b.box, b.cyl, b.bar, b.add`, sonunda `scene.add(b.build())`: **eklemeyi unutma**).
- **Hazırlar:** `gasLamp, sacks, fishBox, bollard, ropeCoil, seaChest, suitcase, bench, framed, sheet, cityMap, tollBooth, carpentry, lampPost, gull, hen`; gemiler `steamer, tug, ferry, tallShip`; şehir `town(rows(…))`; köprü `bridge`.
- **Temas gölgesi:** `const ct = contact(); ct.set(ayaklar); ct.put(x, y, z, en, boy)`. Engebeli yerde `contact(16, (x, z) => yükseklik)`. **Dikkat:** `kit/cards`'ın verdiği `contact` her karede yeniden `set` edilince gölgeleri üst üste biriktirir (videoda koyulaşan mor leke). Hareketli sahnede düzeltilmiş sürümü kopyala: `shorts/colditz/lib/act.ts`, `contact`.
- **Efektler:** `puffs` toz ve kar, `prints` ayak izi, `snowfall` kar, `beam` ışık demeti, `motes` toz zerresi, `plume` duman, `coinRain` para, `berg` buzdağı.

## 6. Kontroller

Depo klasöründen, `SHORT=<klasör>` ile çalışır.

| Komut | Ne bulur |
|---|---|
| `npx tsc --noEmit -p .` | yazım hatası |
| `SHORT=x node kit/cards/tools/film_qc.mjs [film adı]` | **çizmeden:** yetişmeyen el, kenarda kesilen baş ve el, altyazı altında kalan yüz ve el, sıçrayan eklem, kapanan yüz, kayan ayak |
| `SHORT=x node kit/cards/tools/motion_qc.mjs <deneme>` | denemede kayan ayak, sıçrama, titreme, yere batma |
| `node shorts/colditz/tools/faces_qc.mjs <modül> <deneme>` | bir elin veya kolun başkasının yüzüne geldiği kareler |
| `node shorts/colditz/tools/edge_qc.mjs` | dirsek, el ve kanat ucunun yan kenara uzaklığı (`film_qc` yalnız baş ve ele bakar); yeni videoda kare listesini ve sahneyi değiştir |
| `node shorts/colditz/tools/cockpit_qc.mjs` | oturan pilot: gövdeden taşma, minder, kayma, yüz görünüyor mu (örnek araç; `s11` eki son sahnenin yeni çekimlerini ölçer) |
| `SHORT=x node shorts/colditz/tools/film_qc.mjs all [ilk] [son]` | bütün film çizmeden, çekim çekim (1 saniye): `film/main.ts` gerekir, örnek `shorts/colditz/film/main.ts` |
| `shorts/colditz/tools/frames.sh <klasör> 0.6 <kare> …`, sonra `python3 shorts/colditz/tools/labels.py <klasör> <çıktı>` | sahne kareleri; altında sahne, saniye ve cümle yazan sayfalar |
| `DRAFT=1 shorts/colditz/tools/test.sh <ad> <Komp> 0.5 <kare>` | sessiz deneme klibi, dört tarayıcıyla, saniyede 6 karelik sayfalarla |
| `SHORT=x node kit/cards/tools/sheets.mjs <klasör> 0.5 B-yard:0-5 THello:20` | birkaç kompozisyondan tek paketle kare. `JOBS=2`: mekânlarda en çok 2 |
| `SHORT=x node kit/cards/tools/look.mjs <klasör> <Komp> 0.4 0 95 5` | saniyede 6 kare |
| `SHORT=x DRAFT=1 node shorts/violet/tools/clip.mjs <klasör> <Komp> 0.5 <ilk> <son> 60 1` | deneme ya da önizleme parçası |
| `kit/cards/tools/six.sh klip.mp4 sayfa.jpg` | klipten saniyede 6 karelik sayfa |
| `python3 kit/cards/tools/bad.py klip.mp4 …` | beyaz, siyah, birden kararan kareler |

`film_qc` sessizse iş bitmiş değildir: eşya, dirsek, şapka tüyü ve arkadakiler gözle bakılır.

## 7. Ses

`shorts/_template/music.py` küçük ama tam bir örnektir. `kit/cards/tools/sound.py` verir:
- **Çalgılar:** `tuba, banjo, pizz, clar, horn, xylo, strings, piano, drum, snare, block, cym`; `stride` eşlik, `tune` ezgi.
- **Efektler:** `e_stamp, e_knock, e_nail, e_coin, e_coins, e_neigh, e_whistle, e_creak, e_slam, e_horn, e_gull, e_whoosh, e_step, e_pop, e_ting`. **İnsan sesi yok ve eklenmez.**
- **`mix(ses, müzik, FX, çıktı)`** (eski ayar; yeni videoda `mix_under`, bkz. 14): müzik −6 dB, karışım −14 LUFS, tepe sınırı −2,7 dB. Ses dosyasına dokunmaz, düzeyleri yazdırır.

```bash
python3 shorts/x/music.py <ses.mp3> out/x/mix.wav
```

Colditz'in sesi (`shorts/colditz/tools/music.py`) şunları ekler: testere, rüzgâr, tebeşir, bez, kar, ip gerilmesi, tekerlek (`e_saw, e_wind, e_chalk, e_flap, e_snow, e_rope, e_wheels`); sesin içine sessizlik koymak (`gap_voice`, `VOICE_GAP`); yumuşak bitiş (`soft_end`); onaylı karışımın başını örneği örneğine korumak (dördüncü bağımsız değişken: onaylı `mix.wav`).

## 8. Önizleme ve final

**En hızlı önizleme:** `SHORT=x DRAFT=1 node shorts/colditz/tools/film.mjs out/x/pv 0.5 4 [çekim,çekim]` çekim başına bir parça çizer, dört ayrı tarayıcıyla; düzeltilen çekimin parçası silinir ve yalnız o yeniden çizilir. Sonra `kit/cards/tools/preview.sh <mix.wav> <çıktı.mp4> out/x/pv`.

Çizilen parçalara tarayıcı açmadan bakmak ve ölçmek (`shorts/colditz/tools/`, yeni videoda kopyala):

| Komut | Ne gösterir |
|---|---|
| `W=215 sixfilm.sh out/x/pv sayfa.jpg 12 p0424 p0509 …` | parçalardan saniyede 6 kare, altında kare no ve saniye |
| `zoom.sh out/x/pv sayfa.jpg 0.25 0.8 425 552 …` | verilen karelerin yakın planı (yüksekliğin %25'i ile %80'i arası): el, çene, altyazı |
| `python3 qclog.py out/x/pv/qc.log` | çizim sırasında ölçülen kusurlar, çekim çekim, kare aralığıyla |
| `film_qc.mjs all [ilk] [son]` → `STILL` | donuk görünen çekimler; `LIVE=1` her saniyenin hareketini yazar |
| `python3 music.py <ses.mp3> mix.wav music.wav` | özgün müzik, efektler ve ses düzeyi raporu |
| `python3 sound_check.py <ses.mp3> <film.mp4>` | anlatıcının kayması (milisaniye) ve sessizlikte duran altyazılar |

Aynı anda en çok 4 tarayıcı (15 GB bellek). `film.mjs` 4 sırayla çalışırken ayrıca kare çizme.

```bash
# önizleme: parçalar, sonra birleştirme (siyah, donma, sessizlik kontrolü içinde)
SHORT=x DRAFT=1 node shorts/violet/tools/clip.mjs out/x/pv X 0.5 0 2026 60 1
kit/cards/tools/preview.sh out/x/mix.wav out/x/preview.mp4 out/x/pv

# final: YALNIZ kullanıcı önizlemeyi onayladıktan sonra; arka planda, yarıda kalırsa aynı komut sürdürür
SHORT=x kit/cards/tools/final.sh out/x/final 2027 out/x/preview.mp4 2:167-652 3:0-2026    # şerit:ilk-son; ağır mekân önce
kit/cards/tools/watch.sh out/x/final 600                                                  # 600 kare olunca haber verir

# kontrol ve kodlama
python3 shorts/violet/tools/check_frames.py out/x/final/png
python3 kit/cards/tools/compare.py out/x/final/png out/x/preview.mp4                      # 8'in üstüne gözle bak
python3 kit/cards/tools/light_steps.py out/x/final/png out/x/preview.mp4 1.5              # kesme olmayan yerde STEP = eksik ışık: o kareleri sil, final.sh yeniden çizer
shorts/violet/tools/encode.sh out/x/final/png out/x/mix.wav out/x/final.mp4
python3 shorts/violet/tools/check_mp4.py out/x/final.mp4 out/x/preview.mp4 <ses.mp3>
```

Bellek, süre ve bütün ayar sayıları: `docs/DERSLER.md` 7, 8, 12 ve 13. bölümler.

## 9. Colditz'den alınabilecek parçalar

Bitmiş videonun dosyası **değişmez**: parça yeni videonun `lib/` klasörüne kopyalanır, orada değiştirilir. Kişiler (`cast.ts`, `crowd.ts`, `lib/onlookers.ts`) alınmaz, her videoda yenileri çizilir.

| Dosya (`shorts/colditz/`) | Ne işe yarar |
|---|---|
| `lib/roofsnow.ts` | çatıda ve tahta yolda kalın, kenarı yumuşak, gölgesi mavi kar (`roofSnow`, `deckSnow`) |
| `lib/updraft.ts` | yukarı uçan kar ve pervazdan kopan toz (`updraft`, `powder`) |
| `lib/pen.ts`, `lib/planlive.ts`, `takes/tplan.ts` | mavi kâğıtta kendi hareket eden çizim: titremeyen kalem, tek sayıdan yürüyen ip, küvet, uçak (`wayAt`) |
| `lib/guardroom.ts`, `scenes/s1.ts` | kesilip açılmış ev: üst katta iş, alt katta habersiz gardiyanlar |
| `lib/drape.ts` | her karede yeniden hesaplanan kumaş (`cloth`): örtü, çarşaf |
| `lib/glider.ts` | iki kişilik planör, iskelet ve kaplı (`glider`, `gingham`, `timber`) |
| `takes/tfly.ts` | araca oturan kişi: bütün noktalar aracın kendi ölçüsünde (`pilot`, `SEAT`), vince kadar gergin ip |
| `scenes/s11.ts` | uçan bir şeyin titremeyen yolu (`path`) ve yanında uçan kamera |
| `places/flight.ts` | aynı alanın gündüzü ve altın akşamı, güneş ve hale, havadan görünen tepeler |
| `lib/castle.ts`, `lib/land.ts`, `lib/valley.ts` | kayalıkta şato; kar, kaya, ağaç, çim, nehir; pencereden görünen vadi |
| `lib/hangar.ts` | içi dolu hangar, planörler, rüzgâr tulumu, ip çit |
| `lib/weekend.ts` | 2000 yılının hafta sonu kıyafetleri (tişört, kapüşon, polo, polar, bluz, tüvit) |
| `places/meadow.ts` | kemerli kapının dışında gerçek yol, çit, çiçekli ağaçlar (yalnız görünen dilim) |
| `Main.tsx`, `SoftEnd` | videonun altın ışıkta eriyerek bitmesi |
| `film/main.ts` | bütün çekimlerin tek listesi: `film_qc` bütün filmi bununla ölçer |

## 10. Yamaguchi'den alınabilecek parçalar

Aynı kural: dosya **değişmez**, yeni videonun `lib/` klasörüne kopyalanır. Kişiler (`cast.ts`) alınmaz.

| Dosya (`shorts/yamaguchi/`) | Ne işe yarar |
|---|---|
| `lib/arms.ts`, `tools/arms_qc.mjs [sheet] [places] [legs] [walk]` | herkesin kolu, eli, oturan bacağı; çizmeden ölçer |
| `tools/film_qc.mjs [çekim …] [v]` | bütün film çizmeden: altyazı elde ya da yüzde mi, kenar, zemin, kol, sıçrama |
| `tools/lens_qc.mjs` | kameranın hızı: `STILL` donuk, `FAST` hızlı, `JUMP` sıçrama |
| `tools/film.mjs <klasör> <ölçek> <şerit> [çekim,çekim]` | önizleme parçaları; 16 GB bellekte bu videoda en çok 3 şerit |
| `scenes/kit.ts` (`lift`, `aimed`) | pozu değiştirmeden kameranın bakışını biraz çevirir (altyazı yüzden, elden uzaklaşır) |
| `lib/whitelight.ts` | tek, yumuşak beyaz ışık (`whiteLight`, `swell`) |
| `lib/smoke.ts` (`fireSmoke`) | yerden geniş başlayan yangın dumanı |
| `lib/clouds.ts` (`cloudSea`) | uçağın altında bulut denizi |
| `lib/plane.ts`, `lib/bomb.ts`, `lib/train.ts` | dört pervaneli uçak ve paraşütler, işaretsiz bomba, tekerlekleri ve kolları gerçekten dönen buharlı tren |
| `lib/japan.ts`, `lib/bay.ts`, `places/nagasaki.ts` | 1945 Japon evleri, çitler, direkler; aynı limanın 1945'i ve 2000'leri |
| `lib/rubble.ts`, `lib/bits.ts` | yıkık şehir ve yıkık ev: kiremit, sıva, tahta, toz |
| `places/carriage.ts`, `places/office.ts`, `places/tunnel.ts`, `places/home.ts` | trenin içi, çizim ofisi, tünel, sağlam ve yıkık ev |
| `lib/chars.ts` (`hemClip`, `tightHem`, `SHADE`) | paça gömleğin ucundan başlar, oturanın eteği belde kalır, el gölge verir |

## 11. Karakter tarzı ve motoru (Yamaguchi tarzı, Hodges kadrosu)
`.claude/skills/karakter-tarzi/SKILL.md`: adımlar, ayar değerleri, yasaklar; `kod/` çalışan kopya. Kaynağı `shorts/hodges/`. Kişiler yeniden kullanılmaz, yalnız motor.

## 12. 1950'ler Amerika'sı (Hodges, `shorts/hodges/`)
`lib/fifties.ts` (`kit50`, `radio`, `couch`, `quilt`, `car`, `helicopter`, `meteorite`), `lib/home.ts` (`home`: ahşap ya da tuğla ev, çatıda delik, açık kapı), `lib/mule.ts`, `lib/wagon.ts`; örnek kullanım `places/inside.ts` ve `places/outside.ts`. Kopyala, bitmiş videoda değiştirme.
`lib/sleeper.ts` (`sleeper`, `cover`: kanepede tam vücut yatan kişi, `up` 0→1 ile doğal doğrulup oturur, yorgan her karede bedene yeniden serilir), `places/tests.ts` (`roofEvent`, `roomEvent`, `muleEvent`: olay saati `e(F)` ile ağır çekim), `scenes/film.ts` (her mekân `xOf(film)`), `radio(..., broken)`.
`lib/pilot.ts` (`pilot(heli, f, cam)`: cam kabinde oturan pilot, araçla birlikte eğilir ve hareket eder; `walkers` içine verilir), ölçüm: `node shorts/hodges/tools/pilot_qc.mjs`. Kulaklık: şapkada `phones`.
Önizleme: `SHORT=hodges DRAFT=1 node shorts/hodges/tools/film.mjs out/p1 0.5 3`, sonra `kit/cards/tools/preview.sh`.

## 13. Morgan'dan alınabilecek parçalar (`shorts/morgan/`, düz kart kişiler)
Kopyala, bitmiş videoda değiştirme. Remotion kullanmaz: three.js doğrudan tarayıcıda çizer.
- `lib/puppet.ts`, `pen.ts`, `card3d.ts`: kâğıt kişi çizimi, yüz ifadeleri (`E`), duruş (`Pose`). `lib/actor.ts`: `Actor` (kişiyi 3D yere koyar, kameraya döndürür, gölge), `pose(anahtarlar, f)`, `inBed` (yatakta yarı uzanan kişi).
- `lib/places.ts`: yol, kamyon kabini, hastane odası, park, bayi, sokak. `lib/vehicles.ts`, `lib/devices.ts` (monitör, şok cihazı, serum, solunum cihazı).
- `film.ts`: bütün film; her plan bir satır, kesmeler `words_en.json` sayılarından.
- Ölç: `bash shorts/morgan/tools/lanes.sh qc` (30 saniye, bütün planlar) · kare: `lanes.sh stills`, sonra `film_sheet.py` · önizleme: `lanes.sh 0.5`, `music.py`, `captions.mjs out/m/cap 540`, `preview.py`.
- Final: `tools/final.sh` (2160x3840 PNG, Lanczos; durursa kaldığı yerden sürer) → `captions.mjs out/m/cap1080 1080` → `compose.py` → `shorts/violet/tools/encode.sh out/m/final_c out/m/mix.wav out/m/morgan_final.mp4`.

## 14. Lustig'den alınabilecek parçalar (`shorts/lustig/`)
Kopyala, bitmiş videoda değiştirme. Dosya dosya tam liste: `docs/DERSLER.md`, bölüm 22.7.
- **Ses:** `music.py`: `loop_room` (müzik başa kesintisiz döner), `mix_under` (konuşurken müzik 20 dB aşağıda, aralarda hafifçe yukarı, her sahnede aynı uzaklık, sese filtre yok, -14 LUFS). Kullanım: `python3 shorts/lustig/music.py <ses.mp3> <mix.wav>`.
- **Kamera:** `lib/shots.ts`: `near` (baştan sona yüz planı), `lens` (iki kamera arası), `go` (kesmede hiç durmayan yumuşak hız).
- **Yerler:** `places/rooms.ts`: salon (loş ya da aydınlık), hurdacının ofisi (kitaplık dolu), kapanan çift kapı, Capone'un odası, hücre ve inen parmaklık, belge, duvardaki resim. `places/outside.ts`: Eyfel terası, kafe, telefon odası, gemi güvertesi. `places/paris.ts`, `lib/tag.ts`: Paris, asılı fiyat etiketi ve x2 damgası.
- **Döngü:** `Main.tsx` içindeki `Loop`; `public/ph/lustig_first.png` git'te yok. Yeniden çiz: `SHORT=lustig JOBS=1 node kit/cards/tools/sheets.mjs <klasör> 2 Lustig:0`, çıkan resmi bu adla kopyala.
- **Kontrol sayfaları:** `tools/shots.sh` (her planın ilk, orta, son karesi), `tools/strip.sh` (çizilmiş parçalardan kare şeridi).
- **Final:** `SHORT=lustig kit/cards/tools/final.sh out/lustig/final 1726 <onaylı taslak.mp4> 3:0-1725`; mekân değişince ara sıra "Context Lost" yazar, parça kendiliğinden yeniden çizilir.

## 15. Backrooms'tan alınabilecek parçalar (`shorts/backrooms/`)
- `cast.ts`: `GENIUS`, serinin ana karakteri (değiştirilmez); `lib/space.ts`: metre olarak hesaplanan koşu (`runAt`) ve eklemler; ayak kaymaz.
- `hall.ts`: sarı koridor, tek tek sönen lambalar; `room.ts`: yatak odası, su gibi dalgalanan duvar (`Ripple`).
- `tools/draft.sh [plan …]`: düşük çözünürlüklü deneme; `tools/final.sh`: 4K çizim ve sessiz MP4. Tek planı hızlı çizmek için parçalar yan yana: `PART=0-29 node shorts/backrooms/tools/clip.mjs shorts/backrooms/film.ts out/bk/final final 03_lean`.

## 16. Juliane'den alınabilecek parçalar (`shorts/juliane/`)
Kopyala, bitmiş videoda değiştirme. Dersler ve ayarlar: `docs/DERSLER.md`, bölüm 24. Karakterler (`cast.ts`) tekrar kullanılmaz.
- **Orman ve su:** `lib/jungle.ts` (yağmur ormanı; `fore()` alt kenara yaprak koyar, `free` bitkiyi gövdeden uzak tutar), `lib/water.ts` (orman yansımalı dere, kıyıda saydam), `lib/caiman.ts`, `lib/riverbits.ts` (kâğıt gemi, defter, sopa, bidon ve ince akış, tekne, kulübe, fener), `lib/candy.ts`, `lib/lights92.ts` (tek tek sönen fenerler).
- **Uçak ve fırtına:** `lib/electra.ts` (1971 uçağı), `lib/cabin.ts` (Noel süslü kabin), `lib/airfield.ts`, `lib/storm.ts` (bulut, yıldırım, yağmur, kıvılcım), `lib/wreck.ts` (kopan kabin ve kuyruk), `lib/world.ts` (yukarıdan Amazon), `lib/seats.ts`.
- **Kişi:** `lib/hair3.ts` (`plume`: yukarı uçan saç, `sway`: yumuşak savrulma), `lap` (oturan etek), `skirtY` (diz etekte kalır), `body.elbow`, `Expr.scared`, `lib/climb.ts` (merdiven çıkma).
- **Canlı sahne, donmuş kare:** `places/live.ts` ile `memoryOf`, `wadeOf` …: aynı yer hem onaylı kare hem hareketli plan.
- **Müziksiz ses:** `python3 shorts/juliane/sound.py <ses.mp3> <klasör>` → `mix.wav`, `fx.wav`; her saniye için efektin konuşmaya uzaklığını yazar.
- **Araçlar:** `tools/film.mjs <klasör> <ölçek> [tarayıcı] [planlar]` (eksik parçaları çizer; parça silinirse yalnız o yeniden çizilir), `tools/pick.mjs` (hızlı seçme kareler), `tools/look6.sh <parça klasörü> <resim> <ilk> <son> [adım] [genişlik] [sütun]` (kontrol sayfası), `tools/some.sh <klasör> <ölçek> <Comp …>` (onaylı kareleri yeniden çizip karşılaştırmak için), `tools/seq.mjs` + `tools/toclip.sh` (sessiz hareket denemesi), `tools/arms_qc.mjs`.
- **Birleştirme ve final:** `kit/cards/tools/preview.sh <mix.wav> <video.mp4> <parça klasörü>`; `SHORT=juliane kit/cards/tools/final.sh <klasör> 1784 <onaylı önizleme.mp4> 3:0-1783` (3 tarayıcı, yaklaşık 6 GB bellek).
