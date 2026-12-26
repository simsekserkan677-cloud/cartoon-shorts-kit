---
name: karakter-tarzi
description: Kısa videolarımızın karakter tarzı - büyük kafa, iri yuvarlak gözler, küçük burun, kısa beden, kalın koyu kontur, parmaksız yuvarlak eller, 3D dünyada düz kart karakter. Yeni bir 3D kısa video için karakter yapılacağında, kadro sayfası çizileceğinde ya da mevcut bir karakterin yüzü, saçı, şapkası, kıyafeti, eli düzeltileceğinde kullan. Çalışan kod kod/ klasöründedir.
---

# Karakter tarzı

Yamaguchi videosunun tarzı: **büyük kafa, iri yuvarlak gözler, küçük burun, kısa beden, kalın koyu kontur, sade yumuşak yüz.** Kıyafet ayrıntılı ve dokuludur, yüz sadedir. Gerçekçi oran, gerçekçi yüz ve cilt ayrıntısı **yoktur** (denendi, reddedildi).

## Üç değişmez kural
1. **Eller parmaksızdır:** tek, düz, konturlu yuvarlak top. Parmak, başparmak, çizgi yok.
2. **Her videoda karakterler yeni, tarz aynıdır.** `lib/` aynen kullanılır; `cast.ts` içindeki kişiler yalnız örnektir, başka videoya alınmaz.
3. **İki kişi karışmaz:** kafa şekli, göz, kaş, burun, ağız, kulak, boy ve en herkeste farklıdır. Yalnız kıyafet farkı yetmez.

Kullanıcının o videodaki isteği bu dosyadan önce gelir.

## Kurulum
`kod/` kendi başına çalışır (Remotion 4.0.539, three 0.169, Node 20+).
```
cd kod && npm install && npm run typecheck
SHORT=ornek JOBS=4 node kit/cards/tools/sheets.mjs out/deneme 0.5 Line:0-3 Body:0-21
npm run kontrol
```
Var olan projede `shorts/ornek` klasörünü yeni adla kopyala; `kit/character`, `shorts/goddard/lib`, `shorts/violet/lib` ve `public/` aynı göreli yerde durmalı, varsa üzerine yazma. Bitmiş videonun kodunu değiştirme.

## Dosyalar (`kod/shorts/ornek/`)
| Dosya | İş |
|---|---|
| `cast.ts` | Kişiler: yüz (`look`), vücut (`body`), kıyafet |
| `wardrobe.ts` | Kıyafet boyaları: elbise, takım, palto, üniforma, tulum, önlük, deri ceket |
| `places/cast.ts` | Duruşlar (`own`), ifadeler (`X6`), sayfalar: `Line` sıra ve gölge, `Body` ön/çapraz/yan/arka, `Faces` altı ifade |
| `lib/face.ts` | Yüz, 22 ifade (`E`), gözlük, bıyık, çil, ben, küpe, toz |
| `lib/hair.ts`, `hair2.ts`, `hats.ts` | Saçlar; fötr, hasır, siperli şapka, yuvarlak şapka, eşarp, çocuk kepi |
| `lib/chars.ts`, `cloth.ts`, `props.ts` | Beden, kumaş fırçası, eldeki eşya |
| `lib/rig.ts`, `arms.ts`, `stage.tsx` | İskelet, kol ölçümü, sahne ve ışık |

## Adım adım
1. **Listeyi yaz:** her kişi için yaş, boy, en, kafa şekli, saç, kıyafet. Yan yana okuyunca karışan iki satır kalmasın.
2. **Yüzü ver** (`look`), sonra **vücudu** (`body`), sonra kıyafeti (`wardrobe.ts`) yaz.
3. **Sırayı küçük çiz** (`Line:0-3`, ölçek 0,5) ve **eski bir videonun karakterinin yanına koy.** Tarz aynı görünmüyorsa dur, devam etme.
4. `Line:4-7`: yalnız gölgeden tanınıyorlar mı?
5. `Body` ile ön, çapraz, yan, arka; `Faces` ile altı ifade. Elleri, şapka kenarını, etek ve paçayı yakından bak.
6. `npm run kontrol`: kol bedene giriyor mu, eller üst üste mi. 0 hata olmadan gösterme.
7. Bir kez tam boy çiz, tek sayfa yap, onay bekle.

## Ayar değerleri
**Kafa** `head` (1 = temel oval): `w` 0,84-1,16 · `h` 0,94-1,16 · `jaw` −0,2 sivri … +0,2 geniş · `crown` −0,08…0,14 · `chin` 0-0,05 · `sq` 0-0,5 köşeli. `body.head` 0,92-1,0: kafa hep büyük.
**Göz** `eye`: yuvarlak, beyazı görünür, parlak noktalı. `s` yetişkin 0,78-1,06, çocuk 1,1-1,2 · `sep` 0,276-0,33 · `wide` 0,94-1,16 · `lid` 0-0,24 ağır kapak · kadın ve kızda `lash`.
**Kaş** `brow`: `th` 0,55 ince … 2,0 gür · `w` 0,66-1,2 · `up` yükseklik. Gözlükte `h` 0,05 ve `max` 0,26: kaş çerçevenin üstünde kalır.
**Burun** `nose`: küçük, tek çizgi; `straight soft button round long broad fine dot`, `s` 0,9-1,24. **Ağız** `mouthW` 0,62-1,14, `mouthY` −0,006…0,036. **Kulak** `ears` 0,78-1,6 (0 = saçın altında).
**Cilt:** düz renk, yumuşak gölge, çok hafif yanak; açık #FADCC6 … buğday #DBA077 … koyu #8C5A3C. Yaş `old` 0-1: birkaç ince çizgi, kırışık haritası değil. Kırmızı yanak ve burun yok. Siyahi kişiler saygılı ve doğal çizilir: aynı göz, burun ve ağız çizimi, karikatür yok.
**Saç:** tek parça koyu konturlu şekil, içinde ince teller; kafaya tam oturur, başla döner, yüzü örtmez.
**Boy:** `leg` 0,62 çocuk … 1,24 çok uzun · `torso` 0,64-1,1 · `w` 0,64-1,2. Göbek `belly` + `gut`, omuz `chest`, kadın `bust/waist/hips`. Kalın kol `limb` 1,2.
**Kıyafet:** gerçek dokuma (`twill herring linen canvas knit cord leather velvet felt`), dikiş, düğme, cep, kıvrım. Baskı ve kareler kollarda da sürer. Etek ucu `lift` 0,28-0,5.
**Kontur:** `INK` #2B1820; kafa çevresinde yaklaşık 0,045 D (alta doğru kalın), beden ve kol 0,022 D. Her parça bütün konturludur.
**Işık:** ana ışık [−0,5 0,8 0,75] #FFF3DE 2,2; gök ışığı 0,8; stüdyo HDRI 0,9; ayak altında yumuşak temas gölgesi.
**El:** yarıçap 0,1 D, halka 0,028 D, ten rengi, kol ucunda.

## Yapma
- Gerçekçi oran, uzun bacak-küçük kafa, gölgeli kemikli yüz, gözenek, kırışık dokusu.
- Parmak; üst üste binen, kesilen ya da bedene giren el. Havada duran eşya.
- Yüzü örten şapka, saç, el, altyazı. Kaşın üstüne inen siper. Yarı saydam şapka.
- Aynı yüze yalnız şapka değiştirip yeni kişi demek; eski videodaki kişiyi kopyalamak.
- Kalkık eli yana dönük kişide kullanmak: el yüzün önüne gelir. El ancak kişi öne bakarken kalkar.
- Ses çıkaran ağız: karakterler yalnız ifade yapar.
- Savaş ve acı konularında çizgili mahkûm kıyafeti, simge, bayrak, kan.
- Bütün kadroyu tarzı göstermeden bitirmek: önce iki kişi, eski videonun yanında.
