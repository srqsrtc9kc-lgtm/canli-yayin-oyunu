# Canlı Yayın Oyunu: Halat Savaşı

TikTok ve YouTube canlı yayınında izleyicilerin yorum, beğeni ve hediyeyle oynadığı halat çekme oyunu.

## Klasörde ne var?
```
canli-yayin-oyunu/
├── CLAUDE.md                ← Claude için proje talimatı (Proje'de “Talimatlar”a yapıştır)
├── README.md                ← bu dosya
├── oyun/index.html          ← oyunun kendisi (çift tıkla, tarayıcıda açılır)
├── kopru/                   ← TikTok olaylarını oyuna taşıyan köprü
│   ├── BASLAT.bat           ← Windows'ta çift tıkla
│   ├── kopru.js
│   └── package.json
└── docs/
    ├── 01-oyun-tasarimi.md          ← kurallar, puanlar, sunucu konuşma kartı
    ├── 02-teknik-kurulum.md         ← OBS, Social Stream, köprü, sorun giderme
    ├── 03-platform-kurallari-ve-para.md  ← TikTok/YouTube şartları, yasaklar, vergi
    └── 04-yol-haritasi.md           ← adım adım ne yapacağız
```

## Claude Projesi kurulumu
1. Claude'da yeni bir Proje aç. Adı: **Canlı Yayın Oyunu**.
2. `CLAUDE.md` dosyasının içeriğini Proje **Talimatları** alanına yapıştır.
3. `docs/` klasöründeki dört dosyayı ve `oyun/index.html` dosyasını **Proje bilgisi** olarak ekle.
4. Her yeni sohbette Claude'a nerede kaldığını söyle. Örnek: “Yol haritasında Aşama 1, OBS kurulumundayım.”

## Hemen denemek için
`oyun/index.html` dosyasını aç. Test paneliyle (1 yaz, 2 yaz, Gül, Galaksi) oyunu dene.
Panel ve “TEST” rozeti örnek izleyicilerle çalışan deneme modunu gösterir. Gerçek yayında bu mod kapalı olur.
