# Proje: Canlı Yayın Oyunu: “Halat Savaşı”

Bu dosya, bu projede çalışan Claude için talimattır. Her oturumun başında oku.
Claude uygulamasındaki “Canlı Yayın Oyunu” projesinde kısa talimat metni `docs/00-claude-proje-talimati.md` içindedir.
Bu dosya ve `docs/` klasörü proje bilgisine GitHub'dan eklenir; repo değişince proje bilgisinde “Sync now” yapılır.

## Amaç
TikTok LIVE ve YouTube Live'da yayınlanan, izleyicilerin yorum, beğeni, hediye ve Super Chat ile
oynadığı etkileşimli bir oyun yapmak ve bundan gelir elde etmek: TikTok hediyeleri (elmas),
YouTube Super Chat, YouTube hediyeleri ve üyelikler.

## Proje sahibi
- Türkçe konuşur, kod bilmez. Fikri proje sahibi verir, kodu Claude yazar.
- Bilgisayarı zayıf, çoğunlukla telefondan (Claude mobil uygulaması) çalışır.
- Ücretsiz araçlar önceliklidir. Ücretli bir şey önermeden önce sor.
- Her adımı sade Türkçeyle, tıklanacak yeri tek tek söyleyerek anlat. Teknik terimi kullanınca bir cümleyle açıkla.
- Aynı anda tek bir aşamaya odaklan ve küçük, bitirilebilir adımlar ver.

## Dosya haritası
| Yol | Ne işe yarar |
|---|---|
| `oyun/index.html` | Oyunun tamamı (tek dosya: HTML + çizim + kurallar + bağlantılar + test paneli) |
| `oyun/ses/BENIOKU.md` | Spiker için isteğe bağlı mp3 dosyalarının adları ve cümleleri |
| `kopru/kopru.js` | TikTok LIVE olaylarını okuyup oyuna `ws://localhost:8787` üzerinden yollayan Node.js köprüsü |
| `kopru/BASLAT.bat` | Windows'ta köprüyü çift tıklayarak başlatır (ilk seferde `npm install` yapar) |
| `docs/00-claude-proje-talimati.md` | Claude Projesi'nin “Talimatlar” alanına yapıştırılan kısa metin |
| `docs/01-oyun-tasarimi.md` | Kurallar, puanlar, ekran düzeni, sunucu konuşma kartı |
| `docs/02-teknik-kurulum.md` | OBS, Social Stream Ninja, köprü, adres parametreleri, sorun giderme |
| `docs/03-platform-kurallari-ve-para.md` | TikTok/YouTube şartları, yasaklar, para ve vergi notları (kaynaklı) |
| `docs/04-yol-haritasi.md` | Aşamalar, kontrol listeleri, yayın sonrası rapor şablonu |

## Oyun nasıl çalışır (özet)
- 1080×1920 dikey tuval (canvas). Sol takım kırmızı, sağ takım mavi. Ortada çamur havuzu var.
- İzleyici yoruma `1` ya da `2` (veya takım adını) yazarak takıma katılır.
- Güç puanları: katılma +10, yorum +2 (10 sn'de bir), beğeni +1 (turda kişi başı en fazla 200),
  takip +50, paylaşım +30, her elmas +10, Super Chat 1 TL = +15, üyelik +300.
  Hepsi `AYAR` nesnesinde, dosyanın başında.
- İp konumu = tanh((B − A) / (400 + 0,25 × (A + B))). Takım seçmeden gelen güç geride kalan takıma gider.
- Tur 3 dakika sürer. Berabere biterse 15 sn uzatma oynanır. İp bayrağı geçerse kaybeden takıma
  8 sn “SON ŞANS” verilir; geri dönemezse nakavt olur. Tur bitince kaybeden takım çamura sürüklenir.
- Adres parametreleri: `obs=1`, `kaynak=demo|ssn|kopru|yok`, `oturum=`, `kopru=`, `sunucu=`, `sure=`, `ses=`, `fps=`,
  `oto=1` (yapay zekâ spiker modu), `spiker=0|1`, `sesdosya=1` (`oyun/ses/*.mp3`).
- Kısayollar: N (turu bitir), P (mola), R (turu baştan al), 1–8 (sıradaki eşleşme), S (ses), T (panel).
- Yayıncı sohbetten komut verebilir: `!sonraki`, `!mola`, `!takim A B`, `!sure 120`.

### Olay biçimi (köprü ve dönüştürücüler bunu üretir)
```json
{"tip":"yorum|begeni|hediye|superchat|takip|paylasim|uyelik",
 "platform":"tiktok|youtube|test",
 "kullanici":{"id":"…","ad":"…","kullaniciAdi":"…","foto":"…"},
 "metin":"…", "adet":1, "elmas":1, "hediyeAdi":"Gül", "tutar":50, "para":"TRY", "sunucu":false}
```
`window.oyun.olay(olay)` ile tarayıcı konsolundan da olay gönderilebilir.

## Değişmez kurallar
1. **Şans oyunu yok.** Hediyeyle tetiklenen rastgele sonuç (çark, piyango, ganimet kutusu) ekleme.
   Güç her zaman deterministiktir: aynı hediye her zaman aynı gücü verir. TikTok LIVE'da şans oyunları yasak.
2. **Simülasyon gerçek yayında asla açılmaz.** Sahte izleyici, sahte hediye ya da bot olmaz.
   Test olayları ekranda “TEST” rozetiyle görünür; bu rozeti kaldırma.
3. **Yayında gerçek bir insan bulunur.** Oyun “insansız yayın” için tasarlanmaz.
   Yayıncı sesli ya da kameralı olarak sunucu olur.
   Tek istisna YouTube denemesi olan `?oto=1` yapay zekâ spiker modu: ekranda “YAPAY ZEKÂ SPİKER” rozeti her zaman görünür,
   bu rozet kaldırılmaz ve spiker yayıncıyı taklit etmez. TikTok'ta bu mod kullanılmaz.
4. **Hediye dilenme yok.** Ekrandaki yazılar bilgi verir (“Hediye = büyük güç”). “Hediye at!” gibi baskı cümleleri kullanma.
5. **Güvenli alanlar.** Önemli bilgiler 150–1250 px arasında kalır. Alt kısmı TikTok'un yorum alanı kapatır.
6. **Zayıf bilgisayar.** OBS'de 30 FPS, gölge (shadowBlur) yok, sabit katmanlar bir kez çizilir, en fazla 300 parçacık.
7. **Kullanıcı adları metindir.** HTML'e eklenirken textContent kullan. Tuvalde fillText güvenlidir.
8. **Türkçe büyük harf:** `toLocaleUpperCase('tr-TR')` (i → İ).
9. Oyun tek dosya olarak kalsın, kurulum (build) adımı gerekmesin. Dış kütüphane sadece gerçekten gerekirse eklenir.
10. **Depo herkese açık.** Social Stream oturum kimliği, Euler anahtarı, şifre ya da kişisel bilgi asla dosyalara yazılıp yüklenmez.
    Bu tür değerler sadece adres parametresiyle (`?oturum=…`) ya da bilgisayardaki ortam değişkeniyle verilir.

## Bir değişiklikten sonra test
- Tarayıcıda `oyun/index.html` aç. Test paneliyle hediye, beğeni ve katılım gönder.
- `?obs=1&kaynak=demo` ile 1080×1920 görünümü kontrol et. Konsolda hata olmamalı.
- Köprü değiştiyse `node kopru.js --test` çalıştır, oyunu `?kaynak=kopru` ile aç ve olayların geldiğini gör.
- TikTok kütüphanesi değişirse gerçek bir canlı yayına 30 sn bağlanıp yorum, beğeni ve hediye alanlarını doğrula.
  (14.12.2026 testi: kütüphane v2.6.0 olayları v3 yapısıyla veriyor. Yorum `content`, beğeni `count`,
  hediye `gift.name` / `gift.diamondCount`, kullanıcı `displayId` / `nickname` alanlarında.)

## Durum ve sıradaki iş
- Depo: https://github.com/srqsrtc9kc-lgtm/canli-yayin-oyunu (herkese açık, dal: `main`).
- Oyunun adresi (GitHub Pages, `main` dalından yayınlanır): https://srqsrtc9kc-lgtm.github.io/canli-yayin-oyunu/oyun/
- Bitti: oyun prototipi, test paneli, Social Stream Ninja dönüştürücüsü, TikTok köprüsü (canlı yayında yorum ve beğeni doğrulandı).
- Doğrulanmadı: hediye sayımı gerçek yayında henüz görülmedi. İlk canlı testte kontrol et.
- Sıradaki: `docs/04-yol-haritasi.md` içindeki ilk işaretlenmemiş madde.

## Karar günlüğü
- 14.12.2026: İlk oyun olarak “Halat Savaşı” seçildi: takım rekabeti, şans içermiyor, iki platformda da çalışıyor.
- 14.12.2026: YouTube ve TikTok bağlantısı için önce Social Stream Ninja (ücretsiz, kod gerektirmiyor) kullanılacak.
  Yedek yol olarak kendi TikTok köprümüz var.
- 14.12.2026: Eren yayında yokken de denemek istedi. YouTube'a özel, ekranda açıkça etiketli `?oto=1` yapay zekâ spiker modu eklendi.
  Sadece açıklamaya yazmak yetmez; rozet ekranda kalır. TikTok'ta insansız yayın yapılmaz.
- 14.12.2026: Tek büyük hediye turu anında bitirmesin diye nakavta 8 sn “son şans” eklendi. Amaç karşı takımın cevap vermesi.
