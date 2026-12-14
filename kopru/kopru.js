#!/usr/bin/env node
/*
  Canlı yayın köprüsü
  -------------------
  TikTok LIVE yayınındaki yorum, beğeni, hediye, takip ve paylaşımları okur,
  oyunun anladığı tek tip olaylara çevirir ve bilgisayardaki oyuna
  (ws://localhost:8787) gönderir.

  Kullanım:
    node kopru.js                      -> TikTok kullanıcı adını sorar
    node kopru.js --tiktok kullanici   -> o hesabın canlı yayınına bağlanır
    node kopru.js --test               -> TikTok'a bağlanmadan örnek olay yollar (kurulum testi)
    --port 8787                        -> farklı port
    --anahtar EULER_ANAHTARI           -> (isteğe bağlı) Euler Stream anahtarı, sınırları artırır

  Oyunu şu adresle aç:  oyun/index.html?obs=1&kaynak=kopru
  Not: TikTok-Live-Connector resmi bir TikTok API'si değildir; TikTok bir değişiklik
  yaparsa bir süre çalışmayabilir. O zaman `npm update` dene.
*/
import { createInterface } from 'node:readline/promises';
import { WebSocketServer } from 'ws';

const arg = {};
const liste = process.argv.slice(2);
for (let i = 0; i < liste.length; i++) {
  const a = liste[i];
  if (!a.startsWith('--')) continue;
  const sonraki = liste[i + 1];
  if (sonraki && !sonraki.startsWith('--')) { arg[a.slice(2)] = sonraki; i++; } else arg[a.slice(2)] = true;
}

const PORT = Number(arg.port || process.env.PORT || 8787);
let durumMetni = 'Köprü açık';
let durumOk = true;

const sunucu = new WebSocketServer({ host: '127.0.0.1', port: PORT });
sunucu.on('listening', () => log(`Oyun için adres: ws://localhost:${PORT}`));
sunucu.on('error', h => {
  if (h.code === 'EADDRINUSE') log(`${PORT} portu kullanımda. Köprü zaten açık olabilir; diğer pencereyi kapat ya da --port 8788 dene.`);
  else log('Sunucu hatası: ' + h.message);
  process.exit(1);
});
sunucu.on('connection', ws => {
  log('Oyun bağlandı.');
  ws.send(JSON.stringify({ tip: 'durum', metin: durumMetni, ok: durumOk }));
});

function yay(olay) {
  const s = JSON.stringify(olay);
  for (const c of sunucu.clients) if (c.readyState === 1) c.send(s);
}
function durum(metin, ok = true) {
  durumMetni = metin; durumOk = ok;
  log(metin);
  yay({ tip: 'durum', metin, ok });
}
function log(m) {
  const saat = new Date().toLocaleTimeString('tr-TR');
  console.log(`[${saat}] ${m}`);
}

/* ---------------- TikTok ---------------- */
async function tiktokBaslat(kullanici) {
  kullanici = String(kullanici).trim().replace(/^@/, '').replace(/^https?:\/\/(www\.)?tiktok\.com\/@/, '').replace(/\/live.*$/, '');
  const { TikTokLiveConnection, WebcastEvent, ControlEvent, RoomIdRouteConfig } = await import('tiktok-live-connector');
  const ayar = { processInitialData: false, enableExtendedGiftInfo: false };
  if (arg.anahtar || process.env.EULER_API_KEY) ayar.apiKey = arg.anahtar || process.env.EULER_API_KEY;
  // Ücretli Euler planı olmadan bu yedek yol 401 verir; kapatınca gereksiz hata kalmaz.
  else if (RoomIdRouteConfig) RoomIdRouteConfig.skipFetchRoomIdFromEulerRoute = true;
  const baglanti = new TikTokLiveConnection(kullanici, ayar);
  // Not: kütüphane olayları TikTok'un güncel (v3) veri yapısıyla verir; eski alan adları da yedek olarak okunur.
  const kisi = u => ({
    id: String(u?.id || u?.userId || u?.displayId || u?.uniqueId || 'anonim'),
    ad: u?.nickname || u?.displayId || u?.uniqueId || 'izleyici',
    kullaniciAdi: u?.displayId || u?.uniqueId || '',
    foto: u?.avatarThumb?.urlList?.[0] || u?.profilePicture?.urls?.[0] || ''
  });
  const ben = u => (u?.displayId || u?.uniqueId || '').toLowerCase() === kullanici.toLowerCase();

  baglanti.on(WebcastEvent.CHAT, d => yay({ tip: 'yorum', platform: 'tiktok', kullanici: kisi(d.user), metin: d.content ?? d.comment ?? '', sunucu: !!d.userIdentity?.isAnchor || ben(d.user) }));
  baglanti.on(WebcastEvent.LIKE, d => yay({ tip: 'begeni', platform: 'tiktok', kullanici: kisi(d.user), adet: Number(d.count ?? d.likeCount) || 1 }));
  baglanti.on(WebcastEvent.GIFT, d => {
    const h = d.gift || d.giftDetails || {};
    const seri = (h.type ?? h.giftType) === 1 || h.combo === true;
    // Seri gönderilebilen hediyeler seri bitince tek seferde sayılır.
    if (seri && !d.repeatEnd) return;
    const ad = h.name || h.giftName || `Hediye #${d.giftId}`;
    const elmas = Number(h.diamondCount ?? h.diamond_count) || 0;
    const adet = Number(d.repeatCount || d.comboCount) || 1;
    yay({ tip: 'hediye', platform: 'tiktok', kullanici: kisi(d.user), hediyeAdi: ad, elmas, adet });
    log(`Hediye: ${kisi(d.user).ad} → ${ad} ×${adet} (${elmas} elmas)`);
  });
  baglanti.on(WebcastEvent.FOLLOW, d => yay({ tip: 'takip', platform: 'tiktok', kullanici: kisi(d.user) }));
  baglanti.on(WebcastEvent.SHARE, d => yay({ tip: 'paylasim', platform: 'tiktok', kullanici: kisi(d.user) }));
  baglanti.on(WebcastEvent.STREAM_END, () => { durum('TikTok yayını bitti', false); yenidenDene(30); });
  baglanti.on(ControlEvent.DISCONNECTED, () => { durum('TikTok bağlantısı koptu', false); yenidenDene(10); });
  baglanti.on(ControlEvent.ERROR, h => log('Uyarı: ' + String(h?.info || h?.message || h).split('\n')[0].slice(0, 160)));

  let zamanlayici = null, bagliyor = false;
  function yenidenDene(sn) {
    if (zamanlayici) return;
    log(`${sn} saniye sonra tekrar denenecek…`);
    zamanlayici = setTimeout(() => { zamanlayici = null; bagla(); }, sn * 1000);
  }
  async function bagla() {
    if (bagliyor) return;
    bagliyor = true;
    try {
      const st = await baglanti.connect();
      durum(`TikTok bağlı: @${kullanici}`, true);
      log(`Oda: ${st.roomId}`);
    } catch (h) {
      const ham = h?.message || String(h);
      const neden = /user_not_found/i.test(ham) ? 'kullanıcı bulunamadı'
        : (h?.constructor?.name === 'UserOfflineError' || /offline|not live/i.test(ham)) ? 'şu an canlı yayında değil'
        : ham.split('\n')[0].slice(0, 90);
      if (neden !== ham) log('Ayrıntı: ' + ham.split('\n').slice(0, 3).join(' | '));
      durum(`TikTok'a bağlanamadı: @${kullanici} ${neden}`, false);
      yenidenDene(15);
    } finally { bagliyor = false; }
  }
  log(`@${kullanici} hesabının canlı yayınına bağlanılıyor…`);
  bagla();
}

/* ---------------- Test modu ---------------- */
function testBaslat() {
  durum('Köprü test modunda (örnek olaylar)', true);
  const adlar = ['ornek_ayse', 'ornek_mehmet', 'ornek_zeynep', 'ornek_emre', 'ornek_elif', 'ornek_can'];
  const hediyeler = [['Gül', 1], ['Parmak Kalp', 5], ['Parfüm', 20], ['Konfeti', 100]];
  let n = 0;
  setInterval(() => {
    const ad = adlar[n % adlar.length], k = { id: 'test-' + ad, ad };
    const r = Math.random();
    if (n < adlar.length) yay({ tip: 'yorum', platform: 'test', kullanici: k, metin: String((n % 2) + 1) });
    else if (r < 0.5) yay({ tip: 'begeni', platform: 'test', kullanici: k, adet: 5 });
    else if (r < 0.8) { const h = hediyeler[Math.floor(Math.random() * hediyeler.length)]; yay({ tip: 'hediye', platform: 'test', kullanici: k, hediyeAdi: h[0], elmas: h[1], adet: 1 }); }
    else yay({ tip: 'yorum', platform: 'test', kullanici: k, metin: 'hadi!' });
    n++;
  }, 600);
}

/* ---------------- Başlat ---------------- */
process.on('SIGINT', () => { log('Köprü kapatılıyor.'); process.exit(0); });
if (arg.test) testBaslat();
else if (arg.tiktok && arg.tiktok !== true) tiktokBaslat(arg.tiktok);
else {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const cevap = await rl.question('TikTok kullanıcı adın (@ olmadan): ');
  rl.close();
  if (cevap.trim()) tiktokBaslat(cevap); else { log('Kullanıcı adı girilmedi, test modu açılıyor.'); testBaslat(); }
}
