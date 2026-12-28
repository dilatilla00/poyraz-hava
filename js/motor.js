// Oyunun kuralları. Ekranla ilgili hiçbir şey burada yok.
let S = null;                                   // kaydedilen oyun durumu
let ZAR = Math.random;                          // haftalık ligde hava, yakıt ve ihaleler haftanın kendi zarıyla atılır (lig.js)
const rast = (a, b) => a + ZAR() * (b - a);
const sec = d => d[Math.floor(ZAR() * d.length)];
const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));
const dinleyici = [];                           // arayüz buraya bağlanır: (olay, veri)
const duyur = (olay, veri) => dinleyici.forEach(f => f(olay, veri));

function yeniOyun(ad, renk, desen, lig) {
  S = {
    v: 1, ad: ad || 'Poyraz', renk: renk || 0, para: AYAR.baslangicPara, borc: 0,
    gun: 1, dk: 7 * 60, hiz: 1, itibar: 55, no: 1,
    hatlar: {}, filo: [], yatirim: {}, ekip: {}, reklam: null,
    yakit: 1, yakitGecmis: [1.04, .98, 1.01, .97, 1.02, 1], sabit: null,
    bonus: {}, isBonus: 0, olaylar: [], olayDk: 500, etki: [],
    lotlar: [], hedef: 0, eksi: 0, kusgun: {},
    sayac: { yolcu: 0, fiyat: 0, donat: 0, ihale: 0, sefer: 0 },
    bugun: bosGun(), dun: null, gecmis: [], son: Date.now(), ses: true,
  };
  S.desen = desen || 0; if (!YERLI && MAGAZA_NO) S.deneme = true;
  if (lig) ligPaket(lig);
  tamamla();
  hatAc('ESB', true);
  if (lig) ligFilo(); else ucakEkle('serce', 'pesin', 0).hat = 'ESB';
  lotYenile();
  return S;
}
// Eski kayıtlarda bulunmayan alanları doldurur, böylece kimse baştan başlamak zorunda kalmaz
function tamamla() {
  anlasmaTamamla();
  const ilk = { desen: 0, hava: null, havaS: null, havaDk: AYAR.havaSuresi, ozel: [], ozelDk: 300, rozet: {}, yorum: [], haber: [], gazete: null, gazeteAc: true, rekor: 0, talepHepsi: 0, gundem: [] };
  for (const k in ilk) if (S[k] === undefined) S[k] = ilk[k];
  if (!S.rakip) S.rakip = RAKIPLER.map(() => ({ kat: 1, alindi: 0 }));
  for (const k of ['ozel', 'yuk', 'firtina', 'tamDolu', 'pazarlik', 'karar', 'km', 'kedi']) if (S.sayac[k] === undefined) S.sayac[k] = 0;
  S.filo.forEach(u => { if (u.desen === undefined) u.desen = 0; });
  for (const k in S.hatlar) { const h = S.hatlar[k]; if (h.yuk === undefined) h.yuk = gunlukYuk(k) * .3; if (h.vip === undefined) h.vip = 3; }
  if (!S.hava) { S.hava = havaUret(); S.hava.IST = 'acik'; S.havaS = havaUret(); }
}
const bosGun = () => ({ bilet: 0, yakit: 0, maas: 0, diger: 0, yolcu: 0, sefer: 0 });
const gunNet = g => g.bilet - g.yakit - g.maas - g.diger;

// --- kayıt ---
function kaydet() { if (!S) return; S.son = Date.now(); S.dil = DIL; if (S.lig) return ligKaydet(); try { localStorage.setItem(AYAR.kayit, JSON.stringify(S)); } catch (e) { /* kayıt kapalı olabilir */ } }
function yukle() { try { const t = localStorage.getItem(AYAR.kayit); if (!t) return false; const s = JSON.parse(t); if (s.v !== 1) return false; S = s; tamamla(); return true; } catch (e) { return false; } }
function kaydiSil() { try { localStorage.removeItem(AYAR.kayit); } catch (e) { /* boş */ } }
function yokkenKazanc() {
  if (S.lig) return 0;                            // yarışta herkes aynı süreyi oynar
  const saat = Math.min(8, (Date.now() - S.son) / 3600000), g = S.gecmis.slice(-3);
  if (saat < .1 || !g.length) return 0;
  const k = Math.round(Math.max(0, g.reduce((a, b) => a + b, 0) / g.length) * saat * .6);
  S.para += k; S.son = Date.now(); return k;
}

// --- seviye, değer ---
const seviyeSinir = n => Math.round(700 * Math.pow(n - 1, 1.9));
function seviye(s = S) { let n = 1; while (n < 30 && s.sayac.yolcu >= seviyeSinir(n + 1)) n++; return n; }
const lig = () => LIGLER[Math.min(5, Math.floor((seviye() - 1) / 2))];
// Ligde uçak, alındığı fiyattan fazla etmez. Yoksa ucuza alıp hemen satmak uçmaktan çok kazandırır.
const ucakDegeri = u => u.odeme === 'pesin' ? Math.round(Math.min(UCAKLAR[u.tip].p * (.5 + .4 * u.kond / 100), S.lig && u.alis || 1e12)) : 0;
const yatirimFiyat = (k, sv) => Math.round(YATIRIM[k].p * Math.pow(2.1, sv));
function sirketDegeri(s = S) {
  let d = s.para - s.borc + s.filo.reduce((a, u) => a + ucakDegeri(u), 0);
  for (const k in s.hatlar) d += HATLAR[k].slot * .8;
  s.rakip.forEach(r => { if (r.alindi) d += r.alindi * .5; });
  for (const k in s.yatirim) for (let i = 0; i < s.yatirim[k]; i++) d += yatirimFiyat(k, i) * .7;
  d += anlasmaDeger(s);
  if (s.lig) s.isler.forEach(o => { d -= o.avans || 0; });   // bitmemiş işin avansı henüz kazanılmadı
  return Math.round(d);
}
const rakipDeger = (i, s = S) => Math.round(RAKIPLER[i][1] * (1 + s.gun * .004) * s.rakip[i].kat);
const ligSirasi = (s = S) => { const d = sirketDegeri(s); return 1 + RAKIPLER.filter((r, i) => !s.rakip[i].alindi && rakipDeger(i, s) > d).length; };
const yat = k => S.yatirim[k] || 0;
const krediSinir = () => Math.round(10000 + seviye() * 3000 + S.filo.reduce((a, u) => a + ucakDegeri(u), 0) * .5);

// --- hatlar ve talep ---
function hatAc(k, bedava) {
  if (S.hatlar[k]) return 'Bu slot zaten senin.';
  const h = HATLAR[k];
  if (!bedava) {
    if (tamKilit('hat', k)) return tamHata();
    if (seviye() < h.sv) return h.sv + '. seviyede açılıyor.';
    if (S.para < h.slot) return 'Kasada yeterli para yok.';
    S.para -= h.slot;
  }
  S.hatlar[k] = { fiyat: h.fiyat, bekleyen: h.pay.map(p => p * h.havuz * .15), yuk: gunlukYuk(k) * .3, vip: 3 };
  if (!bedava || S.gun > 1) haber(40, h.ad + ' artık ' + S.ad + ' Hava ile bir uçuş uzakta', 'Şirket İstanbul çıkışlı yeni hattını açtı. ' + h.ad + ' esnafı ilk uçağı bekliyor.', h.resim);
  duyur('hat', k); return null;
}
const ay = () => Math.floor((S.gun - 1 + (S.kay || 0)) / AYAR.aySuresi + 5) % 12;   // oyun Haziran'da başlar, ligde haftanın mevsimi kaydırır
const etkiTopla = (tur, hat) => S.etki.filter(e => e.tur === tur && (!e.hat || e.hat === hat)).reduce((a, e) => a + e.v, 0);

// --- hava ve takvim ---
const mevsimNo = m => m < 2 || m === 11 ? 0 : m < 5 ? 1 : m < 8 ? 2 : 3;
const havaUret = () => ligZar('hava' + (S.havaNo = (S.havaNo || 0) + 1), havaCek);
function havaCek() {
  const o = {}, tur = Object.keys(HAVA);
  for (const k of ['IST', ...Object.keys(HATLAR)]) {
    const i = IKLIM[k === 'IST' ? 'marmara' : HATLAR[k].iklim], a = i.h[(mevsimNo(ay()) + (i.ters ? 2 : 0)) % 4];
    let r = ZAR() * a.reduce((x, y) => x + y, 0), n = 0; while ((r -= a[n]) > 0 && n < 6) n++;
    o[k] = tur[n];
  }
  return o;
}
const hava = k => HAVA[(S.hava && S.hava[k]) || 'acik'];
const sicaklik = (k, h = S.hava) => { const i = IKLIM[k === 'IST' ? 'marmara' : HATLAR[k].iklim]; return Math.round((i.sabit || ISI[(ay() + (i.ters ? 6 : 0)) % 12] + i.fark) + HAVA[h[k]].isi); };
const yavaslik = k => 1 + (Math.max(hava(k).sure, hava('IST').sure) - 1) * (S.ekip.kaptan ? .5 : 1);
const yilGunu = (g = S.gun) => (g - 1 + 25 + (S.kay || 0)) % 60;                  // oyun yılın 25. gününde başlar
const ozelGun = (g = S.gun) => TAKVIM[yilGunu(g)];
function havaTalep(k) { const h = HATLAR[k], d = S.hava[k]; return hava(k).talep + (h.kayak && d === 'kar' ? .25 : 0) + (h.plaj && (d === 'sicak' || d === 'acik') ? .08 : 0); }
function takvimTalep(k) { const o = ozelGun(); return o ? o.talep + (o.hat && o.hat.includes(k) ? o.hatTalep : 0) : 0; }

// --- haber, gazeteye girer: puanı yüksek olan manşet olur ---
function haber(puan, baslik, metin, resim) { if (S.haber && !S.haber.some(h => h.baslik === baslik)) S.haber.push({ puan, baslik, metin, resim }); }

function gunlukTalep(k) {
  const h = HATLAR[k];
  let c = h.sezon[ay()] * (.65 + S.itibar / 100 * .65);
  c *= 1 + (S.bonus[k] || 0) + (S.reklam ? S.reklam.carpan : 0) + (S.ekip.pazar ? .1 : 0) + yat('terminal') * .04 + etkiTopla('talep', k) + S.talepHepsi + S.rakip.filter(r => r.alindi).length * .03 + havaTalep(k) + takvimTalep(k) + anlasmaTalep(k);
  return Math.max(0, h.havuz * c);
}
const gunlukYuk = k => HATLAR[k].havuz * .07 * (HATLAR[k].yuk || 1) * (1 + yat('kargo') * .1 + (S.bonus['yuk' + k] || 0) + etkiTopla('yuk', k));
const tonFiyat = k => (14 + HATLAR[k].km * .0115) * (1 + yat('kargo') * .05);
const gunlukVip = k => gunlukTalep(k) * HATLAR[k].pay[3] * .1;
const razi = (k, i, fiyat) => 1 / (1 + Math.exp((fiyat / HATLAR[k].fiyat - YOLCU[i].sinir) / YOLCU[i].yay));
const rakipFiyat = k => Math.round(HATLAR[k].fiyat * (1.13 - etkiTopla('rakip', k)) / 50) * 50;

// --- uçaklar ---
function ucakEkle(tip, odeme, oran, kond = 100) {
  const u = { id: S.no++, tip, kuyruk: 'TC-P' + String.fromCharCode(65 + S.no % 26, 65 + (S.no * 7) % 26), odeme, oran, kond, duzen: { a: 1, b: UCAKLAR[tip].b0, i: 1 }, renk: S.renk, desen: S.desen, hat: null, durum: 'yerde', kalan: 20, sure: 20, yon: 0, dolu: 0 };
  S.filo.push(u); return u;
}
function koltuk(tip, d) {
  const t = UCAKLAR[tip], toplam = t.sira[d.a], eko = toplam - Math.ceil(1.5 * d.b);
  if (t.tur) return { eko: 0, biz: 0, ekoSira: 0, vip: t.vip || 0, yuk: t.yuk || 0 };
  return { eko: eko * t.yan - (d.a ? 0 : t.eksik || 0), biz: d.b * { 4: 3, 6: 4, 8: 6, 10: 8 }[t.yan], ekoSira: eko };
}
function memnuniyet(u, fiyatOrani = 1) {
  if (UCAKLAR[u.tip].tur) return u.kond < 60 ? 78 : 94;
  const m = [48, 66, 80][u.duzen.a] + [0, 6, 12][u.duzen.i] + u.duzen.b * 1.5 + (S.ekip.kabin ? 6 : 0) - (u.kond < 60 ? 12 : 0) - Math.max(0, fiyatOrani - 1) * 30 + anlasmaMem();
  return Math.round(sinirla(m, 5, 99));
}
const yakitFiyat = () => (S.sabit ? S.sabit.v : S.yakit) * (1 - etkiTopla('yakit')) * (1 - yat('gunes') * .03) * (1 - anlasmaYakit());
const gelirKat = (tip, k) => turu(tip) === 'kargo' ? 1 : (1 + yat('kargo') * .05) * (HATLAR[k].yd ? 1 + yat('duty') * .05 : 1);
const ucusSuresi = (tip, k) => Math.round(HATLAR[k].km / UCAKLAR[tip].hiz * 60 + 22);
const yerSuresi = tip => Math.round(UCAKLAR[tip].donus * (1 - yat('yer') * .06));
const bakimBedeli = u => Math.round((100 - u.kond) * UCAKLAR[u.tip].p * .0002 * (1 - yat('hangar') * .12) * (1 - ortakTopla('bakim')));
const ikramBedeli = i => IKRAM[i][1] * (1 - yat('mutfak') * .12) * (1 - ortakTopla('ikram'));
const ulasir = (tip, k) => UCAKLAR[tip].menzil >= HATLAR[k].km;
const donusYapan = k => S.filo.filter(u => u.hat === k);

function seferGideri(tip, k) { return HATLAR[k].km * UCAKLAR[tip].yk * yakitFiyat() + UCAKLAR[tip].yer * (HATLAR[k].yd ? 1.6 : 1); }

// Verilen fiyatla bu hattın bir günde ne kazandıracağının tahmini
function tahmin(k, fiyat) {
  const uc = donusYapan(k), talep = gunlukTalep(k), h = HATLAR[k];
  let kapasite = 0, gider = 0, biz = 0, ton = 0, vip = 0;
  uc.forEach(u => {
    const c = koltuk(u.tip, u.duzen), kargo = turu(u.tip) === 'kargo', n = (kargo ? 1440 : AYAR.sonUcus - AYAR.ilkUcus + 40) / (ucusSuresi(u.tip, k) + yerSuresi(u.tip));
    // yük yoksa kargo uçağı bekler, boşuna yakıt yakmaz
    const m = kargo ? Math.min(n, Math.max(0, gunlukYuk(k) - ton) / c.yuk) : c.vip ? Math.min(n, Math.max(0, gunlukVip(k) * razi(k, 3, fiyat) - vip) / c.vip) : n;
    kapasite += c.eko * n; biz += c.biz * n; ton += (c.yuk || 0) * m; vip += (c.vip || 0) * m; gider += m * seferGideri(u.tip, k);
  });
  const isteyen = h.pay.reduce((a, p, i) => a + p * talep * razi(k, i, fiyat), 0);
  const bizSatis = Math.min(biz, h.pay[3] * (1 + S.isBonus) * talep * .4 * razi(k, 3, fiyat * 1.1));
  const satis = Math.min(kapasite, isteyen);
  return { isteyen: Math.round(isteyen), kapasite: Math.round(kapasite + biz + vip), satis: Math.round(satis + bizSatis + vip), ton: Math.round(ton), net: Math.round((satis + bizSatis * AYAR.bizCarpan + vip * AYAR.vipCarpan) * fiyat / 1000 * gelirKat('serce', k) + ton * tonFiyat(k) - gider) };
}
function enIyiFiyat(k) { let iyi = [HATLAR[k].fiyat, -1e9]; for (let f = HATLAR[k].fiyat * .5; f <= HATLAR[k].fiyat * 1.9; f += 50) { const n = tahmin(k, f).net; if (n > iyi[1]) iyi = [Math.round(f / 50) * 50, n]; } return iyi[0]; }

function kalkis(u) {
  const h = S.hatlar[u.hat], c = koltuk(u.tip, u.duzen), tur = turu(u.tip);
  // Kargo ve özel jet yarı boş kalkmak yerine üç saate kadar yolcusunu, yükünü bekler
  if ((tur === 'kargo' && h.yuk < c.yuk * .5 || tur === 'vip' && h.vip < 5) && (u.bekle || 0) < 4) { u.bekle = (u.bekle || 0) + 1; u.kalan = u.sure = 45; return; }
  u.bekle = 0; u.ton = 0;
  if (tur === 'kargo') { u.ton = Math.min(c.yuk, h.yuk); h.yuk -= u.ton; u.dolu = 0; u.gelir = u.ton * tonFiyat(u.hat); }
  else if (tur === 'vip') { u.dolu = Math.min(c.vip, Math.floor(h.vip * razi(u.hat, 3, h.fiyat))); h.vip -= u.dolu; u.gelir = u.dolu * AYAR.vipCarpan * h.fiyat / 1000; }
  else {
    const ist = h.bekleyen.map((b, i) => b * razi(u.hat, i, h.fiyat));
    const biz = Math.min(c.biz, Math.floor(h.bekleyen[3] * (1 + S.isBonus) * .5 * razi(u.hat, 3, h.fiyat * 1.1)));
    h.bekleyen[3] = Math.max(0, h.bekleyen[3] - biz);
    const top = ist.reduce((a, b) => a + b, 0), eko = Math.min(c.eko, Math.floor(top));
    if (top > 0) ist.forEach((x, i) => { h.bekleyen[i] = Math.max(0, h.bekleyen[i] - eko * x / top); });
    u.dolu = eko + biz; u.gelir = (eko + biz * AYAR.bizCarpan) * h.fiyat / 1000;
    if (u.dolu && u.dolu >= c.eko + c.biz) S.sayac.tamDolu++;
  }
  u.durum = 'ucus'; u.sure = u.kalan = Math.round(ucusSuresi(u.tip, u.hat) * yavaslik(u.hat)); duyur('kalkis', u);
}
function inis(u) {
  const t = UCAKLAR[u.tip], k = u.hat;
  let gelir = u.gelir * gelirKat(u.tip, k);
  const firtina = S.hava[k] === 'firtina' || S.hava.IST === 'firtina';
  const yakit = HATLAR[k].km * t.yk * yakitFiyat(), diger = t.yer * (HATLAR[k].yd ? 1.6 : 1) + u.dolu * ikramBedeli(u.duzen.i), pay = u.odeme === 'ortak' ? u.gelir * u.oran / 100 : 0;
  S.para += gelir - yakit - diger - pay;
  S.bugun.bilet += gelir; S.bugun.yakit += yakit; S.bugun.diger += diger + pay; S.bugun.yolcu += u.dolu; S.bugun.sefer++;
  const once = seviye(); S.sayac.yolcu += u.dolu; S.sayac.sefer++; S.sayac.km += HATLAR[k].km; S.sayac.yuk += u.ton || 0; if (firtina) S.sayac.firtina++;
  if (u.dolu) yorumla(u, k, firtina);
  if (u.dolu) S.itibar = sinirla(S.itibar + (memnuniyet(u, S.hatlar[k].fiyat / HATLAR[k].fiyat) - S.itibar) * .012, 0, 100);
  u.kond = Math.max(5, u.kond - t.yipranma * hava(k).yip * (1 - yat('hangar') * .06)); u.yon = 1 - u.yon; u.sonNet = Math.round(gelir - yakit - diger - pay);
  u.durum = 'yerde'; u.sure = u.kalan = yerSuresi(u.tip) + Math.round(hava(u.yon ? k : 'IST').yer * (S.ekip.kaptan ? .5 : 1));
  if (u.yeniHat !== undefined) { u.hat = u.yeniHat; delete u.yeniHat; u.yon = 0; }
  if (u.kond < 45 && ZAR() < .10) { u.durum = 'bakim'; u.sure = u.kalan = 480; const b = bakimBedeli(u) * 1.6; S.para -= b; S.bugun.diger += b; haber(55, t.ad + ' yolda kaldı', u.kuyruk + ' kuyruklu uçak arıza yaptı. Şirket "bakımı aksatmadık" dedi, teknisyen öksürdü.', 'menu/bakim'); duyur('ariza', u); }
  anlasmaInis(u, k); duyur('inis', u);
  if (u.sonra && !u.yon && u.durum === 'yerde') ozelKalk(u, u.sonra);
  if (seviye() > once) duyur('seviye', seviye());
}
function hatAta(u, k) {
  if (k && !S.hatlar[k]) return 'Önce bu hattı açman gerekiyor.';
  if (k && !ulasir(u.tip, k)) return 'Bu uçağın menzili ' + HATLAR[k].ad + ' için yetmiyor.';
  if (u.durum === 'ucus') { if (k === u.hat) delete u.yeniHat; else u.yeniHat = k; } else { u.hat = k; u.yon = 0; if (u.durum === 'yerde') u.sure = u.kalan = Math.max(15, u.kalan); }
  return null;
}
function bakimaAl(u) {
  const b = bakimBedeli(u);
  if (u.durum !== 'yerde') return 'Uçak yere inince bakıma alabilirsin.';
  if (S.para < b) return 'Kasada yeterli para yok.';
  S.para -= b; S.bugun.diger += b; u.durum = 'bakim'; u.sure = u.kalan = 240; delete u.bakimSira; return null;
}
// --- toplu işlem: filo büyüyünce tek tek uğraşmamak için ---
const YORGUN = 70;
const yorgunlar = () => S.filo.filter(u => u.kond < YORGUN && !u.bakimSira && (u.durum === 'yerde' || u.durum === 'ucus'));
const bostakiler = () => S.filo.filter(u => !u.hat && u.durum !== 'ozel');
// Yerdekiler hemen bakıma girer, havadakiler inince
function topluBakim() {
  let giren = 0, sirada = 0, hata = null;
  for (const u of yorgunlar().sort((a, b) => a.kond - b.kond)) if (u.durum === 'ucus') { u.bakimSira = 1; sirada++; } else { const h = bakimaAl(u); if (h) hata = h; else giren++; }
  return { giren, sirada, hata };
}
// Her uçak, fiyatlar aynı kalırken günlük kazancı en çok artıracağı hatta gider
function topluDagit() {
  let n = 0;
  for (const u of bostakiler().sort((a, b) => UCAKLAR[b.tip].p - UCAKLAR[a.tip].p)) {
    let iyi = null, kar = 0;
    for (const k in S.hatlar) if (ulasir(u.tip, k)) { const f = S.hatlar[k].fiyat, once = tahmin(k, f).net; u.hat = k; const fark = tahmin(k, f).net - once; u.hat = null; if (fark > kar) { kar = fark; iyi = k; } }
    if (iyi && !hatAta(u, iyi)) n++;
  }
  return n;
}
function ucakBirak(u) {
  if (S.filo.length < 2) return 'Son uçağını bırakamazsın.';
  if (u.durum === 'ucus' || u.durum === 'ozel') return 'Uçak havada, inmesini bekle.';
  S.para += ucakDegeri(u); S.filo = S.filo.filter(x => x !== u); return null;
}
function donatBedeli(u, d, renk, desen = u.desen) { const p = Math.min(3, UCAKLAR[u.tip].p / 48000); return Math.round(((renk !== u.renk ? 500 : 0) + (desen !== u.desen ? 350 : 0)) * p + p * ((d.a !== u.duzen.a ? 1400 : 0) + Math.abs(d.b - u.duzen.b) * 500 + (d.i !== u.duzen.i ? 150 : 0))); }
function donat(u, d, renk, desen = u.desen) {
  const b = donatBedeli(u, d, renk, desen);
  if (u.durum !== 'yerde') return 'Uçak yere inince hangara girebilir.';
  if (!b) return 'Bir şey değiştirmedin.';
  if (u.giydir && (renk !== u.renk || desen !== u.desen)) return 'Bu uçak reklam boyasında, anlaşma bitince boyayabilirsin.';
  if (S.para < b) return 'Kasada yeterli para yok.';
  S.para -= b; S.bugun.diger += b; u.duzen = { ...d }; u.renk = renk; u.desen = desen; u.durum = 'hangar'; u.sure = u.kalan = 180; S.sayac.donat++; return null;
}

// --- uçak pazarlığı ---
function pazarlikAc(tip, odeme) {
  const t = UCAKLAR[tip], ilk = odeme === 'pesin' ? t.p : odeme === 'kira' ? t.kira : t.ortak;
  return { tip, odeme, ilk, istek: ilk, taban: ilk * rast(.80, .90), teklif: yuvarla(ilk * .72, odeme), alt: yuvarla(ilk * .5, odeme), sabir: 3, bitti: false,
    soz: sec(odeme === 'pesin' ? ['Uçak tertemiz, ilk sahibi sen olacaksın. Fiyatım belli.', 'Bu sabah iki kişi daha sordu. Ciddiysen konuşalım.', 'Boyası kurumadan geldin. İyi göz var sende.'] : odeme === 'kira' ? ['Kirası günlük işler, uçak yerde yatsa da. Baştan söyleyeyim.', 'Kiralık uçak, kiralık daire gibidir. Duvara çivi çakma.'] : ['Peşinat istemem. Ama her biletten payımı alırım.', 'Sen kazandıkça ben kazanırım. O yüzden çok uçur.']) };
}
const yuvarla = (x, o) => o === 'pesin' ? Math.round(x / 100) * 100 : o === 'kira' ? Math.round(x / 5) * 5 : Math.round(x);
function teklifVer(P) {
  const o = P.teklif;
  if (o >= P.taban) {
    if (P.odeme === 'pesin' && S.para < o) { P.soz = 'Anlaştık da kasan buna yetmiyor. Paranı topla, öyle gel.'; return; }
    P.bitti = true; P.anlasma = o; P.soz = 'Tamam, hayırlı olsun. Çayını bitir, sözleşmeyi hazırlatıyorum.';
    if (P.odeme === 'pesin') S.para -= o;
    if (o <= P.ilk * .9) S.sayac.pazarlik++;
    haber(35, S.ad + ' Hava filosuna ' + UCAKLAR[P.tip].ad + ' kattı', 'Pazarlık çay eşliğinde sürdü. Sevda Hanım ayrıntı vermedi, sadece gülümsedi.', 'ucak/' + P.tip);
    const u = ucakEkle(P.tip, P.odeme, P.odeme === 'pesin' ? 0 : o); if (P.odeme === 'pesin') u.alis = o; u.kalan = u.sure = 60; duyur('ucak', u); return;
  }
  P.sabir--;
  if (P.sabir <= 0) { P.bitti = true; P.soz = 'Vaktimi alıyorsun. Bu uçağı bugün sana vermem.'; S.kusgun[P.tip] = S.gun; return; }
  const yakin = o / P.taban;
  P.istek = Math.max(yuvarla(P.taban * 1.02, P.odeme), yuvarla(P.istek - (P.istek - P.taban) * (yakin > .9 ? .6 : .3), P.odeme));
  P.soz = yakin < .8 ? 'Bu teklif uçağın sigortasını karşılamaz. Ciddi konuşalım.' : yakin < .93 ? 'Yaklaşıyorsun ama yetmez. Hatırın için biraz indim.' : 'Çok az kaldı. Bir adım daha at, el sıkışalım.';
}

// --- ihale ---
const lotYenile = () => ligZar('lot' + S.gun, lotSec);
function lotSec() {
  S.lotlar = [];
  const sv = seviye(), acik = Object.keys(HATLAR).filter(k => k !== 'ESB' && HATLAR[k].sv <= sv + 1 && !tamKilit('hat', k));
  const k = sec(acik), h = HATLAR[k];
  S.lotlar.push(S.hatlar[k]
    ? { tur: 'prime', hat: k, ad: h.ad + ', en iyi saat', not: 'Bu hatta talep kalıcı olarak %25 artar', deger: Math.round(h.slot * .7) }
    : { tur: 'slot', hat: k, ad: h.ad + ' slotu', not: 'Hat senin olur, talebi de %10 fazla gelir', deger: h.slot });
  const eski = sec(Object.keys(UCAKLAR).filter(x => UCAKLAR[x].sv <= sv && UCAKLAR[x].p < 100000 && !tamKilit('ucak', x))), kond = Math.round(rast(12, 17)) * 5, yk = sec(Object.keys(S.hatlar));
  const diger = [
    { tur: 'is', ad: 'İstanbul, sabah 08.00', not: 'Bütün uçaklarda business yolcusu %15 artar', deger: 1800 + sv * 900 },
    { tur: 'ikinci', tip: eski, kond, ad: 'İkinci el ' + UCAKLAR[eski].ad, not: 'Durumu %' + kond + ', bakımdan geçince iş görür', deger: Math.round(UCAKLAR[eski].p * (.35 + kond / 200) / 100) * 100 },
    { tur: 'ad', ad: 'Metro istasyonu isim hakkı', not: 'Bütün hatlarda talep kalıcı olarak %3 artar, itibar +5', deger: 2600 + sv * sv * 420 },
    { tur: 'depo', hat: yk, ad: HATLAR[yk].ad + ' kargo deposu', not: 'Bu hatta taşınacak yük kalıcı olarak %40 artar', deger: Math.round(1500 + HATLAR[yk].slot * .3) },
  ].filter(l => l.tur !== 'depo' || sv >= 3).map(l => [ZAR(), l]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  S.lotlar.push(...diger.slice(0, 2));
}
function ihaleAc(i) {
  const kalan = RAKIPLER.filter((r, n) => !S.rakip[n].alindi), rk = [...kalan, ['Körfez Fonu', 0, '#7FD6C2'], ['Kuzey Yatırım', 0, '#B8A6F0'], ['Bozkır Holding', 0, '#F2B880']].slice(0, 4);
  const L = S.lotlar[i], bas = Math.round(L.deger * .45 / 100) * 100;
  return { i, L, sure: 25, ust: bas, lider: null, bitti: false, soz: 'İlk teklifi veren masayı açar.', r: rk.map(r => ({ ad: r[0], renk: r[2], tavan: L.deger * rast(.55, 1.08), v: 0 })), ben: 0 };
}
const adimlar = L => { const b = Math.max(100, Math.round(L.deger * .03 / 100) * 100); return [b, b * 3, b * 6]; };
function ihaleTeklif(A, ek) {
  if (A.bitti || A.lider === 'ben') return;
  const v = A.ust + ek; if (v > S.para) { A.soz = 'Kasanda bu kadar para yok.'; return; }
  A.ust = A.ben = v; A.lider = 'ben'; A.soz = 'En üst teklif senin. Bakalım karşılık gelecek mi?'; if (A.sure < 9) A.sure = 9;
}
function ihaleSaniye(A) {
  if (A.bitti) return;
  A.sure--;
  const istekli = A.r.filter(r => r !== A.lider && r.tavan > A.ust + adimlar(A.L)[0]);
  if (istekli.length && ZAR() < (A.lider ? .42 : .3)) { const r = sec(istekli); r.v = A.ust = Math.min(Math.round(r.tavan / 100) * 100, A.ust + sec(adimlar(A.L).slice(0, 2))); A.lider = r; A.soz = r.ad + ' artırdı.'; if (A.sure < 7) A.sure = 7; }
  if (A.sure > 0) return;
  A.bitti = true; const L = A.L; S.lotlar = S.lotlar.filter(x => x !== L);
  if (A.lider !== 'ben') { A.soz = A.lider ? 'Lot ' + A.lider.ad + ' şirketine gitti.' : 'Kimse teklif vermedi, lot geri çekildi.'; return; }
  S.para -= A.ust; S.sayac.ihale++;
  if (L.tur === 'slot') { hatAc(L.hat, true); S.bonus[L.hat] = (S.bonus[L.hat] || 0) + .1; }
  if (L.tur === 'prime') S.bonus[L.hat] = (S.bonus[L.hat] || 0) + .25;
  if (L.tur === 'is') S.isBonus += .15;
  if (L.tur === 'ikinci') ucakEkle(L.tip || 'serce', 'pesin', 0, L.kond || 70).alis = A.ust;
  if (L.tur === 'ad') { S.talepHepsi += .03; itibar(5); }
  if (L.tur === 'depo') S.bonus['yuk' + L.hat] = (S.bonus['yuk' + L.hat] || 0) + .4;
  haber(45, 'İhale salonunda çekiç ' + S.ad + ' Hava için indi', L.ad + ' ' + Math.round(A.ust / 100) / 10 + ' milyon liraya el değiştirdi. Rakipler salonu sessizce terk etti.', L.hat ? HATLAR[L.hat].resim : 'menu/ihale');
  A.kazandi = true; A.soz = 'Tebrikler, lot senin!';
}

// --- holding, ekip, banka ---
function yatirimYap(k) { const sv = yat(k), f = yatirimFiyat(k, sv); if (sv >= 5) return 'En üst seviyede.'; if (tamKilit('yatirim', k)) return tamHata(); if (seviye() < YATIRIM[k].sv) return YATIRIM[k].sv + '. seviyede açılıyor.'; if (S.para < f) return 'Kasada yeterli para yok.'; S.para -= f; S.yatirim[k] = sv + 1; return null; }
function krediCek(m) { if (S.borc + m > krediSinir()) return 'Banka bu kadarını vermiyor.'; S.borc += m; S.para += m; return null; }
function krediOde(m) { m = Math.min(m, S.borc, Math.max(0, S.para)); if (m <= 0) return 'Ödeyecek bir şey yok.'; S.borc -= m; S.para -= m; return null; }
function reklamVer(i) { const r = REKLAM[i]; if (S.reklam) return 'Önce yayındaki reklam bitsin.'; if (S.para < r.p) return 'Kasada yeterli para yok.'; S.para -= r.p; S.bugun.diger += r.p; S.reklam = { i, carpan: r.carpan, gun: r.gun }; S.itibar = Math.min(100, S.itibar + r.iz); return null; }
const sabitBedel = () => 60 + S.filo.reduce((a, u) => a + UCAKLAR[u.tip].p * .004, 0) | 0;
function yakitSabitle() { const b = sabitBedel(); if (S.sabit) return 'Fiyat zaten sabit.'; if (S.para < b) return 'Kasada yeterli para yok.'; S.para -= b; S.bugun.diger += b; S.sabit = { v: S.yakit, gun: 7 }; return null; }

// --- olaylar: karar bekleyen işler ---
const havada = () => S.filo.filter(u => u.durum === 'ucus');
const gider = x => { S.para -= x; S.bugun.diger += x; };
const itibar = x => { S.itibar = sinirla(S.itibar + x, 0, 100); };
const olcek = () => 1 + (seviye() - 1) * .35;
// Olayların kendisi olaylar.js dosyasında
function olayCikar() {
  if (S.olaylar.length >= 2) return;
  const aday = Object.keys(OLAYLAR).filter(k => k !== S.sonOlay && !S.olaylar.some(o => o.k === k));
  for (let i = 0; i < 6; i++) { const k = sec(aday), c = OLAYLAR[k].kosul(); if (c) { S.olaylar.push({ k, c, kalan: 700 }); S.sonOlay = k; duyur('olay', k); return; } }
}
function olayCoz(i, secim) { const o = S.olaylar[i]; if (!o) return ''; S.olaylar.splice(i, 1); return OLAYLAR[o.k][secim][1](o.c); }

// --- özel seferler ---
function ozelUret() {
  const sv = seviye(), filo = S.filo.filter(u => u.durum !== 'hangar'), u = sec(filo); if (!u) return;
  const tur = turu(u.tip), k = sec(Object.keys(HATLAR).filter(x => ulasir(u.tip, x) && HATLAR[x].sv <= sv + 1 && !tamKilit('hat', x))), T = sec(OZEL.filter(o => o.tur === tur && !S.ozel.some(x => x.t === OZEL.indexOf(o)))); if (!k || !T) return;
  const c = koltuk(u.tip, { a: 1, b: 0, i: 0 }), ist = tur === 'yolcu' ? Math.round(c.eko * rast(.55, .95) / 5) * 5 : tur === 'kargo' ? Math.round(c.yuk * rast(.6, 1)) : Math.round(rast(6, 12));
  const f = HATLAR[k].fiyat / 1000, gelir = 2 * (tur === 'yolcu' ? ist * f * rast(1.25, 1.7) : tur === 'kargo' ? ist * tonFiyat(k) * rast(1.7, 2.3) : ist * AYAR.vipCarpan * f * rast(1.2, 1.6)) * (1 + (sv - 1) * .03);
  S.ozel.push({ t: OZEL.indexOf(T), k, tur, ist, odul: Math.round(gelir / 10) * 10, is: Math.round(rast(60, 200) / 10) * 10, kalan: Math.round(rast(900, 2200)) });
  duyur('ozelGeldi', T);
}
const ozelSure = (o, tip) => 2 * ucusSuresi(tip, o.k) + o.is;
const ozelOdul = o => Math.round(o.odul * (S.ekip.ozel ? 1.15 : 1) * prestijKat());
function ozelUygun(o, u) {
  if (turu(u.tip) !== o.tur) return o.tur === 'kargo' ? 'Kargo uçağı ister' : o.tur === 'vip' ? 'Özel jet ister' : 'Yolcu uçağı ister';
  if (!ulasir(u.tip, o.k)) return 'Menzili yetmiyor';
  const c = koltuk(u.tip, u.duzen), n = o.tur === 'kargo' ? c.yuk : o.tur === 'vip' ? c.vip : c.eko + c.biz;
  if (n < o.ist) return o.tur === 'kargo' ? n + ' ton alır' : n + ' koltuğu var';
  if (u.sonra) return 'Sırada başka işi var';
  return u.durum === 'yerde' || u.durum === 'ucus' ? null : u.durum === 'ozel' ? 'Özel seferde' : 'Hangarda';
}
function ozelBaslat(i, u) {
  const o = S.ozel[i]; if (!o) return 'Bu iş artık yok.';
  const h = ozelUygun(o, u); if (h) return h + '.';
  S.ozel.splice(i, 1); if (u.durum === 'ucus') u.sonra = o; else ozelKalk(u, o); return null;
}
// Havadaki uçak sıraya alınır, İstanbul'a inince özel sefere çıkar
function ozelKalk(u, o) { delete u.sonra; u.is = o; u.durum = 'ozel'; u.yon = 0; u.sure = u.kalan = Math.round(ozelSure(o, u.tip) * yavaslik(o.k)); }
function ozelBitir(u) {
  const o = u.is, T = OZEL[o.t], g = ozelOdul(o), m = 2 * seferGideri(u.tip, o.k), once = seviye();
  S.para += g - m; S.bugun.bilet += g; S.bugun.yakit += m; S.bugun.sefer += 2; S.sayac.sefer += 2; S.sayac.km += 2 * HATLAR[o.k].km; S.sayac.ozel++;
  if (o.tur === 'kargo') S.sayac.yuk += o.ist; else { S.sayac.yolcu += o.ist; S.bugun.yolcu += o.ist; }
  itibar(T.it * Math.max(.15, 1 - S.itibar / 100)); u.kond = Math.max(5, u.kond - UCAKLAR[u.tip].yipranma * 2); u.sonNet = g - m; delete u.is; u.durum = 'yerde'; u.sure = u.kalan = yerSuresi(u.tip);
  haber(42, T.ad + ' için ' + S.ad + ' Hava seçildi', T.kim + ' ' + HATLAR[o.k].ad + ' yolculuğundan memnun döndü. "Bir dahaki sefere yine onları ararız" dediler.', HATLAR[o.k].resim);
  duyur('ozelBitti', { u, T, g }); if (seviye() > once) duyur('seviye', seviye());
}

// --- rakipler ---
const rakipBedel = i => Math.round(rakipDeger(i) * 1.3 / 100) * 100;
const rakipGelir = r => Math.round(r.alindi * .006);
function rakipAl(i) {
  const r = S.rakip[i], b = rakipBedel(i); if (r.alindi) return 'Bu şirket zaten senin.'; if (tamKilit('rakip', i)) return tamHata(); if (S.para < b) return 'Kasada yeterli para yok.';
  S.para -= b; r.alindi = b; RAKIPLER[i][4].forEach(tip => { ucakEkle(tip, 'pesin', 0, 80).renk = RAKIPLER[i][3]; });
  haber(90, S.ad + ' Hava, ' + RAKIPLER[i][0] + ' şirketini satın aldı', 'Sektör sarsıldı. ' + RAKIPLER[i][0] + ' uçakları bu sabahtan itibaren yeni patronları için uçuyor.', 'menu/lig'); return null;
}

// --- yolcu yorumları: neyi düzeltmen gerektiğini söyler ---
function yorumla(u, k, firtina) {
  if (ZAR() > .14) return;
  const o = S.hatlar[k] ? S.hatlar[k].fiyat / HATLAR[k].fiyat : 1, m = memnuniyet(u, o), neden = [];
  if (UCAKLAR[u.tip].tur === 'vip') neden.push('vip'); else {
    if (o > 1.3) neden.push('pahali'); if (o < .8) neden.push('ucuz'); if (u.duzen.a === 0) neden.push('dar'); if (u.duzen.a === 2) neden.push('ferah');
    if (u.duzen.i === 0) neden.push('ac'); if (u.duzen.i === 2) neden.push('yemek'); if (u.kond < 60) neden.push('eski'); if (firtina) neden.push('firtina'); if (u.dolu < koltuk(u.tip, u.duzen).eko * .35) neden.push('bos'); neden.push(m >= 70 ? 'iyi' : m >= 50 ? 'orta' : 'kotu');
  }
  const n = sec(neden), son = S.yorum.map(y => y.m), aday = YORUMLAR[n].filter(y => !son.includes(y)); if (!aday.length) return;
  S.yorum.push({ ad: sec(ISIMLER), yuz: Math.floor(rast(1, 400)), hat: k, y: Math.round(sinirla(m / 20 + rast(-.5, .5), 1, 5)), m: sec(aday) }); if (S.yorum.length > 12) S.yorum.shift();
}

// --- sabah gazetesi ---
function gazeteYap(g) {
  const net = Math.round(gunNet(g)), sayi = x => Math.round(x).toLocaleString(YEREL());
  if (net > S.rekor && S.gun > 3) haber(60, S.ad + ' Hava bir günde en çok parasını kazandı', 'Muhasebe defteri iki kez kontrol etti, rakam doğru çıktı. ' + sayi(g.yolcu) + ' yolcu taşındı.', 'menu/banka');
  else if (net < 0) haber(38, S.ad + ' Hava günü zararla kapattı', 'Uçaklar uçtu ama kasa aşağı indi. Uzmanlar bilet fiyatlarına bakmayı öneriyor.', 'menu/banka');
  S.rekor = Math.max(S.rekor, net);
  if (S.hava.IST === 'firtina') haber(36, 'Fırtına İstanbul\'u salladı', 'Seferler gecikti, martılar yürüyerek dolaştı.', 'istanbul'); if (S.hava.IST === 'kar') haber(37, 'İstanbul beyaza büründü', 'Pist temizleme ekibi sabaha kadar çalıştı, çay ocağı da.', 'kars');
  const o = ozelGun(); if (o) haber(48, o.ad + ' geldi, bavullar hazır', o.hat ? 'En çok ilgi ' + o.hat.map(k => HATLAR[k].ad).join(', ') + ' hattına.' : 'Bütün hatlarda yolcu artışı bekleniyor.', o.hat ? HATLAR[o.hat[0]].resim : 'apron-day');
  const l = S.haber.sort((a, b) => b.puan - a.puan).slice(0, 3), bos = GUNDEM.map((_, i) => i).filter(i => !S.gundem.includes(i));
  while (l.length < 3) { const i = sec(bos); bos.splice(bos.indexOf(i), 1); S.gundem.push(i); if (S.gundem.length > GUNDEM.length - 6) S.gundem.shift(); l.push({ baslik: GUNDEM[i][0], metin: GUNDEM[i][1], resim: GUNDEM[i][2] }); }
  let yarin = null; for (let i = 1; i <= 6; i++) if (ozelGun(S.gun + i)) { yarin = { gun: i, ad: ozelGun(S.gun + i).ad }; break; }
  S.gazete = { no: S.gun, l, g, net, yorum: S.yorum.slice(-2).reverse(), yarin }; S.haber = [];
}

// --- hedefler ---
function rozetKontrol() { if (S.lig) return; for (const r of ROZETLER) if (!S.rozet[r.k]) { const [v, m] = r.bak(S); if (v >= m) { S.rozet[r.k] = S.gun; S.para += r.odul; duyur('rozet', r); return; } } }
function hedefKontrol() { const h = HEDEFLER[S.hedef]; if (!h || S.lig) return; const [v, m] = h.bak(S); if (v >= m) { S.para += h.odul; S.hedef++; duyur('hedef', h); } }

// --- zaman ---
const yanGelir = () => Object.keys(S.yatirim).reduce((a, k) => a + YATIRIM[k].gelir * S.yatirim[k], 0) + S.rakip.reduce((a, r) => a + rakipGelir(r), 0) + muzeGelir();
function gunSonu() {
  S.gun++;
  let maas = S.filo.reduce((a, u) => a + UCAKLAR[u.tip].maas, 0) * (1 - yat('akademi') * .08);
  for (const k in S.ekip) if (S.ekip[k]) maas += EKIP[k].maas;
  const kira = S.filo.reduce((a, u) => a + (u.odeme === 'kira' ? u.oran : 0), 0), faiz = S.borc * AYAR.gunlukFaiz;
  let yan = yanGelir(); S.itibar = Math.min(100, S.itibar + yat('otel') * .3);
  S.rakip.forEach(r => { if (!r.alindi) r.kat = sinirla(r.kat * rast(.985, 1.017), .7, 1.6); });
  S.para += yan - maas - kira - faiz;
  S.bugun.maas += maas; S.bugun.diger += kira + faiz - yan; S.bugun.kira = kira + faiz; S.bugun.yan = yan;
  anlasmaGun();
  S.gecmis.push(Math.round(gunNet(S.bugun))); if (S.gecmis.length > 14) S.gecmis.shift();
  S.dun = S.bugun; S.bugun = bosGun();
  S.yakit = sinirla(S.yakit + ligZar('yakit' + S.gun, () => rast(-.09, .09)) + (1 - S.yakit) * .12, .7, 1.45); S.yakitGecmis.push(+S.yakit.toFixed(2)); if (S.yakitGecmis.length > 14) S.yakitGecmis.shift();
  if (S.sabit && --S.sabit.gun <= 0) S.sabit = null;
  if (S.reklam && --S.reklam.gun <= 0) S.reklam = null;
  S.etki.forEach(e => e.gun--); S.etki = S.etki.filter(e => e.gun > 0);
  if (S.gun % 2 === 1) { lotYenile(); duyur('lot'); }
  if (S.para < 0) {
    const ek = Math.ceil(-S.para / 500) * 500 + 500;
    if (S.borc + ek <= krediSinir()) { S.borc += ek; S.para += ek; duyur('eksi', ek); S.eksi = 0; }
    else if (++S.eksi >= 3) duyur('iflas'); else duyur('uyari', 3 - S.eksi);
  } else S.eksi = 0;
  gazeteYap(S.dun); if (S.lig) ligGun(); duyur('gun', S.dun); kaydet();
}
function adim(dk) {
  S.dk += dk;
  if (S.dk >= 1440) { S.dk -= 1440; gunSonu(); }
  if ((S.havaDk -= dk) <= 0) { S.havaDk += AYAR.havaSuresi; S.hava = S.havaS; S.havaS = havaUret(); duyur('hava'); }
  for (const k in S.hatlar) { const h = S.hatlar[k], y = gunlukYuk(k); h.yuk = Math.min(h.yuk + y * dk / 1440, Math.max(h.yuk, y * 1.2)); }
  if (S.dk > 300 && S.dk < 1380) for (const k in S.hatlar) { const h = S.hatlar[k], g = gunlukTalep(k), v = g * HATLAR[k].pay[3] * .1; h.vip = Math.min(h.vip + v * dk / 1080, Math.max(h.vip, v * .8 + 2)); h.bekleyen.forEach((b, i) => { h.bekleyen[i] = Math.min(b + g * HATLAR[k].pay[i] * dk / 1080, g * HATLAR[k].pay[i] * .45 + 1); }); }
  if (S.ekip.satis && S.satisGun !== S.gun && S.dk > 330) { S.satisGun = S.gun; for (const k in S.hatlar) if (donusYapan(k).length) S.hatlar[k].fiyat = Math.min(enIyiFiyat(k), fiyatTavan(k)); }
  for (const u of [...S.filo]) {
    if (u.durum === 'yerde' && !u.hat) { if (u.kalan > 0) u.kalan = Math.max(0, u.kalan - dk); continue; }
    u.kalan -= dk; if (u.kalan > 0) continue;
    if (u.durum === 'ucus') inis(u);
    else if (u.durum === 'ozel') ozelBitir(u);
    else if (u.durum === 'bakim') { u.kond = 100; delete u.bakimSira; u.durum = 'yerde'; u.kalan = u.sure = 15; duyur('bakim', u); if (u.sonra && !u.yon) ozelKalk(u, u.sonra); }
    else if (u.durum === 'hangar') { u.durum = 'yerde'; u.kalan = u.sure = 15; duyur('hazir', u); }
    else {
      u.kalan = 0;
      if (u.bakimSira && S.para >= bakimBedeli(u) || S.ekip.bakim && u.kond < 68 && S.para > bakimBedeli(u) * 1.5) bakimaAl(u);
      else if (S.dk >= AYAR.ilkUcus && S.dk <= AYAR.sonUcus || turu(u.tip) === 'kargo') kalkis(u);
    }
  }
  anlasmaAdim(dk);
  S.olaylar.forEach(o => { o.kalan -= dk; });
  const gec = S.olaylar.findIndex(o => o.kalan <= 0); if (gec >= 0) duyur('gecOlay', olayCoz(gec, 'b'));
  S.ozel.forEach(o => { o.kalan -= dk; }); if (S.ozel.some(o => o.kalan <= 0)) S.ozel = S.ozel.filter(o => o.kalan > 0);
  if ((S.ozelDk -= dk) <= 0) { S.ozelDk = rast(420, 840); if (S.ozel.length < 3 && S.sayac.sefer >= 6) ozelUret(); }
  if ((S.rozetDk = (S.rozetDk || 0) - dk) <= 0) { S.rozetDk = 20; rozetKontrol(); }
  S.olayDk -= dk; if (S.olayDk <= 0) { S.olayDk = rast(600, 1300); olayCikar(); }
  hedefKontrol();
}
function ilerlet(saniye) { let dk = saniye * AYAR.dakikaHizi * S.hiz; while (dk > 0 && !(S.lig && S.lig.bitti)) { adim(Math.min(4, dk)); dk -= 4; } }

