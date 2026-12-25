# DERSLER

**Her yeni videoya başlamadan önce bu dosya baştan sona okunur.** Sonra `CLAUDE.md` (kısa kurallar) ve `docs/ARACLAR.md` (hazır kodlar, nasıl kullanılır).

- Bu dosya Parker videosunda ("Köprüyü Satan Adam", Aralık 2026) çıkan hataları, nedenlerini, çözümlerini ve bir daha olmaması için ne yapılacağını anlatır.
- **"Colditz" yazan maddeler** "Hapisteki Uçak" videosundan (24 Aralık 2026).
- Goddard, Mitchell ve Violet videolarının dersleri `CLAUDE.md`'nin 1-13. bölümlerinde durur; hepsi hâlâ geçerlidir.
- Yeni bir videoda yeni bir ders çıkınca buraya, kendi konusunun altına yazılır. Eski ders silinmez.
- Her maddenin düzeni: **ne oldu** → neden → çözüm → **bir daha:** kural.
- "D" = karakter ölçüsü, 1 D = 0,5 metre. Saniyeler Parker videosunun saniyeleridir.

İçindekiler: [Beğenilenler ve beğenilmeyenler](#0-kullanıcının-beğendiği-ve-beğenmediği) · [Çalışma düzeni](#1-çalışma-düzeni) · [Karakter](#2-karakter) · [Yüz ve ifade](#3-yüz-ve-ifade) · [El ve eşya](#4-el-ve-eşya) · [Kıyafet ve saç](#5-kıyafet-ve-saç) · [Hareket](#6-hareket) · [Kamera](#7-kamera) · [Işık](#8-işık) · [Mekân](#9-mekân) · [Su, duman, efekt](#10-su-duman-efekt) · [Altyazı](#11-altyazı) · [Ses ve müzik](#12-ses-ve-müzik) · [Render](#13-render) · [Açık kalan kusurlar](#14-açık-kalan-kusurlar) · [Kontrol listesi](#15-göstermeden-önce-kontrol-listesi)

---

## 0. Kullanıcının beğendiği ve beğenmediği

### Beğendi, onayladı (bu düzeyin altına inme)
| Ne | Sözü | Neden iyiydi |
|---|---|---|
| Karakter tasarımları | "Karakterler çok güzel" | 9 kişi siluetinden bile ayrılıyor; kumaş dokusu, dikiş, düğme, cep, yama var |
| Altı düzeltme | "6 düzeltme de çok iyi" | Yalnız söylenen yer değişti, önce / sonra yakın planla gösterildi |
| Ofis ve hapis | "çok güzel" | Her yerin ışığı ayrı: sıcak lamba, soğuk mavi |
| Dört mekânın hepsi | "çok güzel oldular" | Gerçek taş, ahşap, çelik; önde, ortada, arkada bir şey var; hafif pus |
| Sesli önizleme | "Önizlemeyi onaylıyorum" | Her çekim saniyede 6 kareyle elden geçirildi |
| Gece çalışma düzeni | onay beklemeden devam emri | Her adımda commit + push, sabah Türkçe özet, kareler, önizleme |

### Beğenmedi (bir daha yapma)
| Ne | Doğrusu |
|---|---|
| Kısa polisin yüzünün, sonra yanaklarının, sonra düdük çalarken bütün yüzünün boya gibi kırmızı olması | Düz ten rengi. Düdük ve bağırışta yalnız hafif pembe, yumuşak gelir ve gider |
| Alıcının yandan görünüşünde elinin altındaki koyu kare parça ve ince sarı çizgi | Ceket kenarı temiz iner |
| Zengin hanımın topuzunun dönünce kaybolması | Topuz başın arkasında, saça bağlı, her açıdan görünür |
| Şerifin sırtındaki kırık sarı çizgi | Ya düzgün bir sırt kemeri ya hiçbir şey |
| Şerifin paltosundaki Parker'da yabancı koyu kravat ve paltonun oturması | Kendi bordo papyonu görünür; palto gülünç derecede büyük |
| Kasabın yakasındaki siyah kancalar, bel çizgisinin kollara taşması | Çizgi yalnız kendi parçasında kalır |
| Limanda havada duran sandık ve fener, su üstünde duran siyah iskele babası | Her şey bir yere oturur |
| Cam gibi su birikintileri, kesilen el, öne giren el arabası, okunmayan fiyat tabelası | Hepsi düzeltildi; ayrıntı aşağıda |
| Hücre duvarının ve zemininin kar gibi görünmesi | Taş taşa benzer; kar yalnız dışarıda |
| Hücre sahnesinde Parker'ın parmaklığın önünde olması | Parker parmaklığın **arkasında** |
| Atın yüzünün ve göğsünün önden simsiyah olması | Her yandan kahverengi |
| Parker'ın başında iki şapka varmış gibi görünmesi | Başta her zaman tek şapka |
| Seste insan kahkahası | Karakterlerden hiç ses çıkmaz (bkz. 12) |
| Önizleme videosunun mesajda bulunamaması | Video tek başına, indirilebilir dosya olarak gönderilir |
| İngilizce yazılması | Kullanıcıya her zaman Türkçe yazılır |

---

## 1. Çalışma düzeni

- **Yalnız söylenen değişir.** Bir kez onaylanmış karakter dosyasına istenmeden dokundum (burun kızarıklığı, çizgi yarıçapı). Geri alıp söyledim. **Bir daha:** onaylanan şey donmuştur. Başka bir kusur görülürse yazılır ve sorulur, sessizce düzeltilmez. Değişiklikten sonra `git diff` okunur.
- **En yeni söz kazanır.** Kısa polisin yüzü için ilk tarif sonradan değişti. **Bir daha:** yeni söz aynı anda `PLAN.md`'ye yazılır ve eskisinin yerine geçer.
- **Sıra:** karakterler → mekânlar → zor hareketlerin denemesi → her sahnenin baş, orta, son karesi → sesli önizleme → final → commit, push, main. Her adımda onay beklenir. Kullanıcı "bekleme" derse beklenmez, ama **final render onaysız başlamaz.**
- **Göstermeden önce hatayı ben bulurum.** Eller, yüzler, kenarlar yakınlaştırılır. Hata saniyesiyle yazılır, önce / sonra gösterilir. Düzeltilemeyen açıkça söylenir. Bu düzende kullanıcının bulduğu hata sayısı adımdan adıma azaldı.
- **Senaryodan sapma söylenir.** Parker'da diploma yere düşmedi (yamuk asılı kaldı), 9. sahnede kamera köprü boyunca uçmadı (kesme oldu), tavuklar yoktu, hücre kapısı çarpmadı (gardiyan kilitledi). **Bir daha:** sahne listesi baştan uygulanabilir yazılır, sapma önizlemeyle birlikte bildirilir.
- **Yaptığımın yan etkisi:** bir düzenleme, karışımı dosyaya yazan satırı sildi. **Bir daha:** düzenlenen araç hemen bir kez çalıştırılır.
- **Final sürerken bulunan kusur** görüntü donmuşsa düzeltilmez, saniyesiyle bildirilir ve karar kullanıcıya bırakılır (diz yaması böyle kaldı).

---

## 2. Karakter

- **Karakterler tekrar kullanılmaz.** Parker, alıcı, polisler, kalabalık: hiçbiri başka videoda görünmez. Yalnız çizim motoru, el, kumaş fırçası kullanılır (`kit/cards`). Her video yeni insanlar ister.
- **Silüet denemesi:** herkes tek renk siyah yan yana çizilir. İki kişi birbirine benziyorsa boy, omuz, karın, şapka ya da saç değişir. İşe yaradı: sırık gibi ince, fıçı gibi, dev, kısa ve göbekli.
- **Üç açı:** önden, dörtte üç, yandan. İlk turda hataların çoğu yalnız yandan görünüyordu. **Bir daha:** ilk sayfa üç açıyla çizilir, kalabalık da dahil.
- **Dizler yarım çömelmiş gibiydi** → ayaklar kalçadan çok öndeydi → destek bacağı düzleşti. **Bir daha:** ayakta duran bacak düzdür, ayak kalçanın altındadır.
- **Dirsek ve diz köşeli, içinde siyah üçgen** → iki boru keskin açıyla birleşiyordu → yuvarlak eklem (`bend()`), 72×32 dilim. **Bir daha:** eklemler yuvarlak motorla çizilir, borular elle birleştirilmez.
- **Çene çizgisi yakanın üstünde kopuyordu** → çizgi yakanın arkasında kalıyordu → alt çizgi önde ikinci kez çizildi (`chinGeo`).
- **Uzak kol gövdenin arkasında kayboluyordu** (gardiyan) → el biraz dışa alındı. **Bir daha:** iki kol da omuzdan ele kadar görünür.
- **Ten rengi:** kullanıcı bir kişi için ten rengi söylerse beyaz baş kuralı o kişi için geçmez (esmer işçi, düz tenli polis).
- **Küçük kişiler** (kız, gazeteci çocuk) kendi oranlarıyla kurulur: bacak 0,56, gövde 0,62, kol 0,60. Büyük kişinin küçültülmüşü değildir.

---

## 3. Yüz ve ifade

- **Bıyık, ağız ve gözlük yandan yüzün dışına taşıyordu** → yüz tam profile dönüyordu → dönüş sıkıştırıldı, yüz en çok dörtte üç döner. **Bir daha:** tam profil yoktur; yüz hep görünür.
- **Kızarma:** (1) düz kırmızı yüz, (2) yanakta kırmızı daireler, (3) düdükte boya gibi kırmızı. Üçü de reddedildi. Dördüncüde ten rengi kaldı, pembe yarıya indi. Ayar: `flushAt(kare, a, b, 0.8)`: 14 karede gelir, 24 karede gider. **Bir daha:** yanak dairesi yok; renk bütün yüze çok hafif yayılır.
- **Kaşlar şapkanın altında kalıyordu** → ifade okunmuyordu → şapka yükseldi, kaş rengi düzeltildi. **Bir daha:** şapka kaşın üstünde durur (büyük gelen şapka kaşa kadar iner, gözü kapatmaz).
- **Favoriler siyah kanca yapıyordu** (şerif) → alt iç kenar ağız çizgisi gibi okunuyordu → favori çeneyi izler.
- **Gıdı koyu kırmızı solungaç gibiydi** → rengi tene yaklaştırıldı, kancaları silindi.
- **Kahkaha fazla uslu kaldı** → 34 karelik öne katlanma ve geri atılma, ağız 1,25 / 1,4 kat, gözyaşı 30. kareden sonra. **Bir daha:** gülme bütün gövdeyledir: katlanır, geri atılır, omuzlar titrer. Sesi yoktur.
- **Yeterli ifade:** kişi başına en az 5. Motorun hazır ifadeleri: sakin, sıcak, sinsi, göz kırpma, gururlu, mutlu, gülme, şaşkın, korkmuş, umutlu, para gözlü, üzgün, ağlama, endişeli, kızgın, sert, kuşkulu, uykulu, düdük, hayran.
- **Tabela Parker'ın ağzını kapatıyordu** (64,5-67,5 s) → tabela çene altına indi. **Bir daha:** yüzün önüne giren her şey (el, tabela, direk, parmaklık, kâğıt) hatadır.

---

## 4. El ve eşya

- **El:** tek yuvarlak top, bütün siyah çizgiyle. Parmak, başparmak, parmak çizgisi yok; arkadaki kalabalıkta da yok.
- **El manşet ya da palto tarafından ısırılıyordu** (beyaz kırıklar) → el kumaşın içindeydi → `handFront: 0.2` (el kameraya doğru 0,2 D önde). **Bir daha:** 0,13 yetmez, 0,2 kullan.
- **El yetişmiyordu** (kesede 0,5 D, palto askısında 0,6 D) → kollar uzamaz, çünkü kemik boyu sabittir. Çözüm: **kişiyi ya da eşyayı yaklaştır, kolu uzatma.** `film_qc` bunu `REACH` diye yazar.
- **Eller birbirine değiyordu** (13 s, papyon) → araları açıldı. Eller üst üste gelmez, yüzü kapatmaz.
- **Düdük parmak gibi okunuyordu** → düdük elin üstüne, halkası görünecek biçimde kondu. **Bir daha:** eldeki küçük eşya uzaktan bakılıp okunur.
- **Kese düz bir top gibiydi** → boyun, kıvrım, altın halka eklendi.
- **Köpek:** inci kolye köpeğin yüzünün önünden geçiyordu → köpek öne alındı.
- **Eşya el değiştirirken** iki el bir an birlikte tutar, sonra biri bırakır. Hiçbir karede havada kalmaz, kimsenin içinden geçmez.
- **Çekiç başın arkasında kalıyordu** (35-36 s) → vuruş yolu yana alındı. **Bir daha:** eşyanın yolu bütün çekim boyunca görünür olmalı.
- **Damga izi, mühür basılmadan görünüyordu** (23-24,1 s) → iz vuruş karesinden sonra açılıyor. **Bir daha:** sonuç nedenden önce görünmez.
- **Havada duran eşya** (liman sandığı ve feneri, köprü iskelesindeki fener) → yükseklik tahminle verilmişti → modelin gerçek üst yüksekliği ölçüldü (sandık 0,3997 m, fener 0,69 m, iskele feneri 0,342 m). **Bir daha:** üst üste konan her şey için yükseklik `Box3` ile ölçülür, altına temas gölgesi konur.
- **Tek şapka:** önce kendi şapkasını çıkarıp asar, sonra ötekini takar. Askıdaki şapka hiçbir karede başın arkasına gelmez. 60-64. saniyede askıda ikinci bir melon şapka belirmişti; **bir daha:** her eşya için "şu an nerede" listesi tutulur, bir eşya iki yerde olamaz.

---
- **Kalabalıkta el başkasının yüzüne gelir** (Colditz, uçuş alanı: kızıl sakallının eli büyükannenin gözünü kapattı). Gözle tek kareye bakmak yetmez, çünkü insanlar kıpırdıyor. Çözüm: araları aç, dıştaki kolu kaldır ve **her kareyi ölç**: `node shorts/colditz/tools/faces_qc.mjs <modül> <deneme>`. Kamera açısı değişince aynı kalabalık yeniden ölçülür: önden temiz duran dizilişte yandan bakınca 212 karede temas çıktı.
- **Araca, kokpite veya koltuğa oturan kişi** ayakta duran pozdan çömeltilmez; önce koltuk ölçülür. Kalça minderin üstüne (kaç cm, yazılı), sırt arkalığa, el kola, ayak pedala; bütün noktalar **aracın kendi ölçüsünde** verilir ve araçla birlikte taşınır, böylece kayamaz. Dirsek aşağı ve içe döner. Colditz'de pilotun dirseği gövdenin 12 cm dışındaydı. Ölçüm: `node shorts/colditz/tools/cockpit_qc.mjs` (gövde, kenar, minder, kayma, ağız ve omuz görünüyor mu).

## 5. Kıyafet ve saç

- **Yandan boynuz gibi parça** (alıcının ceketinde koyu kare, sarı çizgi) → atkı ucu ve püskül yana taşıyordu → kaldırıldı. **Bir daha:** önden çizilen her süs yandan da çizilip bakılır.
- **Etek ucu çizgisi eksik ya da saydam** → kumaşın altı açıktı → etek içe katlandı, çizgi tam döndü.
- **Pantolon tozluğun içinden çıkıyordu** → tozluk genişletildi.
- **Çizgi komşu parçaya taşıyordu** (kasabın beli kollara) → çizgi yalnız kendi parçasının içinde çizilir (`within`).
- **Kürk çakıl gibiydi** → toplar yerine ince tel tutamlar. Aynı ders duman için de geçerli: yuvarlak top yığını doğal görünmez.
- **Önlük kalın levha gibiydi, üstünde koyu lekeler vardı** → inceltildi, lekeler yumuşatıldı.
- **Bol palto:** genişlik 1,2, etek −1,32 (ayak bileği), omuz düşük (`drop`), geniş ve uzun kol ucu, şapka kaşa kadar. Altından kendi kıyafeti ve papyonu görünür: kişinin tanınması için bir işaret kalır.
- **Uzun paltoyla koşan kişi çuval gibiydi, dizi kumaştan çıkıyordu** → koşarken etek toplanır (`gather`), diz ve ayakkabı görünür.
- **Boş palto kolları önde sallanınca dört kollu gibi göründü** → kollar açılan paltonun arkasına savruldu.
- **Saç:**
  - Ense yandan bembeyazdı → ense saçı tutamlarla eklendi.
  - Öğretmende ve manavda yan saç yoktu, profesörün saçı kare kutuydu → yan buklelerle düzeltildi.
  - Topuz başörtüsünün içinden çıkıyordu → başörtüsü topuzu gizler.
  - Sakal kulağa kadar gelir, arada boşluk kalmaz.
- **Şapka:** arka kenarı ayrı disk gibi görünüyordu, tüyün ucu düz kesilmişti (çizim kâğıdı küçüktü, `OV` 3,24 yapıldı), balıkçının şapkasının altı boş beyazdı. **Bir daha:** şapka üç açıdan, üst kenarıyla birlikte bakılır.
- **Desen dönünce kayboldu:** alıcının sağ dizindeki yama 8,67-9,0. saniyede kayboluyor. Yama bacağın dokusunda bir yanda; bacak dönünce dikişin öte yanına geçiyor. **Bir daha:** bacağa ve kola konan yama, leke ya da çizgi yürürken 6 kare/s ile özellikle izlenir; yama dikişten uzağa ve biraz geniş çizilir.
- **Kare köşeli bel** (kız, genç alıcı) → bel halkası yuvarlatıldı.

---

## 6. Hareket

- **Ölç, sonra çiz.** Her hareket karenin saf bir fonksiyonudur, çizmeden ölçülür. `motion_qc` ve `film_qc` uzanamayan eli, ters dönen dirseği, kayan ayağı, sıçrayan eklemi saniyeler içinde bulur. En çok zaman kazandıran araç bu oldu.
- **Zor hareketler önce 2-3 saniyelik denemedir:** gülme krizi, kese verme, şaha kalkan at, kayan polisler, palto giyme, karda kaçış. Kendi mekânında, düşük çözünürlükte, saniyede 6 kareyle bakılır, hepsi tek videoda gösterilir.
- **Ayak kaymaz:** basılı ayak yere sabittir (`steps`). Yalnız ön ayaktan sonra öteki kalkar.
  - Adım = 0,95 × bacak + 0,12 D; basılı kalma 1,08 adım; topuk kalkması 0,13 × bacak.
  - **Sonradan bulunan kusur:** Parker videosunda yürüyen kişi dururken basılı ayağı 5-8 kare boyunca kayıyor: 8,9-9,2 ve 22,4-22,7. saniyelerde kare başına 0,04-0,09 D (2-5 cm). 11,4-12,1, 38,9-39,4 ve 57,5. saniyelerde de ölçüm kayma gösteriyor. Denemelerde ölçmüştüm, filmin kendisinde ölçmemiştim. Yeni `walk` (`kit/cards/walk.ts`) ön ayağı yerinde bırakır, öteki ayağı kaldırıp yanına koyar; ölçümde kayma 0,014 D'nin altında. **Bir daha:** `walk` yalnız `kit/cards`'tan alınır, `film_qc` filmin kendisinde de `SLIP` ölçer.
- **Dirsek ters dönüyordu** → dirseğin baktığı yön (`eR`, `eL`) her poz için verildi: dışa, biraz aşağı, biraz arkaya.
- **Durduktan sonra ayak yere yetişmiyordu** → "havada" işareti (`air`) açık kalmıştı → yalnız gerçekten havadayken açık.
- **Diz ve dirsekte sıçrama:** eklemin ivmesi kare başına 0,16 D'yi geçmesin; koşuda 0,2-0,3 D doğaldır.
- **Yumuşak başla, yumuşak bitir:** `tr`, `tv`, `ramp` kullan; anahtar kareler arası düz çizgi yok.
- **Aynı anda en çok 2-3 büyük hareket.** Kalabalıkta herkesin `seed` sayısı ayrı; aynı anda aynı hareketi yapmaz.
- **Arkadakiler de yaşar.** Şaha kalkan at arkada donup kaldı (40-46 s), toz da dondu → sakin bekleyen at ve dağılan toz. **Bir daha:** çekim değişince arkadaki her hareketli şeyin o an ne yaptığı yazılır.
- **İç içe geçme:** polis atın (40 s), kız halat yığınının (11-13 s) içinden geçti → yolları değişti. **Bir daha:** yürüyenin yolu ile duran eşyalar kuşbakışı karşılaştırılır.
- **At:** gövde hesapla çizilir, arka ayaklar yerde kalır, inince toz kalkar, dizginler elde ve ağızda bağlıdır.

---
- **Birbirine bağlı şeyler tek sayıdan yürür.** Küvet, ip ve araba için ayrı ayrı hareket yazılmaz: arabanın yolu = ipin yolu = küvetin düşüşü. İpin boyu her karede ölçülür, aynı çıkmalı (Colditz planı: 678,864 px).
- **Canlanan çizim titremesin (kaynamasın):** elle çizilmiş gibi titrek çizgi her parça için aynı tohumla çizilir (`lib/pen.ts`), parça sonra bütün olarak taşınır. Boyu değişen ip düz çizilir.
- **Bütün film çizmeden ölçülür** (Colditz): `film/main.ts` bütün çekimleri tek listede toplar, `film_qc` 2000 kareyi 1 saniyede tarar. İlk ölçümde 25 kusur çıktı (yetişmeyen el, altyazıya giren yüz, kenardaki dirsek). **Bir daha:** sahneler yazılır yazılmaz bu liste kurulur; önce liste temizlenir, sonra kare çizilir.
- **Sallanan (titreyen) kişinin ayağı kayıyordu** (Muscle, 17 s): sarsma `x` ile yapılmıştı → sarsma yalnız gövdeye (`sd`) verilir, ayak yerinde kalır.
- **İlk 2 saniye durağandı** (Colditz; kullanıcı: "Burası izleyicinin kaydırıp kaydırmayacağına karar verdiği an") → kamera ilk kareden yaklaşıyor, Bill kolunu uçağa uzatıyor, Jack feneri kaldırıyor, ışık iskeletin üstünde geziyor. **Bir daha:** ilk çekimde ilk 10 karede en az üç şey hareket eder (kamera, bir kol, ışık); bu çekim önce saniyede 6 kareyle bakılır.
- **Gösteren kol tam uzanır.** Dirsek bükük kalınca "yumruk kaldırıyor" gibi durdu → el hedefi 25 cm öteye, dirsek aşağıya.
- **Durağan çekim gözle değil ölçüyle bulunur** (Colditz: 7 çekim) → `film_qc.mjs` artık `STILL` yazıyor: en canlı el veya baş bir saniyede ekran yüksekliğinin %2'sinden az geziyorsa çekim donuk görünür. `LIVE=1` ile bütün sayılar gelir. **Bir daha:** çizimden önce `STILL` satırı kalmaz (cansız nesnenin hareket ettiği çekimler hariç).
- **Çekim başında alttan yükselen yüz yazıya giriyordu** (Colditz 14,1 sn, "camps."): önceki cümlenin son kelimesi kesmeden sonra da ekranda kalır → kişi ilk karede yazının üstünde başlar.
- **Kapı açan el** kapının noktasından hesaplanır (`doorAt`); kapının arkasında kalıp yarısı görünen kişi çıkarılır, yoksa havada el ve testere görünür.

## 7. Kamera

- **İşe yarayan sayılar:** görüş açısı 48-54° (en geniş 57-59), kişiye uzaklık 2,1-4,5 m (ortası 2,9), yüz yatayda 0,46-0,50, dikeyde 0,27-0,42; bir çekimde 0,2-0,65 m yaklaşma.
- **Tempo:** 49 çekim, ortalama 1,4 s (en kısa 14, en uzun 85 kare); ilk 25 saniyede 19 çekim. Kesme, sözcükten 2-4 kare önce.
- **Sarsıntı:** damga ve kapı için `knock` 0,016-0,02, 12 karede söner. Fazlası baş döndürür.
- **Kenarda kesilme en sık çıkan hataydı:** bavul ve el (15,7-17 s), kasket ve el (21,8-23 s), yarım Parker (26,3-28,2 s), atın burnu (39 s), profesör (48-50 s), asılan şapka (53 s), dirsek (3-3,6 ve 21 s). Neden: orta kare iyi, çekimin başı ya da sonu taşıyor. **Bir daha:** `film_qc` bütün karelerde `EDGE` ölçer; el, şapka, eşya, dirsek için ayrıca gözle bakılır.
- **Yakındaki şey yüzü kapatıyordu:** direk Parker'ın gözünün önünden geçti (10,8 s); gardiyan duvarın arkasında kaldı (57,8-59,7 s); kamera gişenin ve karşı ağırlığın arkasındaydı. **Bir daha:** kameradan yüze giden çizgi, çekimin başında, ortasında, sonunda boş olmalı.
- **Alt taraf boş zemin** (at denemesinde karenin %25'i) → kamera yaklaştı ve kalktı ya da öne bir eşya kondu.
- **Çok kişi, dar kare:** dikey karede iki kişi yan yana zor sığar. Kişiler derinliğe dizilir ya da kesme yapılır. İki polis için önce kamera kaydı, sonra açı 52'den 57'ye çıktı.
- **İki kişiyi düzeltirken öteki kenardan taştı.** **Bir daha:** kamera değişince karedeki herkes yeniden ölçülür.
- **Yakın kırpma sınırı** `near` 0,12 m (varsayılan 0,03 titreşim yapar).
- **Başın arkasından çıkan çubuklar** (Colditz, atölye): kanadın çapraz payandaları, çatı desteği, soba borusu ve vitrin direği başa değiyordu; ölçüm bunu yakalamaz. **Bir daha:** her karede başın çevresine bakılır; eşya ya da kamera kayar, kişi değil.
- **Kişinin yüzünün önüne maket kanadı girdi** (Colditz, müze) → vitrin kişiyle kamera arasındaydı → kişi salondan çıkarıldı.
- **Bir çekimin ortası iyi, başı kötüydü** (Colditz 1, 6, 8, 10. sahneler): kamera yaklaşırken baştaki karede dirsek ya da baş kenara değdi. Kamera hedefi 5-15 cm indirilince yüzler altyazıdan da kurtuldu: **yüz altyazıya giriyorsa önce kameranın baktığı nokta alçaltılır**, kişi değil.

---
- **Uzağa giden şeyin yanındaki kişi:** kamera alçalırsa (1,0 m) kişi tam boy ve yüzü yukarıda kalır, uçak da göğe doğru görünür. Göz hizasından yukarı bakınca yüz alta düşüp kesildi.
- **Yükselen bir şeyi kamera takip ederse yükseldiği görülmez** (Colditz, uçağın tırmanışı): kamera 4,5° kalkınca uçak karede yerinde durdu, yalnız küçüldü. Kamera en çok 1-2° kalkar; uçak karede aşağıdan yukarı gider.
- **Uçan bir şeyin yanında uçan kamera:** kamera uçağın kendi yönüne bağlı hesaplanır (açı + uzaklık), uçağın yolu çekim başına bir kez küçük adımlarla (saniyede 480) hesaplanır. Böylece ne uçak ne kamera titrer (`shorts/colditz/scenes/s11.ts`, `path`).
- **Dirsek de kenarda kesilir** (Colditz, 66,8 s): `film_qc.mjs` kenarda yalnız baş ve elleri ölçer. Kamera yaklaşan çekimde son karenin kenarları yakınlaştırılır, dirsekler `shorts/colditz/tools/edge_qc.mjs` ile ölçülür.
- **Arkadaki ip, direk gibi ince şeyler birinin elinden çıkıyormuş gibi görünebilir:** o kişinin eli çizgiden uzak tutulur (el çırpma gibi).
- Havadan bakan çekimde arkadaki küçük insanlar ilk karelerde kenarda kesilebilir: başlangıç yerini, hiç görünmeyecekleri ya da bütün görünecekleri kadar kaydır.

## 8. Işık

Her mekânın kendi ışığı var; dördü de onaylandı. Kod: `kit/cards/light.ts`.

| Yer | Ana ışık | Dolgu | Hava |
|---|---|---|---|
| **Köprü, akşam altını** | güneş #FFBF7C × 4,1, yön (0,3; 0,31; 0,9) | gök #B9C6EA, yer #8A6A50, 0,55; ortam 1,0 | pus #E3B9A0 0,00062; parıltı 0,5; kazanç 1,05; ton #FFEFDC; gök resmi belfast_sunset, `sunU` 0,66, `skyOff` 3,6 |
| **Liman, sabah** | güneş #FFEBCB × 3,3, yön (−0,5; 0,56; 0,66) | gök #DCE9FA, yer #7C6E5C, 0,55; ortam 0,75 | pus #C9D8E6 0,0011; parıltı 0,9; kazanç 1,02; gök resmi kloofendal_48d, `sunU` 0,595 |
| **Ofis, sıcak lamba** | lamba #FFB65E 5,2 / 9 m; üstten #FFC98C 40 / 12 m | #FFC27A 1,5; önden #FFB878 26 / 9 m; gök #FFE0B4, yer #5A3A28, 0,5 | pencerede mavi akşam #8FA0E8 3,2; havada 46 toz zerresi |
| **Hapis, soğuk mavi** | pencereden #C6D4E8 520 / 22 m; içeride #C3D4F2 82 / 14 m | hücre #B9C4D4 3,4; gök #A9C0E6, yer #4A5464, 1,15 | tek sıcak leke: fener #FF9A4A 2,2; kapıdan #D3E2FF 420 / 24 m; avlu #DCE8FF 1,0 |

- **Gölge:** harita 4096, yumuşaklık 2,4, `normalBias` = alan × 0,0014, `bias` −0,0005. Güneşin gölge alanı çekime göre küçültülür (`aim`): alan küçükse gölge net.
- **Temas gölgesi** her ayağın ve eşyanın altında: koyuluk 0,75, yerden 1,4 cm yukarıda. Eşyayı yere oturtan budur.
- **Karda gölgenin kenarı sert çokgendi** (58-60 s) → düz gölge engebeli karın içine giriyordu → gölge yüzeyin üstüne serildi (`contact(n, yükseklik)`).
- **Yüzey simsiyahsa** önce ışığa değil üçgenlerin yönüne bakılır (bkz. 9, at).
- **Karakter üstünde ışık:** mekânın rengini `site` ile alır (sabah: #FFF6E8, gölge #3A3040, güç 0,42).

---
- **Bir kareden diğerine koyulaşan mor/lacivert leke** ışık hatası değildir: yer gölgesi (`contact`) her karede yeniden ekleniyor ve üst üste biniyordu. Tek resimde görünmez, ancak videoda görünür. Düzeltildi (`shorts/colditz/lib/act.ts`, `contact`: bir sonraki `set` eskileri geri alır); eski kısa filmlerdeki kopya hâlâ hatalıdır, yeni filme `colditz` sürümü alınır.
- **Alçak güneşe karşı bakınca çim su gibi parlar** (Colditz, son çekim): zeminde `roughness = 1`, pürüz haritası kapalı, `envMapIntensity` 0,35; önüne biraz çim eklenir.
- Güneşe karşı duran kumaş kapkara kalmaz: kareli kumaşın kendi resmi `emissiveMap` olarak 0,62 güçle verilir, ışık kumaştan geçiyormuş gibi olur.
- Bir sahne akşama dönerken güneş aynı yönde kalır, yalnız alçalır (yükseklik 12°).

## 9. Mekân

- **At önden simsiyahtı** → gövde ve baş üçgenleri içten dışa çizilmişti (`horse.ts` `skin()`), ışık arkadan geliyor sayılıyordu → sıra çevrildi. **Bir daha:** elle örülen her yüzeye dört yandan bakılır; siyahlık = ters yüz.
- **Hücre taşı kar gibiydi** → açık renkli taş mavi ışıkta beyazlaştı → koyu, pürüzlü taş; kar yalnız avluda ve eşikte. **Bir daha:** malzemenin rengi kendi ışığının altında seçilir.
- **Hapishane avlusunun kar düzlemi hücreye giriyordu**, tavanda aralık vardı → düzlem hücreden çıkarıldı, aralık kapatıldı.
- **Parmaklık:** kişi arkadadır, elleri demiri tutar. Yüzü kapanmasın diye yüz hizasında çerçeveli küçük pencere (`HATCH`) var. Şapka demirin içinden geçmez.
- **Siyah iskele babası su üstünde duruyordu.** Dört deneme gerekti. Asıl neden: rıhtımın granit kenarı kurulmuş ama **sahneye eklenmemişti.** Sonunda baba parke taşının üstüne alındı. **Bir daha:** kurulan her parça için `scene.add` aranır; "yanlış yerde" görünen eşyada önce altındaki zemin var mı diye bakılır.
- **Su birikintisi cam levha gibiydi** → düz parlak levha → yalnız taş aralarında kalan ince ıslaklık (parke resmi yükseklik gibi kullanılır).
- **Kişinin önüne giren eşya:** el arabası, ofis telefonu, kapı çerçevesi. **Bir daha:** eşya, kişinin durduğu yer ile kamera arasına konmaz.
- **Diploma çerçevelerin içinden geçti** (29,7 s) → önüne alındı. **Fiyat tabelası** okunmuyordu → indirildi ve kameraya döndü.
- **Gerçeğe uygunluk:** Brooklyn Köprüsü gerçek ölçüleriyle kuruldu (kule 84 m, orta açıklık 486 m), 1900'lerin gemileri, evleri, gaz lambaları. Modern bina yok.
- **Uzun parçaların ek yeri** kameranın tam hizasına gelmesin (bkz. 13, 1356. kare).
- **Yüzey asla tek renk değildir:** `ashlar` (taş), `boards` (tahta), `steelPlate` (perçinli çelik) her taşın, tahtanın tonunu ayırır; `weather` metrelerce süren ton farkı ve is ekler; `worldUV` dokunun uzamasını önler.
- **Tarayıcıdan alınan hazır model** kapak ya da kemik (rig) taşıyorsa boş çizilir ya da yanlış yerde durur → `still()` onu düz parçalara çevirir (`shorts/colditz/places/attic.ts`).
- **Boş zemin** (Colditz, 2000 yılı atölyesi, karenin alt %25'i): öne alçak bir tezgâh kondu (kumaş topları, boya kutuları, çıta). Öndeki eşya her çekim için ayrı yere konur, kişiye ve altyazıya değmez.
- **Kar üstünde koyu kırmızı leke kan gibi durur** (Colditz, 27. saniye: karın arasından görünen kiremit) → çatılar gri arduvaz oldu. **Bir daha:** kar ve kumaş üstünde kırmızı leke bırakan her doku değiştirilir.
- **Kapının dışına konan boyalı resim afiş gibi durdu** (49. saniye) → gerçek yol, çit, çiçekli ağaç ve tepe kuruldu; yalnız kemerden görünen dar kama yapıldığı için ucuzdur (`shorts/colditz/places/meadow.ts`).
- **Yatakta oturan kişinin öne uzanan bacakları bozuk görünür** → bacaklar battaniyenin altına alındı; ayak ucu battaniyeyi delmesin diye hedef 15 cm geri çekildi.
- **Kemerli kapı boşluğunun tabanı yerle aynı yükseklikteydi, titriyordu** → boşluk ve gövde yerin 6-12 cm altına indirildi.
- **Yeni kurulan yer önce ışık altında denenir:** atölyenin zemini neredeyse siyah, eski çizim gri çıktı; renk değil, ışığın altındaki hâli ayarlanır.
- **Modelin sıfır noktası her zaman tabanı değildir** (çekiç, testere, bavul: ortası). Çekiç sandığın üstünde sapının üstünde dik ve yarısı içinde duruyordu. **Bir daha:** gltf dosyasındaki en küçük y okunur; uzun el aletleri yatırılır.
- **İnce örgülü sepet havada gibiydi** → örgünün gölgesi sepetten ayrı başlıyordu → içine görünmeyen, yalnız gölge veren kutu kondu.
- **Kapı açılınca bavulun içinden geçti, hangarın yan duvarı yoktu, iki kumaş topu iç içeydi.** **Bir daha:** açılan her şeyin yolu boş olur; her yapıya yandan da bakılır.
- **Kardan çıkan sazlar kesik çubuk gibiydi** → dibine küçük kar yığını.
- **Camın içindeki etiket** cam kenarının arkasında yarım kaldı → vitrinin içine kondu. Yazı ya tam okunur ya da hiç görünmez.

---
- **Çatıdaki kar düz leke değil, kalın bir örtüdür:** kendi ağı olan, kenarı yuvarlanan, gölgesi mavi bir tabaka; kiremidin içinden geçmesin diye mahyada yükselir (`shorts/colditz/lib/roofsnow.ts`).
- **Kesitten bakılan duvarda parlak bir kıymık** (Colditz 33,0 s): önce direği genişlettim, işe yaramadı. O noktadan bir ışın gönderince parçanın adı çıktı: duvardaki alet askısı, yalnız ucu görünüyordu. Kural: neyin göründüğünü tahmin etme, ışınla adını sor (`Raycaster`), sonra yalnız onu gizle.

## 10. Su, duman, efekt

- **Deniz:** limanda dalga 0,15, köprüde 0,17; koyu #1E4C5E / #2A4A5C, açık #4E9A98 / #5E8E8A. Gemiler suda iz bırakır (`sea.ship`). 1 = açık okyanus, 0,1 = durgun.
- **Duman:** tek yumuşak hacim (`plume`), top top değil. Bacada koyu, yukarıda geniş ve ince, rüzgâra göre savrulur.
- **Toz ve kar sıçraması:** `puffs`; her bulutun doğduğu kare, yönü ve boyu verilir. Toz donup kalmaz, dağılır.
- **Kar yağışı:** 900 tane, her birinin hızı ayrı, rüzgâr (0,55; −0,85; 0,12), tane 3,5 cm; kapı eşiğinde ayrıca 36 küçük tane. Ayak izleri ancak ayak bastıktan sonra görünür (`prints`).
- **Işık demeti:** hücre penceresinden 0,42 güçte, içinde 60 toz zerresi.
- **Altın para yağmuru:** gözlerde para parıltısı ve öne düşen paralar; yüzün önünden geçmez.
- **Halat ve kablolar** titremesin diye `wires`: ince tel uzakta en az bir piksel kalınlığında çizilir. Köprünün yüzlerce kablosu bununla titremeden durdu.
- **Karlı çatı:** eşiği geniş (yumuşak) kar maskesi bulanık siyah-beyaz leke gibi durur. Yakında dar eşik ve yırtık kenar (`from` 0,385, `to` 0,43, `size` 1,9, `rag` 0,7); arada kiremit görünür.
- **Baca dumanı ışık huzmesi gibiydi** → düz ve parlaktı → kıvrılan, incelen, düşük parlaklıklı duman (`chimneySmoke`).
- **Duvarda beyaz dikdörtgenler:** payanda üstündeki kar düz kart gibi göründü → payanda tepeleri dikleştirildi, kar tutmuyor.

---
- **Yukarı uçan kar** tek karede bile okunsun: parlak baş üstte, soluk kuyruk altta; pervazdan kopan toz da yukarı gider; pencerenin tamamı kadrajda olur (`shorts/colditz/lib/updraft.ts`).

## 11. Altyazı

- Montserrat 900, 96 px, 20 px siyah kenar, yumuşak gölge; yükseklik 0,67; en çok genişliğin %70'i; bütün sözcükler aynı boyda.
- Sözcük gelirken küçük bir zıplama: −14, −6, +2 px (iki karede 1,03 ve 1,02 büyüme). Sonraki sözcük gelene kadar ya da bitişinden 10 kare sonrasına kadar durur.
- **0,64-0,70 yükseklik bandı boş kalır:** yüz ve el buraya girmez. Yanda sarkan el tam buraya düşer: uzak çekimde yüzü 0,24-0,29'a almak eli bandın üstüne taşır.
- Sözcükler senaryoyla tek tek karşılaştırılır; Whisper özel adları ve sayıları başka yazabilir (`words.py` farkları listeler).

---

## 12. Ses ve müzik

- **YENİ KURAL (24 Aralık 2026): karakterlerden hiç ses çıkmaz.** Gülme, bağırma, ağlama, şaşırma yalnız ifade ve hareketle gösterilir. Tek insan sesi anlatıcıdır. Eşya sesleri (damga, para, kapı, çekiç) ve hayvan sesleri (at, martı) kalabilir. İnsan çalsa da düdük eşya sesidir.
- **Dört kahkaha çıkarıldı** (18,7; 19,9; 30,7; 62,7 s). Başka hiçbir şeyin düzeyi değişmesin diye karışımın kazancı eski hesapla tutuldu. **Bir daha:** hazır ses modülünde (`kit/cards/tools/sound.py`) insan sesi yoktur ve eklenmez.
- **Sayılar:** ses kaydına dokunulmaz. Müzik anlatıcının 6 dB altında, 3 saniyelik pencerelerle izlenir (−8 … +3 dB), "kısma" etkisi yok. Karışım −14 LUFS.
- **Tepe sınırı −2,7 dB.** −1 dB'de AAC kodlaması tepeleri +0,2 dB'ye çıkardı. −2,7 ile biten dosyanın tepesi −2,1 dB oldu.
- **Efekt düzeyleri (anlatıcıya göre):** kapı 0, damga −2, at −5, çivi −6, vuruş −7, düdük −8, para −10, adım −11 … −16, martı −15 … −18 dB.
- **Aynı ses iki kez** (düdük, 41,3-42 s) → çekim ve deneme ayrı ayrı ses istemişti. **Bir daha:** efekt listesi tek yerdedir, bir olay bir ses.
- **Müzik duyguyu izler:** hafif ragtime, ofiste parmak ucunda pizzicato, sus anında tek tutulan yaylı, gişede marştan dörtnala, hapiste ağır. Özgündür, hazır parça yoktur.
- **Ben sesi dinleyemem, yalnız ölçerim.** Bu her gösterimde açıkça söylenir.
- **Whisper:** kendi okuyucusu mp3'te hata verdi (PyAV) → ffmpeg ile 16 kHz tek kanal ham sese çevrilip dizi olarak verilir.
- **Otomatik yazıya dökme (words.py) söylenmeyen kelime uydurabilir** (Colditz) → metin elde olduğu için kelimeler metinden alındı, yalnız zamanlar sesten eşleştirildi. **Bir daha:** `words_en.json` kelime kelime `script.txt` ile karşılaştırılır.
- **Onaylı sesin sonunu değiştirmek** (Colditz): bütün karışım yeniden yapılırsa ses düzeyi her yerde azıcık değişir. Onaylı karışım örneği örneğine tutulur, yeni son aynı düzeye getirilip trampet sesinin içinde 60 ms ile bağlanır (`shorts/colditz/tools/music.py`, `KEEP`).
- **Seste boşluk uzatmak:** ses dosyasına dokunulmaz; gerçekten sessiz yerde (dalga ölçülür, burada 64,90 s) sessizlik eklenir, altyazı süreleri tek sabitten kayar (`VOICE_GAP`, `timing.ts`). Ölçen araçlar da aynı sabiti okur.

---

## 13. Render

- **Final:** 2160×3840 PNG çizim → Lanczos ile 1080×1920; H.264 High, CRF 14, preset slow, yuv420p, bt709; AAC 320 kbps 48 kHz. Sonuç: 2027 kare, 67,57 s, 25,1 Mbit/s, 215 MB.
- **Süre ve bellek (16 GB, 4 çekirdek):**

| Yer | Bellek (şerit başına) | Şerit | Kare başına |
|---|---|---|---|
| Liman (deniz, gemiler, şehir) | yaklaşık 6 GB | 2 | şeritte 49 s, toplamda 25 s |
| Öteki mekânlar | yaklaşık 4 GB | 3 | şeritte 23-35 s, toplamda 8-10 s |

  Toplam 5,5 saat. 14 GB'ın üstünde ekran bağlantısı kopar, kareler beyaz ya da siyah çıkar.
- **Dört şerit, dört mekân aynı anda ya da 3 liman şeridi belleği bitirdi** (boş resimler, beyaz kareler, sonra siyah giysiler) → aşamalı `final.sh`: ağır yer önce, az şeritle. **Bir daha:** yeni bir mekân önce tek başına çizilip belleği ölçülür.
- **Yalnız yüksek çözünürlükte çıkan hata (1356. kare, 45,2 s):** köprünün zemini tek karede 24 piksel sıçradı. Neden: uzun zemin tahtalarının eki kamerayla tam aynı hizadaydı (−188,679 ile −188,674 m); o noktada hesap bölümü sıfıra yaklaşır. `near` değerini büyütmek işe yaramadı, yeniden çizmek aynı hatayı verdi. Ek yeri 2 m kaydırılınca bitti. **Bir daha:** (1) uzun parçaların ek yerleri kameranın yolundan uzak durur, (2) onaydan sonra her çekimden bir kare tam boyda denenir, (3) aynı hata iki kez aynı çıkıyorsa rastlantı değildir, nedeni aranır.
- **Kontrol sırası:** `check_frames.py` (eksik, siyah, boş) → `compare.py` (önizlemeyle 120 piksellik bölge bölge) → kodlama → `check_mp4.py`. Bütün karenin ortalaması 1356'yı kaçırdı, bölgesel karşılaştırma buldu. Normal fark: bütün karede 2,6-4,7; bölgede 8'in üstüne gözle bakılır; bütün karede 10'un üstü hatadır.
- **Önizleme parçaları birleşince 13,6-15,5 s dondu** → ffmpeg'in "concat" dosya listesi zaman tabanı farklı parçalarda dondurur → `concat` **filtresi** kullanılır (`preview.sh`), ardından siyah, donma ve sessizlik aranır.
- **Yarıda kesilme:** her kare ayrı dosyadır; komut yeniden verilince kaldığı yerden sürer. Şüpheli kareler silinmez, ayrı klasöre alınır ve yeniden çizilir.
- **Kare aracı hep aynı kareyi verdi** → kompozisyon süresi kısaydı; bir de başlangıç karesi iki kez ekleniyordu. **Bir daha:** `B-…` kompozisyonları filmin tam boyundadır; ilk iki kare aynıysa araç bozuktur. (Şablonu kurarken aynı tuzağa yine düştüm; şablon artık doğru.)
- **Aynı anda iki paketleme çakıştı** → bir komut, bir paket (`sheets.mjs`). Paketin her biri 280 MB; iş bitince silinir.
- **Uzun iş arka planda çalışır,** komutlar bir dakikayı geçmez. `pgrep -f` kendi kendini bulur, beklemede kullanılmaz. Yalnız kendi başlattığım işlem durdurulur. `rm -rf` kullanılmaz.
- **Teslim:** video tek başına ek dosya olarak gönderilir. Video ve ses dosyası depoya konmaz.

---
- **Deneme klibi dört ayrı tarayıcıyla çizilir** (`shorts/colditz/tools/lanes.mjs`, `test.sh`): bir tarayıcının sekmeleri aynı grafik işlemini paylaşıp birbirini bekliyordu, 4 sekme 1 sekme kadar yavaştı.
- **Dört tarayıcı çizerken beşincisi açılmaz** (Colditz): bellek doldu, bir hattın çizimi bozuldu (Shader Error). Çizim sürerken yalnız biten parçalara bakılır; kontrol karesi gerekiyorsa çizim durdurulur (`film.mjs` biten parçaları saklar).
- **Bir çekim, dik kadraja sığacak genişlikte kurulur.** İki işçi, tezgâh ve testere 52° kamerayla iki yandan kesildi; insanları birbirine yaklaştırmak, dirsekleri gövdeye almak ve kamerayı geri çekmek çözdü. Kenarı çekimin SON karesinde de kontrol et, çünkü kamera ileri gidince dirsek yeniden kesiliyor.
- **Son çizim sürerken deneme** (16 GB, 2 çizim tarayıcısı): aynı anda yalnız BİR küçük deneme tarayıcısı. İki deneme açılınca bellek bitti, sistem denemeyi kapattı ve beyaz kare geldi (final etkilenmedi).
- **Video siyahla değil ışıkla biter** (Colditz): son 17 karede görüntü altın rengi ışıkta erir; siyah kare olmaz, ses de aynı anda söner.
- **Bir ışık bir dizi kare boyunca eksik kalabilir** (Colditz finali, 62-79. kareler, 2,1-2,6 s): çizim parçası bir çekimin ortasında başlayıp aynı tarayıcıda yeni çekime geçince ışıklardan biri gelmedi, parça bitince görüntü bir anda aydınlandı. `compare.py` yalnız iki uçtaki sıçramayı gösterir, sıralamada altyazıların arasında kaybolur. Finalden sonra **`kit/cards/tools/light_steps.py`** çalıştırılır: kesme olmayan yerde "STEP" yazıyorsa o kareler silinir, `final.sh` temiz tarayıcıda yeniden çizer.
- **Finale başlamadan her yeni çekimin ilk ve son karesi 2160×3840 çizilir:** kesik dirsek ve kenara değen kanat ucu küçük önizlemede görülmemişti.

## 14. Açık kalan kusurlar

Bitmiş videoda duruyor, dokunulmayacak; yenisinde olmasın:
- Alıcının diz yaması 8,67-9,0 s arasında kayboluyor (kullanıcı böyle kalmasını istedi).
- Ayaklar birkaç yerde kayıyor (8,9-9,2; 11,4-12,1; 22,4-22,7; 38,9-39,4; 57,5 s; ölçümle bulundu, yeni `walk` duruşlardakini çözüyor).
- Geniş hapis karesinde kapı çerçevesi PRISON yazısının P harfini biraz kapatıyor; kapı üstünde ve tavan kirişlerinde ince beyaz noktalar var.
- Şapkalar yandan görünüşte perspektifle dönmüyor.
- Kızın belinde küçük bir basamak; pazarcı kadının başörtüsü ucu; topuz, baş dönerken arkaya geçiyor.
- Palto giyerken eller şapka kenarına 0,16 D kadar yetişmiyor.

---

## 15. Göstermeden önce kontrol listesi

1. `npx tsc --noEmit -p .` temiz.
2. `film_qc.mjs` ve `motion_qc.mjs`: REACH, EDGE, CAP, HIDE, JUMP, SLIP yok ya da nedeni biliniyor.
3. Her çekimin ilk, orta, son karesi: eller, yüzler, kenarlar yakınlaştırılmış.
4. Hareketli her çekim saniyede 6 kareyle (`six.sh`).
5. Havada duran eşya var mı? Altında temas gölgesi var mı?
6. Yüzün önünde bir şey var mı (direk, tabela, el, şapka, parmaklık, altyazı)?
7. Biri ya da bir şey başka bir şeyin içinden geçiyor mu? Aynı eşya iki yerde mi?
8. Arkada donmuş kimse ya da toz var mı? Altta boş zemin var mı?
9. Yama, düğme, desen dönerken kayboluyor mu?
10. Seste insan sesi olarak yalnız anlatıcı var. Müzik −6 dB, karışım −14 LUFS, tepe −2 dB civarı.
11. Onaylanan hiçbir şey değişmedi (`git diff`).
12. Hatalar saniyesiyle, önce / sonra; düzeltilemeyen açıkça yazılmış. Mesaj Türkçe, video tek başına ek.
