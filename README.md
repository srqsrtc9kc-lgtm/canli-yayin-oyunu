# Canlı Yayın Oyunu: Halat Savaşı

TikTok ve YouTube canlı yayınında izleyicilerin yorum, beğeni ve hediyeyle oynadığı halat çekme oyunu.

## Klasörde ne var?
```
canli-yayin-oyunu/
├── CLAUDE.md                ← Claude için ayrıntılı proje kuralları (proje bilgisine GitHub'dan eklenir)
├── README.md                ← bu dosya
├── oyun/index.html          ← oyunun kendisi (çift tıkla, tarayıcıda açılır)
├── kopru/                   ← TikTok olaylarını oyuna taşıyan köprü
│   ├── BASLAT.bat           ← Windows'ta çift tıkla
│   ├── kopru.js
│   └── package.json
└── docs/
    ├── 00-claude-proje-talimati.md   ← Claude Projesi talimat metni
    ├── 01-oyun-tasarimi.md          ← kurallar, puanlar, sunucu konuşma kartı
    ├── 02-teknik-kurulum.md         ← OBS, Social Stream, köprü, sorun giderme
    ├── 03-platform-kurallari-ve-para.md  ← TikTok/YouTube şartları, yasaklar, vergi
    └── 04-yol-haritasi.md           ← adım adım ne yapacağız
```

## Claude Projesi kurulumu
1. Claude'da yeni bir proje aç. Adı: **Canlı Yayın Oyunu**.
2. Proje talimatlarına `docs/00-claude-proje-talimati.md` dosyasındaki metni yapıştır.
3. Proje bilgisinde **+ → GitHub** seç, bu repoyu bul ve `CLAUDE.md` dosyası ile `docs` klasörünü işaretle.
4. Repo güncellenince proje bilgisinde **Sync now**'a bas.

## Hemen denemek için
Oyunun adresi: https://srqsrtc9kc-lgtm.github.io/canli-yayin-oyunu/oyun/ (ya da `oyun/index.html` dosyasını aç). Test paneliyle (1 yaz, 2 yaz, Gül, Galaksi) oyunu dene.
Panel ve “TEST” rozeti örnek izleyicilerle çalışan deneme modunu gösterir. Gerçek yayında bu mod kapalı olur.
