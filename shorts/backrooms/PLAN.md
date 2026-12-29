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

## Steps
1. Close pictures of the hero and the shadow (`look.ts`) → WAITING FOR APPROVAL
2. 10 s draft at low resolution, silent, looked at in the first, middle and last frame → approval
3. Final 2160x3840 → 1080x1920, CRF 14, 300 frames → commit, merge into main (the user asked for it in this order)

## Files
Engine copied from `shorts/morgan/lib` (flat card people, three.js without Remotion). `cast.ts`: GENIUS (the hero of the series: later episodes use him unchanged), `drawShadow`. `hall.ts`: the corridor, lamps go out with `set(i, 0..1)`.
Draw: `node shorts/backrooms/tools/lab.mjs shorts/backrooms/look.ts out/bk 1`
