# DERSLER

**Her yeni videoya başlamadan önce bu dosya baştan sona okunur.** Sonra `CLAUDE.md` (kısa kurallar) ve `docs/ARACLAR.md` (hazır kodlar, nasıl kullanılır).

- Bu dosya Parker videosunda ("Köprüyü Satan Adam", Aralık 2026) çıkan hataları, nedenlerini, çözümlerini ve bir daha olmaması için ne yapılacağını anlatır.
- **"Colditz" yazan maddeler** "Hapisteki Uçak" videosundan (24-25 Aralık 2026). O maddelerde saniyeler Colditz videosunun saniyeleridir.
- Colditz bitince kullanıcının o oturumdaki bütün mesajları baştan sona yeniden tarandı. Konulara eklenenlerin dışında üç yeni bölüm var: 16 (savaş ve hassas konular), 17 (hikâye, sürpriz, kurgu), 18 (Colditz'in bütün hata listesi).
- **"Yamaguchi" yazan maddeler** "İki Bombadan Sağ Kurtulan Adam" videosundan (25-26 Aralık 2026); saniyeler o videonundur. Bütün hata listesi: bölüm 19.
- **Lustig** videosunun ("Eyfel Kulesi'ni Satan Adam", 27 Aralık 2026) bütün dersleri, ayarları ve kodlarının yeri: bölüm 22.
- **Juliane** videosunun ("Gökten Düşen Kız", 1-2 Ocak 2027) bütün dersleri, ayarları ve kodlarının yeri: bölüm 24.
- Goddard, Mitchell ve Violet videolarının dersleri `CLAUDE.md`'nin 1-13. bölümlerinde durur; hepsi hâlâ geçerlidir.
- Yeni bir videoda yeni bir ders çıkınca buraya, kendi konusunun altına yazılır. Eski ders silinmez.
- Her maddenin düzeni: **ne oldu** → neden → çözüm → **bir daha:** kural.
- "D" = karakter ölçüsü, 1 D = 0,5 metre. Saniyeler Parker videosunun saniyeleridir.

İçindekiler: [Beğenilenler ve beğenilmeyenler](#0-kullanıcının-beğendiği-ve-beğenmediği) · [Çalışma düzeni](#1-çalışma-düzeni) · [Karakter](#2-karakter) · [Yüz ve ifade](#3-yüz-ve-ifade) · [El ve eşya](#4-el-ve-eşya) · [Kıyafet ve saç](#5-kıyafet-ve-saç) · [Hareket](#6-hareket) · [Kamera](#7-kamera) · [Işık](#8-işık) · [Mekân](#9-mekân) · [Su, duman, efekt](#10-su-duman-efekt) · [Altyazı](#11-altyazı) · [Ses ve müzik](#12-ses-ve-müzik) · [Render](#13-render) · [Açık kalan kusurlar](#14-açık-kalan-kusurlar) · [Kontrol listesi](#15-göstermeden-önce-kontrol-listesi) · [Savaş ve hassas konular](#16-savaş-ve-hassas-konular) · [Hikâye, sürpriz, kurgu](#17-hikâye-sürpriz-kurgu) · [Colditz hata listesi](#18-colditz-hata-listesi) · [Yamaguchi hata listesi](#19-yamaguchi-hata-listesi) · [Hodges](#20-hodges-ann-hodges-göktaşı--1-adım-karakterler-26-aralık-2026) · [Morgan](#21-morgan-bill-morgan-kazı-kazan-hata-listesi-26-aralık-2026) · [Juliane](#24-juliane-gökten-düşen-kız-1-2-ocak-2027) · [Backrooms](#23-backrooms-dünyanın-en-zeki-adamı-1-bölüm-29-aralık-2026) · [Lustig](#22-lustig-videosu-he-sold-the-eiffel-tower-twice-27-aralık-2026)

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
### Colditz: çok beğendi (yeni videoda bu fikirlerin benzeri aranır)
| Ne | Sözü | Neden iyiydi |
|---|---|---|
| **Bölünmüş ekran:** üstte uçak, altta gardiyanlar (4,5-8,4 s) | "bölünmüş ekran ve gardiyanlar harika, onlara dokunma" | Ev kesilip açılmış gibi: üst katta esirler uçağı yapıyor, hemen altlarında iki gardiyan çay içiyor, çaya tavandan talaş düşüyor. İzleyici biliyor, gardiyanlar bilmiyor; şaka yazısız anlaşılıyor |
| **Düşen takma bıyık** (15,5-17,0 s) | "çok beğendiklerim" | Tek fikir, bir buçuk saniye: Tombul Esir gardiyan kılığında, bıyığı düşüyor, gözü yana kayıyor. Sonuç yüzde okunuyor |
| **Kâğıt uçak** (24,7-28,3 s) | "çok beğendiklerim" | Görünmeyen rüzgârı gösteriyor; küçük bir eşya büyük fikri anlatıyor |
| **Canlanan plan** (39,8-45,4 s) | "çok beğendiklerim" | Mavi kâğıttaki çizim kendi hareket ediyor. Karışık düzenek (küvet, ip, uçak) 5,6 saniyede anlaşılıyor ve bunun yalnız bir plan olduğu belli |
| Karakterler | "hepsini çok beğendim" | 10 ana kişi, 7 arka plan esiri, bugünden ve 2000 yılından 4 kişi, uçuş alanında 9 seyirci; hepsi siluetinden ayrılıyor |
| Mekânlar ve uçak | "çok beğendim" | Her yerin kendi ışığı: soğuk kar, sıcak fener, parlak 2000 yılı |
| Uçuş alanı, gökyüzü, gerilen ip | "harika olmuş", "gökyüzü ve gerilen ip harika" | Sıcak ışık, açık ve dolu hangarlar, birbirinden farklı seyirciler, her karede bağlı ip |
| Dört zor hareket denemesi | "4 test videosunu çok beğendim" | Önce deneme olarak onaylandı, sonra filmde aynen kullanıldı |
| Uzayan son sahne | "Finali beğendim" | Uçuş 5,9 saniye, uçak büyük, yumuşak bitiş |

### Colditz: beğenmedi, düzelttirdi (bir daha yapma)
| Ne | Doğrusu |
|---|---|
| Uyuyan mahkûmun mavi-beyaz çizgili pijaması | Mahkûma çizgili pijama giydirilmez, toplama kampını hatırlatıyor. Düz hardal sarısı oldu (bkz. 16) |
| Uçak fikri doğmadan önce duvarda uçak ve kanat çizimleri | Önce kuş çizimleri, eski takvim, manzara; uçak çizimi ancak fikirden sonra (bkz. 17) |
| Çatıda dökülmüş süt gibi duran, yuvarlak lekeli kar | Kalın, kenarı yumuşak, gölgesi hafif mavi kar (bkz. 10) |
| Havada biten tahta, çatıya oturmayan direkler | Her direk demir pabuçla taban kirişine oturur |
| Düz ve boş hangarlar, tabelanın altından görünen ağaçlar, örtülü araba | Kapı, pencere, metal doku, içeride planörler; işe yaramayan eşya kaldırılır |
| Seyircinin elinin büyükannenin gözünü kapatması | Kimsenin eli veya kolu başkasının yüzüne gelmez, hareket ederken de |
| Pilotun kolunun ve dirseğinin gövdeden dışarı çıkması | Kollar ve gövde kokpitin içinde, dışarıda yalnız baş ve omuzlar |
| Pilotun koltuğa oturmaması, kokpit kenarının ağzını kapatması | Tam minderde oturur, yüzün tamamı görünür, araçla birlikte hareket eder |
| İlk 2 saniyede Bill ve Jack'in neredeyse hiç kıpırdamaması | Kamera ve karakterler ilk kareden hareketli (bkz. 17) |
| En önemli anın (uçuşun) kısa ve küçük kalması, videonun birden bitmesi | 5-6 saniye, büyük, yumuşak bitiş (bkz. 17) |
| Herkesin elleri belinde durması | Pozlar farklı ve canlı |

---

## 1. Çalışma düzeni

- **Yalnız söylenen değişir.** Bir kez onaylanmış karakter dosyasına istenmeden dokundum (burun kızarıklığı, çizgi yarıçapı). Geri alıp söyledim. **Bir daha:** onaylanan şey donmuştur. Başka bir kusur görülürse yazılır ve sorulur, sessizce düzeltilmez. Değişiklikten sonra `git diff` okunur.
- **En yeni söz kazanır.** Kısa polisin yüzü için ilk tarif sonradan değişti. **Bir daha:** yeni söz aynı anda `PLAN.md`'ye yazılır ve eskisinin yerine geçer.
- **Sıra:** karakterler → mekânlar → zor hareketlerin denemesi → her sahnenin baş, orta, son karesi → sesli önizleme → final → commit, push, main. Her adımda onay beklenir. Kullanıcı "bekleme" derse beklenmez, ama **final render onaysız başlamaz.**
- **Göstermeden önce hatayı ben bulurum.** Eller, yüzler, kenarlar yakınlaştırılır. Hata saniyesiyle yazılır, önce / sonra gösterilir. Düzeltilemeyen açıkça söylenir. Bu düzende kullanıcının bulduğu hata sayısı adımdan adıma azaldı.
- **Senaryodan sapma söylenir.** Parker'da diploma yere düşmedi (yamuk asılı kaldı), 9. sahnede kamera köprü boyunca uçmadı (kesme oldu), tavuklar yoktu, hücre kapısı çarpmadı (gardiyan kilitledi). **Bir daha:** sahne listesi baştan uygulanabilir yazılır, sapma önizlemeyle birlikte bildirilir.
- **Yaptığımın yan etkisi:** bir düzenleme, karışımı dosyaya yazan satırı sildi. **Bir daha:** düzenlenen araç hemen bir kez çalıştırılır.
- **Final sürerken bulunan kusur** görüntü donmuşsa düzeltilmez, saniyesiyle bildirilir ve karar kullanıcıya bırakılır (diz yaması böyle kaldı).
- **Mesaj iş sürerken gelir** (Colditz'de sekiz kez): yeni söz hemen `PLAN.md`'ye kelimesi kelimesine yazılır, süren çizim boşuna durdurulmaz, istenen düzeltilir, sonra **kalınan yerden** devam edilir. Bitmiş iş baştan yapılmaz.
- **"Son kararım bu" bütün eski mesajların yerine geçer,** eski izinlerin de (ilk mesajdaki "main'e birleştir" gibi). Yeni mesajda olmayan bir izin kendiliğinden kullanılmaz, sonda tek cümleyle sorulur.
- **"Uyuyorum, bekleme" denince** adımlar beklemeden sürer, her adımda commit + push yapılır, final ise yine onay bekler.
- **"Onaylandı, dokunma" ölçülerek korunur:** yeni önizleme ile onaylı önizleme kare kare, ses örnek örnek karşılaştırılır. Colditz'de son sahne uzarken ses 64,62 saniyeye kadar aynı kaldı.
- **Zaman kazandıran:** onaylı bölümün finali kendi paketiyle hemen başladı, bu sırada yalnız son sahne düzeltildi. İki final klasörü sonda birleşti.
- **Bir düzeltme yeni bir hata çıkarabilir** (çocuğun çorabı düzelince bacağı altından göründü). **Bir daha:** düzeltilen yerin çevresi de yeniden çizilip bakılır.
- **Zor hareketler sessiz video olarak gösterilir, kare olarak değil** (Yamaguchi; kullanıcı: "Bana kareleri değil, bütün testlerin VİDEOLARINI gönder"). **Bir daha:** hareket denemesi her zaman kısa MP4'tür.
- **"Önceki mesajımdaki 'dur, onayımı bekle' geçersiz"** (Yamaguchi) → yeni mesaj yalnız o cümleyi kaldırdı, işin geri kalanı aynı kaldı. Söz `PLAN.md`'ye yazıldı, durmadan sürdü.
- **Gece önizleme, sabah onay, sonra final** (Yamaguchi): önizleme aynen onaylandı. Bunu sağlayan: her çekim çizilmeden ölçüldü, sonra saniyede 6 kareyle bakıldı, düzeltilen çekim tek başına yeniden çizildi.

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
- **Aynı kişinin genci ve yaşlısı** (Colditz, iki Bill): aynı gözler, aynı gülümseme ve tek ortak işaret (bordo atkı) kalır; saç, kırışık, kıyafet değişir. İkisi yan yana çizilip bakılır.
- **İki ayrı zamanın insanları karışmaz:** 2000 yılının kişileri ayrı listededir ve savaş sahnelerine hiç girmez.
- **Beyaz baş yerine doğal ten** (Yamaguchi): temiz sargı ve is beyaz yüzde görünmezdi. Karar kullanıcıya söylendi, onaylandı.
- **Bebek:** başı annesinin başının yaklaşık yarısı (0,47). İlk çizimde baş çok büyüktü, gövde görünmüyordu (**kullanıcı**) → kundak gövdesi, ayak ucu yuvarlak, annenin iki eliyle tutulur, başı bir kolun üstünde.
- **Gerçek bir halktan kişiler karikatür olmaz** (Yamaguchi): aynı çizim dili, doğal göz ve ten, kişiler saç, kaş, yaş, boy ve kıyafetle ayrılır.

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
- **Esneme bıyığın altında kayboluyordu** (Colditz, tombul gardiyan) → ağız açılınca bıyık yukarı kalkar.
- **Kaşlar saça giriyordu** (Tombul Esir) → saç çizgisi ile kaş arasında boşluk bırakılır.
- **Gözyaşı:** gözleri dolu demek akan su demek değildir. Son sahnede damla fazla büyüktü, 0,22'ye indi.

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
- **Genel kural (kullanıcı Colditz'de her adımda tekrarladı): kimsenin eli veya kolu başkasının yüzüne gelmez, hareket ederken de.** Kendi yüzüne de değmez: Bill'in kalkan eli önce gencin saçına, sonra kendi yanağına değdi (65,7-66,6 s) → el göğüs hizasında kaldı.
- **El kendi saçının arkasında kalıyordu** (planı gösteren Bill, 36,3 s'de aşçının kolu) → el saçtan uzağa, öne alındı.
- **Eşya başkasının koluna değiyordu:** fener iri adamın dirseğine (17-18 s), döşeme tahtası omzunun arkasına (34,3 s), havaya atılan şapkalar ellerin üstüne (50,0 s). **Bir daha:** eşyanın bütün yolu çevresindeki herkesin koluyla karşılaştırılır.
- **Havada duran küçük parça:** rulo planın ucundaki halka. Eldeki eşyanın her parçası yakından bakılır.
- **Kol gövdenin içine giriyor, iki el üst üste biniyordu** (Yamaguchi, **kullanıcı**) → sol elin "dışa" değeri eksi yazılmıştı → `lib/arms.ts` + `tools/arms_qc.mjs` herkesi her mekânda, nefes alırken ve yürürken çizmeden ölçer. **Bir daha:** yeni kişi ve yeni mekân önce bu ölçümden geçer; ölçüm eski hatayı da bulabiliyor mu diye bir kez bozuk pozla denenir.
- **Ölçüm tek başına yetmez:** patronun karnının arkasında kalan el ve kumaşa değmeyen el yalnız gözle bulundu.
- **El, karşısındakinin defterinin arkasında kayboldu** (Yamaguchi, ofis, **kullanıcı**) → iki kişi ayrıldı. **Bir daha:** konuşan iki kişinin elleri ve eşyaları arasında boşluk kalır, dört el de görünür.
- **Elin gölgesi koldan kopuktu** (Yamaguchi, 60-65 s): el düz bir top olarak çizildiği için gölge vermiyordu → kolun ucuna görünmeyen, yalnız gölge veren bir top kondu (`SHADE`, `lib/chars.ts`).

---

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
- **Saç teli başın kenarında kendi üstüne katlanıyordu** (Yamaguchi) → tel, başın kenarında kesilir (`lockPath`, `LIMB`). Kır şakak ayrı tutamla değil, aynı saçın üstüne ince gri çizgiyle boyanır; ayrı tutam peruk gibi durur.
- **Diz gömleğin içinden çıkıyordu** (çömelirken ve koşarken) → paça gömleğin ucundan başlar (`hemClip`). **Oturan kişinin gömleği kâse gibiydi** → etek ucu belde kalır (`tightHem`).
- **Kuşaktaki düğüm haç gibi okundu** → düz bant. Her işaretin uzaktan neye benzediğine bakılır.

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
- **Örtü, kapı, kanat hiçbir şeyin içinden geçmez** (Colditz): kapı bavulun içinden geçti, maketin kanadı ziyaretçinin yüzüne girdi, kanat ucundaki kumaş üst üste bindi; savrulan örtüden vazgeçildi. Neden: büyük ve ince parçaların süpürdüğü alan hesaba katılmadı. **Bir daha:** açılan kapının yayı ve kanadın ucundan ucuna alanı kuşbakışı boş olur; örtü uçurulmaz, kenarda birinin elinde durur.
- **Pozlar farklı olur:** "herkes elleri belinde durmasın". Aynı karede iki kişinin kol duruşu aynı olmaz.
- **Uçuş gibi hareketlerde titreme** kare farkının ikinci farkıyla ölçülür: çekim boyunca düz kalmalı, tek karede sıçramamalı.
- **Tren sözü gelmeden görünüyordu** (Yamaguchi, 29,7 s) → önce gar için ayrı çekim kondu, tren tam kelimesinde girdi (17).
- **Savrulma sahnesi** (Yamaguchi, test 4): kişi bütün olarak döner, kollar açık, yüz görünür; acı gösterilmez, düştüğü yerde toz kalkar.

---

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
- **Kanat ucu da kenarda kesilir** (65,3 s) → uçak biraz uzaktan başlatıldı; `edge_qc.mjs` artık kanat uçlarını da yazar.
- **Dikey karede çok kişi:** iki işçi yan yana sığmadı (atölye denemesi), 46,1 s'de çekiç tutan el kesildi, 48,7 s'de askerin yüzü kapı kanadının arkasında kaldı. Çekimin son karesi de bakılır.
- **Kameranın hızı da ölçülür** (Yamaguchi, `tools/lens_qc.mjs`): bakılan noktanın saniyede kare yüksekliğinin kaçta kaçı kadar kaydığı. 0,004'ün altı donuk, 0,6'nın üstü hızlı. Ofis konuşması 0,006 idi, donuk duruyordu → 0,05-0,07; yıkıntı ve eşya çekimleri üçte bir yavaşlatıldı (0,46-0,55).
- **Altyazı ele ya da yüze gelince** poz değil, yalnız kameranın bakışı biraz çevrilir (`lift`, `aimed`, `scenes/kit.ts`): onaylı hareket aynı kalır.

---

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
- **Batan güneş düz ve donuk bir daireydi** (68,7 s) → çekirdek parlak, çevresinde altın renkli hale, gökyüzü biraz koyu. Güneş ancak çevresinden aydınlıksa parlak görünür.
- **Tek yumuşak beyaz ışık** (Yamaguchi): bir kez yükselir, bütün kareyi doldurur, bir an bembeyaz kalır, yumuşakça söner. Işık kareyi doldurmadan kesme yapılınca sıçrama gibi duruyordu (14,4 s). Ölçü: kare ortalaması yükselirken hiç geri düşmez. Kod: `lib/whitelight.ts`.

---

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
- **Final sahnesinin yeri en güzel yer olur** (kullanıcı, uçuş alanı): sıcak ışık, dolu ve açık hangarlar, birbirinden farklı insanlar, rüzgârla dolan tulum. Düz duvar, boş kutu bina ve ne olduğu anlaşılmayan eşya konmaz.
- **Tabela gerçekten bir yere asılır:** altından arkadaki ağaçlar görünüyorsa duvar eksiktir.
- **Kendi videosunu ele veren eşya duvara asılmaz** (bkz. 17).
- **Uzak tepeler** kamera dönünce dikey çizgiyle kesiliyordu → tepeler çepeçevre halka olarak kuruldu.
- **Yıkıntı köşeli oyuncak taşlara benziyordu** (Yamaguchi, **kullanıcı**) → farklı boyda kırık kiremit, sıva, çıta, tahta, kâğıt, binlerce kırıntı, hepsinin üstünde toz (`lib/bits.ts`).
- **Zeminin bittiği yerde yeşil boşluk göründü** (ofis, Nagazaki, **kullanıcı**) → zemin duvara kadar ve kameranın arkasına kadar uzatıldı. **Bir daha:** her mekân kamera sağa ve sola kaymış olarak da çizilir (`P…m` kompozisyonları).
- **Oturanın bacağı bankın içindeydi** (**kullanıcı**) → iki bacak bankın önünden iner, taban yere basar, her ayağın altında gölge. Oturma yüksekliği bacaktan hesaplanır; `arms_qc.mjs legs` oturan herkesi koltuğun kutusuyla karşılaştırır.
- **2000'li yıllar** yalnız final mekânında: köprü, feribot, balkonlu evler, ince lamba. 1945 sahnelerinde modern eşya yok; okunur tabela, logo, bayrak hiçbir yerde yok.

---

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
- **Dökülmüş süt gibi kar** (Colditz, çatı; kullanıcının sözü). Neden: kar, kiremidin üstüne boyanmış beyaz bir lekeydi; kalınlığı, kenarı, gölgesi yoktu. Çözüm: kar **ayrı ve kalın bir ağ**dır; kenarı yuvarlanarak biter, ışığa bakmayan yanı mavidir (#9FB8E2), demir korkulukların arkasında birikir, arada çıplak kiremit kalır (`roofSnow`, yürüyüş tahtasında `deckSnow`). **Bir daha:** yakından görünen kar asla yalnız doku değildir. Yağan kar ise tane tane çizilir (yukarıda "Kar yağışı").
- **Kar ağı görünmüyordu ama gölgesi vardı** → üçgenler ters yöndeydi → çevrildi (bkz. 9, at).
- **Yangın dumanı hortuma benziyordu** (Yamaguchi, **kullanıcı**) → yerden geniş başlar, yükselir, yayılır, gökyüzünde erir (`lib/smoke.ts`, `fireSmoke`). **Yıkık evin üstündeki duman uçan kayalara benziyordu** → aynı yumuşak duman ve gri gökyüzü.
- **Bulutun alt kenarı yırtık kâğıt gibiydi** → koyu gökyüzünün önündeki açık renkli tepelerdi, patlama sonrası çizilmez.
- **Bomboş mavi gökyüzü** (9,5 s) → ince yüksek bulutlar. Bulut denizi: `lib/clouds.ts`.

---

## 11. Altyazı

- Montserrat 900, 96 px, 20 px siyah kenar, yumuşak gölge; yükseklik 0,67; en çok genişliğin %70'i; bütün sözcükler aynı boyda.
- Sözcük gelirken küçük bir zıplama: −14, −6, +2 px (iki karede 1,03 ve 1,02 büyüme). Sonraki sözcük gelene kadar ya da bitişinden 10 kare sonrasına kadar durur.
- **0,64-0,70 yükseklik bandı boş kalır:** yüz ve el buraya girmez. Yanda sarkan el tam buraya düşer: uzak çekimde yüzü 0,24-0,29'a almak eli bandın üstüne taşır.
- Sözcükler senaryoyla tek tek karşılaştırılır; Whisper özel adları ve sayıları başka yazabilir (`words.py` farkları listeler).
- **Altyazının bandı deneme çekilirken de boş bırakılır:** onaylı iki uçuş denemesinde yazıya yer kalmamıştı, filmde kamera biraz yükseltildi. **Bir daha:** denemeler altyazılı bakılır.
- Kesmeden sonra da ekranda kalan kelime yeni çekimin ilk karesindeki yüzü ve eli de etkiler (14,1 s).

---

## 12. Ses ve müzik

- **YENİ KURAL (24 Aralık 2026): karakterlerden hiç ses çıkmaz.** Gülme, bağırma, ağlama, şaşırma yalnız ifade ve hareketle gösterilir. Tek insan sesi anlatıcıdır. Eşya sesleri (damga, para, kapı, çekiç) ve hayvan sesleri (at, martı) kalabilir. İnsan çalsa da düdük eşya sesidir.
- **Dört kahkaha çıkarıldı** (18,7; 19,9; 30,7; 62,7 s). Başka hiçbir şeyin düzeyi değişmesin diye karışımın kazancı eski hesapla tutuldu. **Bir daha:** hazır ses modülünde (`kit/cards/tools/sound.py`) insan sesi yoktur ve eklenmez.
- **MÜZİK AYARI DEĞİŞTİ (Lustig, 27 Aralık 2026):** anlatıcı konuşurken müzik 20 dB aşağıda, aralarda yaklaşık 4 dB yukarı; sayılar bölüm 22.5. Aşağıdaki -6 dB maddeleri eski videoların kaydıdır, yeni videoda kullanılmaz.
- **Sayılar (eski ayar):** ses kaydına dokunulmaz. Müzik anlatıcının 6 dB altında, 3 saniyelik pencerelerle izlenir (−8 … +3 dB), "kısma" etkisi yok. Karışım −14 LUFS.
- **Tepe sınırı −2,7 dB.** −1 dB'de AAC kodlaması tepeleri +0,2 dB'ye çıkardı. −2,7 ile biten dosyanın tepesi −2,1 dB oldu.
- **Efekt düzeyleri (anlatıcıya göre):** kapı 0, damga −2, at −5, çivi −6, vuruş −7, düdük −8, para −10, adım −11 … −16, martı −15 … −18 dB.
- **Aynı ses iki kez** (düdük, 41,3-42 s) → çekim ve deneme ayrı ayrı ses istemişti. **Bir daha:** efekt listesi tek yerdedir, bir olay bir ses.
- **Müzik duyguyu izler:** hafif ragtime, ofiste parmak ucunda pizzicato, sus anında tek tutulan yaylı, gişede marştan dörtnala, hapiste ağır. Özgündür, hazır parça yoktur.
- **Ben sesi dinleyemem, yalnız ölçerim.** Bu her gösterimde açıkça söylenir.
- **Whisper:** kendi okuyucusu mp3'te hata verdi (PyAV) → ffmpeg ile 16 kHz tek kanal ham sese çevrilip dizi olarak verilir.
- **Otomatik yazıya dökme (words.py) söylenmeyen kelime uydurabilir** (Colditz) → metin elde olduğu için kelimeler metinden alındı, yalnız zamanlar sesten eşleştirildi. **Bir daha:** `words_en.json` kelime kelime `script.txt` ile karşılaştırılır.
- **Onaylı sesin sonunu değiştirmek** (Colditz): bütün karışım yeniden yapılırsa ses düzeyi her yerde azıcık değişir. Onaylı karışım örneği örneğine tutulur, yeni son aynı düzeye getirilip trampet sesinin içinde 60 ms ile bağlanır (`shorts/colditz/tools/music.py`, `KEEP`).
- **Seste boşluk uzatmak:** ses dosyasına dokunulmaz; gerçekten sessiz yerde (dalga ölçülür, burada 64,90 s) sessizlik eklenir, altyazı süreleri tek sabitten kayar (`VOICE_GAP`, `timing.ts`). Ölçen araçlar da aynı sabiti okur.
- **Kalabalık sesi de yoktur** (kullanıcı, Colditz'de dört kez): uğultu, tezahürat, alkış, sevinç sesi eklenmez. Karakterin ağzı cümle okur gibi oynamaz. Heyecan yüzle, elle, müzikle anlatılır.
- **Kelime başları erken işaretlenmişti** (20 kelime, en çok 0,9 s; bazıları sessizliğe denk geliyordu) → kelime zamanları sesin sessizlikleriyle karşılaştırılıp düzeltildi. **Bir daha:** altyazıdan önce bu karşılaştırma yapılır; `sound_check.py` sessizlikte duran altyazıyı listeler.
- **Colditz sonucu:** kayma 0,0 ms, −14,2 LUFS, tepe −2,0 dB, müzik anlatıcının 6 dB altında, son 1,4 saniyede müzik sessizliğe iner.
- **Hafif ortam sesi** (Yamaguchi): rüzgâr, böcek, motor, tren, martı, kâğıt; anlatıcının yaklaşık 18 dB altında. Patlama için çarpıcı efekt kullanılmadı.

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
- **Colditz finali:** 2124 kare, 70,8 s, 22,9 Mbit/s, 206 MB; 2 saat 55 dakika. Kare başına şeritte ortalama 10 saniye. Üç şerit birlikte (iki onaylı bölümde, bir son sahnede) belleğe sığdı.
- **"Context Lost" yazısı** 21 kez çıktı, araç o parçayı her seferinde temiz tarayıcıda yeniden çizdi. Tek başına hata değildir; ölçüm (`check_frames`, `compare`, `light_steps`) temizse bırakılır.
- **Final dosyasının kendisi de kontrol edilir:** siyah kare, donma, ses kayması, her çekimin baş, orta, son karesi MP4'ün içinden bakılır.
- **Yamaguchi finali:** 1943 kare, 64,77 s, 23,5 Mbit/s, 193 MB; 3 saat 15 dakika. Üç şerit bütün mekânlarda (deniz, şehir ve gemiler dahil) 12 GB belleğe sığdı; kare başına şeritte 15-26 saniye. Önce ağır yer tek başına iki şeritle ölçüldü, sonra üçe çıkıldı.
- **Bilerek bembeyaz olan an** `check_frames.py` ve `check_mp4.py` için "boş" ve "donuk" sayılır (Yamaguchi, 14,6-15,2 ve 44,8-45,4 s) → hata değildir, ama her seferinde kare numarasıyla doğrulanır.
- **`FLASH` işareti** hızlı kamera, yürüyen kişi, çit ve altyazı değişiminde de çıkar → final ve onaylı önizleme aynı beş karede üst üste konup bakılır; ikisi aynıysa bırakılır.

---

## 14. Açık kalan kusurlar

Bitmiş videoda duruyor, dokunulmayacak; yenisinde olmasın:
- Alıcının diz yaması 8,67-9,0 s arasında kayboluyor (kullanıcı böyle kalmasını istedi).
- Ayaklar birkaç yerde kayıyor (8,9-9,2; 11,4-12,1; 22,4-22,7; 38,9-39,4; 57,5 s; ölçümle bulundu, yeni `walk` duruşlardakini çözüyor).
- Geniş hapis karesinde kapı çerçevesi PRISON yazısının P harfini biraz kapatıyor; kapı üstünde ve tavan kirişlerinde ince beyaz noktalar var.
- Şapkalar yandan görünüşte perspektifle dönmüyor.
- Kızın belinde küçük bir basamak; pazarcı kadının başörtüsü ucu; topuz, baş dönerken arkaya geçiyor.
- Palto giyerken eller şapka kenarına 0,16 D kadar yetişmiyor.
**Colditz** (kullanıcıya söylendi, onaylı olduğu için dokunulmadı):
- 11,3-14,1 s: sabahlıklı yaşlı subayın eteğinin altından ince renkli çizgili pijama paçası görünüyor. Bitmiş videoda kalır, ama bundan sonra mahkûmda böyle bir çizgi de olmaz (bkz. 16).
- 31,5 s: kapı açılırken Jack'in yüzünün yarısı kısa süre kapının arkasında.
- 46-48 s: altyazı aşçının kâse tutan eline değiyor; 59,5-61 s: "eighty-three" yaşlı Bill'in eline çok yakın.
- 61-64 s: uzun otla biçilmiş pist arasındaki çizgi biraz sert.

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
10. Seste insan sesi olarak yalnız anlatıcı var. Müzik konuşurken −20 dB (bölüm 22.5), karışım −14 LUFS, tepe −2 dB civarı.
11. Onaylanan hiçbir şey değişmedi (`git diff`).
12. Hatalar saniyesiyle, önce / sonra; düzeltilemeyen açıkça yazılmış. Mesaj Türkçe, video tek başına ek.
13. Savaş, hapis gibi konularda 16. bölümün yasak listesi tek tek bakılmış.
14. Hiçbir sürpriz söylenmeden önce görünmüyor: her sürprizin ilk göründüğü kare yazılmış (bkz. 17).
15. İlk 2 saniyede kamera ve en az iki kişi belirgin hareket ediyor.
16. En önemli an 5-6 saniye ve büyük; video yumuşak bitiyor.
17. Kimsenin eli, kolu, eşyası başkasının ya da kendi yüzüne gelmiyor (`faces_qc.mjs`); araçtaki kişinin kolu gövdenin içinde (`cockpit_qc.mjs`).
18. Örtü, kapı, kanat, ip hiçbir şeyin içinden geçmiyor.
19. Dirsek ve kanat uçları çekimin son karesinde de kadrajda (`edge_qc.mjs`).
20. Finalden sonra `light_steps.py`: kesme olmayan yerde ışık sıçraması yok.
21. Sessizlikten sonra gelen kelimelerin altyazısı sesin dalgasıyla ölçülmüş; `qc.log` içindeki `ZFIGHT` satırlarına taslakta bakılmış (Lustig).
22. Yüzde gölge ya da renk tülü yok; arka arkaya iki sahne aynı açıdan değil; bütün eşyalar dönemine uygun, gazete adı uydurma (Lustig).

---

## 16. Savaş ve hassas konular

Colditz (2. Dünya Savaşı, esir kampı) için kullanıcının koyduğu kurallar. Her savaş, hapis ya da acı içeren konuda geçerlidir.

- **Mahkûma çizgili pijama ya da çizgili takım giydirilmez.** Ne oldu: arka plandaki uyuyan mahkûma mavi-beyaz çizgili pijama çizmiştim. Neden kötü: toplama kampını hatırlatıyor. Çözüm: düz hardal sarısı; yüz, saç, başlık aynı kaldı. **Bir daha:** savaş ve hapis konusunda bütün mahkûm kıyafetleri ilk çizimde düz renktir (hardal, haki, kahverengi, gri; yama ve örgü olabilir). Paça, manşet gibi görünen küçük yerlere de bakılır.
- **Kesin yasak:** Nazi sembolü, gamalı haç, Hitler, selam, kan, ölüm, ateş eden silah. **Bayrak da yok:** hiçbir ülkenin, hiçbir yerde (kale, müze, uçak, uçuş alanı).
- **Gardiyanlar** sade gri üniformalıdır: sembol, rütbe, kol bandı, rozet yok. Komik olan onların habersizliğidir.
- **El sallama selama benzemez:** dirsek bükük, el iki yana sallanır; düz ve öne uzanmış kol çizilmez.
- **Kan gibi duran leke de yasaktır:** kar üstünde kırmızı kiremit kana benzedi (27 s), çatı gri arduvaz oldu.
- **Kişiler gerçek kişilere benzetilmez,** gerçek fotoğraf, film karesi, şarkı, logo kullanılmaz.
- **Gerçekte olmayan şey gerçekmiş gibi gösterilmez:** küvetle fırlatma yalnız plandı, bu yüzden mavi kâğıtta canlandı, sonra gerçeğe dönüldü.
- **Kaynakta doğrulanamayan ayrıntı kullanıcıya söylenir** (çarşafın mavi-beyaz karesi kullanıcının isteğiydi, kaynakta bulunmadı).
- **Rüzgâr tulumu bayrak değildir,** düz turuncu-beyaz kumaş olarak uçuş alanında istenmiştir.

**Yamaguchi (iki atom bombasından sağ kurtulan adam) için eklenenler:**
- **Saygılı, duygulu, gerilimli;** komik sahne, alay, abartılı yüz yok.
- **Yara, kan, ceset, acı çeken insan gösterilmez.** Yanık yalnız temiz beyaz sargı, kuru gri is ve yıpranmış kıyafetle anlatılır; is hiçbir zaman kırmızı, kahverengi ya da mavi olmaz.
- **Patlama bulutu yalnız uzaktan;** yıkık şehirde duman, yıkıntı ve boş sokak var, kimse yok.
- **Uçakta ve bombada işaret, yazı, bayrak yok.** Bomba yalnız dışarıdan, en çok 2 saniye ve sözünden hemen önce.
- **Beyaz ışık yanıp sönmez** (ışığa duyarlı izleyici ve saygı).
- **Umutla biter:** yaşlı adam güneşli, yeşil Nagazaki'nin üstünde, beyaz kuşlar, görüntü sıcak ışıkta erir.

---

## 17. Hikâye, sürpriz, kurgu

- **Sürpriz, metinde söylenmeden önce görüntüde belli olmaz.** Ne oldu: Bill kara bakarken duvarda uçak çizimleri vardı, oysa fikir daha doğmamıştı. **Bir daha:** sahne listesine her sürpriz için "söylendiği saniye, ilk göründüğü kare, o zamana kadar ne görünür" yazılır. Colditz'in listesi:

| Sürpriz | Söylendiği an | O zamana kadar görünen |
|---|---|---|
| Karın yukarı uçması | 23,9 s "up!" | Bill sıkılmış, pencere; ilk taneler 22,5 saniyede ters gider |
| Uçak fikri | 25-27 s "glider" | Duvarda kuşlar, takvim, manzara |
| Uçağın çarşaftan yapılması | 35 s "sheets" | Loş ışıkta çıplak iskelet; ortada hiç kareli kumaş yok |
| Uçağın uçması | 67-68 s "flies!" | Gerilen ip, koşan uçak, yükseliş |

- **İlk 2 saniye** izleyicinin kaydırıp kaydırmayacağına karar verdiği andır. Kamera ilk kareden yaklaşır, bir kişi koluyla gösterir, öteki bir şey yapar (feneri kaldırır), ışık gezer. Donuk ya da yavaş açılış olmaz.
- **İlk sahne en güçlü fikirle başlar:** gizlice yapılan koca uçak ve bir kat aşağıda habersiz gardiyanlar.
- **En önemli an kısa ve küçük kalmaz.** Ne oldu: uçuş 2 saniyeden kısaydı, uçak uzakta küçüktü, video "flies!" der demez bitiyordu. Neden: görüntü, sesin bıraktığı süreye sıkışmıştı. Çözüm: sesin sessiz yerine 2 saniye eklendi (ses kesilmeden, hızlanmadan), uçuş üç çekim oldu:
  1. yükselir, seyirciler izler, müzik büyür (yaklaşık 2 s);
  2. yakından ve büyük, sürücünün yüzü net, asıl cümle tam burada (yaklaşık 2 s);
  3. duygu: kahramanın yüzü önde, uçak arkada uzaklaşır (yaklaşık 2 s).

  **Bir daha:** sahne listesi yazılırken en önemli an seçilir, ona 5-6 saniye ayrılır, ses kısa ise boşluk baştan planlanır ve kullanıcıya söylenir.
- **Video birden bitmez:** son kelimeden sonra 2-2,5 saniye kalır, müzik yumuşakça söner, görüntü altın ışıkta erir (son 17 kare). Siyah kare yok.
- **Ekranda ne söyleniyorsa o görünür.** Her kelimenin karesi `PLAN.md`'de tabloya yazılır, sahne kareleri filmin kendi saniyelerinden alınır.
- **Boş an yok:** çekimlerin çoğunda karakter vardır. Colditz: 39 çekim, ortalama 1,8 s (en kısa 0,7, en uzun 3,6 s), ilk 25 saniyede 13 çekim.
- **Espri tek fikirdir:** kur, bir kez göster, tepkiyi yüzde tut, kes. Yazıyla açıklanmaz.
- **Aynı anda iki yer göstermek gerekiyorsa** kesme yerine ev kesilip açılır (üst kat, alt kat). Kod: `shorts/colditz/lib/guardroom.ts`, `scenes/s1.ts`.
- **Yeri değişen espri söylenir:** gözcü ve gardiyan şakası 6. sahneden 5. sahnenin sonuna alındı ("behind a fake wall"), çünkü 6. sahne 4,6 saniyede üç iş gösteriyordu.
- **İlk 4,5 saniye tek hareket, üç yer** (Yamaguchi): aynı adam, aynı adım, karede aynı nokta; tarla yolu, yıkık şehir, Nagazaki sokağı. Bütün hikâye bir bakışta anlaşılır.

---

## 18. Colditz hata listesi

Kimin bulduğu yazılıdır. Ayrıntısı olanın yanında bölüm numarası var.

| Nerede | Hata | Neden | Çözüm |
|---|---|---|---|
| Karakterler | çizgili pijama (**kullanıcı**) | dönemin çağrışımı düşünülmedi | düz hardal (16) |
| Karakterler | rulo planın halkası havada | rulonun ucu ayrı çizilen bir parçaydı, tam oturmuyordu | ucuna oturtuldu (4) |
| Karakterler | esneme bıyık altında, kaş saçta, kol atkının üstünde | parçalar tek tek bakılmıştı | ağızla kalkan bıyık, kaşa boşluk, kol atkının altında (3) |
| Karakterler | çorap düzelince bacak altından çıktı | düzeltmenin yan etkisi | bacak da daraltıldı (1) |
| Kale | duman ışık huzmesi gibi, duvarda beyaz kartlar, sapı kesik sazlar | düz ve parlak doku | kıvrılan soluk duman, dik payanda, dipte kar (9, 10) |
| Oda | fikirden önce uçak çizimleri (**kullanıcı**) | hikâyenin sırası düşünülmedi | kuş, takvim, manzara (17) |
| Oda | Bill'in eli Tombul'un saçının arkasında | iki kişi fazla yakın | araları açıldı (4) |
| Atölye | kapı bavulun içinden geçti, kiriş ve payanda başların arkasından çıktı, dirsek kesildi | kapının yolu ve başların çevresi bakılmadı | eşya kaydırıldı, payandalar bu karede takılmadı (6, 7) |
| Çatı | süt gibi kar, havada biten tahta (**kullanıcı**) | kar yalnız dokuydu, direğin altı boştu | kalın kar ağı, demir pabuç (10) |
| Plan | yazı çizginin üstünde, çekiç sapının üstünde dik | yükseklik ve yer tahminle verildi | yazılar açıldı, çekiç yatırıldı (9) |
| Müze | maketin kanadı ve direk yüzün önünde | kanadın alanı hesaplanmadı | ziyaretçi salondan çıkarıldı (7) |
| Uçuş alanı | boş hangar, örtülü araba, tabela altından ağaç (**kullanıcı**) | arka plan yarım bırakılmıştı | dolu hangarlar, dokuz seyirci, tulum (9) |
| Uçuş alanı | el büyükannenin gözünde (**kullanıcı**) | tek kareye bakılmıştı, insanlar kıpırdıyor | her kare ölçülür (4) |
| Test b | sepetin altında her karede koyulaşan mor leke | temas gölgeleri üst üste birikti | eskisi geri alınır (8) |
| Test b | iki işçi kenarda kesildi | dikey kare dar | yaklaştırıldı, kamera geri (13) |
| Test c | el saçın arkasında (0,3-0,7), sonda kâğıdın kenarı kesik | yol ve son kare bakılmadı | el öne, kâğıt bütün (4) |
| Test d | pilotun kolu gövdeden dışarıda, kenar ağzında, koltukta değil (**kullanıcı**) | ayakta duran poz çömeltilmişti | bütün noktalar uçağın ölçüsünde, koltuk ölçüldü (4) |
| 0-2 s | açılış donuk (**kullanıcı**) | hareket yalnız örtüye bırakılmıştı, kişiler duruyordu | kamera, kol, fener, ışık birlikte (17) |
| 8,4; 17,0; 26,3; 28,3; 32,5; 50,0; 52,8; 53,7 s | çekim donuk | kimse yer değiştirmiyordu | `STILL` ölçümü, kıpırtı, buhar (6) |
| 14,1 s | altyazı Jack'in çenesinde | önceki kelime kesmeden sonra da duruyor | yazının üstünden başlar (6, 11) |
| 17-18 s | fener iri adamın dirseğinde, sallanırken ayak kaydı | yollar karşılaştırılmadı | fener uzağa, sarsma yalnız gövdede (4, 6) |
| 27 s | karda kan gibi kırmızı kiremit | doku kırmızıydı | gri arduvaz (16) |
| 33,0 s | duvarın yanında parlak kıymık | alet askısının ucu | ışınla adı bulundu, gizlendi (9) |
| 34,3; 36,3 s | tahta omzun, kol saçın arkasında | derinlik sırası | öne alındı (4) |
| 35,7 s | yatanın bacakları bozuk | öne uzanan bacak kısalıyor | battaniye (9) |
| 46,1; 48,7; 50,0; 52,9 s | kesik el, kapının arkasında yüz, şapka elin üstünde, el babanın yüzünde | baş ve son kare taşıyor | kişi ve eşya kaydırıldı (4, 7) |
| 49 s | kapının dışı afiş gibi | boyalı düz resim | gerçek yol ve ağaçlar (9) |
| Son sahne | kısa, küçük, birden biten uçuş (**kullanıcı**) | sesin süresine sıkıştı | 5,9 saniye, üç çekim (17) |
| 65,3-66,8 s | kesik dirsek, kesik kanat ucu, el yanakta, ip birinin elinden çıkıyor gibi | küçük önizlemede görülmedi | kamera ve yol kaydı, el indi, alkış (4, 7) |
| 66,9 s | havadan bakışta kesik seyirciler, dikey çizgili tepeler | arka plan önden bakış için kurulmuştu | yol kaydı, halka tepeler (7, 9) |
| 68,7 s | güneş donuk, çimen su gibi | alçak ışıkta parlama | hale, pürüzlü zemin (8) |
| Final, 2,1-2,6 s | 18 kare karanlık | aynı tarayıcıda çekim değişince bir ışık gelmedi | yeniden çizildi, `light_steps.py` (13) |

**Bu listeden çıkan sonuç:** kullanıcının bulduğu 8 konunun yarısı çizim hatası değil, **anlam** hatasıydı (çağrışım, hikâye sırası, donuk açılış, kısa kalan son). Ölçüm araçları bunları bulmaz. **Bir daha:** her adımdan önce video, ilk kez gören biri gibi baştan sona okunur: "Bu bana neyi hatırlatıyor? Bunu daha bilmem gerekmiyor muydu? En güzel an yeterince uzun mu?"

---

## 19. Yamaguchi hata listesi

| Yer / saniye | Hata | Neden | Çözüm (konu) |
|---|---|---|---|
| Karakter | saç katlanıyor, kır şakak peruk gibi, el kemere giriyor | kenar ve derinlik | (4, 5) |
| Mekân | kol gövdede, eller üst üste (**kullanıcı**) | eksi "dışa" değeri | `arms_qc.mjs` (4) |
| Mekân | hortum gibi duman, yırtık kâğıt gibi bulut (**kullanıcı**) | dar taban, açık tepeler | `fireSmoke` (10) |
| Yıkık ev | uçan kaya gibi duman, oyuncak taş (**kullanıcı**) | iri ve tek boy parça | küçük, karışık yıkıntı (9, 10) |
| Tünel | annenin ayağı havada, bacağı bankın içinde (**kullanıcı**) | koltuk yüksekliği tahminle | bacaktan hesap (9) |
| Tünel | bebeğin başı çok büyük (**kullanıcı**) | oran bakılmadı | 0,47 (2) |
| Ofis, Nagazaki | zeminde yeşil boşluk (**kullanıcı**) | zemin kısa | kamera kaydırılarak bakılır (9) |
| Test 6 | el defterin arkasında (**kullanıcı**) | iki kişi fazla yakın | ayrıldı (4) |
| 4,5-6,6 | adam küçük, yol boş | kamera uzak | yaklaştı (7) |
| 9,5-10,4 | boş gökyüzü | bulut yok | ince bulut (10) |
| 11,4-12,7 | altyazı paraşütün yükünde | yükseklik | yukarı alındı (11) |
| 14,4-15,4 | ışık kareyi doldurmadan kesme | iki çekimin ışığı ayrı | tek dalga (8) |
| 15,0-16,7 | altyazı yüze yakın | kamera sabit | onunla iner (7) |
| 19,6-23,9 | gömlek kâse gibi | etek ucu | `tightHem` (5) |
| 29,7-30,6 | tren sözünden önce | çekim yok | ayrı gar çekimi (6, 17) |
| 35,4-37,0; 41,8-45,2 | kamera donuk | hız ölçülmemişti | `lens_qc.mjs` (7) |
| 38,2-39,5; 55,5-56,4 | kamera hızlı | hız ölçülmemişti | üçte bir yavaş (7) |
| 45,2-49,4; 51,3-54,6 | diz gömlekten çıkıyor | paça belden başlıyor | `hemClip` (5) |
| 57,6-58,9 | kişi tahtanın kenarında | yer | yana alındı (9) |
| 60,1-64,8 | elin gölgesi kopuk | el gölge vermiyordu | `SHADE` (4) |

**Bu listeden çıkan sonuç:** ağır bir konuda da kullanıcının bulduğu hatalar hep aynı dört yerden geldi: kol ve el, oturan bacak, zemin boşluğu, dumanın biçimi. **Bir daha:** yeni mekân gösterilmeden önce bu dördüne ayrıca bakılır.

## 20. Hodges (Ann Hodges, göktaşı) · 1. adım, karakterler (26 Aralık 2026)
Kod: `shorts/hodges/`, tek başına çalışan kopyası ve ayarları: `.claude/skills/karakter-tarzi/`.

**En büyük hata:** gerçekçi oranlı, ayrıntılı yüzlü bir kadro baştan sona yapıldı, kullanıcı reddetti. Sebep: "tarz önceki videolarla aynı" cümlesi "gerçekçi oran" isteğinin gerisinde bırakıldı, çelişki sorulmadı. Doğru tarz Yamaguchi videosudur: büyük kafa, iri yuvarlak göz, küçük burun, kısa beden, kalın koyu kontur, sade yüz. **Bir daha:** iki istek çelişirse önce iki kişiyi eski videonun yanında göster, onaydan sonra bütün kadroyu yap.

| Hata (yeni kadro, gösterilmeden önce düzeltildi) | Sebep | Çözüm |
|---|---|---|
| Yarım önlüğün alt yarısı eteğin içinde kayboldu | önlük düz iniyor, etek açılıyor | önlük eteğin kalıbını izler, 0,062 D dışında durur |
| Postacının çantası havada | uzaklık sabit katsayıydı | kalça genişliğinden ölçülür (`side(body, 0.05) + 0.06`) |
| Yargıcın saçı kedi kulağı gibi | kısa kalın tutamlar yana dik | düz yan saç (`ring`) |
| Oğlanın kalkık eli kafanın arkasında, yana dönünce yüzün önünde | kol kısa, kafa büyük | el omuz hizasında ve dışarıda; yalnız öne bakarken kalkar |
| Eşarp bone gibi | düğüm yok, ön kenar düz | ön kenar kulaklara iner, üstte düğüm |
| Ceketin altından beyaz gömlek üçgeni | önler fazla açılıyor | kapalı cekette `apart` 0,01-0,02 |
| Palto ve cübbede kol bedene giriyor | giysi aşağıda genişliyor | eller 0,3 D dışarıda; `arms_qc` 0 hata |

**Kullanıcının bulduğu beş hata (26 Aralık 2026):** yırtık görünen önlük, boynuz gibi saç, havada çanta, sivri göbek, yüzü kapatan el. Hepsi küçük sayfada gözden kaçtı: **her duruş büyük boyda, dört yönden** bakılır.

| Hata (mekânlar, gösterilmeden önce düzeltildi) | Sebep | Çözüm |
|---|---|---|
| Ahşap eşyalar gri, tavan kapkara | ham doku renksiz; tavana ışık gelmiyor | dokuya `tint`, tavana hafif `emissive` |
| Çatıda ve duvarda tekrar eden leke | doku her 1,7 m'de tekrar ediyor | `coat(m, { even: [renk, 0.62] })` |
| Evin altı siyah boşluk | temel tek tek ayak | ayakların arasına tuğla etek |
| Tekerlek çamurluğun dışında siyah disk | arkasındaki disk tam daire | yarım daire + gövde renginde kemer; kabuğun yönüne yakından bak |
| Yargıcın çenesi kürsünün ardında | kürsü 1,58 m | kürsü 1,30 m |
| Kürekler gibi katır gözü | at gözünün beyazı öne taşıyor | koyu, küçük göz |

| Hata (hareketler ve sahneler; çoğunu kullanıcı buldu) | Sebep | Çözüm |
|---|---|---|
| Ann'in vücudu yok, yorgan dik önlük gibi | yalnız üst gövde çizildi, altı yorganla gizlendi | yatan ve oturan kişi HER ZAMAN tam çizilir: iki kol, iki bacak, ayaklar; yorgan üstüne serilir (`lib/sleeper.ts`) |
| Uyanırken eğik tahta gibi | gövde tek parça döndü, bacak yoktu | gövde kalçadan dikleşir, ayaklar kendi yolundan yere iner, sonda gerçek oturuş (`sit`) |
| Doğrulma hareketi hâlâ beğenilmedi (son söz) | yatıştan oturuşa geçişte her kare eğik ve garip durur | hareketi gösterme: yatarken yalnız gözler açılır, sonra belden yukarı yakın plana KES; altı tozla örtülü; yavaş yakınlaşma, göz kırpma, bakış değişimi |
| Dizden etek yorganı deliyor | sert etek ucu | yatarken etek kısa ve dar (`lift`, `flare`) |
| Kol gövdeye yapışık, güdük | dirsek yönü ters işaretli (sağ = eksi x) | dirsek yönünü önden bakıp dene |
| Çatı deliği kuş yuvası gibi | her yöne bakan gevşek tahtalar | siyah iç, düz kesik tahta sıraları, etrafında kopmuş kiremit; hiçbir tahta dışa dikilmez |
| Katır kulağı patlak göz gibi | kulak kameraya bakıyordu | kulak dünyada hep yukarı bakar |
| Taş deliğin yanından geçiyor | yol ayrı hesaplandı | taşın yolu deliğin ortasından geçer, delik o karede açılır |
| Çarpma belli değil | çok hızlı ve uzak | yakın plan, olay saati yavaşlatılır (`e(F)`), sesin süresi değişmez |
| Kapı sahnesinde taş belli değil | kamera uzak, taş küçük | kapı, taş ve Ann aynı karede, taş altyazının dışında |
| Helikopterin içi boştu, kullanıcı fark etti | araç yalnız eşya sayılmıştı | uçan ya da giden her aracın içinde sürücüsü olur; `lib/pilot.ts`: bütün noktalar aracın kendi metresinde, boyu cama göre (`SIZE`) |
| Pilotun ayakları tabandan 7 cm yukarıdaydı | bacak kısa, koltuk yüksek | bacak uzatıldı, ayak altına gölge kondu; `tools/pilot_qc.mjs` cama kalan payı ve ayak yüksekliğini çizmeden ölçer |
| Kesmeden sonra düşen taş Ann'in elinin yanından geçiyordu (13,5 sn) | olay saati kesmeden sonra da sürüyor | yakın planda düşen parçalar gizlenir |

**Bir daha:** karakter önden, yandan ve **arkadan** bakılmadan bitmiş sayılmaz. Bir paket verilmeden önce boş klasörde çalıştırılır.
**Kullanıcı isteği:** tasarruflu çalış: hazır kodu kullan, tek karakter sayfası, ara görsel yok, onay mesajı kısa. Kalite ve final ayarı düşmez.

## 21. Morgan (Bill Morgan, kazı kazan) hata listesi (26 Aralık 2026)
Kâğıt gibi düz kart kişiler, 3D dünya. Motor: `shorts/morgan/lib` (kullanımı `docs/ARACLAR.md` 13).

| Hata | Sebep | Çözüm |
|---|---|---|
| Yastık Bill'i, kasa dükkâncıyı, araba Lisa'yı kapattı (kullanıcı buldu) | yalnız örnek karelere bakıldı, kamera hareketi ölçülmedi | her yüzün 21 noktasına her üç karede bir ışın atılır: `clip.mjs … qc` |
| Kabindeki kişinin ayakkabısı, komada dimdik duran kişi (kullanıcı buldu) | duruş olaya göre kurulmadı | yatan kişi yarı uzanmış, kolları yorganın üstünde gevşek (`inBed`) |
| Araba sevincinde kişiler küçük, sevinçte ve "heart attack"te yüz küçük (kullanıcı iki kez söyledi) | herkesi ve her şeyi aynı kareye sığdırma isteği | **duygu anında kahraman yakın ve büyük:** ekip kısa görünür, sonra kesme ve yalnız yüz |
| CLEAR'da elcikler göğse değmiyordu | kart kişinin omzu yataktan uzak | alçak basamak; elin hedefe uzaklığı her karede ölçülür (`REACH`) |
| Büyük kartı tutan kollar havada bitti | yalnız el ve kol çizildi | büyük eşyayı da kişinin kendisi tutar; bedensiz kol olmaz |
| Kart, verilirken Bill'in başının arkasında kayboldu | kişiler fazla yakın | buluşma noktası iki yüzün arasında, boşlukta |
| Finalde 21,2. sn: zemin bir kare boyunca bacakların üstüne çıktı | yalnız 2160x3840 çizimde olur (zeminin köşesi merceğin hizasında) | finali önizlemeyle blok blok karşılaştır; o kareyi mercek 2 mm yukarıda yeniden çiz (`ONLY=<kare>`) |
| Gizlenen kişilerin gölgesi yerde kaldı | yalnız kart gizlendi | kişi gölgesiyle birlikte gizlenir |

**İyi giden:** kesmeler kelime sayısına bağlı (`w(i)`), bütün film tek dosya (`film.ts`), her adımda tek kontrol görseli. Döngü: son kare, yüz ilk kareyle aynı yerde ve boyda, yarım saniyede ilk kareye erir; son cümle ilk cümleye bağlanır.

## 22. Lustig videosu ("He Sold the Eiffel Tower... Twice", 27 Aralık 2026)

Saniyeler bu videonundur. Oturumdaki bütün mesajlar baştan tarandı; video onaylı ve donmuştur.

### 22.1 Hatalar, nedenleri, çözümleri

| Hata | Neden | Çözüm ve bir daha |
|---|---|---|
| Kurbanın gövdesi masanın üstüne taştı, yeleğin altı yuvarlak kesik göründü (**kullanıcı**) | kart gövde, yukarıdaki kameraya doğru yatar ve masaya biner | kişi masa kenarından yarım metre geride (z ≈ -0,98), kamera 1,45-1,75 m yüksekte. Masa kenarı gövdeyi düz keser, eller masada durabilir |
| Gölgedeki Lustig siyaha, sonra maviye boyanmış gibi durdu (**kullanıcı, üç mesaj**) | yüzün üstüne karartan bir renk kondu; mavi loşluk da aynı sonucu verdi, lamba ışığı denemesi iptal edildi | **yüze gölge ya da renk tülü konmaz.** Oda loş olur, kişi kendi ten ve kıyafet renginde kalır; gizemi çok ciddi yüz verir |
| Rüşvet zarfı küçük kaldı, boş masa ekranı doldurdu (**kullanıcı**) | en önemli an tek geniş açıyla çekildi | o an parçalanır: zarf yakın plan → şaşkın yüz → sakin yüz → rahatlayan yüz. Anlatılan eşya ekranın en büyük şeyidir |
| 4, 5 ve 6. sahneler aynı açıdandı (**kullanıcı**) | aynı salon, aynı kamera | arka arkaya sahneler aynı açıyı paylaşmaz: göz ve telefon yakın, masaya yakın, para yığını, sonra geniş açıda boş sandalye. Açılar sahne listesine baştan yazılır |
| Kürk yakalı kadın ilk çizimde saçsız çıktı | `bobcut` saç türü `lib/hair.ts` içinde çizen dosyaya (`hair2.ts`) bağlanmamıştı; araç hata vermedi | tür bağlandı. Yeni saç türü seçilince önce o kişi tek çizilir; "tür yok" uyarısı olmadığı için gözle bakılır |
| Masalarda kâğıt bardak vardı (**kullanıcı**) | hazır eşya, dönemine bakılmadan kondu | kaldırıldı, fincan kaldı. Her eşya için "bu yılda var mıydı?" diye sorulur (1925: fincan, çatal ahizeli telefon, daktilo) |
| Gazetenin adı "THE TIMES" idi, gerçek bir gazete (**kullanıcı**) | `CLAUDE.md` bu adı örnek olarak öneriyordu; o satır düzeltildi | adı "PARIS NEWS" oldu. Gazete, şirket ve marka adları hep uydurma ve genel olur |
| Müzik Liam'ı bastırdı (**kullanıcı**) | eski ayar: müzik sesin 6 dB altında, konuşurken kısılmıyor | konuşurken 20 dB aşağıda, aralarda yaklaşık 4 dB yukarı (22.5) |
| Ahşap SOLD tabelası zayıf kaldı (**kullanıcı değiştirdi**) | küçük, sapı kol ağzına, köşesi çeneye giriyordu | kuleye asılı dev kırmızı fiyat etiketi; yüz, kule ve etiket ayrı durur |
| Hurdacılar eski videodaki kişileri andırıyordu (**kullanıcı uyardı**) | beyaz sakallı yaşlı ve kasketli genç Parker'da da vardı | yeni kadro eski videoların kadro sayfasıyla karşılaştırılır |
| Zarfı iten el zarfa değmiyordu (28 s) | kol yetmedi | kişi 8 cm, zarf 10 cm yaklaştırıldı; kol uzatılmaz |
| Telefon lambaya benziyordu (25 s) | ağızlık tam merceğe bakıyordu | 60 derece döndürüldü, ahizesi görünür |
| Yaklaşan kamerada eller kenarda kesildi (4,7 ve 52 s) | planın son karesi ölçülmedi | eller gövdeye alınır ya da yaklaşma azaltılır |
| Ofisteki kitaplık boştu (4,7 s) | uzaktan bakıldı | yakın planın arkasındaki raf doldurulur |
| Ağaçlar lahana gibi, korkuluk kirli sarıydı | iri yaprak topları, koyu doku | küçük, düzensiz yapraklar; açık renkli temiz taş |
| Para desteleri titreşti (`ZFIGHT`) | yan yana desteler aynı yükseklikte | komşu desteler 2 mm farklı |

**Onaylı videoda kalan kusurlar** (kullanıcıya söylendi, dokunulmaz, yenisinde olmasın):
- 35,8-37,2 s: duvarın çıtası pencere camının önünden geçiyor, altında ince çizgi titriyor. Taslakta da vardı, geç fark edildi. **Bir daha:** çıta pencere boşluğunda kesilir; `ZFIGHT` satırları taslakta okunur, finalde değil.
- "Twice!" ve "six" altyazısı yaklaşık 0,2 s, "So" (26 s) 0,1 s geç. **Bir daha:** sessizlikten sonra gelen her kelimenin başlangıcı, çizimden önce sesin dalgasından ölçülür; Whisper'ın saati tek başına yetmez.
- 9,0-9,3 s kapanan kapı bir hurdacının yüzünden geçiyor; 34-35,7 s kurbanın elleri paranın arkasında; 15,7-17,1 s şapkanın kenarı kadrajdan çıkıyor.

### 22.2 Kullanıcının beğendikleri
- **Ten renkli, dokulu karakterler:** kendi ten rengi, desenli kumaş, düğme, köstek, papyon; herkes siluetinden ayrılıyor.
- **Gerçekçi 3D dünya:** gerçek taş, ahşap, kadife, deniz, ağaç; her yerin kendi ışığı.
- **İlk kare:** büyük "HE SOLD THIS" yazısı ve kuleye asılı dev kırmızı "SOLD" etiketi. Video sessizken bile bir bakışta anlaşılıyor.
- **Ciddi yüzün sırıtışa dönmesi** ("Only Victor Lustig", 18,9 s): kamera aynı anda yaklaşır. Sürpriz yalnız yüzle verilir.
- **Son karenin ilk kareye bağlanması:** duvardaki resim ilk karenin kendisi, ekranı doldurur, video başa döner.
- **Müziğin alttan duyulması,** Liam'ın net ve önde kalması.

### 22.3 Beğenmedikleri
- Yüzde koyu gölge, siyah ya da mavi boya gibi duran yüz.
- Anlatıcıyı bastıran yüksek müzik.
- Boş masanın ekranı doldurması, aynı açının tekrarı, küçük kalan önemli eşya.

### 22.4 Hikâye
- **En şok edici an en başta:** "This man sold the Eiffel Tower. Twice!" Suç ve şaka ilk 3 saniyede söylenir, nasıl olduğu sonra anlatılır.
- **Her 5 saniyede yeni olay:** kapanan kapı, sır, gerçek kimlik, şüphe, rüşvet, para, utanç, ikinci satış, Capone, hapis, belge. Metin yazılırken 5 saniyelik dilimlere bölünür, olaysız dilim kalmaz.
- **Son cümle başa bağlanır:** "But history remembers him differently..." cümlesinin devamı, videonun ilk cümlesidir. Kapanış yazısı ve bekleme yoktur.
- Sürpriz sırası korunur: "Only Victor Lustig" denene kadar görevli yalnızca ciddi bir memurdur.

### 22.5 İşe yarayan ayarlar

| Konu | Değer |
|---|---|
| Uzunluk | ses 57,52 s = 1726 kare, 30 fps; sesin hızı değişmez |
| Müzik | Liam konuşurken -20 dB, aralarda ortalama 4 dB yukarı (kodda `DUCK` -20, `REST` -14), yumuşak geçiş |
| Otomatik kısma | ses -38 dB'nin üstündeyse "konuşuyor"; 0,24 s'den kısa boşluk cümleden sayılır; yaklaşık 0,3 s'lik yumuşak eğri; her sahnede uzaklık yeniden eşitlenir |
| Liam'ın sesi | filtre ve sıkıştırma yok; müzikte 2,6 kHz civarı 3 dB kısık, sessiz harflere yer açar |
| Toplam ses | -14 LUFS, tepe -2,3 dB; efekt yok (istenirse o da sesin altında) |
| Sahne süreleri | 36 plan, ortalama 1,6 s, en uzun 2,5 s; ilk 25 saniyede 16 plan |
| Kamera | her planda baştan sona yavaş yaklaşma; hız %60 sabit + %40 yumuşak (`go`), kesmede durmaz. Masada yükseklik 1,45-1,75 m |
| Işık, loş salon | ortam 0,13, gök ışığı 0,24, masada sıcak spot 26 (#FFD39A), lamba 3,2 (#FFC67E) |
| Işık, aydınlık salon | ortam 0,36, gök ışığı 0,62, spot 46, tavan lambası 3,4 (#FFD9A0) |
| Altyazı | Montserrat 900, 96 px, 20 px siyah kenar, yükseklik 0,67; kelime başladığı karede çıkar; 0. ve 1. karede yazı yok |
| İlk yazı | "HE SOLD THIS" ilk 45 kare (1,5 s), kulenin tepesine değmez |
| Döngü | son dört kare, ilk karenin 2160x3840 çizimidir; 1725. kare 0. kareyle piksel piksel aynı |
| Final | 2160x3840 PNG → Lanczos 1080x1920, H.264 High, CRF 14, preset slow, AAC 320k; 13,4 Mbit/s, 99 MB |
| Çizim hızı | 3 şerit, kare başına şeritte 8-10 s, dakikada yaklaşık 20 kare; 1726 kare 1 saat 25 dakika |

`check_mp4.py` son dört kareye "frozen" der: döngüde bilerek aynıdırlar, hata değildir. "Context Lost" için bkz. bölüm 13.

### 22.6 Az kullanım harcayan çalışma sırası
1. **Karakter:** önce kahraman ve ikinci kişi, bir de ilk kare. Onay.
2. **Sahne kareleri:** her sahneden bir kare, tek sayfada. Büyük düzeltmeler burada istenir, çünkü en ucuz yer burasıdır. Onay.
3. **Düşük çözünürlüklü taslak** (540x960, sesli ve altyazılı): yalnız değişen plan yeniden çizilir, parçalar saklanır.
4. **Ses onayı:** görüntü donduktan sonra ses ayrı düzeltilir; video kısmı yeniden çizilmez, aynı görüntüye yeni ses konur.
5. **En son 4K,** bir kez.

- Taslakta her planın baş, orta, son karesine ve araçların bütün uyarılarına bakılır; finalde bulunan kusur ya kalır ya da yeniden çizim ister.
- Ses seviyesi taslaktan önce bu bölümdeki sayılarla kurulursa 4. adım tek turda biter.
- Yeni mesaj eskisini iptal edebilir (lamba gölgesi 13 dakika sonra iptal edildi): süren iş yeni söze göre değişir, `PLAN.md`'ye yazılır.
- "Sorun çıkarsa birleştirme" denmişse küçük kusur da söylenir, birleştirme bekler.

### 22.7 Tekrar kullanılabilecek kodların yeri
Kod taşınmadı. Bitmiş videonun dosyası **değiştirilmez**: gereken dosya yeni videonun klasörüne kopyalanır, orada değiştirilir. **Karakterler (`cast.ts`, `wardrobe.ts`) alınmaz,** her videoda yenileri çizilir.

| Konu | Dosya (`shorts/lustig/`) | Ne işe yarar |
|---|---|---|
| Hareket | `lib/move.ts` | yumuşak eğriler (`tr`, `tv`, `ramp`, `bump`), yerinde duran ayak, hedefe giden el |
| Hareket | `lib/act.ts`, `lib/play.ts` | duran, nefes alan kişi; kalabalık; temas gölgesi |
| Hareket | `lib/walk.ts` | ayağı kaymadan yürüme ve durma |
| Kamera | `lib/shots.ts` | `near` yüze yaklaşma, `lens` iki kamera arası, `go` hiç durmayan hız |
| Kamera | `lib/act.ts` (`shot`) | yüzü ekranın istenen noktasına koyar |
| Altyazı | `Captions.tsx` | kelime kelime altyazı, ilk iki karede yazı yok |
| Altyazı | `timing.ts` | kelime saatleri (`wf`, `we`) ve bütün kesmelerin listesi (`T`) |
| İlk yazı | `Title.tsx` | ilk 1,5 saniyenin büyük yazısı |
| Ses | `music.py` (`mix_under`) | müziği sesin altına alır ve otomatik kısar |
| Ses | `music.py` (`loop_room`) | müziği başa kesintisiz bağlar |
| Döngü | `Main.tsx` (`Loop`) | son karede ilk karenin resmini gösterir. Resim `public/ph/lustig_first.png` git'te yoktur, ilk kare 2160x3840 çizilip konur |
| Döngü | `places/rooms.ts` (`wallArt`) | duvardaki resme yaklaşan kamera |
| Eşya | `lib/tag.ts` | asılı fiyat etiketi ve "x2" damgası |
| Mekân | `lib/eiffel.ts`, `places/paris.ts` | 1925'in Eyfel Kulesi ve teras |
| Mekân | `lib/decor.ts`, `places/rooms.ts`, `places/outside.ts` | salon, ofis, hücre, belge; kafe, telefon odası, gemi güvertesi |
| Araç | `tools/film.mjs` | taslağı plan plan çizer, biten parçayı saklar |
| Araç | `tools/shots.sh`, `tools/strip.sh` | her planın baş, orta, son karesi; çizilmiş parçalardan kare şeridi |
| Araç | `tools/arms_qc.mjs` | kolları ve elleri çizmeden ölçer |

Her videoda ortak olan araçlar (kelime saatleri, final, karşılaştırma, ışık kontrolü): `kit/cards/tools/`, kullanımı `docs/ARACLAR.md`.
**Dikkat:** `kit/cards/tools/sound.py` içindeki `mix` ve ondan yararlanan şablon hâlâ eski -6 dB ayarındadır. Yeni videoda onun yerine `mix_under` kopyalanır.

## 23. Backrooms ("Dünyanın en zeki adamı", 1. bölüm, 29 Aralık 2026)
Kod: `shorts/backrooms/`, düz kart kişiler, Morgan motoru, Remotion yok.
**Bu bir seridir:** ana karakter (`cast.ts`, `GENIUS`) her bölümde AYNI kalır, "her videoda yeni karakter" kuralı onun için geçmez. Canavar 1. bölümündür. İkisi de onaylı ve donmuştur.

| Hata | Sebep | Çözüm ve bir daha |
|---|---|---|
| Saç çok kabarık (**kullanıcı**) | saç kafanın 47 birim üstüne çıkıyordu | en çok 14 birim; saç önce kısa ve yatık çizilir |
| Canavar düz siyah siluetti (**kullanıcı** yeni tasarım istedi) | yüzü, dokusu yoktu | akılda kalan bir yüz (maske, sırıtış) ve bir malzeme (kablo) |
| Koşuda canavar adamın kafasının arkasında (2,1-4,0 s) | kamera, adam ve canavar aynı çizgide | ikinci plan ters yönden kurulur: adam sağda, canavar solda |
| Adam duvardan geçince oda boş kaldı (6,2-6,9 s) | düşüş kısa sürdü | düşüş 36 kareye uzatıldı, kesme son ayakkabıdan hemen sonra |
| Yerde yatan kişinin saçı ve ayakkabısı zeminde kesildi (7,5 s) | kart zemine giriyordu | yatan kişide başın yarıçapı kadar yükseklik, dönüş 86 derece |
| Koşuda lamba sert yanıp sönüyordu (1,2-1,6 s) | rastgele titreme, iki karede bir | her lamba bir kez, 11 karede yumuşakça söner; finalden sonra kare farkı ölçülür |
| Duvara dayanan elin kenarı duvarın içinde kaldı (4,8-5,6 s) | el hedefi 56 birim, duvar 53 birimde | hedef 49,5: elin dış çizgisi duvarın önünde biter; dayanan el yakından bakılır |
| Köşedeki yüz kadraj dışında (12-15 s) | koridor geniş, kadraj dar | koridora giren kısa duvar parçası (`stub`), köşe kadrajın içine gelir |

**İşe yarayan:** düz kartta doğal koşu: eklemler metre olarak 3 boyutlu hesaplanır, kameranın gördüğü yere karta işlenir (`lib/space.ts`: `Card.on`, `joints`, `runAt`). Basan ayak, gövdenin hızıyla geri gider; bu yüzden kaymaz. 18 karede iki adım, saniyede 2,5 m.
**Duvarın su gibi dalgalanması:** `room.ts`, `Ripple`. **Tek tek sönen lambalar:** `hall.ts`, `set(i, 0..1)`.

## 24. Juliane ("Gökten Düşen Kız", 1-2 Ocak 2027)
Kod: `shorts/juliane/`. 59,47 saniye, 1784 kare, 9 sahne, müzik yok. Saniyeler bu videonundur.
**Kadro tekrar kullanılmaz** (Juliane, çocuk hali, anne, baba, üç ormancı); yalnız çizim motoru kullanılır. **Video bitti, `shorts/juliane/` donmuştur:** bir parçası gerekirse yeni videonun klasörüne kopyalanır, değişiklik orada yapılır.

### Juliane, 2. sahne: merdiven
- **Yüzü ve gövdesi bize dönük duran kişi merdivenden iniyor gibi görünür.** Binme, çıkma ve gitme anlarında gövde gidilen yöne dönük olur, kamera arkadan ya da yandan bakar; kişi istenirse bir an omzunun üstünden geri bakar.
- **Tek parça dev zemin bazı karelerde kaybolur** (yazılım çizicisi çok büyük üçgenleri kırpıyor). Zemin küçük parçalara bölünür: `PlaneGeometry(260, 260, 65, 65)`.
- **Basamak çıkarken diz eteğin yanından çıkar:** `over.skirtY` bacağı kumaşın içinde tutar (`shorts/juliane/lib/climb.ts`).
- **Bir uçağa ya da eve girildiği ilk bakışta belli olsun isteniyorsa kamera içeride durur ve açık kapıya bakar:** insanlar eşikten içeri, kameraya doğru yürür; kapının ardında merdiven, korkuluk ve gökyüzü görünür. Kafalar dönmez, yalnızca gözler gezer (`shorts/juliane/places/boarding.ts`).
- **Onaylı sahnenin dosyası değiştirilmez, kopyası açılır** (`seats.ts` → `cabinseats.ts`); ortak dosya değiştiyse onaylı sahnenin karesi yeniden çizilir, fark 0 olmalı ve kullanıcıya gösterilir.

### Juliane, 3. sahne: fırtına ve kopma
- **Asılı saçı rüzgarda savurmak için `blow.up` yarım verilmez** (saç kırık ve sivri çıkar). `blow: { up: 0, f, sway }` kullanılır: tutamlar biçimini korur, uçlar yüzden dışa doğru yumuşakça gider (`shorts/juliane/lib/hair3.ts`). `sway` verilmeyince hiçbir şey değişmez.
- **Onaylı kare hareketin ortasındaki an olur:** bütün hareketler o karede sıfırdan geçer (`q0 = f - KEY_F`), böylece onaylanan görünüm bozulmaz.
- **Uçuşan eşya yüzü kapatmasın:** hepsinin derinliği başların arkasında kalır (z < -0,35 m); hediye koltukların arkasından yükselir.
- **Sarsılan kamerada kenara yakın kol:** kamera vuruşla birlikte biraz geri gider (yüz payı 0,083 → 0,079), kol hiçbir karede kesilmez.
- **Yıldırımın tepesi hep kadrajın dışında başlar;** gökte ortadan başlayan çizgi sahte durur. Uçak kadrajın %70-75'ini doldurur.
- **Başın tam arkasına süs, raf ucu, çubuk gelmez:** kızın başından boynuz çıkmış gibi göründü. Her açıda başın üstüne bakılır.
- **Şimşek yanıp sönmesi saniyede 2'yi geçmez,** her biri 2 karede yükselir, yumuşakça söner.

### Juliane, 4-9. sahneler (orman ve nehir kareleri)
- **Boş zemin:** alt %25 çıplak toprak kalıyordu. `fore()` (shorts/juliane/lib/jungle.ts) kadrajın alt kenarına gerçek yaprak koyar; yüzlere ve altyazı bandına çıkmaz.
- **Rüzgârsız yerde havada duran kemer:** düşüş sahnesinden gelen kemerler ormanda da yukarı uçuyordu. Parça başka sahneye taşınınca hareketli her parçasına tek tek bak.
- **Su plastik göründü:** kıyıda saydam, derinde koyu olmalı; yansıma güçlü, en ince dalga zayıf (0,2). Çok ince dalga yansımada leke yapar.
- **Ayna gibi tekrarlayan gökyüzü:** doku kameranın tam ortasında aynalanıyordu; duvar 45° döndürüldü.
- **Gövdeden çıkan yaprak:** bitkiler ağaç gövdesine yakın dikilmez (`free`).
- **Göbekli kişinin eşyası:** ince kâse göbeğin içinde kaldı. Eller 0,86 D önde, kâse ellerin arasında ve biraz daha önde.
- **Dört kişilik kadraj:** oturan öne ve aşağı, ayaktakiler arkaya; kamera 0,15 rad yukarıdan. Böylece hiçbir yüz kapanmaz.

### Juliane, filmin birleştirilmesi
- **Onaylı kareyi bozmadan hareket:** yer kurucularına isteğe bağlı bir "canlı" girdi eklendi (`memoryOf(dir)` …, `places/live.ts`). Girdi yoksa eski kare aynen çıkar.
- **Kişi gizlenince elindeki eşya havada kalıyordu** (baba yokken defter, çocuk yokken kâğıt gemi). Kişiyle birlikte elindeki de gizlenir.
- **Sürpriz kenardan görünüyordu:** şeker paketi "candy"den, FUEL yazısı "gasoline"dan önce kadrajın kenarındaydı. Kadraj kaydırılır ya da eşya sözüne kadar gizlenir.
- **92 ışık** (`lib/lights92.ts`): 91 fener tek tek söner, sonuncusu "only"den hemen önce. Bir sayıyı göstermenin en açık yolu.
- **Yüzme:** kişi suya indirilir (ayak -0,86 m), dere yatağı alt bedeni kendisi örter; halkalar gövdeye ve ellere bağlanır.
- **Müziksiz ses** (`shorts/juliane/sound.py`): efekt yatakları konuşmanın 17-29 dB altında, tek sesler 12-23 dB altında, yalnız yıldırım ve kopma 6-7 dB altında.
- **`violet/tools` kullanan her araç `SHORT=juliane` ister,** yoksa Violet açılır. `film.mjs` artık bunu kendisi koyar.

### 24.1 Kullanıcının beğendikleri (onay sözüyle)
| Ne | Nasıl onaylandı | Neden iyiydi |
|---|---|---|
| Altı yeni karakter | bir düzeltme turundan sonra "Karakterler onaylandı" | yüz, saç, boy, kıyafet tek bakışta ayrılıyor; iki Juliane (uçak, orman) birbirinden belli |
| Düşüş sahnesi | iki küçük istekten sonra onay | ilk kareden hareket var; yüz korkmuş **ama sevimli** |
| Uçağa biniş, kamera içeride | üçüncü denemede onay | "biniyorlar" ilk bakışta belli; yüzler önden ve düz, kafalar dönmüyor |
| Fırtına ve kopma | kare ve hareket ilk seferde onay | yıldırım "strikes", kopma "breaks" sözünde; saç yumuşak savruluyor |
| 4-9. sahnelerin kareleri | hepsi birden, "Sahneleri olduğu gibi bırak" | her karede ön, orta, arka var; yara yok; 92 fener bir bakışta anlaşılıyor |
| Sesli önizleme | düzeltme istemeden "Onaylıyorum" | bütün film önce kendim tarandı, 8 kusur gösterilmeden düzeltildi |

### 24.2 Beğenmedikleri, düzelttirdikleri
| Ne | Neden oldu | Doğrusu, bir daha |
|---|---|---|
| Ormancı 1'in şapkası çok büyük | kenar omuzdan genişti | şapka kenarı **omuz genişliğini geçmez** |
| Gömleğin arkasında sivri çıkıntı (yandan) | etek ucu dışa kıvrılıyordu | sırt düz iner (`shape.flat`); her kıyafete yandan ve arkadan bak |
| Yüzde yuvarlak çamur benekleri | leke daire olarak çizildi | kir, elle silinmiş gibi **hafif, yumuşak iz** olur; yuvarlak benek çil ya da hastalık gibi durur |
| Ormandaki kız uçaktakine çok benziyordu | yalnız renk değişmişti | dağınık saç, uçuşan teller, yırtık etek, tek sandalet: aynı kişinin iki hali ilk bakışta ayrılır |
| Belde duran kolda dirsek yoktu | kol tek yay gibi bükülüyordu | `body.elbow`; otururken 0,8 (0,45'te dirsek içinde siyah çatlak çıkıyor) |
| Babanın sakin yüzünde ağzı açıktı | nötr ağız aralık çizilmişti | nötr yüz = **kapalı dudak**, sakin |
| Ormancı 3'te atkı ve kalın ceket | iklim düşünülmedi | kıyafet **yerin iklimine** uyar: tropikte ince, kısa kollu |
| Bandana havada duruyordu | kumaş saçtan ayrı halka gibiydi | alnı ve başı sarar, ensede düğüm; önden, yarım yandan, yandan, arkadan bakılır |
| 1. sahnede düşüş hissi zayıf | tek kare güzeldi ama hareket planı eksikti | dönme + sallanma + yukarı akan bulut + saç ve etek + yavaş yaklaşan kamera birlikte |
| Kızın yüzü ilk karede korkmuş değildi | ifade şaşkınlıktan korkuya sonradan geçiyordu | hikâyenin duygusu **ilk kareden** okunur; korku = açık göz, kaşın iç ucu yukarı, küçük yumuşak ağız; dişli ya da sert ağız yok (`Expr.scared`) |
| Anne ve kız uçaktan iniyor gibi | yüzleri ve gövdeleri bize dönüktü | gidilen yön gövdeden okunur; en açık çözüm: kamera varılan yerin **içinde**, kişiler kapıdan ona doğru yürür |
| Arkadan ve omuz üstünden görünüş | yüz az görünüyordu, dönen kafa kalın duruyordu | yüzler önden, **kafa dönmez, yalnız gözler gezer** |

**Kalıp:** kullanıcı önce "sadece şunu değiştir" der. Yalnız o değişir, gerisi fark 0 ile kanıtlanır. Aynı sahne iki kez geri gelirse çizimi onarmak yerine **kameranın yeri** değiştirilir.

### 24.3 Kendi bulduğum hatalar, sebepleri, çözümleri
| Nerede | Hata | Sebep | Çözüm, bir daha |
|---|---|---|---|
| 1. sahne | saç diken gibi | tutamlar düz ve sivriydi | dalgalı tutam (`plume`, `lib/hair3.ts`), sürekli yumuşak salınım |
| 1. sahne | ağaçlar brokoli gibi | iri, yuvarlak, eşit taçlar | küçük, düzensiz, koyu taçlar, aralarda sis |
| 1. sahne | yakın bulut gri perde oldu | tek büyük bulut | ayrı, seyrek parçalar; arada orman görünür |
| 1. sahne | elbise kenarı kemer tokasını kapattı | kumaş kemerin önündeydi | hikâyeyi anlatan parça (kemer) her zaman önde ve tam |
| 1. sahne | boş koltuk dönerken kenara değdi | yalnız orta kareye bakılmıştı | dönen şeyin en geniş anı ölçülür |
| 2. sahne | korkuluk direği sacdan, turuncu köşe gövdeden taştı | parçalar birbirinin içinden başlıyordu | parça, dayandığı yüzeyin **kenarından** başlar |
| 2. sahne, 14-15,5 s | annenin çantalı eli koltuk kolçağına girdi | yürüyüş söze göre uzayınca fazla ilerledi | süre uzarsa **yol da yeniden hesaplanır** (hız 0,65, sonra 0,5) |
| 3. sahne | dizler etekten çıktı, ayaklar havada | oturma ölçüsü kabine uymuyordu | `lap` her oturan etekli kişide; ayak tabanı ölçülür |
| 3. sahne | kızın başında boynuz gibi süs | süs tam başın arkasında | her açıda başın üstüne ve arkasına bakılır |
| 3. sahne, 17,6 s | annenin kolu gövdeye değdi | sarsıntıda gövde fazla yattı | gövdenin eğimi azaltıldı; kolu değil sebebi düzelt |
| 3. sahne, 15,5-23 s | altyazı ellerin üstünde | eller y 0,64-0,70'te | onaylı görüntüye dokunmadan **yalnız altyazı** indi: 0,67 → 0,775 |
| 4. sahne, 28,4 s | şekerin yanında yarım dirsek | yakın planda kişinin ucu kaldı | eşya yakın planında kişi ya bütün ya hiç yok |
| 5. sahne, 32,2 s | babanın işaret eden eli kenarda kesildi | kamera yaklaşırken el dışarı kaydı | uzanan kol varsa yüz ölçüsü küçülür: 0,100-0,109 → 0,094-0,100 |
| 5. sahne | çocuğun yüzü kenarda yarım | iki kişiden birine yakın plan | yakın planda tek kişi; öteki elindekiyle birlikte gizlenir |
| 6. sahne, 39,7 s | yüzerken saç eli örttü | kulaç çok dardı | kollar açıldı (x 0,78 → 0,95 D), yüz 0,096-0,104 |
| 7. sahne, 44 s | benzin dökerken bıkkın bakış | göz kapağı %42 inikti | acı ve endişe = kaş yukarı, ağız `worry`, kapak en çok %18 |
| 7. sahne, 46 s | köşede kâğıt geminin ucu | önceki planın eşyası yüzmeye devam ediyordu | her planda "burada olmaması gereken ne var" diye köşelere bakılır |
| 8. sahne, 48 s | ayaklar kesildi, saç elin üstünde | kamera çok yakın | yüz 0,112-0,132 → 0,102-0,116, sopalı kol yana açıldı |
| 8. sahne, 55 s | ormancının şapkası sol kenara değdi | iki kişi ortalanmamıştı | şapkanın kenarı da kadraj hesabına girer |
| 8. sahne | kulübe planında teknenin ucu | geniş mekân | kamera sola |
| 9. sahne | gökyüzü bulanık, kendini tekrar ediyor | küçük doku büyütüldü | yeniden çizildi, duvar 45° döndürüldü |
| Araç | yanlış video açıldı | `SHORT` verilmemişti | araç kendi adını kendisi koyar |
| Mesaj | bir mesaja anlamsız bir cümle ("77 derece") karıştı | gönderilmeden okunmadı | her mesaj gönderilmeden önce okunur; yanlış varsa hemen söylenir |

### 24.4 Hikâye ve kurgu
- **En çarpıcı an başta:** "gökten düşen kız" ilk kare; Noel sonra gelir.
- **Her sahne için tek anlaşılır görüntü:** koltukta düşmek, yanındaki şeker, su üstünde kâğıt gemi, 92 fener.
- **Sayı, ışıkla anlatılır:** 91 fener tek tek söner, "only" denince yalnız elindeki yanar. Böylece ölüm gösterilmeden anlatılır.
- **Anı sahnesi** ayrı bir ışıkla belli olur: altın renk, yumuşak açık kenar. Aynı renk ikinci anıda (benzin) yine kullanılır.
- **Acı konu:** yara yerine temiz sargı, benzin yerine bidon ve ince akış; kopan uçakta başka insan görünmez.
- **Sürpriz sözünden önce görünmez:** şeker 28,4 · timsah 40,7 · FUEL yazısı 43,9 · tekne 49,5 · ormancılar 51,8 · fener sönüşü 56,3 s.
- Kişisiz plan en çok 2 saniye ve yalnız bir keşif anında (tekne, kulübe). Küçük kişi yalnız "alone" gibi anlamı olan sözde.
- Hediye kutusu, çorba kâsesi gibi **benim eklediğim her şey mesajda söylenir,** istenmezse kalkar.

### 24.5 İşe yarayan ayarlar (sayılar)
| Ne | Ayar |
|---|---|
| Kesmeler | `timing.ts`, `T`: 32 plan, ortalama 1,9 s; en uzun plan açılış (8,9 s), sürekli hareketli |
| Altyazı | y 0,67; eller oradaysa 0,775 |
| Yüz ölçüsü (`ry`, yarıçap / kadraj yüksekliği) | tek kişi 0,094-0,116; iki kişi 0,092-0,097; plan boyunca en çok %15 büyür |
| Sarsılan kabin | yüz 0,079; kamera vuruşla geri gider |
| Şimşek | saniyede en çok 2, 2 karede yükselir |
| Yüzme | kişi suda 0,86 m aşağıda |
| Bitiş | son 13 karede sıcak ışığa erir |
| Ses, toplam | konuşma -16,3 LUFS, efektlerin tümü onun 17,5 dB altında, karışım -14,0 LUFS, tepe -1,5 dBTP; sese filtre yok |
| Efekt yatakları (konuşmaya göre dB) | rüzgâr -17 · pervane -23/-25 · yağmur -20 · böcek -27/-31 · dere -21/-26 · göl -22/-25 · motor -22 |
| Tek sesler (dB) | yıldırım -6 · kopma -7 · uzak gök gürültüsü -12/-16 · kuş -20/-23 · şıpırtı -16/-20 · adım -23 · dökülme -16 |
| Çizim hızı | tam boy önizleme: 3 tarayıcı, 1515 kare 72 dakika; 4K final: 3 tarayıcı, kare başına yaklaşık 11 s, aynı anda 3 kare |
| Gönderilen önizleme | CRF 23, 69 MB |
| 4K final, ölçülen | 1784 kare 2 saat 11 dakika (3 tarayıcı), tek seferde, bozuk kare yok; MP4 241 MB, 32 Mbit/s; ses kayması 0 ms |
| Onaylı önizlemeyle fark | ortalama 2,5/255, en çok 3,4; tek karelik fark en çok 4,5 (sınır 8) |
| Finalde zararsız uyarılar | `ZFIGHT` kâğıt teknenin katları · `CHAR_VISIBLE` tekne yakın planı (33,7-34,8 s) · `HAND_COVERED` el feneri/hediyeyi tutarken · `light_steps` yalnız kesmelerde · `FLASH` yağmur, şimşek, su, altyazı. Yine de her türden bir kareye gözle bakılır |
| MP4'ten kare alıp PNG ile ölçmek | `scale=in_color_matrix=bt709` ve tam kare numarası (`select=eq(n,F)`) ile; yoksa renk matrisi yüzünden %4-7 sahte fark çıkar (doğrusu %1) |
| Uzun bekleme | arka plan komutu en çok 2 saat yaşar; çizim ayrı sürer, yalnız bekleyen komut yeniden başlatılır |

### 24.6 Çalışma sırası, bu videoda işe yarayan
1. Karakter sayfası → onay. 2. Zor sahneler (1-3) tek tek: kare → onay → hareket → onay. 3. Güven oluşunca kalan sahneler birlikte, her birinden bir kare. 4. Bütün film sesli önizleme. 5. 4K final.
- **Önce düşük boy, sonra büyük boy.** Yarım yamalak "iyi" denmiş düşük boy 8 kusuru sakladı (el, saç, göz kapağı, şapka kenarı). Büyük boyda her plan 7-9 karede bir, kenarlar ve eller büyütülerek bakılır.
- **Kusurlu parça silinir, yalnız o yeniden çizilir** (`film.mjs` eksik parçaları çizer). Parçalar hep kesmede biter.
- **Onaylı karenin aynı kaldığı ölçülür, söylenmez:** aynı ölçekte yeniden çiz, piksel farkına bak. 1-3, 4, 5, 8, 9: fark 0. Dosya adıyla `git diff` yetmez: yanlış ad yazılırsa boş sonuç "aynı" sanılır.
- **Birleşen videoda ani sıçrama ölçülür** (komşu kare farkı): yalnız yıldırım karelerinde çıkmalı.
- Bir ortak dosyaya yeni ayar eklenirse **varsayılanı kapalıdır.**

### 24.7 Oturumun sonunda yeniden taranan istekler
Bütün mesajlar baştan sona yeniden okundu. Listelerde olmayan, unutulmaması gereken istekler:
- "**Şimdi video yapma, sadece not al**" dendiğinde yalnız not alınır, sonra beklenir. "**SONRA DUR VE BANA SOR**" dendiğinde gerçekten durulur; "evet" demeden çizim, birleştirme, main yok.
- "Şimdiye kadarki en iyi videomuzdan aşağı kalmasın": kalite ölçüsü her zaman bir önceki en iyi videodur.
- "Bir şeyi düzeltince diğer sahnelerin bozulmadığını tekrar kontrol et", "Finalden önce tüm videoyu baştan sona bir daha tara": ikisi de her videoda standart adımdır.
- "Kamera hareketli ama hızlı değil", "İlk 25 sn çok dikkat çekici, sonuna kadar merak sürsün".
- Bir sonraki video da aynı biçimde sipariş edilebilir: ses dosyası, anlatım, sahne listesi, kurallar. Önce plan ve karakterler, sonra ilk kare.
