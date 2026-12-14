# Oyun tasarımı: Halat Savaşı

**Tek cümlede:** İzleyiciler yoruma `1` ya da `2` yazarak iki takımdan birine katılır.
Beğeni, takip ve hediyelerle kendi takımlarına güç verirler. İp güçlü takıma kayar, kaybeden takım çamur havuzuna düşer.

## Neden bu oyun?
- **Rekabet hediye getirir.** İnsanlar kendi takımı kaybetmesin diye destek gönderir. Son saniyede tersine dönüşler en çok hediye gelen anlardır.
- **Görünürlük.** Destek veren kişinin adı karakterinin üstünde, kahraman listesinde ve ekran akışında görünür. En güçlü oyuncunun başında taç olur.
- **Herkes bedavaya oynayabilir.** Yorum ve beğeni de güç verir. Bu, yayının etkileşimini ve platformun yayını önermesini artırır.
- **Şans yok.** Her şey deterministiktir: aynı hediye her zaman aynı gücü verir. TikTok LIVE'da şans oyunları yasak olduğu için bu bilinçli bir karar.
- **Her tur yeni konu.** Kediler–Köpekler, Çaycılar–Kahveciler gibi eşleşmeler yayını tekrar eden bir döngüden çıkarır ve sohbete konu açar.

## Bir turun akışı
1. **Hazırlık (3 sn):** “3. TUR · ÇAYCILAR vs KAHVECİLER · Başlıyor: 3”
2. **Oyun (3 dk):** Ekranda “ÇEK!” yazar. Katılım, beğeni ve hediyeler ipi kaydırır.
3. **Son 10 saniye:** Büyük kırmızı geri sayım ve bip sesleri çıkar.
4. **Son şans:** İp bir takımın bayrağını geçerse kaybeden takıma 8 saniye verilir. Geri dönemezse nakavt olur.
5. **Berabere:** 15 saniye uzatma oynanır.
6. **Bitiş (9 sn):** “KEDİLER KAZANDI!” yazar, turun yıldızı gösterilir, kaybeden takım çamura sürüklenir. Alt şeritte sıradaki eşleşme görünür.
7. Takımlar her tur sıfırlanır. İzleyici yeni turda tekrar `1` ya da `2` yazar.

## Puanlar (güç)
| Etkileşim | Güç | Sınır |
|---|---|---|
| Takıma katılma (yorumla `1` / `2` / takım adı) | +10 | turda bir kez |
| Sohbet yorumu | +2 | kişi başı 10 saniyede bir |
| Beğeni | her beğeni +1 | kişi başı turda en fazla 200 |
| Takip | +50 | kişi başı bir kez |
| Paylaşım | +30 | kişi başı 60 saniyede bir |
| TikTok hediyesi | her elmas +10 (Gül = 10, Galaksi 1.000 elmas = 10.000) | yok |
| YouTube Super Chat | 1 TL = +15 (diğer para birimleri yaklaşık kurla çevrilir) | yok |
| YouTube hediyesi (jewel) | her jewel +10 | yok |
| Kanal üyeliği | +300 | yok |

- Takım seçmeden destek gönderen kişi **geride kalan takıma** katılır. Bu, oyunu çekişmeli tutar.
- Takım değiştirmek serbesttir; önceki takıma verilen güç orada kalır.
- İpin konumu takımların güç farkına göre değişir. Turun başında küçük destekler bile ipi oynatır.
  Tur ilerledikçe ipi kaydırmak için daha büyük fark gerekir. Formül `CLAUDE.md` içinde.

## Ekran düzeni (1080×1920)
| Bölge (y) | İçerik |
|---|---|
| 0–140 | Şenlik bayrakları (TikTok'un üst çubuğu bu kısmı kapatabilir) |
| 140–340 | Tahta tabela “HALAT SAVAŞI”, tur ve süre, TEST ya da bağlantı rozeti |
| 350–570 | Takım kartları (ad, güç, kişi sayısı, seri), yüzde çubuğu |
| 580–1060 | Arena: dağlar, çam ormanı, ip, karakterler, isim etiketleri, çamur havuzu, bayraklar. Duyurular burada çıkar |
| 1086–1265 | “YORUMA YAZ, TAKIMINA KATIL” şeridi ve puan özeti |
| 1296–1490 | Her takımın en güçlü 3 kişisi |
| 1470–1710 | Son olaylar akışı (sağ tarafta) |
| 1720–1920 | Çit ve çimen (TikTok'un yorum alanı burayı kapatır) |

## Eşleşmeler
Hazır liste: Kediler–Köpekler, Çaycılar–Kahveciler, Yazcılar–Kışçılar, Pizzacılar–Dönerciler,
Sabahçılar–Gececiler, Denizciler–Dağcılar, Tatlıcılar–Tuzlucular, Kırmızılar–Maviler.

- Klavyede 1–8 tuşları sıradaki eşleşmeyi seçer.
- Sohbetten `!takim Bolu Ankara` yazınca sıradaki tur o adlarla oynanır (komutlar sadece yayıncı hesabından kabul edilir).
- İzleyicilere “Sonraki tur ne olsun?” diye sor. En çok istenen konu bir sonraki eşleşme olsun.
- Kulüp adları ve logoları gibi marka içeren eşleşmelerden kaçın. Şehirler, yiyecekler ve hayvanlar güvenli konular.

## Sunucu konuşma kartı (yayıncı için)
Yayında gerçek bir insan olman şart: TikTok sahipsiz yayınları düşük kaliteli sayıyor. Kamera şart değil, ama sesin ve canlı yorumun olsun.

- **Açılış:** “Hoş geldiniz! Bugün Halat Savaşı oynuyoruz. Yoruma 1 yazan solda, 2 yazan sağda. Beğeniler de sayılıyor!”
- **Tur başı:** “Bu tur Çaycılar mı Kahveciler mi? Takımını seç, ipi kim çekecek görelim!”
- **Tur ortası:** İsim söyle. “ayse.k Kediler'i öne geçirdi! Köpekler çamura yaklaşıyor!”
- **Son 10 saniye:** “Son on saniye! Her beğeni sayılıyor!”
- **Son şans:** “Kahveciler bayrağı geçti, Çaycıların 8 saniyesi var!”
- **Kazanan:** Turun yıldızına teşekkür et, kaybedenlere moral ver, sıradaki eşleşmeyi duyur.
- **Teşekkür:** Hediye gönderene adıyla ve içtenlikle teşekkür et. Kimseye hediye için baskı yapma.

Kaçın: “Hediye atmazsanız yayını kapatırım”, “X hediyesi gelirse şunu yaparım” gibi pazarlıklar, sahte heyecan, başkasının müziği.

## Sonraki sürüm fikirleri (seçmeli)
- Profil fotoğrafını karakterin yüzüne koymak (köprü ve Social Stream fotoğraf adresini zaten gönderiyor).
- Turun yıldızına kısa bir “kutlama dansı” animasyonu.
- Haftalık lig: takımların toplam galibiyeti ve haftanın en çok destek veren 10 kişisi.
- Şehirler Ligi: 81 il yarışır, izleyici kendi şehrini yazar (daha büyük güncelleme).
- Yayın özeti ekranı: yayın sonunda toplam katılım, beğeni, hediye ve tur sayısı (Claude'a rapor için).
- İngilizce sürüm (takım adları ve ekran yazıları `AYAR` içinden).
