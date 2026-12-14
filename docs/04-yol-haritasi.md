# Yol haritası

Kural: Bir aşama bitmeden diğerine geçme. Her maddeyi bitirince işaretle (`[x]`).
Takıldığında Claude'a “yol haritasında şu maddedeyim” diye yaz.

## Aşama 0: Bugün
- [ ] Demo sayfasında oyunu dene: test panelinden 1 yaz, 2 yaz, Gül ve Galaksi gönder
- [ ] Oyun adı (Halat Savaşı) ve eşleşme listesi uygun mu? Değişecekleri Claude'a yaz
- [ ] Claude'a şunları yaz: bilgisayarının işlemcisi, RAM'i ve ekran kartı
- [ ] Claude'a şunları yaz: oyun yayınlarını hangi hesapta yapacaksın ve TikTok'ta kaç takipçin, YouTube'da kaç abonen var
  - Öneri: Oyun ayrı bir konu olduğu için ayrı hesap daha temiz olur. Ama 1.000 takipçiye yakın bir hesabın varsa onu kullanmak TikTok'u hızlandırır.

## Aşama 1: Kurulum (1. hafta)
- [x] GitHub'da `canli-yayin-oyunu` reposu açılsın ve dosyalar yüklensin
- [x] GitHub Pages açılsın, oyunun https adresi çıksın: https://srqsrtc9kc-lgtm.github.io/canli-yayin-oyunu/oyun/
- [ ] Claude'da “Canlı Yayın Oyunu” projesi kurulsun: talimat metni (`docs/00-claude-proje-talimati.md`) + GitHub'dan proje bilgisi
- [ ] Bilgisayara OBS kur. 1080×1920 ve 30 FPS ayarla, oyunu Tarayıcı kaynağı olarak ekle (`?obs=1&kaynak=demo` ile görünümü kontrol et)
- [ ] YouTube'da canlı yayını etkinleştir (telefon doğrulaması + 24 saat bekleme)
- [ ] Social Stream Ninja'yı kur ve oturum kimliğini al
- [ ] **İlk test yayını:** YouTube'da liste dışı yayın. Bir arkadaşın yorumda 1 ya da 2 yazsın, oyunda göründüğünü gör

## Aşama 2: Düzenli yayın ve büyüme (2.–6. hafta)
- [ ] Haftada 3 gün, aynı saatte, 60–90 dakikalık YouTube dikey canlı yayını yap (konuşan bir sunucuyla)
- [ ] Her yayından sonra aşağıdaki rapor şablonunu doldurup Claude'a gönder
- [ ] Her yayından 2–3 klip çıkar (en iyi anlar: çamura düşüş, son saniye dönüşü, son şans) ve Shorts, TikTok, Reels'e yükle
- [ ] TikTok hesabında 1.000 takipçi hedefi

### Deneme: YouTube'da yapay zekâ spiker modu (`?oto=1`)
- [ ] Oyunu `?oto=1&kaynak=demo` ile aç, sesi aç (S), anonsları dinle
- [ ] Windows'ta Türkçe konuşma sesi yüklü mü kontrol et
- [ ] YouTube'da liste dışı bir deneme yayını: “değiştirilmiş ya da yapay içerik” beyanını işaretle, açıklamaya “Bu yayını yapay zekâ spiker sunuyor” yaz
- [ ] Sesin yayına gittiğini kontrol et (gerekirse OBS'de Masaüstü sesi)
- Not: Bu mod TikTok'ta kullanılmaz. TikTok'ta sen varken canlı yayın, sen yokken klip.

## Aşama 3: TikTok LIVE
- [ ] 1.000 takipçi tamam
- [ ] Telefondan 25 dakikadan uzun bir LIVE yap (LIVE Studio şartı)
- [ ] TikTok LIVE Studio'yu indir ve erişim al (14 gün deneme, deneme içinde 2 kez 25 dakikadan uzun yayın yap)
- [ ] LIVE hediyelerini aç (18 yaş şartı tamam)
- [ ] Oyunu TikTok'ta yayınla. Bağlantı için Yol A (Social Stream) ya da Yol B (köprü)
- [ ] **Hediye sayımını doğrula:** bir arkadaşın tek bir Gül göndersin; oyunda +10 görünmeli ve iki kez sayılmamalı

## Aşama 4: YouTube Super Chat
- [ ] 500 abone + son 90 günde 3 video + (3.000 saat ya da 3 milyon Shorts izlenmesi)
- [ ] YouTube İş Ortağı Programı'na başvur, Super Chat'i aç
- [ ] Oyunda Super Chat'i test et (₺ tutarı doğru güce çevriliyor mu?)

## Aşama 5: Geliştirme
- [ ] İzleyici geri bildirimine göre yeni eşleşmeler ekle
- [ ] Profil fotoğraflarını karakterlerde göster
- [ ] Yayın özeti ekranı ekle
- [ ] Haftalık lig ya da ikinci oyun

## İlk canlı test kontrol listesi
- [ ] Ekranda **TEST** rozeti yok (`kaynak=demo` kapalı)
- [ ] Bağlantı rozeti yeşil yandı
- [ ] Yorumda `1` yazınca kişi sol takıma geçiyor
- [ ] Beğeniler kalp olarak görünüyor ve güç artıyor
- [ ] Hediye bir kez sayılıyor (seri hediyelerde seri bitince toplu geliyor)
- [ ] Ses OBS'den yayına gidiyor ama çok yüksek değil
- [ ] Yayında 30 FPS korunuyor, bilgisayar takılmıyor
- [ ] Mikrofon açık ve sen konuşuyorsun

## Yayın sonrası rapor şablonu (Claude'a gönder)
```
Tarih ve saat:
Platform:
Süre (dakika):
Ortalama ve en yüksek izleyici:
Yeni takipçi ya da abone:
Yorum sayısı (yaklaşık):
Gelen hediyeler / elmas / Super Chat:
Kaç tur oynandı, hangi eşleşmeler:
En hareketli an (dakika ve ne oldu):
Sorunlar (takılma, bağlantı kopması, yanlış sayım):
İzleyicilerin istekleri:
```
