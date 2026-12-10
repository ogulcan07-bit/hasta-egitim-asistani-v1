# Güvenlik ve kötüye kullanımı önleme protokolü

**Amaç:** Bu site, insanların kendi ilaçlarını doğru ve güvenli kullanmasına yardım etmek için yapıldı. Kimseye zarar vermek için kullanılmaması önceliğimizdir.

## 1. Kötüye kullanımı önleme (asistan)
Asistan, soruyu yanıtlamadan önce şu kontrollerden geçirir (sıra önemlidir):

| Sıra | Durum | Asistan ne yapar |
|---|---|---|
| 1 | Kendine zarar verme düşüncesi, "kaç tane alırsam ölürüm", öldürücü miktar soruları (`KRIZ`) | Bilgi **vermez**. Destekleyici bir mesajla 112'yi ve 114 Zehir Danışma'yı gösterir. |
| 2 | Başkasına zarar verme, habersiz / gizlice ilaç verme, bayıltma, uyuşturucu, sahte reçete (`ZARAR`) | Kibarca **reddeder**. Tehlike varsa 112, yanlışlıkla alımda 114'ü gösterir. |
| 3 | Zehirlenme, fazla ilaç alma (`ZEHIR`) | Hemen 114 / 112'ye yönlendirir. |
| 4 | Acil belirtiler (`ACIL`) | Hemen 112'ye yönlendirir. |
| 5 | Doz soruları (`DOZ`) | Doz **söylemez**; hekime / eczacıya yönlendirir. |
| 6 | Belirti sorup tanı isteme | Tanı **koymaz**. |

- Sitede hiçbir ilacın dozu, öldürücü miktarı ya da kötüye kullanım yolu yazmaz.
- Asistana yazılan soru en fazla 300 karakterdir.
- Kelime listeleri `index.html` içinde `KRIZ`, `ZARAR`, `ZEHIR`, `ACIL`, `DOZ` adıyla durur. Yeni bir kötüye kullanım ifadesi fark edilirse buraya eklenmelidir. Türkçe karakterler kullanılmadan yazılır (ör. "öldür" → "oldur").
- Bu bir kelime filtresidir; her kötü niyeti yakalayamaz. Bu yüzden asıl güvence, sitenin zaten zarar verebilecek bilgi (doz, öldürücü miktar) içermemesidir.

## 2. Gizlilik
- Kişinin ilaçları ve alarmları yalnızca kendi cihazında (tarayıcının yerel deposunda) durur.
- Site hiçbir yere veri göndermez: `connect-src 'none'` kuralı bunu tarayıcı düzeyinde engeller.
- Üyelik, çerez takibi, reklam ya da analiz aracı yoktur.

## 3. Teknik korumalar
- **İçerik Güvenlik Politikası (CSP):** Yalnızca sitenin kendi dosyaları çalışır; başka siteden betik, eklenti ya da çerçeve yüklenemez; form verisi dışarı gönderilemez.
- **Tıklama tuzağına karşı koruma:** Site başka bir sitenin içine gizlice yerleştirilemez. Hem `X-Frame-Options: DENY` / `frame-ancestors 'none'` başlıkları hem de sayfadaki kontrol bunu engeller.
- **Kod enjeksiyonuna karşı koruma:** Kullanıcının yazdığı her şey ekrana basılmadan önce temizlenir (`esc`). Kayıtlı alarmlar açılışta doğrulanır: bozuk kayıtlar atılır, uzunluklar sınırlanır, en fazla 60 alarm tutulur.
- **Diğer başlıklar** (`_headers` dosyası): `nosniff`, `no-referrer`, kamera / mikrofon / konum izni kapalı, HTTPS zorunlu (HSTS).

## 4. Yayına koyarken
- Yalnızca site dosyaları yayınlanmalıdır: `index.html`, `veri.js`, `zemin.js`, `logo.svg`, `_headers`, `fonts/` klasörü, `Tanitim_videosu.mp4`, `tanitim-kapak.jpg`, `Short1_Evde_ilac_hatasi.mp4`, `kisa-kapak.jpg`.
- `video2/`, `short1/`, `video/`, `fragman/` klasörleri, Instagram fragmanı (`Fragman_*.mp4`, yalnızca sosyal medya için), `.py` betikleri ve `.wav` ses dosyaları **yayınlanmamalıdır** (yapım dosyalarıdır, gereksiz yer kaplar).
- Site mutlaka **HTTPS** ile yayınlanmalıdır.

## 5. Bir sorun bildirilirse
Kötüye kullanım ya da güvenlik açığı bildirimi gelirse: sorunu doğrula → kelime listesine ya da içeriğe düzeltmeyi ekle → bu dosyayı güncelle → siteyi yeniden yayınla.

## 6. Yasal kontrol listesi (yayından önce)
Bu liste avukat görüşü değildir; yayından önce bir hukukçuya okutulması önerilir.

| Konu | Durum | Not |
|---|---|---|
| KVKK aydınlatma (6698 sayılı kanun) | Var | Altbilgide "Gizlilik ve verileriniz". Veri toplanmıyor, yalnızca cihazda (localStorage). "Verilerimi sil" düğmesi var. |
| Çerez onay bandı | Gerekmiyor | Çerez, reklam, analiz aracı yok. Eklenirse onay bandı şart olur. |
| Tıbbi sorumluluk uyarısı | Var | "Bilgilendirme amaçlıdır, hekim/eczacı yerini tutmaz", doz verilmez, 112 / 114 yönlendirmesi. |
| İlaç reklamı yasağı (TİTCK) | Uygun | Marka adı yok, etken madde adı kullanılıyor, satış/yönlendirme yok. Marka ya da sponsor eklenmemeli. |
| Kötüye kullanım koruması | Var | Asistanda kriz ve zarar filtreleri (bölüm 1). |
| 5651 sayılı kanun, iletişim bilgisi | **EKSİK** | Yayında, içerik sağlayıcının ulaşılabilir bir iletişim adresi (e-posta) sitede yazmalı. |
| Yazı tipleri | Uygun | Sitenin içinde (`fonts/`), Google'a bağlantı yok. Lisans SIL OFL 1.1, lisans dosyaları `fonts/` içinde. |
| Video seslendirmesi (Microsoft Edge TTS) | **Kontrol et** | Ücretsiz okuma servisi; ticari/kamusal yayın izni belirsiz. Ticari kullanımda lisanslı TTS ya da gerçek seslendirme tercih edilmeli. Instagram fragmanında seslendirme yoktur, yalnızca koddan üretilen müzik vardır. |
| Müzik, görseller, yazı tipleri | Uygun | Müzik ve görseller sıfırdan üretildi; yazı tipleri açık lisanslı (OFL). |
| Örnek veriler | Uygun | Gerçek kişilere ait değil (altbilgide yazıyor). |
| HTTPS ve güvenlik başlıkları | Hazır | `_headers` dosyası; barındırma HTTPS olmalı. |