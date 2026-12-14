# Platform kuralları ve para (14 Aralık 2026 itibarıyla)

> Kurallar sık değişir. Yayına başlamadan önce uygulamanın içinde de kontrol et. Kaynaklar en altta.

## Kısa özet
| | TikTok LIVE | YouTube Live |
|---|---|---|
| Canlı yayın açma | Çoğu bölgede **1.000 takipçi**. TikTok bölgeye göre farklı eşikler deniyor | Kanal doğrulama (telefon), ilk açılışta **24 saate kadar** bekleme. Bilgisayardan yayında abone şartı yok, telefondan 50 abone |
| Bilgisayardan oyun yayını | TikTok LIVE Studio erişimi (aşağıda) ya da TikTok'un verdiği yayın anahtarı | OBS + yayın anahtarı, hemen |
| Para | Hediyeler → elmas. **18 yaş**, iyi durumda hesap, bölgende hediyelerin açık olması | Super Chat / Super Sticker: **500 abone + son 90 günde 3 video + (12 ayda 3.000 saat izlenme ya da 90 günde 3 milyon Shorts izlenmesi)**, 18 yaş |

## TikTok
- **LIVE açma:** Genel eşik 1.000 takipçi. Hediye almak için 18 yaş (Güney Kore'de 19), LIVE açabiliyor olmak,
  kuralları ihlal etmemiş bir hesap ve hediyelerin açık olduğu bir bölge gerekiyor.
- **TikTok LIVE Studio (ABD dışı), Ekim 2026'daki kılavuza göre:**
  hesap en az 30 günlük olmalı, en az 1.000 takipçi olmalı, son 180 günde 25 dakikadan uzun en az 1 LIVE yapılmış olmalı
  ve son 30 günde LIVE erişimi askıya alınmamış olmalı.
  Önce 14 günlük deneme verilir. Deneme içinde 2 kez 25 dakikadan uzun yayın yapılırsa erişim 180 güne uzar.
  - Bilgisayar şartı: Windows 10 64-bit, Intel i3 9. nesil ya da AMD Ryzen 5 3000, NVIDIA GTX 10 serisi ya da AMD Radeon, 8 GB RAM, DirectX 11.
  - Yani sıra şöyle: önce 1.000 takipçi, sonra telefondan 25 dakikadan uzun bir LIVE, sonra LIVE Studio.
- **Para kazanmaya uygun olmayan içerik (LIVE Para Kazanma Kuralları):**
  - **Düşük kalite:** boş ya da sabit ekran, uyuyan ya da ortada olmayan yayıncı, tekrar eden video ve önceden kaydedilmiş yayın.
    TikTok yayında canlı ve etkileşen bir insan bekliyor; 2026'da bu kural sıkılaştı.
    → Oyun yayınında mutlaka konuşan bir sunucu olsun. Ayrılman gerekirse yayını kapat.
  - **Şans oyunları yasak:** bahis, slot, çekiliş ve “hediye at, çark dönsün” gibi bahse dönüşen formatlar.
    → Halat Savaşı'nda rastgele sonuç yok; öyle kalmalı.
  - **Hediye istemek** serbest. Ama içeriği hediyeye bağlayıp bir alışverişe çevirmek (“şu hediye gelirse şunu yaparım”) sorun yaratır.
  - **Bot ve sahte etkileşim** yasak: izleyici botu, sahte yayın, sohbet botu. Çalıştırdığın bir bot kural ihlal ederse ceza sana yazılır.
    → Test modunu (örnek izleyiciler) yayında asla açma.
  - İhlallerde para kazanma özellikleri kısıtlanabilir. İhlal kayıtları 90 günde düşer, ama çok ihlal kalıcı yasağa götürebilir.
- **Kütüphane notu:** TikTok'un LIVE verilerini okumak için resmi, herkese açık bir API yok.
  Bu projede kullanılan TikTok-Live-Connector ve Social Stream Ninja resmi olmayan araçlar. TikTok değişiklik yaparsa geçici olarak bozulabilirler.

## YouTube
- **Canlı yayın:** Kanalı doğrula, son 90 günde canlı yayın kısıtlaması almamış ol. İlk açılış 24 saate kadar sürer, sonra anında yayın yapabilirsin.
  12 saatten kısa yayınlar kanalda otomatik olarak video olarak kalır.
- **Dikey yayın:** YouTube yatay ve dikey yayını destekliyor. Dikey canlı yayınlar Shorts akışında da bulunabiliyor;
  yeni izleyici kazanmak için önemli bir fırsat.
- **Super Chat ve Super Sticker:** Genişletilmiş YouTube İş Ortağı Programı (hayran desteği seviyesi) gerekir:
  500 abone, son 90 günde 3 herkese açık video ve şu ikisinden biri: son 12 ayda 3.000 saat izlenme ya da son 90 günde 3 milyon Shorts izlenmesi.
  Ayrıca 18 yaş, desteklenen bir ülke ve Commerce Product Module'ün kabul edilmesi gerekir.
  Gelirin yaklaşık %70'i içerik üreticisine kalır.
- **Reklam geliri** ayrıca 1.000 abone ister: ya son 365 günde 4.000 saat uzun video izlenmesi ya da son 90 günde 10 milyon Shorts izlenmesi.
- **Yapay zekâ içerik beyanı:** Gerçekçi görünen ya da duyulan yapay içerik (örneğin gerçek bir kişinin klonlanmış sesi) için
  YouTube Studio'da “değiştirilmiş ya da yapay içerik” beyanı gerekir. Bu projede ayrıca ekranda “YAPAY ZEKÂ SPİKER” rozeti zorunlu.
- **İnsansız (otomatik) yayın:** YouTube'da otomatik oyun yayını mümkün, ama tekrar eden ve kalitesiz içerik para kazanmaya uygun sayılmayabilir.
  Bu yüzden `?oto=1` modunu bir **deneme** olarak görüyoruz. TikTok'ta kullanmıyoruz (yukarıdaki “Düşük kalite” maddesi).
- **Müzik:** Telifli müzik çalma. Oyunun sesleri kodla üretiliyor, bu yüzden güvenli.

## Para nasıl akar?
- **TikTok:** İzleyici gerçek parayla jeton alır ve hediye gönderir. Sana elmas yazılır.
  TikTok ödüllerini elmasın yanında yayın süresi, yeni takipçi, etkileşim ve içerik kalitesine göre de hesaplıyor.
  Yani düzenli, kaliteli ve uzun yayın da kazancı etkiler.
- **YouTube:** Super Chat, Super Sticker, kanal üyelikleri ve YouTube hediyeleri (jewel).
- Gerçekçi beklenti: İlk haftalarda izleyici az olur. Para izleyici sayısıyla büyür. Önce düzenli yayın ve klip, sonra gelir.

## Vergi (Türkiye), bilgi amaçlı
- Gelir Vergisi Kanunu mükerrer 20/B “sosyal içerik üreticisi istisnası”: kazanç bu iş için açılan özel bir banka hesabına alınır.
  Banka %15 kesinti yapar. Yıllık sınırın altında bu kesinti son vergi sayılır.
- 2026 için bu sınır 5.300.000 TL olarak bildiriliyor. Sınır her yıl güncelleniyor.
- Hesap açmadan ve ilk ödemeyi almadan önce bir mali müşavire danış. Bu bir hukuki ya da mali tavsiye değildir.

## Kaynaklar
- TikTok LIVE erişim eşikleri: onestream.live/blog/how-to-get-live-access-on-tiktok/ · newsroom.tiktok.com/tiktoklive (bölgesel eşik testleri)
- TikTok LIVE hediye şartları: manychat.com/blog/tiktok-live-monetization/ · sirency.com/blog/how-to-make-money-on-tiktok-live
- TikTok LIVE Studio şartları (Ekim 2026): lilachbullock.com/tiktok-live-studio/
- TikTok LIVE Para Kazanma Kuralları: newsroom.tiktok.com/tiktoklive
- TikTok LIVE kural özeti (Eylül 2026): streamer.guide/guides/tiktok-live-rules
- YouTube canlı yayına başlama: support.google.com/youtube/answer/2474026 · support.google.com/youtube/answer/2907883
- YouTube dikey yayın: youtube.com/creators/create/live/
- YouTube para kazanma eşikleri: support.google.com/youtube/answer/72857 · Super Chat: support.google.com/youtube/answer/9277801 · %70 payı: vidiq.com/blog/post/youtube-super-chat-guide/
- Bilgisayardan yayında abone şartı olmaması: blog.livereacting.com/enable-youtube-live-streaming/
- YouTube yapay içerik beyanı: support.google.com/youtube/answer/14328491
- TikTok-Live-Connector: github.com/zerodytrash/TikTok-Live-Connector · Social Stream Ninja API: socialstream.ninja/api
- Vergi istisnası: alomaliye.com (20/B rehberleri, 2026) · kobitime.com/2026-sosyal-medya-ve-yazilim-vergi-istisnasi-rehberi/
