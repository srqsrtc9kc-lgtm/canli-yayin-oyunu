# Teknik kurulum

## Parçalar nasıl birleşiyor
```
TikTok LIVE / YouTube Live (izleyiciler yorum, beğeni, hediye gönderir)
        │
        ▼
 Bağlantı (iki yoldan biri)
   A) Social Stream Ninja  → wss://io.socialstream.ninja/join/OTURUM/4   (TikTok + YouTube, kod yok)
   B) kopru/kopru.js       → ws://localhost:8787                          (TikTok, Node.js)
        │
        ▼
 oyun/index.html  (tarayıcıda çalışır, 1080×1920)
        │
        ▼
 OBS Studio ya da TikTok LIVE Studio  → yayın
```

## Gerekenler
- Windows bilgisayar. TikTok LIVE Studio'nun en düşük şartları: Windows 10 64-bit, Intel i3 9. nesil ya da Ryzen 5 3000,
  GTX 10 serisi ya da Radeon ekran kartı, 8 GB RAM. Ayrıntı `03-platform-kurallari-ve-para.md` içinde.
- Google Chrome
- OBS Studio (ücretsiz): obsproject.com. TikTok için TikTok LIVE Studio da kullanılabilir.
- Yol A için Social Stream Ninja (ücretsiz): socialstream.ninja
- Yol B için Node.js LTS (ücretsiz): nodejs.org

## Oyunu açmanın üç yolu
1. **Dosyadan:** `oyun/index.html` dosyasına çift tıkla. Ayarları dosyanın başındaki `AYAR` bölümünden değiştir.
   Örneğin `kaynak: 'ssn'` ve `oturum: '...'`.
2. **GitHub Pages (önerilen):** Repo açılıp Pages etkinleştirilince oyunun sabit bir https adresi olur.
   OBS'ye bu adres parametrelerle verilir:
   `https://srqsrtc9kc-lgtm.github.io/canli-yayin-oyunu/oyun/?obs=1&kaynak=ssn&oturum=OTURUM`
   Pages'i açmak için: repo → Settings → Pages → Source: “Deploy from a branch” → Branch: `main`, klasör `/ (root)` → Save.
3. **Claude'daki demo sayfası:** Yalnızca denemek içindir. Oradan bağlantı kurulamaz.

## Adres parametreleri
| Parametre | Değerler | Açıklama |
|---|---|---|
| `obs` | `1` | Paneli gizler, 30 FPS çalışır, sesi açar. OBS için kullan |
| `kaynak` | `demo`, `ssn`, `kopru`, `yok` | Olayların nereden geleceği. `demo` örnek izleyicilerle çalışır, sadece test içindir |
| `oturum` | Social Stream oturum kimliği | Yol A için. **Gizli tut** |
| `kopru` | `ws://localhost:8787` | Yol B için köprü adresi |
| `sunucu` | TikTok kullanıcı adın | Sohbetteki `!komut`lar sadece bu hesaptan kabul edilir |
| `sure` | 30–900 | Tur süresi (saniye) |
| `ses` | `0` / `1` | Ses efektleri |
| `fps` | 15–60 | Kare hızı. Zayıf bilgisayarda 30 |
| `oto` | `1` | **Yapay zekâ spiker modu** (deneme, sadece YouTube). Aşağıdaki bölüme bak |
| `spiker` | `0` / `1` | Sesli anonslar. `oto=1` ile kendiliğinden açılır |
| `sesdosya` | `1` | Sabit anonslarda önce `oyun/ses/` klasöründeki mp3 dosyalarını çalar (`oyun/ses/BENIOKU.md`) |

## OBS ayarı (dikey yayın)
1. Ayarlar → Video: Temel ve Çıkış çözünürlüğü **1080×1920**, FPS **30**.
2. Ayarlar → Çıkış: Bilgisayarında varsa donanım kodlayıcıyı seç (NVENC, AMF ya da QuickSync).
   Bu, işlemci yükünü azaltır. Bit hızı için 4.000–6.000 kbps ile başla.
3. Kaynaklar → + → **Tarayıcı**: URL'ye oyunun adresini yaz, Genişlik 1080, Yükseklik 1920.
   “Sesi OBS ile kontrol et” seçeneğini işaretle.
4. Mikrofonunu ekle. Yayında konuşacaksın.
5. Oyunu yönetmek için tarayıcı kaynağına sağ tıkla → **Etkileşim**. Açılan pencerede klavye kısayolları çalışır:
   N turu bitir, P mola, R turu baştan al, 1–8 sıradaki eşleşme. **T tuşuna basma**, test panelini yayında gösterir.

## TikTok'a yayın
- TikTok LIVE Studio (Windows): giriş yap. Kaynak olarak oyunun açık olduğu pencereyi ya da OBS'nin sanal kamerasını ekle.
  Erişim şartları için `03` dosyasına bak.
- Hesabına yayın anahtarı (stream key) verilmişse OBS'den doğrudan yayın yapabilirsin.
- Yayın açıkken bağlantıyı Yol A ya da Yol B ile kur.

## YouTube'a yayın
- YouTube Studio → Oluştur → Canlı yayın başlat. Kanalını telefonla doğrula. İlk açılış 24 saate kadar sürebilir.
- OBS → Ayarlar → Yayın → YouTube (hesabını bağla ya da yayın anahtarını yapıştır).
- Dikey (1080×1920) yayın, önizlemede dikey görünmeli. Dikey canlı yayınlar Shorts akışında da keşfedilebiliyor.
- İlk testleri **liste dışı** yap. Bir arkadaşına bağlantıyı gönder ve yorumda 1 ya da 2 yazmasını iste.

> İki platformda aynı anda yayın, görüntüyü iki kez kodlamak demektir. Zayıf bilgisayarda önce tek platformla başla.

## Yol A: Social Stream Ninja (kod gerektirmez, TikTok + YouTube)
1. Chrome eklentisini ya da masaüstü uygulamasını kur (socialstream.ninja).
2. YouTube için canlı yayının sohbet penceresini aç. TikTok için kendi canlı yayın sayfanı aç ve TikTok'a giriş yapmış ol:
   hediye, beğeni ve takip bilgileri ancak oturum açıkken geliyor.
3. Ayarlar → Global settings → Mechanics bölümünde iki seçeneği aç:
   **“Enable remote API control of extension”** ve **“Send chat messages to API server”**.
4. Oturum kimliğini al. dock.html adresindeki `session=` değeridir.
   Bu kimliği kimseyle paylaşma: kimliği bilen herkes oyuna olay gönderebilir.
   Repo herkese açık olduğu için kimliği `oyun/index.html` içine yazıp yükleme; sadece OBS'deki adreste kullan.
5. Oyun adresi: `...?obs=1&kaynak=ssn&oturum=OTURUM_KIMLIGI`
6. Ekranın sağ üstünde yeşil “Social Stream bağlı” rozeti birkaç saniye görünür. Kırmızı rozet bağlantı olmadığı anlamına gelir.

## Yol B: Kendi köprümüz (sadece TikTok)
1. Node.js LTS kur.
2. `kopru` klasöründeki **BASLAT.bat** dosyasına çift tıkla. İlk seferde gerekli paketleri kendisi indirir.
3. TikTok kullanıcı adını yaz (@ olmadan). Yayının açık olmalı; değilse köprü 15 saniyede bir tekrar dener.
4. Oyun adresi: `...?obs=1&kaynak=kopru&sunucu=KULLANICI_ADIN`
5. Yayın açmadan test: komut satırında `node kopru.js --test`. Oyunda TEST rozeti çıkar ve örnek olaylar akar.

Notlar:
- TikTok-Live-Connector resmi bir TikTok API'si değildir. TikTok değişiklik yaparsa bozulabilir; çoğu zaman `npm update` düzeltir.
- Ücretsiz kullanımda imzalama Euler Stream'in ücretsiz sınırlarıyla çalışır. İstersen `--anahtar` ile kendi anahtarını verebilirsin.
- 14.12.2026'da gerçek bir canlı yayına bağlanıldı ve yorum ile beğeni doğru geldi. Hediye sayımı ilk kendi yayınında kontrol edilmeli.

## Yapay zekâ spiker modu (`?oto=1`, deneme)
Sen yayında yokken oyunun kendi kendine dönmesi için. **Sadece YouTube denemesi için öneriyoruz.**
TikTok LIVE'da insansız yayın para kazanma kurallarına aykırı (`03` dosyası); orada bu modu kullanma.

Ne yapar:
- Turlar kendiliğinden döner, eşleşmeler listeden sırayla gelir. Tur başı hazırlık süresi 7 saniye olur.
- Sol üstte her zaman **“YAPAY ZEKÂ SPİKER”** rozeti görünür (mola ve kazanan ekranı dahil). Kaldırılamaz.
  İzleyici karşısında gerçek bir insan olmadığını ekranda görür; sadece açıklamaya yazmak yetmez.
  Ekranda TEST rozeti de varsa sağ üste geçer.
- Ücretsiz tarayıcı sesiyle (Türkçe) anons yapar: tur başı, “Çek!”, öne geçen takım, son 10 saniye, son şans, uzatma,
  kazanan ve turun yıldızı, hediye ve Super Chat gönderene adıyla teşekkür. Her 4 turda bir kendini “yapay zekâ spiker” olarak tanıtır.
  Uygunsuz ya da okunamayan kullanıcı adları yerine “bir izleyici” der. Hediye istemez.

Adres: `...?obs=1&oto=1&kaynak=ssn&oturum=OTURUM` (deneme için `?oto=1&kaynak=demo`).

Notlar:
- Tarayıcı sesi Windows'ta yüklü Türkçe sesi kullanır (Ayarlar → Saat ve dil → Konuşma). Türkçe ses yoksa aksanlı okuyabilir.
- OBS tarayıcı kaynağı bu sesi yayına göndermeyebilir. Ses gelmezse OBS'de **Masaüstü sesi**ni yayına ekle
  ya da oyunu Chrome penceresinde açıp **Pencere yakalama** kullan. Normal Chrome'da sesin başlaması için sayfaya bir kez tıkla ya da S'ye bas.
- Kendi kaydın ya da klonlanmış sesin için `oyun/ses/BENIOKU.md` dosyasına bak.
- YouTube'da yayın oluştururken **“Değiştirilmiş ya da yapay içerik”** sorusuna “Evet” de (klonlanmış ses kullanıyorsan zorunlu)
  ve açıklamaya “Bu yayını yapay zekâ spiker sunuyor” yaz.

## Sorun giderme
| Belirti | Çözüm |
|---|---|
| Kırmızı “Köprü yok · tekrar deneniyor” | Köprü penceresi kapalı. BASLAT.bat ile aç |
| “TikTok'a bağlanamadı: … şu an canlı yayında değil” | Önce TikTok'ta yayını başlat. Köprü kendisi tekrar dener |
| “… kullanıcı bulunamadı” | Kullanıcı adını @ olmadan, doğru yaz |
| Social Stream rozeti hiç çıkmıyor | İki seçeneğin açık olduğunu ve oturum kimliğinin doğru olduğunu kontrol et |
| Hediyeler gelmiyor (Yol A) | TikTok sayfasında oturum açık mı? Gerekirse Yol B'yi dene |
| Oyun takılıyor | `fps=30` kullan, OBS'de donanım kodlayıcı seç, diğer programları kapat |
| Telefonda ses yok | Üstteki “Sesi açmak için dokun” düğmesine bas. iPhone'da yandaki sessiz mod düğmesini kapat, sesi aç. Türkçe ses yoksa: Ayarlar → Erişilebilirlik → Seslendirilen İçerik → Sesler → Türkçe |
| Ses yok | OBS tarayıcı kaynağında “Sesi OBS ile kontrol et” işaretli mi? Adreste `ses=1` var mı? |
| Ekranda “TEST” rozeti var | `kaynak=demo` açık ya da köprü test modunda. Gerçek yayında kapat |
