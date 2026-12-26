# Hodges short · PLAN

**Before anything else: read `docs/DERSLER.md` from start to end, then `CLAUDE.md`, then `docs/ARACLAR.md`.** Every new instruction of the user goes into this file straight away.

## 1. The user's order (word for word)
> YENİ VİDEO: Göktaşı çarpan kadın (Ann Hodges, 1954). Tarz önceki videolarımızla aynı: 3D dünya + düz kart karakterler. ÖNCE docs/DERSLER.md ve CLAUDE.md'yi oku. Bu videoya başladıysan kaldığın yerden devam et, aşağısı en güncel hâli.
> 
> AZ HATA, KENDİ KENDİNİ KONTROL (çok önemli)
> - Başlamadan DERSLER.md'deki eski hatalardan bir kontrol listesi çıkar, aynı hataları tekrarlama.
> - Bana bir şey göstermeden ÖNCE kendin kontrol et: her planın başını, ortasını, sonunu yakın plan incele. Ayrıca hareketli yerlerde ardışık karelere bak.
> - Özellikle ara: parmak/bozuk el, kolun veya eşyanın bedene girmesi, iç içe geçme, havada duran nesne, kesilen baş/kol, altyazının yüzü kapatması, boş kare, sesle uyumsuz görüntü.
> - Hata bulursan ben söylemeden düzelt, sonra tekrar kontrol et. Hata kalmayana kadar tekrarla.
> - Sonunda bana bulduğun hataları saniyesiyle, önce/sonra kareyle kısaca göster.
> - Onayladığım sahne bozulmasın; bir şeyi düzeltince etrafını da tekrar kontrol et.
> 
> GERÇEKÇİLİK
> - Gerçek ahşap, kumaş, metal, taş dokuları, doğal ışık ve gölgeler, derinlik, 1954 Alabama'ya uygun ev, eşya ve kıyafetler.
> - Karakterler gerçekçi oranlarda; yüz, cilt, saç ve kırışıklar detaylı ve gölgeli, çocuk çizgi filmi gibi durmasın.
> - Her karakter açıkça farklı: yüz şekli, yaş, boy, kilo, saç, kıyafet, duruş. Eski videolarınkine benzemesin, kalabalıkta kopya kişi olmasın.
> 
> KURALLAR
> - Ellerde kesinlikle parmak ve çizgi yok, eller yuvarlak, üst üste binmez, kesilmez, eşya düzgün otursun.
> - Karakterler sadece ifade yapar, ses çıkarmaz. Anlatıcı sadece Liam.
> - Kamera hiç boş kalmasın, ilk 25 saniye çok dikkat çekici, kamera hareketli ama aşırı hızlı değil, plan değişimleri sık ve akıcı.
> - Gerçek fotoğraf, şarkı, logo yok. Yaralanma kanlı gösterilmesin, kıyafetler üstünde kalsın.
> - Her adımda dur, onayımı bekle. İyileştirmeleri commit edip main'e birleştir.
> 
> SES (hazır, Liam)
> (ses dosyası kullanıcıda; repoya konmaz)
> Videoyu bu sese göre yap. Ekstra duraklama ekleme, sesi hızlandırma veya yavaşlatma. Linki indiremezsen söyle, dosyayı ben yüklerim.
> 
> SENARYO (değiştirme)
> This woman was hit by a meteorite while sleeping on her couch!
> Alabama, 1954. Suddenly... BOOM! A space rock crashes through Ann Hodges' roof, bounces off her radio, and slams into her hip!
> The room fills with dust. She thinks the chimney fell. Then she sees it. A black rock... from outer space.
> Crowds surround her house. Police take the rock. The Air Force flies in.
> Ann wants it back. But her landlady says: my house, my rock! The fight goes to court.
> Ann finally gets it. But now nobody wants to buy it. She even uses it to hold her door, then gives it to a museum.
> But a farmer nearby? His mules stopped at another piece. He sold it... and bought a house and a car!
> The rock hit her... but the luck hit him.
> 
> BİLGİ: Ann 1954'te 30'lu yaşlarda beyaz bir kadın. Çiftçi Julius McKinney siyahi bir çiftçi, saygılı ve gerçekçi çiz. Göktaşı siyah, greyfurt kadar; çiftçininki daha küçük.
> 
> SIRA: 1) karakterler 2) mekânlar ve eşyalar 3) zor hareket testleri (çatıdan geçen taş, radyodan sekme, toz, katırlar) 4) sahne kareleri 5) sesli önizleme 540x960 6) final (2160x3840 çiz, 1080x1920'ye indir, 30fps, H.264 High, CRF 14, preset slow, yuv420p, bt709, AAC 320k).
> 
> Şimdi 1. ADIM: karakterleri göster ve dur.

### Later messages (26 December 2026)
- Make this character style a skill (`.claude/skills/karakter-tarzi/`), self-contained with working code, zip it as `karakter-tarzi.skill`, commit, push, merge into main. Hands without fingers; new characters in every video, the style stays. **Done.**
- **Work economically:** no needless pictures or long texts, tests at low resolution, draw only the scenes that changed. Quality and final settings stay as they are. Keep approval messages short.

- **Character style rejected (26 December 2026), word for word:** "Karakter tarzı yanlış, onaylamıyorum. Eklediğim görsel ve Yamaguchi videosunun kodu asıl tarzımız: büyük kafa, iri yuvarlak gözler, küçük burun, kısa beden, kalın koyu kontur, sade yumuşak yüz. Gerçekçi oran ve yüz detayı isteğim iptal. Eski videoların karakter koduyla BÜTÜN karakterleri baştan yap. Kıyafet, saç, şapka kalsın; yüzler, boylar birbirinden farklı olsun (subay, avukat, gazeteci, genç karışmasın), eski videodaki kişileri kopyalama, eller parmaksız. Skill ve karakter tarzı dosyasını da doğru tarza göre düzelt, yanlışı sil. Bana eski tarzla yan yana göster, sonra dur ve onayımı bekle."
- "Az kullanım hakkım kaldı, tasarruflu yap: hazır kodu kullan, tek karakter sayfası üret, ara görsel ve uzun açıklama yapma."

- **Step 1 APPROVED (26 December 2026), word for word:** "Tarz çok güzel olmuş, onaylıyorum, değiştirme. Yalnız şu hataları düzelt: 1) Mabel'in önlüğü bir duruşta yırtık gibi, altından sarı elbise çıkıyor. 2) Yargıcın saçı bir duruşta boynuz gibi sivri duruyor. 3) Postacının çantası askıdan kopuk, havada duruyor. 4) Polis şefinin göbeği yandan sivri uçlu görünüyor, yuvarlat. 5) Komşu ve oğlanın kalkan eli yandan bakınca yüzünü kapatıyor. Düzeltmeleri tek görselde kısaca göster, sonra 2. adıma geç (mekânlar ve eşyalar), göster ve dur. Az kullanım hakkım var, tasarruflu yap."
- **Step 2 APPROVED (26 December 2026), word for word:** "Mekânlar çok güzel olmuş, onaylıyorum. Arabaya dokunma, olduğu gibi kalsın. Yalnız şunları düzelt: 1) Ann ilk sahnede kanepede YATIP UYUSUN: gözleri kapalı, başı yastıkta, üstünde yorgan. 2) Çatıdaki ve tavandaki delik çok küçük: ikisini de büyüt, ilk bakışta belli olsun. Kırık tahtalar, sıva ve kiremit parçaları, içi karanlık (tavanda gökyüzü görünsün), içeri toz ve ışık süzülsün. 3) Kapının yanındaki "12" yazısını kaldır. Düzeltmeleri tek görselde göster, sonra 3. adıma geç (hareket testleri) ve dur. Tasarruflu yap."
- **Frozen: all places and both cars.** Only the three things above change.
- **While step 3 was being made (26 December 2026), word for word:** "Delikler ve düşüş çok güzel. Şu 4 hatayı düzelt: 1) Katırların kulakları patlak göz gibi görünüyor: uzun, sivri, başın üstünden yukarı çıkan normal katır kulağı yap, her açıdan kontrol et. 2) Ann uyurken yorganın altında beden şekli (omuz, kalça, bacak) belli olsun. Uyanırken gövdesi havada eğik kart gibi durmasın: kanepede doğal doğrulup otursun. 3) Çarpma anı net olsun, yakın plan ve hafif ağır çekim: taş radyoya çarpıp kırsın, sekip yorganın üstünden Ann'in kalçasına vursun, Ann irkilsin. Kan yok. 4) Taş, deliğin açıldığı noktaya düşsün. Yalnız bu hareketleri tek görselde göster, sonra 4. adıma (sahne kareleri) geç ve dur. Tasarruflu yap, sesin süresi değişmesin."
- **Approved and frozen: the holes and the way things fall.** The film stays 47.04 s = 1411 frames.
- **While step 4 was being made (26 December 2026), word for word:** "Sahneler çok güzel. Onaylananlara dokunmadan yalnız şunları düzelt: 1) ANN'İN VÜCUDU YOK, en önemli hata bu: Ann'in tam vücudu olsun (baş, gövde, iki kol, iki bacak, ayaklar). Uyurken kanepede boylu boyunca yatsın: yorgan üstüne yatay serili olsun, omuz, kalça ve bacak şekli belli olsun, ayak tarafı da görünsün. 2) Ann uyanınca kanepede doğal şekilde otursun: gövdesi ve bacakları görünsün, yorgan kucağında olsun. Yorgan önlük gibi dik durmasın, Ann kanepenin içine girmesin, başı havada eğik durmasın. Ann'in geçtiği tüm karelerde kontrol et. 3) Dışarıdan görünen çatı deliği kuş yuvasına benziyor: kenarları kırık kiremit ve tahtalı, içi karanlık, net bir DELİK olsun. Tüm dış karelerde ve yakın planda. 4) Kapı sahnesi boş: Ann kapının yanında dursun, taş kapıyı açık tutarken belli olsun. Düzelttiğin kareleri tek görselde önce/sonra göster. Kendin de kontrol et, hata kalmadıysa sesli önizlemeyi yap ve dur. Tasarruflu çalış, sesin süresi değişmesin."
- **The scenes (step 4) are approved** except these four; when they are right: preview with sound (540x960), then stop.
- **While the preview was being drawn (26 December 2026), word for word; it is the newest word on waking up:** "Uyuma sahnesi (tam vücut), çatı deliği ve kapı sahnesi güzel, onlara dokunma. Sadece uyanma kısmını düzelt, son söylediğim budur: 1) Taş çarpınca Ann yatış pozunu bozmadan gözlerini açsın, ağzı şaşkın, hafifçe irkilsin. 2) Sonra hareket göstermeden doğrudan yakın plana KES: Ann belden yukarısı, dik oturuyor, etrafı toz. Yavaş yakınlaşan kamera, göz kırpma ve şaşkın bakışla canlı dursun. 3) Havada yatan ya da eğik doğrulma karesi olmasın; bacaklar ve etek gibi duran battaniye görünmesin. Sondaki oturma karesi de aynı yakın plan olsun. Değişen kareleri tek görselde göster, sonra sesli önizlemeyi yap ve dur. Tasarruflu çalış, sesin süresi değişmesin."
- **Newest (26 December 2026), word for word:** "Ann'in yakın planları çok güzel, onaylıyorum, dokunma. Sadece 2 hata: 1) BOOM'dan önce polis ve insanlar görünmesin. O saniyelerde ev ve gökten gittikçe yaklaşan göktaşı olsun, kamera hareketli olsun. 2) "Ann wants it back" sahnesinde mavi arabanın arkasındaki kızın sadece kafası görünüyor: o sahneden kaldır. Sonra sesli önizlemeyi gönder ve dur. Tasarruflu çalış, sesin süresi değişmesin." → the close shots of Ann are **approved and frozen**.
- **Preview approved (26 December 2026), word for word:** "Sesli önizlemeyi onaylıyorum. Tek düzeltme: helikopterin içi boş. İçine oturan bir Hava Kuvvetleri pilotu koy (şapkalı/kulaklıklı, parmaksız eller, diğer karakterlerden farklı). Pilot kokpite tam otursun: camın ve gövdenin dışına hiç taşmasın, boyu kokpite göre ayarlansın, camdan net görünsün ve helikopterle birlikte hareket etsin. Başka hiçbir şeye dokunma. Helikopterin görünen bütün karelerini kontrol edip bir yakın plan kare göster, sonra FİNAL videoyu yap: 2160x3840 çiz, 1080x1920, 30fps, H.264, CRF 14, AAC 320k. Sesin süresi değişmesin. Bitince commit et ve main'e birleştir."

## 2. State
- Step 1 (characters): **approved and frozen**; the five faults named with the approval are fixed and shown.
- Step 2 (places, both cars): **approved and frozen**. Step 3 (hard moves; holes and the fall): **approved**, code in `places/tests.ts`.
- Step 4 (scenes, `scenes/film.ts`): **approved**; the four faults named with it are fixed (Ann's whole body `lib/sleeper.ts`, clear hole `lib/home.ts`, door shot).
- Step 5 (preview with sound, 540x960): drawn with `tools/film.mjs`, sound `music.py`; **approved**; the pilot asked for with the approval sits in the helicopter (`lib/pilot.ts`, `tools/pilot_qc.mjs`). Step 6 (final): **done** (26 December 2026): 1080x1920, 30 fps, 1411 frames, 47.03 s, CRF 14, AAC 320k, -14 LUFS, no drift of the voice. The code of this short is finished: copy, never edit.
- Voice: 47.04 s = 1411 frames, used untouched. Word times: `words_en.json` (text corrected after `script.txt`).

## 3. Cast
22 figures: Ann in three looks and 19 other people, all new. Faces and bodies `cast.ts`, clothes `wardrobe.ts`, poses and expressions `places/cast.ts`, pages `tools/cast_sheet.py`, arms `tools/arms_qc.mjs`.

## 4. Checklist from the old faults (every scene)
hands round, whole, not overlapping · no arm or thing inside a body · nothing floats, contact shadow · faces whole and free, no caption on them · nobody cut by the edge · feet do not slide · no surprise before its word (the rock, the mules, the house and car) · first 2 s move · no empty floor · no hole at the edge of the floor · smoke and dust soft, no balls · no blood, clothes stay on · no sound of a character

## 5. Small flaws left (backlog)
- The places are shown without captions: in the scenes (step 4) move faces and hands out of the caption band (y 0.60-0.74); QC `FACE_VS_CAPTION` marks Yard, NewHome, Court.
- Museum: Ann stands right of x 0.80 (edge of the safe area); place her further in for the scene.
