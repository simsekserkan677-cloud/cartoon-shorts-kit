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
- **Step 1, characters: drawn, checked twice, shown to the user on 25 December 2026. WAITING FOR APPROVAL.** Nothing of step 2 is started.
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
