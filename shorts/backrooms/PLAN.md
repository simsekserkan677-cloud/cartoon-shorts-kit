# PLAN: series "The smartest man in the world", episode 1: Backrooms

## The user's order (29 December 2026, replaces the earlier message), word for word
KURALLAR: Hata kontrolü: başı, ortası, sonu; yakın plan bak, hatayı saniyesiyle yaz, önce/sonra kare göster. Eller yuvarlak (canavar dahil): parmak ve çizgi yok, eller üst üste binmesin, kesilmesin, eşya ele otursun. Karakter saçı doğal, farklı pozlar; sadece ifade, ses çıkarmasın. Boş an yok, çok dikkat çekici, kamera hareketli ama hızlı değil, detaylı, iç içe geçme yok, gerçek foto/şarkı/logo yok. Onayımı bekle, onaylanan bozulmasın. 4K çiz, 1080x1920, 30fps, CRF 14. Sonunda commit + main'e birleştir.
SERİ: "Dünyanın en zeki adamı", 1. bölüm: Backrooms. Ana karakter her bölümde aynı.
KARAKTER: büyük yuvarlak beyaz kafa, dağınık dalgalı sarı saç, ince çubuk kol-bacak, lacivert takım, beyaz gömlek, sarı kravat, kahverengi ayakkabı, kendinden emin bakış.
CANAVAR (özgün): tavana değecek kadar uzun, simsiyah, sıska gölge; çok uzun kollar, yuvarlak eller, küçük parlayan beyaz gözler, hareketi titrek. Ürkütücü ama kan yok.
ŞİMDİ SADECE 10 SANİYE, SESSİZ (ses, müzik, altyazı yok):
- 0-3 sn: Zeki adam sarı Backrooms koridorunda sana doğru koşuyor; arkasında canavar, geçtiği yerde ışıklar tek tek sönüyor.
- 3-6 sn: Yatak odası geri dönüşü: duvara yaslanıyor, duvarın içinden düşüyor.
- 6-10 sn: Islak halıda ayağa kalkıp sakince etrafa bakıyor; arkada, köşeden canavarın gözleri beliriyor.
Küçük detaylarla uğraşma, kredi boşa gitmesin. Önce karakterin ve canavarın yakın plan karesini göster.

## Corrections of the user (29 December 2026), they win over the lines above
1) SAÇ: çok kabarık olmuş. Kısalt ve yatır; sarı, hafif dalgalı ve dağınık kalsın, kafanın üstünde fazla yükselmesin.
2) CANAVAR (yeni, özgün, verilen hiçbir tasarımı kopyalama): tavana değecek kadar uzun ve sıska; çatlaklı eski porselen maske gibi soluk yüz, çok geniş dişli sırıtış, simsiyah göz çukurlarında minik beyaz ışık; yana eğik, fazla uzun boyun; gövdesi birbirine dolanmış siyah kablolar gibi; çok uzun kollar, yuvarlak eller. Ürkütücü ama kan yok.
Diğer her şey aynı kalsın. Eller parmaksız, iç içe geçme yok. Önce ikisinin yakın plan karesini (önce/sonra) göster, onaylamadan videoya geçme.

## Approval and new order (29 December 2026): replaces the 10 seconds above
"Karakter ve canavar onaylandı, bu tasarımlar bozulmasın." → `cast.ts` is FROZEN.
Şimdi 15 saniyelik SESSİZ videoyu yap (ses, müzik, altyazı yok):
- 0-4 sn: Zeki adam koridorda sana doğru koşuyor; arkasında canavar, geçtiği yerde ışıklar tek tek sönüyor. İlk kareden itibaren hareket olsun.
- 4-8 sn: Yatak odası geri dönüşü: duvara yaslanıyor, duvarın içinden düşüyor.
- 8-12 sn: Islak halıda ayağa kalkıp sakince etrafa bakıyor, sonsuz sarı koridorlar.
- 12-15 sn: Arkada köşeden canavarın yüzü yavaşça beliriyor; adam gözünü kameraya çevirip hafifçe gülümsüyor.
Koşarken bacaklar ve kollar doğal hareket etsin, kayıyor gibi görünmesin. Eller parmaksız, iç içe geçme yok, boş an yok. 1080x1920, 30fps. Bitince başı, ortası, sonu kontrol et, hata varsa saniyesiyle yaz. Sonunda commit + main'e birleştir.

## Steps
1. Close pictures of the hero and the shadow (`look.ts`) → APPROVED
2. `film.ts`: 7 shots, 450 frames; low draft looked at by me, then the final drawing 2160x3840 → 1080x1920, CRF 14, silent
   → DONE: draw with `tools/final.sh`, result `out/bk/backrooms_15s.mp4` (not in git)
3. Commit, merge into main → DONE

## Files
Engine copied from `shorts/morgan/lib` (flat card people, three.js without Remotion). `cast.ts`: GENIUS (the hero of the series: later episodes use him unchanged), `drawShadow`. `hall.ts`: the corridor, lamps go out with `set(i, 0..1)`.
Draw: `node shorts/backrooms/tools/lab.mjs shorts/backrooms/look.ts out/bk 1`
