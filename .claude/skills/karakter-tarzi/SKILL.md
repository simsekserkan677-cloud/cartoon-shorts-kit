---
name: karakter-tarzi
description: 3D dünyadaki gerçekçi, konturlu, yuvarlak elli karakter tarzı. Yeni bir 3D kısa video için karakter yapılacağında, kadro sayfası çizileceğinde ya da mevcut bir karakterin yüzü, saçı, kıyafeti, eli düzeltileceğinde kullan. Çalışan kod kod/ klasöründedir.
---

# Karakter tarzı

Gerçekçi oranlı insanlar: şekilli yüz, boyanmış cilt, tel tel saç, dokulu kumaş, siyah mürekkep kontur, **parmaksız yuvarlak eller**. Dünya 3D'dir; çizgi film abartısı yoktur.

## İki değişmez kural
1. **Eller parmaksızdır.** Herkeste tek, düz, yuvarlak top; parmak, başparmak, çizgi yok.
2. **Her videoda karakterler yeni, tarz aynıdır.** Motor (`lib/`) aynen kullanılır. `cast.ts`, `heads.ts` ve `places/cast.ts` içindeki kişiler yalnız örnektir: hiçbiri başka videoda kullanılmaz. Aynı videoda da iki kişi birbirine benzemez.

Kullanıcının o videodaki isteği bu dosyadan önce gelir.

## Ne zaman kullanılır
- Yeni bir 3D videonun karakterlerini yaparken.
- Kadro sayfası gerektiğinde: ön, yan, arka, portre, ifadeler, eller, gölge.
- Bu tarzdaki bir karakteri düzeltirken.

## Kurulum
`kod/` kendi başına çalışan bir projedir (Remotion 4.0.539, three 0.169, Node 20+).
```
cd kod && npm install && npm run typecheck
SHORT=ornek JOBS=4 node kit/cards/tools/sheets.mjs out/deneme 0.5 Body:0-3 Portrait:0
npm run kontrol
```
Var olan projeye taşırken `shorts/ornek` klasörünü yeni adla kopyala. `kit/character`, `shorts/goddard/lib`, `shorts/violet/lib` ve `public/` aynı göreli yerde durmalı; projede zaten varsa üzerine yazma. Bitmiş bir videonun kodunu değiştirme.

## Dosyalar (`kod/shorts/ornek/`)
| Dosya | İş |
|---|---|
| `heads.ts` | Yüzler: kemik, cilt, göz, kaş, saç, bıyık |
| `cast.ts` | Kişiler: vücut, kıyafet, şapka, gözlük |
| `wardrobe.ts` | Hazır parçalar: gömlek, ceket, elbise, eşarp, şapka, gözlük |
| `places/cast.ts` | Duruşlar (`POSE`), 16 ifade (`LOOK`), kişinin ifadeleri (`MOOD`), sayfalar |
| `lib/head.ts`, `skin.ts`, `people.ts` | Yüz ağı, ifadeler, cilt boyası, kemik karışımı |
| `lib/hair.ts`, `styles.ts` | Saç motoru ve hazır modeller |
| `lib/chars.ts`, `cloth.ts`, `fabric.ts` | Vücut, giysi kalıpları, kumaş dokusu |
| `lib/rig.ts`, `act.ts`, `arms.ts` | İskelet, duruş, kol ölçümü |
| `lib/shade.ts`, `stage.tsx`, `places/studio.ts` | Kendi gölgesi, sahne, ışık |

## Adım adım
1. **Kişiyi yaz:** yaş, boy, kilo, iş, dönem, huy. Kadroda yalnız gölgeden tanınacak bir fark seç (şapka, saç, göbek, etek, kambur).
2. **Yüz:** `heads.ts` içine yeni satır. Önce `bones`, sonra `skin`, `eyes`, `hair`. Komşu karakterden en az üç kemik ayarı farklı olsun.
3. **Vücut ve kıyafet:** `cast.ts` içine yeni `Member`. `body`, sonra `wear` (içten dışa: gömlek, yaka, pantolon, ceket, kol, ayakkabı), sonra `head` (şapka, gözlük, küpe). `EVERYBODY` listesine ekle.
4. **Duruş ve ifade:** `places/cast.ts` içinde `POSE`, `MOOD` (altı ifade) ve `GROUPS` satırlarına ekle.
5. **Önce ölç:** `npm run kontrol` 0 hata vermeli.
6. **Küçük çiz:** `Body`, `Portrait`, `Faces`, `Hands`, `Line` (`Line:50…` yalnız gölge). Yalnız değişen kişileri çiz.
7. **Yakından bak:** eller, topuk, yaka, omuz, saç sınırı, ağız içi; ön, yan ve **arka**. Düzelt, yeniden bak.
8. **Onaya sun,** onay gelmeden sahneye geçme.

## Ayar değerleri
Uzunluk birimi **D = 0,5 m**. Kafanın birimi dm.

**Vücut (`body`):** `h` boy metre (yetişkin 1,60-1,85; çocuk 1,2-1,35). Yarı genişlikler: `sh` omuz 0,36-0,42, `chest` 0,295-0,33, `waist` 0,275-0,30, `hip` 0,30-0,33. `belly` 0-1, `stoop` kambur 0-0,6, `limb` kol-bacak kalınlığı 0,84-1,06, `head` 1, `hand` 1 (çocuk 0,82).

**Yüz (`bones`):** `g` 0 kadın, 1 erkek; `age` 0,55 genç yetişkin, 0,75 orta yaş, 0,97 yaşlı; `weight` 0,3 zayıf, 0,95 şişman; `muscle` 0,6; `afr` 1 Afrika kökenli hatlar. `d` ince ayarlar, çoğu -0,5 ile 0,7 arası: `head-square`, `nose-hump`, `chin-width`, `ear-wing`, `eye-scale`...

**Cilt (`skin`):**
- `col`: açık #F1CBB3, buğday #D9A27E, koyu #875639.
- `old` kırışık 0,1-1; `warm` pembelik 0,3-0,55 (0,7 yalnız yaşlı). Kırmızı boyalı yüz yok.
- `weather` 0,3-0,6, `freckles` 0,1-0,35, `spots` 0,2-0,8, `shave` 0,2-0,75, `lipK` 0,4 erkek, 0,75 kadın.
- Koyu ciltte `dark` 0,9-1, `oil` 0,12: gölge açılır, yüz şapka altında kaybolmaz.

**Göz:** `eyes.col` iris, `eyes.hi` parlak halka; `eye-scale` 0,1-0,4 (büyük çizgi film gözü yok); kirpik `lashK` kadın 0,8-0,95, erkek 0,15-0,35. Bakış yukarı en çok 0,22, yoksa göz beyaz kalır.

**Kaş (`brow`):** `th` 0,5-0,8 kadın, 1-1,9 erkek; `arch` 0,6 düz, 1,7 kavisli; `dense` yaklaşık 1; `wild` 1 dağınık yaşlı kaşı.

**Saç:** `S.waves`, `curls`, `coily`, `parted`, `slick`, `quiff`, `crew`, `wreath` (kel tepe), `mop`, `pulled` (toplu). Üç renk: `col`, `hi`, `dk`. `grey` 0-1. Alın çizgisi yaklaşık 8,0 dm. Şapkalıda `hat` ve `cut` ver, saç şapkadan çıkmasın.

**Kıyafet:** `Fabric` = renk + doku (`weave`: twill, herring, canvas, leather, knit, cord, velvet, felt, linen; hazır: `cotton()`, `wool()`) + desen + kir (`soil`) + toz (`dust`). Düz tek renk yüzey yok: dikiş, düğme, cep, kırışık olsun. `gap` boşluk: gömlek 0,012-0,022, ceket 0,03, pantolon 0,04. Ceket altındaki parçaya `under: true`. Askı ve kayış omuzdan yumuşak geçsin, kravatın üstünde `off` artsın.

**Kontur:** renk #17131C; dış çizgi `hull(0.0046)`, ince parça `hull(0.0032)`; giysi kenarı 0,0045-0,007. Kontur ters yüzlü kabuktur; `aW` 0 olan yerde çizilmez.

**Işık:** ana ışık yönü [-0,5, 0,8, 0,75], renk #FFF3DE, güç 2,2; gök #EAF4FF, zemin #A08A70, güç 0,8; ortam ışığı 0,9. Kendi gölgesi 0,8, şapkalıda 0,55. Yerde temas gölgesi 0,5.

**El:** `HAND_R` 0,1 D, `body.hand` ile çarpılır. Rengi yüzle aynı, tam yuvarlak kontur.

**Duruş:** `R`/`L` = elin yeri [dışa, yukarı, öne], kalçadan ölçülür. `elbowR`/`elbowL` dirseğin yönü. Dirsek aşağıda durur.

## Yapılmayacaklar
- Parmak, el çizgisi, üst üste binen, kesilen veya yüzün önüne gelen el.
- Eski videodan ya da örnek kadrodan kişi; kalabalıkta kopya.
- Gerçek kişinin fotoğrafından yüz, logo, gerçek marka. Karikatür gibi etnik abartı.
- Karakterden ses: gülme, bağırma, konuşma. Yalnız ifade.
- Bedene giren kol, havada duran eşya, kaplama gibi duran saç, yüzü kapatan şapka veya gözlük.
- Kanlı yara.
- Uzuv dokusunu dünyaya bağlamak: yama, kişi dönünce bacağın yanına kayar. `limb(...)` çağrısına `legs()` veya `arms()` ver.
- Yalnız önden bakıp bitti demek: topuk, kayış ve yaka hataları arkada çıkar.
- "0 fail" yazısını tam kontrol sanmak: yatay kadro sayfalarında kare kontrolü çalışmaz, kollar için `npm run kontrol` gerekir.

## Kaynaklar
`kod/KAYNAKLAR.md`. Kafa ağı MakeHuman/MPFB, CC0. Gerçek fotoğraf ve gizli bilgi yoktur.
