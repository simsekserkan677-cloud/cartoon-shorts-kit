# PLAN · "The Man Who Survived Two Bombs" (Tsutomu Yamaguchi)

**Before anything else: read `docs/DERSLER.md` from start to end, then `CLAUDE.md`, then `docs/ARACLAR.md`.** Every new instruction of the user goes into this file straight away.

## 1. The user's order (25 December 2026, word for word)
YENİ VIDEO: İki atom bombasından kurtulan adam (Tsutomu Yamaguchi). Ses dosyası ekte (Liam, 64,8 sn).

ÖNCE: main dalı güncel mi ve son videonun (Hapisteki Uçak) dersleri main'de mi kontrol et. Değilse bulup main'e birleştir. Sonra CLAUDE.md, docs/DERSLER.md ve araç notlarını baştan sona oku. Eski videoları bozma.

TARZ: Öncekilerle aynı: 3D dünya + düz kart karakterler, kelime kelime altyazı, dikey Short.

ANLATIM (sesle birebir aynı, altyazı bundan): → `script.txt`

BU VİDEOYA ÖZEL:
- Gerçek ve acı bir olay: saygılı, duygulu ve gerilimli olsun. Komik sahne, alay, abartılı yüz yok.
- Yara, kan, ceset, acı çeken insan gösterme. Yanıklar sadece temiz sargı, is ve yıpranmış kıyafetle anlaşılsın.
- Yıkık şehirde sadece duman, yıkıntı ve boş sokak; patlama bulutu sadece uzaktan.
- Japon karakterler doğal ve saygılı çizilsin, karikatür olmasın.
- Bayrak, askeri işaret, şirket adı, logo yok.
- Beyaz ışık tek ve yumuşak parlama olsun, yanıp sönme yok.
- 1945 Japonya'sına uymayan modern eşya olmasın.

UÇAK (gerçekçi olsun):
- 1945'in dört pervaneli büyük bombardıman uçağı (B-29) gibi: uzun gövde, uzun ince kanatlar, camlı yuvarlak burun, tek büyük kuyruk. Oranları doğru olsun, oyuncak gibi durmasın.
- Parlak gümüş metal: panel çizgileri, perçinler, camlar, motorlar, güneş yansıması. Üstünde işaret, yazı, isim olmasın.
- Dört pervane de dönsün. Uçak burnu önde, düz ve ağır uçsun; titremesin, yan kaymasın, bulutların içinden doğal geçsin.
- Yerden bakınca çok yüksekte ve küçük; ayrıca havada bir yakın plan olsun, detayları görünsün.
- İki küçük paraşüt uçaktan ayrı, uzakta ve yavaşça süzülsün, ipleri düzgün olsun.

HATA KONTROLÜ: Her planın baş, orta ve son karesine yakından bak. Hataları saniyesiyle yaz, düzelt, yakın plan önce/sonra göster. Bana göstermeden önce her görseli kontrol et, düzelt, bir kez daha kontrol et; ancak temizse göster. Emin olmadığın şeyi tahmin etme, bana sor.
ELLER: Yuvarlak; parmak ve parmak çizgisi kesinlikle yok. Eller üst üste binmesin, kesilmesin, eşya ele otursun.
KARAKTERLER: Hepsi yeni ve detaylı; eski videolardakileri kullanma. Tsutomu dışındaki herkes ona ve birbirine benzemesin: yüz şekli, saç, yaş, boy, kilo ve kıyafet farklı olsun. Saç, şapka ve sakal doğal otursun, pozlar farklı olsun. Sadece ifade yapsınlar, ses çıkarmasınlar; tek ses anlatıcı Liam.
SAHNELER: Boş an yok, bol detay. İlk 25 saniye çok dikkat çekici olsun. Kamera hareketli ama hızlı değil. İç içe geçme yok, altyazı yüzü kapatmasın. Gerçek foto, şarkı, film sahnesi yok. Onaylanan şey bozulmasın.
KALİTE: Çok yüksek olsun, önceki videolardan düşük olmasın, mümkünse daha iyi olsun.
FİNAL: 2160x3840 çiz, lanczos ile 1080x1920'ye indir, 30 fps, H.264 High, CRF 14, preset slow, yuv420p, bt709, AAC 320 kbps. Sonunda commit + push + main'e birleştir.

SIRA (her adımda dur, görselleri göster, onayımı bekle):
1) Karakterler 2) Mekânlar, uçak ve eşyalar 3) Zor hareket testleri (uçağın uçuşu, havada savrulma, beyaz ışık, tren) 4) Sahne kareleri 5) Sesli önizleme (540x960) 6) Final

ŞİMDİ SADECE 1. ADIM. Karakterler:
- Tsutomu, 29 yaşında: işe giderken, sade gömlek, pantolon, çanta
- Aynı Tsutomu: patlamadan sonra, isli ve yıpranmış kıyafet
- Aynı Tsutomu: ofiste, başı ve kolu temiz sargılı
- Aynı Tsutomu 93 yaşında: beyaz saçlı, sakin ve umutlu
- Patron: daha yaşlı, yuvarlak gözlüklü; şüpheci ve şaşkın ifade
- Karısı ve kucağında bebeği: endişeli ve mutlu ifade
- 3 ofis çalışanı ve 3 tren yolcusu: hepsi farklı
Tsutomu'nun dört hâli tıpatıp aynı adam olsun: aynı yüz şekli, göz, kaş, burun, ağız, kulak, ten rengi ve vücut oranı. Tek yüz çizimi yap, dördünde de onu kullan. Sadece kıyafet, is, sargı ve yaşlı hâlinde saç rengi ile kırışıklık değişsin. Dördünü yan yana göster.
Her karakteri büyük ve net göster, yüz ve el yakın planı da ekle. Sonra dur, onayımı bekle.

## 2. State of the work
- **Step 1, characters: APPROVED on 25 December 2026 ("Karakterlerin hepsi onaylandı, çok güzel olmuş"). FROZEN: `cast.ts`, `lib/` (characters, clothes, hair, faces, hand things) and `places/cast.ts` are not changed any more.** The last corrected versions (commit 7830f08) are the ones to use.
- **Step 2, places, plane, things: in work.**
- Main was up to date before the start: the lessons of the Colditz short were already in it, nothing had to be merged.

## 3. Step 1 in the code
- `cast.ts`: one `FACE` and one `BODY` for all four Tsutomus (Tsutomu, Soot, Office, Ninety); only clothes, soot, bandage, hair colour and wrinkles differ. Never change a face value for one of them alone.
- Boss, Wife with Baby, office: Clerk, Keeper, Draftsman; train: Grandma, Farmer, Schoolboy. What each one holds: `places/cast.ts` (`own`).
- Drawing engine of this short: `lib/` (own copies). Clothes: `lib/wardrobe.ts`, things in the hands: `lib/props.ts`.
- Sheets: `SHORT=yamaguchi node kit/cards/tools/sheets.mjs <out> 1.25 Body:0-11 Faces:0-11 Four:0` and `… 1 Line:0-1 FourFaces:1-4 Portrait:0-11 Hands:0-23`, then `python3 shorts/yamaguchi/tools/cast_sheet.py <out> <pages>`.

## 4. Decisions of step 1 (told to the user)
- Warm natural skin instead of white heads: white bandages and soot must be seen on it.
- Soot is dry grey smears, never red, brown or blue (it must not look like a wound or a bruise).
- Clothes of 1945 without any sign, letter or badge. The sash has a plain flat band: a bow looked like a cross.

## 5. Faults found in step 1, for docs/DERSLER.md at the end
- A lock of hair that starts or ends behind the edge of the head folds over itself or falls over the far eye: `lockPath` cuts it at the edge (`LIMB`).
- Grey temples as separate locks look like a wig: paint grey strokes over the same hair, thinner towards the top.
- A hand beside the hip sinks into belt or coat when the body turns: put it at least 0.38 D in front of the hip line.
- When a bent elbow points at the lens the forearm covers the ring of the hand: `handFront: 0.4`.
- Short sleeves on a sharply bent arm cut into the shirt: `armFront: 0.09`.
- A change found by text search hit the wrong value (the shorts instead of the sleeve): compare the new picture with the old one after every edit.

## 6. The user's order for step 2 (25 December 2026, word for word)
Karakterlerin hepsi onaylandı, çok güzel olmuş. En son düzeltilmiş hâllerini kullan, artık karakterlere dokunma.

ŞİMDİ SADECE 2. ADIM: Mekânlar, uçak ve eşyalar.

MEKÂNLAR (1945 Japonya'sı, detaylı, boş köşe yok):
1) Hiroşima, sabah: işe giden yol, kenarında hendek ve tarla, uzakta şehir, açık yaz gökyüzü
2) Patlamadan sonra aynı tarla: tozlu, karanlık hava, uzakta duman
3) Yıkılmış şehir: yıkıntılar, duman, boş sokaklar. Ceset, kan, acı çeken insan yok
4) Tren istasyonu ve buharlı tren, trenin içi: ahşap koltuklar, pencereler
5) Nagazaki: tepeler, liman, evler
6) Ofis: çizim masaları, gemi çizimleri, cetveller, dosyalar, büyük pencereler (şirket adı ve logo yok)
7) Tsutomu'nun evi: önce sağlam, sonra bir kısmı yıkılmış
8) Tünel: taş duvar, loş ışık, güvenli his
9) Final (2000'li yıllar): 93 yaşındaki Tsutomu için sakin, umutlu, güneşli bir yer; yeşil Nagazaki manzarası

UÇAK: 1945'in dört pervaneli büyük bombardıman uçağı (B-29) gibi, gerçekçi, parlak gümüş metal, panel çizgileri, perçinler, camlı burun. İşaret, yazı, bayrak yok. Önden, yandan, alttan ve yakın plan göster. Yerden bakınca gökyüzünde nasıl göründüğünü ve iki küçük paraşütü de göster.

EŞYALAR: Tsutomu'nun çantası, ofis eşyaları, yanık merhemi, trendeki eşyalar.

KURALLAR:
- Oyuncak gibi durmasın: gerçekçi malzeme, ışık ve gölge.
- Mekânlar birbirinden renk ve ışıkla ayrılsın. Okunur tabela yazısı, logo, bayrak olmasın. Final hariç modern eşya olmasın.
- Her mekâna onaylı karakterlerden uygun olanı koy: boyu kapıya, masaya, trene uysun; ayağı yere bassın, hiçbir şeyin içine girmesin.
- Hepsi dikey video kadrajına uysun, altyazı için yer kalsın.
- Göstermeden önce her görseli yakından kontrol et, düzelt, bir daha kontrol et. Düzelttiğin hataları yakın plan önce/sonra göster.
- Bana sadece SON hâlleri ve önce/sonra görselini gönder, ara denemeleri gönderme.

Sonra dur, onayımı bekle.

## 7. Kullanıcının ara notu (25 Aralık 2026, 2. adım sürerken), kelimesi kelimesine
"İki şeyi kontrol et ve düzelt:
1) KOLLAR: Patlamadan sonraki Tsutomu'nun bir karesinde kolu gövdesinin içine giriyordu ve iki eli üst üste biniyordu. Bütün mekânlarda ve bütün karakterlerde kontrol et: kollar gövdenin içine girmesin, eller üst üste binmesin, iki kol da görünsün ve doğal dursun. Aynı hata hareket ederken de olmasın.
2) GÖKYÜZÜ: Patlama sonrası duman hortuma benzemesin, yerden geniş başlayıp yukarı doğru yayılan doğal duman olsun. Bulutların alt kenarı yırtık kâğıt gibi keskin durmasın, ufka doğru yumuşakça dağılsın.
Başka hiçbir şeyi değiştirme. Yakın plan önce/sonra göster, sonra dur, onayımı bekle."

### 7a. What was done for this note (waiting for the user's approval)
- **Arms:** cause = a negative "out" value of the left hand. `lib/arms.ts` + `tools/arms_qc.mjs sheet|places|walk` measure everybody without drawing (720 + 360 + 2700 poses, 0 faults; a control pose with the old fault is always found). Changed poses only: sooty Tsutomu, boss, wife, clerk with the abacus, old woman, schoolboy; hanging hands and the walk of everybody. The drawings of the characters are untouched. Every new place goes into `VIEWS` (`places/looks.ts`).
- **A number alone is not enough:** the boss's hand behind his belly from the side and the wife's hand off the cloth were only seen by eye.
- **Sky:** `lib/smoke.ts` (`fireSmoke`): wide on the ground, rises, spreads, melts into the haze. The pale hills before the dark sky were the "torn paper" edge: not drawn after the blast.
- **Left as it is, to be fixed with the user's leave:** ruined city, soot marks stick out over the top of one wall (views 0 and 2).
- `DevSoot`, `DevWalk` (`places/dev_walk.ts`): test compositions for walking, not part of the film.
- Places 4-9, the plane and the things wait until the user has answered. `lib/train.ts` is written, not yet drawn.

## 8. The user's answer (25 December 2026), word for word: it wins now
"Kolları ve gökyüzünü onaylıyorum, çok güzel olmuş. Yıkılmış şehirdeki duvardan taşan is lekesini de düzelt.
Sonra 2. adımın kalanını DURMADAN bitir: tren istasyonu ve trenin içi, Nagazaki, ofis, ev (sağlam ve yıkılmış hâli), tünel, final mekânı, uçak ve paraşütler, eşyalar.
- Biten üç mekânı (sabah tarlası, patlama sonrası tarla, yıkılmış şehir) bozma. Karakterlere dokunma.
- Her yeni mekânda kolları, elleri, ayakların yere basmasını ve iç içe geçmeyi kontrol et, hatayı kendin düzelt.
- Uçak gerçekçi olsun, oyuncak gibi durmasın.
- Her mekânda ayrı ayrı onay bekleme. Hepsi bitince sadece son hâllerini ve önce/sonra görselini tek seferde göster, sonra dur, onayımı bekle."
- FROZEN from now on: arms, sky, P1, P2, P3 (except the soot marks over the wall tops), all characters.

### 8b. Order that came in during the work (25 December 2026), word for word
> Uçağı, paraşütleri ve bulutları onaylıyorum, çok güzel olmuş. Onlara dokunma.
>
> EK: BOMBAYI DA YAP (sadece dış görünüş)
> - 1945'te Hiroşima'ya atılan bombanın dıştan görünüşü gibi gerçekçi olsun: uzun, kalın, koyu gri-yeşil metal gövde, yuvarlak burun, arkada kutu şeklinde kuyruk kanatları. Mat metal, hafif çizikler, kaynak ve perçin izleri, doğal ışık ve gölge.
> - Üstünde yazı, bayrak, işaret, resim olmasın.
> - Bombada paraşüt YOK. İki paraşüt ayrı, onlar ölçüm aletlerini taşıyor.
> - Sahne: "Then the whole sky turns white" cümlesinden hemen önce, en fazla 1-2 saniye. Bomba bulutların arasından burnu aşağı, sessiz ve ağır düşsün, kamera yavaşça takip etsin. Sonra yumuşak beyaz ışık.
> - Saygılı ve gerilimli olsun, havalı ya da eğlenceli değil. Patlamanın insanlara etkisini gösterme.
> - Yandan, önden ve düşerken göster. Oyuncak gibi durmasın, hataları düzelt.
>
> Onaylanan hiçbir şeyi bozma. Sonra dur, onayımı bekle.

- FROZEN from here on: `lib/plane.ts`, `lib/clouds.ts`, `places/air.ts` (plane, parachutes, clouds). The bomb gets its own files: `lib/bomb.ts`, `places/fall.ts`.
- The bomb is a short, silent, earnest picture of 1-2 s right before "Then the whole sky turns white!"; no cool angle, no speed lines, no effect on people.

## 8c. Kullanıcının notu (25 Aralık 2026, 2. adım sürerken): önceki her şeyin önüne geçer
> Bombayı, uçağı, treni, istasyonu, sağlam evi ve tüneli beğendim. Aşağıdakiler dışında onlara dokunma.
>
> DÜZELT:
> 1) Yıkılmış ev, gökyüzü: Duman bulutları havada uçan kayalara benziyor. Kaldır, yerine patlama sonrası tarladaki onayladığım yumuşak, doğal duman ve gri gökyüzünü kullan.
> 2) Yıkılmış ev, yıkıntı: Büyük, köşeli, düz taşlar oyuncak gibi duruyor. Daha küçük ve farklı boyda; kırık kiremit, tahta, sıva ve toz karışımı gerçekçi yıkıntı yap.
> 3) Tünel, 3. kare: Annenin ayakları havada. Ya yere bassın ya da bankta düzgün otursun, gölgesi ayağının altında olsun.
> 4) Ofis: Örgülü kızın karesinde sol altta yeşil boşluk var ve bir ayağı kayboluyor. Ahşap zemini duvara kadar tamamla, iki ayağı da yere bassın.
> 5) Nagazaki: Anneyle bebeğin karesinde sol alt köşedeki yeşil boşluğu taş zeminle kapat.
>
> Bütün mekânlarda kontrol et: kamera hareket edince boşluk görünmesin, kimse havada durmasın, kollar gövdeye girmesin.
>
> Kalan mekânlar bitmediyse (trenin içi, final) onları da tamamla. Sonra son hâlleri ve önce/sonra görselini göster, dur, onayımı bekle.

FROZEN from here on, as the user saw them (pictures `bo2`, `st4`, `ho1`, `tu1`): bomb, plane, train, station, whole house, tunnel. Only the named faults, holes, floating feet and cut hands may be corrected there.

### 8d. What was done for 8c (state of step 2, waiting for approval)
- **Broken house** (`places/home.ts`, `after`): sky, light and smoke of the approved field after the blast (`DUST`, `SITE_D`, `fieldSmoke`); no trees as balls, no big stones, no garden slabs. Rubble = `lib/bits.ts`: tiles whole and broken, clay, plaster, boards, laths, paper, thousands of crumbs, dust on everything. The table lies on its front edge (two legs broken).
- **Tunnel, view 3**: low platform instead of the bench, soles 1.7 cm over the ground, one shadow under each foot (`view.ts`: who sits has the shadow under the feet, not under the hips).
- **Office**: floor to the wall, no land above the floor (`bay.ts`: land near the lens stays 2 m under it). **Nagasaki**: paving 14 m deep.
- **Train inside** (`places/carriage.ts`): seats 0.25 m high, so all soles stand on the floor; a small box under the short legs of the grandmother.
- **Finale** (`places/final.ts`, P9): garden with rail above the green Nagasaki of the 2000s: cable-stayed bridge, white ferries, yachts, flats with balconies, hydrangeas, slim lamp.
- **Things** (`places/still.ts`): bag, desk, ointment, luggage.
- Checks: `arms_qc.mjs places` (also prints how high the soles of seated people are); compositions `P…m` = every view with the camera moved left/right, to find gaps.
- Seat height for soles on the floor: `(0.034 + 0.647 · leg − 0.16 − 0.07 · torso) / 2` m → hero 0.245, wife 0.225, farmer 0.25, grandmother 0.15.

## 8e. Kullanıcının notu (25 Aralık 2026, 2. adım sürerken), kelimesi kelimesine
"Tüneldeki oturuş güzel olmuş. Tek hata: annenin sağdaki bacağı bankın ve minderin içine giriyor. İki bacağı da bankın ÖNÜNDEN aşağı insin, dizleri bankın kenarında dursun, ayakları yere bassın. Başka hiçbir şeyi değiştirme. Oturan bütün karakterlerde de (trenin içi dahil) bacakların koltuğa veya banka girmediğini kontrol et."

### 8f. What was done for 8e and found on the way (state of step 2, waiting for approval)
- **Wife on the low platform** (`places/tunnel.ts`, view 2): turned and moved forward; both legs come down in front of the edge, soles on the ground with a shadow under each. New test `arms_qc.mjs legs`: thighs and shins of all 7 seated people against the box of their seat, 0 mm inside.
- **Train**: the grandmother sits further forward (her shin was 11 mm in the seat). The farmer sits as `FARMER_SEATED` (same man, the skirt of his smock is short at the hips): his thighs came through the cloth before. He sits nearer to the aisle, both hands seen.
- **Office**: the outer piers end at the window openings; there was a gap of 21 cm beside the frame that was only visible at full size.
- **Whole house**: step stone level with the soles; the hole in the wall beside the picture niche closed; nothing else.
- **Rubble**: dust and grain on every piece (`coat`). **Finale**: hydrangea heads made of small four-petal flowers.
- The table top with its wedges is the one of the whole house the user liked: it stays the same in both houses.
- For step 4: frame the wife in the whole house (view 1) so that her feet are inside; watch the far coach of the station (two faces in one plane 23 m away); the clerk's left forearm lies behind the abacus.

## 8g. Kullanıcının notu (2. adım sürerken, 8e'den sonra), kelimesi kelimesine: önceki her şeyin önüne geçer
"Annenin bacakları düzelmiş, güzel. Şimdi sadece BEBEĞİ düzelt: kafası çok büyük, vücudu görünmüyor.

- Bebeğin kafasını küçült: annesinin kafasının yaklaşık yarısı kadar olsun.
- Battaniyeye sarılı vücudu görünsün. Altı sivri külah gibi bitmesin.
- Bebek annesinin kucağında düzgün dursun.

Bu bebeği annesinin olduğu bütün sahnelerde kullan. Başka hiçbir şeyi değiştirme. Önce/sonra göster, sonra dur, onayımı bekle."

The wife's legs in the tunnel are APPROVED: frozen. Only the baby may change; the wife's face, hair, clothes and legs stay as they are.

**Done (25 December 2026):** the baby's head is 0.47 of the mother's (k 0.56 → 0.34), a swaddled body with a full round foot end, two flaps, a soft band with a knot; it lies across her front, the head at her left arm, one hand under the foot end, one under the back. Same in every place and on the sheet. `arms_qc` places 1320, sheet 720, legs 7: 0 faults.

## 8h. Step 2 APPROVED, step 3 ordered (user, 25 December 2026, word for word)
"2. adım onaylandı: bütün mekânlar, uçak, bomba, eşyalar ve yeni bebek çok güzel. Artık onlara dokunma.

ŞİMDİ SADECE 3. ADIM: Zor hareket testleri. Her biri 3-5 saniyelik kısa, sessiz video olsun:
1) Uçak bulutların üstünde uçuyor, dört pervane dönüyor
2) Bomba bulutların arasından düşüyor, sonra tek ve yumuşak beyaz ışık (yanıp sönme yok)
3) Tsutomu yürüyor, yukarı bakıyor, hendeğe atlıyor
4) Patlama onu kaldırıyor, havada dönüyor, tarlaya düşüyor (acı, kan, yara gösterme)
5) Buharlı tren istasyondan kalkıyor, tekerlekler dönüyor, duman çıkıyor
6) Ofiste patronla konuşurken aynı beyaz ışık odayı dolduruyor
7) Tsutomu koşuyor, karısını ve bebeğini görüyor, sevinçle duruyor

KURALLAR:
- Hareketler akıcı ve doğal olsun; titreme, zıplama, donma olmasın.
- Kollar gövdeye, bacaklar yere veya eşyaya girmesin. Ayaklar yerde kaymasın. Ellerde parmak yok.
- Tren ve uçak doğru yöne gitsin. Kamera hareket edince boşluk görünmesin.
- Karakterler sadece ifade yapsın, ses çıkarmasın.
- Her testi kare kare kontrol et, hatayı düzelt, sonra göster.

Sonra dur, onayımı bekle."

**FROZEN from now on:** all places, the plane, the bomb, the things, the people and the baby.

## 8i. Message during step 3 (user, 25 December 2026, word for word) — it wins
> Uçak, bomba, tren, hendeğe atlama ve tünel testlerini onaylıyorum, çok güzel. Onlara dokunma.
>
> Ofis testinde Tsutomu'nun eli patronun defterinin arkasında kayboluyor. İkisini biraz ayır, eller ve defter birbirine değmesin, iki el de görünsün. Başka bir şeyi değiştirme.
>
> 4. test (patlamanın Tsutomu'yu havaya savurması) bitmediyse onu da tamamla. Bana kareleri değil, bütün testlerin VİDEOLARINI gönder. Sonra dur, onayımı bekle.

**FROZEN: `tests/t1.ts, t2.ts, t3.ts, t5.ts, t7.ts`** (as the user saw them; later tries of the camera were taken back).

**Next message (user, 25 December 2026), it wins over the end of the one above:**
> Önceki mesajımdaki "dur, onayımı bekle" kısmı geçersiz, bu mesaj geçerli.

So: finish test 4 and the office, send ALL test videos, and do NOT stop there: go straight on with step 4 (start, middle and end frame of every scene). The general order of section 1 (stop after each step) holds again at the end of step 4.

## 8j. NEWEST ORDER (user, night of 25 December 2026, word for word) — it wins over everything above
> Ben uyuyorum, sabaha kadar onay beklemeden çalış. Sorun çıkarsa kendin en iyi kararı ver.
>
> - Yıkılmış evde duman uçan kayalara, yıkıntı da köşeli oyuncak taşlara benzemesin. Hâlâ öyleyse düzelt. Trenin içi veya final mekânı eksikse tamamla.
>
> 4. ADIM: SAHNELER
> - Liam'ın sesine göre bütün sahneleri kur. Her görüntü o anda söylenen cümleyle eşleşsin.
> - İlk 25 saniye çok dikkat çekici olsun. Boş an, donmuş kare olmasın. Kamera hareketli ama hızlı değil.
> - Beyaz ışık tek ve yumuşak, yanıp sönme yok. Saygılı ve duygulu anlatım.
> - Altyazı kelime kelime, sesle aynı anda; yüzü kapatmasın.
> - Her planın baş, orta ve son karesini kontrol et: kol gövdeye girmesin, ayak havada durmasın, parmak olmasın, boşluk görünmesin. Hataları düzelt.
>
> 5. ADIM: SESLİ ÖNİZLEME (4. adımdan sonra durmadan geç)
> - Bütün videoyu 540x960, sesli ve altyazılı yap. Baştan sona kontrol edip hataları düzelt.
> - Karakterlerden ses çıkmasın, tek ses Liam. Hafif ortam sesleri olabilir, Liam'ı bastırmasın.
>
> FİNALİ YAPMA. Düzenli olarak commit + push et. Önizleme bitince videoyu ve düzelttiğin hataların kısa listesini gönder, sonra dur, onayımı bekle.

So: no final render, no merge into main yet. Commit and push often. At the end send the preview and a short list of the faults corrected, then stop.

## 9. Step 4: what stands where (built 25 December 2026, night)
Every cut comes from a word of `words_en.json` (table `T` in `timing.ts`); one place = one file entry in `Main.tsx`.

| Seconds | Shots | Picture | Words |
|---|---|---|---|
| 0.0-4.5 | a1 a2 a3 | the same man, the same step, the same spot in the picture: ditch field, ruined city, Nagasaki lane | This man survived ... three days |
| 4.5-9.5 | b1 b2 b3 | summer morning, he walks to work, looks up | Hiroshima, 1945 ... He looks up |
| 9.5-15.0 | c1 c2 c3 c4 | the plane small in the sky, close in the air, two parachutes, the bomb and the white light | A plane ... turns white! |
| 15.0-22.4 | d1 e1 e2 e3 | tests 3 and 4 as approved | He dives ... He's burned |
| 22.4-26.9 | g1 g2 g3 | he sits up, he stands, he thinks of home | He can barely hear ... one thing |
| 26.9-32.2 | h1 i1 j1 j2 k1 | wife with the baby at the door; ruined city; station; train | To go home ... Nagasaki |
| 32.2-45.2 | l1 l2 m1 m2 n1 m3 m4 m5 | lane, office, the city seen from far, test 6 | Still covered ... fills the room! |
| 45.2-51.3 | o1 o2 o3 p1 p2 | he ducks under the desk, stands up; the house | He thinks ... is gone |
| 51.3-60.1 | q1 q2 r1 r2 r3 s1 s2 | test 7; wife on the lane, ointment, tunnel; the family | He runs ... their lives |
| 60.1-64.8 | t1 t2 t3 | at ninety-three above the bay, white birds | He lives ... again |

- The approved tests stay as they are. Where a caption would lie on a hand or a face only the lens is turned a little (`lift`, `aimed` in `scenes/kit.ts`); poses and places stay.
- `tools/film_qc.mjs` measures every frame of every shot without drawing: caption over hand or face, edges, right 15 %, ground, arms, jumps.
- Sound: `music.py`, an own quiet score (piano, strings, clarinet, horn) at half the voice, wind, insects, engine, train, gulls, paper. No human sound.

## 10. Step 5: faults found in the preview and corrected (night of 25-26 December 2026)
| Seconds | Fault | Correction |
|---|---|---|
| 4.5-6.6 | small man, much bare road | lens closer |
| 9.5-10.4 | empty blue sky | thin high clouds |
| 11.4-12.7 | caption on the load of the second parachute | picture lifted, parachute higher |
| 14.4-15.4 | the white light did not fill the picture before the cut, the road was suddenly there | one light: grows on "white!", all white for a moment, goes away softly |
| 15.0-16.7 | caption near his face while he lands in the ditch | lens goes down with him |
| 19.6-23.9 | shirt like a bowl under the seated man | hem stays at the waist (`tightHem`) |
| 29.7-30.6 | the train was seen before its word | own shot in front of the station |
| 35.4-37.0, 41.8-45.2 | office talk almost without camera movement | the lens comes round and closer |
| 38.2-39.5, 55.5-56.4 | camera too fast over the ruins and the still life | a third slower; cloth bundles on the empty mat |
| 45.2-49.4, 51.3-54.6 | knee through the shirt while crouching and running | trouser legs start at the hem (`hemClip`) |
| 57.6-58.9 | wife stood on the edge of the boards | beside them, family in the middle |
| 60.1-64.8 | shadow of the hand loose beside the arm; corner of the bench in the picture | an unseen ball at the end of the arm throws the shadow; camera starts further round |

What stays: at 30.3 s two boards of the station roof lie less than 1.5 mm apart (not visible); the elbow of somebody in the office reaches x 0.86-0.90 (no face, not cut).

## 11. Step 5 APPROVED, step 6 ordered (user, 26 December 2026, word for word) — it wins over everything above
> Sesli önizlemeyi onaylıyorum, çok güzel olmuş. ŞİMDİ 6. ADIM: FİNAL.
>
> - Önizlemedeki sahneleri, sırayı, süreleri, sesi ve altyazıyı aynen kullan. Hiçbir şeyi değiştirme.
> - 2160x3840 çiz, lanczos ile 1080x1920'ye indir. 30 fps, H.264 High, CRF 14, preset slow, yuv420p, bt709, AAC 320 kbps.
> - Bitince baştan sona kontrol et: donuk veya siyah kare, takılma, altyazı kayması, ses kopması, iç içe geçme, parmak, boşluk. Hata varsa sadece o sahneyi düzelt.
> - Önizlemeyle finali karşılaştır, bozulan bir şey olmasın.
> - Kodları commit + push et ve main'e birleştir.
> - Final MP4'ü bana gönder; süresini, boyutunu ve düzelttiğin hataları kısaca yaz. Sonra dur.

So: everything is frozen as in the approved preview (`out/yamaguchi/Yamaguchi_onizleme_540x960.mp4`, mix `out/y/mix.wav`). Only the shadow of the hands (section 10, announced to the user) reaches the scenes that were drawn before that correction.

### 11a. State of step 6: DONE (26 December 2026)
- `out/yamaguchi/Yamaguchi_FINAL_1080x1920.mp4` (not in git): 1943 frames, 64.77 s, 1080x1920, 30 fps, H.264 High, CRF 14 slow, yuv420p, bt709, 23.5 Mbit/s, AAC 48 kHz 316 kbit/s, 192.7 MB. Sound = `out/y/mix.wav` of the approved preview.
- Drawing: `final.sh` with 3 lanes everywhere (12 GB of memory), 04:46-08:02. 19 times a browser lost its graphics or a part was drawn again; no broken frame was kept.
- Checks: every frame against the preview (mean difference 1.9 of 255, largest 3.4), light changes only at cuts, voice shift 0.0 ms, 182 words on time, -14.0 LUFS, peak -2.4 dBFS, no gap in the sound. `check_mp4.py` reports the two wanted white moments (f437-455, f1343-1361) and the last bright frame as "empty / frozen": wanted.
- Looked at: first, middle, last frame of every shot at full quality, three pictures a second out of the MP4. No fault, so nothing was drawn anew after the preview.
- What stays (also in the approved preview): f1702-1709 a strand of the wife's hair shines faintly purple while her head turns.

