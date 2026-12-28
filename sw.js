// Oyunu internetsiz de açar.
// Çekirdek (sayfa, kod, stil) her açılışta birlikte tazelenir: ya hepsi yeni gelir ya da eldeki sürüm açılır, karışmaz.
// Görseller eldekinden gösterilir, arkada tazelenir. Yeni görsel eklenince GORSEL listesine de yaz.
const DEPO = 'poyraz-1', BEKLE = 3000;
const CEKIRDEK = ['./', 'css/oyun.css', 'manifest.json', 'js/ingilizce.js', 'js/dil.js', 'js/cizim.js', 'js/cizim2.js', 'js/veri.js', 'js/motor.js', 'js/anlasma.js', 'js/olaylar.js', 'js/ekstra.js', 'js/anlasma-ekran.js', 'js/uygulama.js', 'js/tam.js', 'js/lig.js', 'js/hakkinda.js', 'js/arayuz.js'];
const GORSEL = [
  'gorsel/adana.svg',
  'gorsel/amsterdam.svg',
  'gorsel/ankara.svg',
  'gorsel/anlasma/atlas.svg',
  'gorsel/anlasma/dizi.svg',
  'gorsel/anlasma/kordon.svg',
  'gorsel/anlasma/leylek.svg',
  'gorsel/anlasma/ralli.svg',
  'gorsel/anlasma/roket.svg',
  'gorsel/anlasma/sef.svg',
  'gorsel/anlasma/smac.svg',
  'gorsel/anlasma/yelken.svg',
  'gorsel/antalya.svg',
  'gorsel/apron-day.svg',
  'gorsel/apron-dusk.svg',
  'gorsel/apron-night.svg',
  'gorsel/atina.svg',
  'gorsel/baku.svg',
  'gorsel/balonlar.svg',
  'gorsel/berlin.svg',
  'gorsel/bodrum.svg',
  'gorsel/bulut.svg',
  'gorsel/capetown.svg',
  'gorsel/dalaman.svg',
  'gorsel/diyarbakir.svg',
  'gorsel/dubai.svg',
  'gorsel/erzurum.svg',
  'gorsel/gaziantep.svg',
  'gorsel/ikon-180.png',
  'gorsel/ikon-192.png',
  'gorsel/ikon-512.png',
  'gorsel/ikon-maske-512.png',
  'gorsel/ikon.svg',
  'gorsel/istanbul.svg',
  'gorsel/izmir.svg',
  'gorsel/kahire.svg',
  'gorsel/kars.svg',
  'gorsel/konya.svg',
  'gorsel/leylekler.svg',
  'gorsel/londra.svg',
  'gorsel/menu/akademi.svg',
  'gorsel/menu/anlasma.svg',
  'gorsel/menu/bakim.svg',
  'gorsel/menu/banka.svg',
  'gorsel/menu/cekici.svg',
  'gorsel/menu/duty.svg',
  'gorsel/menu/filo.svg',
  'gorsel/menu/gunes.svg',
  'gorsel/menu/hangar.svg',
  'gorsel/menu/hatlar.svg',
  'gorsel/menu/holding.svg',
  'gorsel/menu/ihale.svg',
  'gorsel/menu/kargo.svg',
  'gorsel/menu/kedi.svg',
  'gorsel/menu/kutu.svg',
  'gorsel/menu/lig.svg',
  'gorsel/menu/merkez.svg',
  'gorsel/menu/mutfak.svg',
  'gorsel/menu/otel.svg',
  'gorsel/menu/otobus.svg',
  'gorsel/menu/personel.svg',
  'gorsel/menu/reklam.svg',
  'gorsel/menu/terminal.svg',
  'gorsel/menu/yakit.svg',
  'gorsel/menu/yer.svg',
  'gorsel/merkez/0.svg',
  'gorsel/merkez/1.svg',
  'gorsel/merkez/2.svg',
  'gorsel/merkez/3.svg',
  'gorsel/merkez/4.svg',
  'gorsel/merkez/5.svg',
  'gorsel/muze/aytasi.svg',
  'gorsel/muze/deniz.svg',
  'gorsel/muze/kapsul.svg',
  'gorsel/muze/motor.svg',
  'gorsel/muze/pervane.svg',
  'gorsel/muze/planor.svg',
  'gorsel/muze/posta.svg',
  'gorsel/muze/zeplin.svg',
  'gorsel/nevsehir.svg',
  'gorsel/newyork.svg',
  'gorsel/ofis.svg',
  'gorsel/pano-day.svg',
  'gorsel/pano-dusk.svg',
  'gorsel/pano-night.svg',
  'gorsel/paris.svg',
  'gorsel/patron/ada.svg',
  'gorsel/patron/araba.svg',
  'gorsel/patron/heykel.svg',
  'gorsel/patron/karavan.svg',
  'gorsel/patron/saray.svg',
  'gorsel/patron/tekne.svg',
  'gorsel/patron/uzay.svg',
  'gorsel/patron/yali.svg',
  'gorsel/rio.svg',
  'gorsel/roma.svg',
  'gorsel/samsun.svg',
  'gorsel/singapur.svg',
  'gorsel/tokyo.svg',
  'gorsel/trabzon.svg',
  'gorsel/urfa.svg',
  'gorsel/van.svg',
  'gorsel/zeplin.svg',
  'yazi/barlow-condensed-latin-700-normal.woff2',
  'yazi/barlow-condensed-latin-ext-700-normal.woff2',
  'yazi/barlow-latin-500-normal.woff2',
  'yazi/barlow-latin-600-normal.woff2',
  'yazi/barlow-latin-700-normal.woff2',
  'yazi/barlow-latin-800-normal.woff2',
  'yazi/barlow-latin-ext-500-normal.woff2',
  'yazi/barlow-latin-ext-600-normal.woff2',
  'yazi/barlow-latin-ext-700-normal.woff2',
  'yazi/barlow-latin-ext-800-normal.woff2',
];
const adres = p => new URL(p, self.registration.scope).href;
// Gövde de inmeden "geldi" sayma, bağlantı yarıda kopabilir
async function cek(p) {
  const r = await fetch(new Request(adres(p), { cache: 'no-cache' })); if (!r.ok) throw new Error(p + ' ' + r.status);
  return new Response(await r.blob(), { headers: { 'Content-Type': r.headers.get('Content-Type') || '' } });
}
const CEKIRDEK_ADRES = new Set(CEKIRDEK.map(adres));

async function cekirdekTazele(iptal) {
  const yeni = await Promise.all(CEKIRDEK.map(cek));
  if (iptal) { if (iptal.gec) return false; iptal.yaziyor = true; }
  const d = await caches.open(DEPO);
  await Promise.all(yeni.map((r, i) => d.put(adres(CEKIRDEK[i]), r)));
  return true;
}
async function sayfaAc() {
  const iptal = { gec: false };
  const taze = cekirdekTazele(iptal).catch(() => false);
  await Promise.race([taze, new Promise(r => setTimeout(r, BEKLE))]);
  iptal.gec = true; // geç kalan yeni sürüm, açılmış sayfanın altına girmesin
  if (iptal.yaziyor) await taze;
  return (await caches.match(adres('./'))) || fetch(adres('./'));
}
async function gorselVer(istek, olay) {
  const d = await caches.open(DEPO), u = istek.url.split(/[?#]/)[0], eski = await d.match(u);
  const taze = fetch(new Request(u, { cache: 'no-cache' })).then(async r => { if (r.ok) await d.put(u, r.clone()); return r; });
  if (!eski) return taze;
  olay.waitUntil(taze.catch(() => {}));
  return eski;
}

self.addEventListener('install', e => e.waitUntil((async () => {
  await cekirdekTazele();
  const d = await caches.open(DEPO);
  await Promise.allSettled(GORSEL.map(p => cek(p).then(r => d.put(adres(p), r))));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('poyraz-') && k !== DEPO) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || !q.url.startsWith(self.registration.scope)) return;
  const yalin = u.origin + u.pathname;
  if (q.mode === 'navigate') { if (yalin === adres('./') || yalin === adres('index.html')) e.respondWith(sayfaAc()); return; }
  if (CEKIRDEK_ADRES.has(yalin)) { e.respondWith(caches.match(yalin).then(r => r || fetch(q))); return; }
  if (/\/(gorsel|yazi)\//.test(u.pathname)) e.respondWith(gorselVer(q, e));
});
