// Oyunun kuralları. Ekranla ilgili hiçbir şey burada yok.
let S = null;                                   // kaydedilen oyun durumu
const rast = (a, b) => a + Math.random() * (b - a);
const sec = d => d[Math.floor(Math.random() * d.length)];
const sinirla = (x, a, b) => Math.max(a, Math.min(b, x));
const dinleyici = [];                           // arayüz buraya bağlanır: (olay, veri)
const duyur = (olay, veri) => dinleyici.forEach(f => f(olay, veri));

function yeniOyun(ad, renk) {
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
  hatAc('ESB', true);
  ucakEkle('serce', 'pesin', 0).hat = 'ESB';
  lotYenile();
  return S;
}
const bosGun = () => ({ bilet: 0, yakit: 0, maas: 0, diger: 0, yolcu: 0, sefer: 0 });
const gunNet = g => g.bilet - g.yakit - g.maas - g.diger;

// --- kayıt ---
function kaydet() { if (!S) return; S.son = Date.now(); try { localStorage.setItem(AYAR.kayit, JSON.stringify(S)); } catch (e) { /* kayıt kapalı olabilir */ } }
function yukle() { try { const t = localStorage.getItem(AYAR.kayit); if (!t) return false; const s = JSON.parse(t); if (s.v !== 1) return false; S = s; return true; } catch (e) { return false; } }
function kaydiSil() { try { localStorage.removeItem(AYAR.kayit); } catch (e) { /* boş */ } }
function yokkenKazanc() {
  const saat = Math.min(8, (Date.now() - S.son) / 3600000), g = S.gecmis.slice(-3);
  if (saat < .1 || !g.length) return 0;
  const k = Math.round(Math.max(0, g.reduce((a, b) => a + b, 0) / g.length) * saat * .6);
  S.para += k; return k;
}

// --- seviye, değer ---
const seviyeSinir = n => Math.round(700 * Math.pow(n - 1, 1.9));
function seviye(s = S) { let n = 1; while (n < 30 && s.sayac.yolcu >= seviyeSinir(n + 1)) n++; return n; }
const lig = () => LIGLER[Math.min(5, Math.floor((seviye() - 1) / 2))];
const ucakDegeri = u => u.odeme === 'pesin' ? Math.round(UCAKLAR[u.tip].p * (.5 + .4 * u.kond / 100)) : 0;
const yatirimFiyat = (k, sv) => Math.round(YATIRIM[k].p * Math.pow(2.1, sv));
function sirketDegeri(s = S) {
  let d = s.para - s.borc + s.filo.reduce((a, u) => a + ucakDegeri(u), 0);
  for (const k in s.hatlar) d += HATLAR[k].slot * .8;
  for (const k in s.yatirim) for (let i = 0; i < s.yatirim[k]; i++) d += yatirimFiyat(k, i) * .7;
  return Math.round(d);
}
const yat = k => S.yatirim[k] || 0;
const krediSinir = () => Math.round(10000 + seviye() * 3000 + S.filo.reduce((a, u) => a + ucakDegeri(u), 0) * .5);

// --- hatlar ve talep ---
function hatAc(k, bedava) {
  if (S.hatlar[k]) return 'Bu slot zaten senin.';
  const h = HATLAR[k];
  if (!bedava) {
    if (seviye() < h.sv) return h.sv + '. seviyede açılıyor.';
    if (S.para < h.slot) return 'Kasada yeterli para yok.';
    S.para -= h.slot;
  }
  S.hatlar[k] = { fiyat: h.fiyat, bekleyen: h.pay.map(p => p * h.havuz * .15) };
  duyur('hat', k); return null;
}
const ay = () => Math.floor((S.gun - 1) / AYAR.aySuresi + 5) % 12;   // oyun Haziran'da başlar
const etkiTopla = (tur, hat) => S.etki.filter(e => e.tur === tur && (!e.hat || e.hat === hat)).reduce((a, e) => a + e.v, 0);
function gunlukTalep(k) {
  const h = HATLAR[k];
  let c = h.sezon[ay()] * (.65 + S.itibar / 100 * .65);
  c *= 1 + (S.bonus[k] || 0) + (S.reklam ? S.reklam.carpan : 0) + (S.ekip.pazar ? .1 : 0) + yat('terminal') * .04 + etkiTopla('talep', k);
  return Math.max(0, h.havuz * c);
}
const razi = (k, i, fiyat) => 1 / (1 + Math.exp((fiyat / HATLAR[k].fiyat - YOLCU[i].sinir) / YOLCU[i].yay));
const rakipFiyat = k => Math.round(HATLAR[k].fiyat * (1.13 - etkiTopla('rakip', k)) / 50) * 50;

// --- uçaklar ---
function ucakEkle(tip, odeme, oran, kond = 100) {
  const u = { id: S.no++, tip, kuyruk: 'TC-P' + String.fromCharCode(65 + S.no % 26, 65 + (S.no * 7) % 26), odeme, oran, kond, duzen: { a: 1, b: tip === 'serce' ? 0 : 2, i: 1 }, renk: S.renk, hat: null, durum: 'yerde', kalan: 20, sure: 20, yon: 0, dolu: 0 };
  S.filo.push(u); return u;
}
function koltuk(tip, d) {
  const t = UCAKLAR[tip], toplam = t.sira[d.a], eko = toplam - Math.ceil(1.5 * d.b);
  return { eko: eko * t.yan - (d.a ? 0 : { serce: 2, leylek: 6 }[tip] || 0), biz: d.b * (t.yan === 8 ? 6 : t.yan === 6 ? 4 : 3), ekoSira: eko };
}
function memnuniyet(u, fiyatOrani = 1) {
  const m = [48, 66, 80][u.duzen.a] + [0, 6, 12][u.duzen.i] + u.duzen.b * 1.5 + (S.ekip.kabin ? 6 : 0) - (u.kond < 60 ? 12 : 0) - Math.max(0, fiyatOrani - 1) * 30;
  return Math.round(sinirla(m, 5, 99));
}
const yakitFiyat = () => (S.sabit ? S.sabit.v : S.yakit) * (1 - etkiTopla('yakit'));
const ucusSuresi = (tip, k) => Math.round(HATLAR[k].km / UCAKLAR[tip].hiz * 60 + 22);
const yerSuresi = tip => Math.round(UCAKLAR[tip].donus * (1 - yat('yer') * .06));
const bakimBedeli = u => Math.round((100 - u.kond) * UCAKLAR[u.tip].p * .0002 * (1 - yat('hangar') * .12));
const ikramBedeli = i => IKRAM[i][1] * (1 - yat('mutfak') * .12);
const ulasir = (tip, k) => UCAKLAR[tip].menzil >= HATLAR[k].km;
const donusYapan = k => S.filo.filter(u => u.hat === k);

function seferGideri(tip, k) { return HATLAR[k].km * UCAKLAR[tip].yk * yakitFiyat() + UCAKLAR[tip].yer * (HATLAR[k].yd ? 1.6 : 1); }

// Verilen fiyatla bu hattın bir günde ne kazandıracağının tahmini
function tahmin(k, fiyat) {
  const uc = donusYapan(k), talep = gunlukTalep(k), h = HATLAR[k];
  let kapasite = 0, gider = 0, biz = 0;
  uc.forEach(u => { const c = koltuk(u.tip, u.duzen), n = (AYAR.sonUcus - AYAR.ilkUcus + 40) / (ucusSuresi(u.tip, k) + yerSuresi(u.tip)); kapasite += c.eko * n; biz += c.biz * n; gider += n * seferGideri(u.tip, k); });
  const isteyen = h.pay.reduce((a, p, i) => a + p * talep * razi(k, i, fiyat), 0);
  const bizSatis = Math.min(biz, h.pay[3] * (1 + S.isBonus) * talep * .4 * razi(k, 3, fiyat * 1.1));
  const satis = Math.min(kapasite, isteyen);
  return { isteyen: Math.round(isteyen), kapasite: Math.round(kapasite + biz), satis: Math.round(satis + bizSatis), net: Math.round((satis + bizSatis * AYAR.bizCarpan) * fiyat / 1000 - gider) };
}
function enIyiFiyat(k) { let iyi = [HATLAR[k].fiyat, -1e9]; for (let f = HATLAR[k].fiyat * .5; f <= HATLAR[k].fiyat * 1.9; f += 50) { const n = tahmin(k, f).net; if (n > iyi[1]) iyi = [Math.round(f / 50) * 50, n]; } return iyi[0]; }

function kalkis(u) {
  const h = S.hatlar[u.hat], c = koltuk(u.tip, u.duzen);
  const ist = h.bekleyen.map((b, i) => b * razi(u.hat, i, h.fiyat));
  const biz = Math.min(c.biz, Math.floor(h.bekleyen[3] * (1 + S.isBonus) * .5 * razi(u.hat, 3, h.fiyat * 1.1)));
  h.bekleyen[3] = Math.max(0, h.bekleyen[3] - biz);
  const top = ist.reduce((a, b) => a + b, 0), eko = Math.min(c.eko, Math.floor(top));
  if (top > 0) ist.forEach((x, i) => { h.bekleyen[i] = Math.max(0, h.bekleyen[i] - eko * x / top); });
  u.dolu = eko + biz; u.gelir = (eko + biz * AYAR.bizCarpan) * h.fiyat / 1000;
  u.durum = 'ucus'; u.sure = u.kalan = ucusSuresi(u.tip, u.hat); duyur('kalkis', u);
}
function inis(u) {
  const t = UCAKLAR[u.tip], k = u.hat;
  let gelir = u.gelir * (1 + yat('kargo') * .05);
  const yakit = HATLAR[k].km * t.yk * yakitFiyat(), diger = t.yer * (HATLAR[k].yd ? 1.6 : 1) + u.dolu * ikramBedeli(u.duzen.i), pay = u.odeme === 'ortak' ? u.gelir * u.oran / 100 : 0;
  S.para += gelir - yakit - diger - pay;
  S.bugun.bilet += gelir; S.bugun.yakit += yakit; S.bugun.diger += diger + pay; S.bugun.yolcu += u.dolu; S.bugun.sefer++;
  const once = seviye(); S.sayac.yolcu += u.dolu; S.sayac.sefer++;
  if (u.dolu) S.itibar = sinirla(S.itibar + (memnuniyet(u, S.hatlar[k].fiyat / HATLAR[k].fiyat) - S.itibar) * .012, 0, 100);
  u.kond = Math.max(5, u.kond - t.yipranma * (1 - yat('hangar') * .06)); u.yon = 1 - u.yon; u.sonNet = Math.round(gelir - yakit - diger - pay);
  u.durum = 'yerde'; u.sure = u.kalan = yerSuresi(u.tip);
  if (u.yeniHat !== undefined) { u.hat = u.yeniHat; delete u.yeniHat; u.yon = 0; }
  if (u.kond < 45 && Math.random() < .10) { u.durum = 'bakim'; u.sure = u.kalan = 480; const b = bakimBedeli(u) * 1.6; S.para -= b; S.bugun.diger += b; duyur('ariza', u); }
  duyur('inis', u);
  if (seviye() > once) duyur('seviye', seviye());
}
function hatAta(u, k) {
  if (k && !ulasir(u.tip, k)) return 'Bu uçağın menzili ' + HATLAR[k].ad + ' için yetmiyor.';
  if (u.durum === 'ucus') { if (k === u.hat) delete u.yeniHat; else u.yeniHat = k; } else { u.hat = k; u.yon = 0; if (u.durum === 'yerde') u.sure = u.kalan = Math.max(15, u.kalan); }
  return null;
}
function bakimaAl(u) {
  const b = bakimBedeli(u);
  if (u.durum !== 'yerde') return 'Uçak yere inince bakıma alabilirsin.';
  if (S.para < b) return 'Kasada yeterli para yok.';
  S.para -= b; S.bugun.diger += b; u.durum = 'bakim'; u.sure = u.kalan = 240; return null;
}
function ucakBirak(u) {
  if (S.filo.length < 2) return 'Son uçağını bırakamazsın.';
  if (u.durum === 'ucus') return 'Uçak havada, inmesini bekle.';
  S.para += ucakDegeri(u); S.filo = S.filo.filter(x => x !== u); return null;
}
function donatBedeli(u, d, renk) { const p = UCAKLAR[u.tip].p / 48000; return Math.round((renk !== u.renk ? 500 : 0) * p + p * ((d.a !== u.duzen.a ? 1400 : 0) + Math.abs(d.b - u.duzen.b) * 500 + (d.i !== u.duzen.i ? 150 : 0))); }
function donat(u, d, renk) {
  const b = donatBedeli(u, d, renk);
  if (u.durum !== 'yerde') return 'Uçak yere inince hangara girebilir.';
  if (!b) return 'Bir şey değiştirmedin.';
  if (S.para < b) return 'Kasada yeterli para yok.';
  S.para -= b; S.bugun.diger += b; u.duzen = { ...d }; u.renk = renk; u.durum = 'hangar'; u.sure = u.kalan = 180; S.sayac.donat++; return null;
}

// --- uçak pazarlığı ---
function pazarlikAc(tip, odeme) {
  const t = UCAKLAR[tip], ilk = odeme === 'pesin' ? t.p : odeme === 'kira' ? t.kira : t.ortak;
  return { tip, odeme, ilk, istek: ilk, taban: ilk * rast(.80, .90), teklif: yuvarla(ilk * .72, odeme), alt: yuvarla(ilk * .5, odeme), sabir: 3, bitti: false,
    soz: odeme === 'pesin' ? 'Uçak tertemiz, ilk sahibi sen olacaksın. Fiyatım belli.' : odeme === 'kira' ? 'Kirası günlük işler, uçak yerde yatsa da. Baştan söyleyeyim.' : 'Peşinat istemem. Ama her biletten payımı alırım.' };
}
const yuvarla = (x, o) => o === 'pesin' ? Math.round(x / 100) * 100 : o === 'kira' ? Math.round(x / 5) * 5 : Math.round(x);
function teklifVer(P) {
  const o = P.teklif;
  if (o >= P.taban) {
    if (P.odeme === 'pesin' && S.para < o) { P.soz = 'Anlaştık da kasan buna yetmiyor. Paranı topla, öyle gel.'; return; }
    P.bitti = true; P.anlasma = o; P.soz = 'Tamam, hayırlı olsun. Çayını bitir, sözleşmeyi hazırlatıyorum.';
    if (P.odeme === 'pesin') S.para -= o;
    const u = ucakEkle(P.tip, P.odeme, P.odeme === 'pesin' ? 0 : o); u.kalan = u.sure = 60; duyur('ucak', u); return;
  }
  P.sabir--;
  if (P.sabir <= 0) { P.bitti = true; P.soz = 'Vaktimi alıyorsun. Bu uçağı bugün sana vermem.'; S.kusgun[P.tip] = S.gun; return; }
  const yakin = o / P.taban;
  P.istek = Math.max(yuvarla(P.taban * 1.02, P.odeme), yuvarla(P.istek - (P.istek - P.taban) * (yakin > .9 ? .6 : .3), P.odeme));
  P.soz = yakin < .8 ? 'Bu teklif uçağın sigortasını karşılamaz. Ciddi konuşalım.' : yakin < .93 ? 'Yaklaşıyorsun ama yetmez. Hatırın için biraz indim.' : 'Çok az kaldı. Bir adım daha at, el sıkışalım.';
}

// --- ihale ---
function lotYenile() {
  S.lotlar = [];
  const sv = seviye(), acik = Object.keys(HATLAR).filter(k => k !== 'ESB' && HATLAR[k].sv <= sv + 1);
  const k = sec(acik), h = HATLAR[k];
  S.lotlar.push(S.hatlar[k]
    ? { tur: 'prime', hat: k, ad: h.ad + ', en iyi saat', not: 'Bu hatta talep kalıcı olarak %25 artar', deger: Math.round(h.slot * .7) }
    : { tur: 'slot', hat: k, ad: h.ad + ' slotu', not: 'Hat senin olur, talebi de %10 fazla gelir', deger: h.slot });
  S.lotlar.push({ tur: 'is', ad: 'İstanbul, sabah 08.00', not: 'Bütün uçaklarda business yolcusu %15 artar', deger: 1800 + sv * 900 });
  S.lotlar.push({ tur: 'ikinci', ad: 'İkinci el Serçe 70', not: 'Durumu %70, bakımdan geçince iş görür', deger: 10500 });
}
function ihaleAc(i) {
  const L = S.lotlar[i], bas = Math.round(L.deger * .45 / 100) * 100;
  return { i, L, sure: 25, ust: bas, lider: null, bitti: false, soz: 'İlk teklifi veren masayı açar.', r: RAKIPLER.slice(0, 4).map(r => ({ ad: r[0], renk: r[2], tavan: L.deger * rast(.55, 1.08), v: 0 })), ben: 0 };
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
  if (istekli.length && Math.random() < (A.lider ? .42 : .3)) { const r = sec(istekli); r.v = A.ust = Math.min(Math.round(r.tavan / 100) * 100, A.ust + sec(adimlar(A.L).slice(0, 2))); A.lider = r; A.soz = r.ad + ' artırdı.'; if (A.sure < 7) A.sure = 7; }
  if (A.sure > 0) return;
  A.bitti = true; const L = A.L; S.lotlar = S.lotlar.filter(x => x !== L);
  if (A.lider !== 'ben') { A.soz = A.lider ? 'Lot ' + A.lider.ad + ' şirketine gitti.' : 'Kimse teklif vermedi, lot geri çekildi.'; return; }
  S.para -= A.ust; S.sayac.ihale++;
  if (L.tur === 'slot') { hatAc(L.hat, true); S.bonus[L.hat] = (S.bonus[L.hat] || 0) + .1; }
  if (L.tur === 'prime') S.bonus[L.hat] = (S.bonus[L.hat] || 0) + .25;
  if (L.tur === 'is') S.isBonus += .15;
  if (L.tur === 'ikinci') ucakEkle('serce', 'pesin', 0, 70);
  A.kazandi = true; A.soz = 'Tebrikler, lot senin!';
}

// --- holding, ekip, banka ---
function yatirimYap(k) { const sv = yat(k), f = yatirimFiyat(k, sv); if (sv >= 5) return 'En üst seviyede.'; if (seviye() < YATIRIM[k].sv) return YATIRIM[k].sv + '. seviyede açılıyor.'; if (S.para < f) return 'Kasada yeterli para yok.'; S.para -= f; S.yatirim[k] = sv + 1; return null; }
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
const OLAYLAR = {
  sis: { kosul: () => { const u = havada()[0]; return u && { u: u.id, sehir: HATLAR[u.hat].ad }; }, ad: c => c.sehir + ' yolunda sis var', metin: 'Uçak havada bekliyor.', a: ['Beklet', c => { const u = S.filo.find(x => x.id === c.u); if (u && u.durum === 'ucus') { u.kalan += 60; u.sure += 60; } gider(60 * olcek()); itibar(-1); return 'Uçak bir saat gecikti.'; }], b: ['Yönlendir', () => { gider(180 * olcek()); itibar(1); return 'Yolcuya otobüs tuttun, kimse kızmadı.'; }] },
  grev: { kosul: () => S.filo.length > 1 && {}, ad: () => 'Kabin ekibi zam istiyor', metin: 'Yarına kadar cevap bekliyorlar.', a: ['Zam yap', () => { gider(350 * olcek()); itibar(2); return 'Ekip işinin başında, yüzler güldü.'; }], b: ['Reddet', () => { S.filo.forEach(u => { if (u.durum === 'yerde') u.kalan = u.sure = u.kalan + 240; }); itibar(-3); return 'Yerdeki uçaklar 4 saat kalkamadı.'; }] },
  unlu: { kosul: () => havada()[0] && {}, ad: () => 'Uçakta ünlü bir şarkıcı var', metin: 'Kabin amiri ne yapalım diye soruyor.', a: ['Paylaş', () => { S.etki.push({ tur: 'talep', v: .15, gun: 2 }); itibar(-1); return 'Fotoğraf yayıldı, iki gün talep arttı.'; }], b: ['Rahat bırak', () => { itibar(4); return 'Teşekkür etti, itibarın yükseldi.'; }] },
  kus: { kosul: () => { const u = S.filo.find(x => x.durum === 'yerde'); return u && { u: u.id, ad: u.kuyruk }; }, ad: c => c.ad + ' kuş çarpması bildirdi', metin: 'Motor çalışıyor ama iz var.', a: ['Hangara al', c => { const u = S.filo.find(x => x.id === c.u); if (u) { u.durum = 'bakim'; u.kalan = u.sure = 180; } gider(120 * olcek()); return 'Kontrol 3 saat sürecek, uçak sağlam çıkacak.'; }], b: ['Uçur', c => { const u = S.filo.find(x => x.id === c.u); if (Math.random() < .4) { if (u) u.kond = Math.max(10, u.kond - 30); itibar(-6); return 'Motor yolda ses yaptı, haberlere çıktın.'; } return 'Şansın yaver gitti, sorun çıkmadı.'; }] },
  bavul: { kosul: () => S.sayac.sefer > 10 && {}, ad: () => 'Kırılan gitarın videosu yayıldı', metin: 'Yolcu özür bekliyor.', a: ['Öde', () => { gider(140 * olcek()); itibar(3); return 'Yeni gitarını aldı, videoyu sildi.'; }], b: ['Sessiz kal', () => { itibar(-6); return 'Video büyüdü, itibarın düştü.'; }] },
  rakip: { kosul: () => { const k = sec(Object.keys(S.hatlar)); return { k, sehir: HATLAR[k].ad }; }, ad: c => 'Rakip ' + c.sehir + ' hattında indirime gitti', metin: 'Yolcular ona kayıyor.', a: ['Fiyat kır', c => { S.hatlar[c.k].fiyat = Math.round(S.hatlar[c.k].fiyat * .88 / 50) * 50; return 'Fiyatını %12 indirdin, yolcu sende kaldı.'; }], b: ['Bekle', c => { S.etki.push({ tur: 'talep', hat: c.k, v: -.25, gun: 2 }); return 'İki gün talep düşecek, sonra toparlanır.'; }] },
  okul: { kosul: () => ({}), ad: () => 'Bir okul gezi için indirim istiyor', metin: '60 öğrenci, yarı fiyat.', a: ['Kabul et', () => { S.para += 45; S.bugun.bilet += 45; itibar(4); return 'Çocuklar uçağa bayıldı.'; }], b: ['Geri çevir', () => { itibar(-2); return 'Okul başka şirketle gitti.'; }] },
  film: { kosul: () => { const u = S.filo.find(x => x.durum === 'yerde'); return S.filo.length > 1 && u && { u: u.id }; }, ad: () => 'Film ekibi uçağını kiralamak istiyor', metin: 'Uçak 8 saat yerde kalır.', a: ['Kirala', c => { const p = 420 * olcek(); S.para += p; S.bugun.bilet += p; const u = S.filo.find(x => x.id === c.u); if (u && u.durum === 'yerde') u.kalan = u.sure = 480; return 'Kira peşin yattı.'; }], b: ['İstemem', () => 'Uçakların uçmaya devam ediyor.'] },
  tanker: { kosul: () => !S.etki.some(e => e.tur === 'yakit') && {}, ad: () => 'Limanda ucuz yakıt var', metin: 'Bugün karar verirsen 4 gün %18 indirim.', a: ['Al', () => { gider(260 * olcek()); S.etki.push({ tur: 'yakit', v: .18, gun: 4 }); return 'Depolar doldu, 4 gün ucuz uçacaksın.'; }], b: ['Geç', () => 'Tanker başka limana gitti.'] },
  bayram: { kosul: () => S.gun > 4 && {}, ad: () => 'Bayram tatili uzadı', metin: 'İki gün herkes yollarda.', a: ['Fiyatı artır', () => { Object.values(S.hatlar).forEach(h => { h.fiyat = Math.round(h.fiyat * 1.2 / 50) * 50; }); S.etki.push({ tur: 'talep', v: .6, gun: 2 }); itibar(-3); return 'Fiyatlar %20 arttı. Bayram bitince indirmeyi unutma.'; }], b: ['Sabit tut', () => { S.etki.push({ tur: 'talep', v: .6, gun: 2 }); itibar(4); return 'Yolcu bunu unutmaz, itibarın arttı.'; }] },
};
function olayCikar() {
  if (S.olaylar.length >= 2) return;
  const aday = Object.keys(OLAYLAR).filter(k => k !== S.sonOlay && !S.olaylar.some(o => o.k === k));
  for (let i = 0; i < 6; i++) { const k = sec(aday), c = OLAYLAR[k].kosul(); if (c) { S.olaylar.push({ k, c, kalan: 700 }); S.sonOlay = k; duyur('olay', k); return; } }
}
function olayCoz(i, secim) { const o = S.olaylar[i]; if (!o) return ''; S.olaylar.splice(i, 1); return OLAYLAR[o.k][secim][1](o.c); }

// --- hedefler ---
function hedefKontrol() { const h = HEDEFLER[S.hedef]; if (!h) return; const [v, m] = h.bak(S); if (v >= m) { S.para += h.odul; S.hedef++; duyur('hedef', h); } }

// --- zaman ---
function gunSonu() {
  S.gun++;
  let maas = S.filo.reduce((a, u) => a + UCAKLAR[u.tip].maas, 0) * (1 - yat('akademi') * .08);
  for (const k in S.ekip) if (S.ekip[k]) maas += EKIP[k].maas;
  const kira = S.filo.reduce((a, u) => a + (u.odeme === 'kira' ? u.oran : 0), 0), faiz = S.borc * AYAR.gunlukFaiz;
  let yan = 0; for (const k in S.yatirim) yan += YATIRIM[k].gelir * S.yatirim[k];
  S.para += yan - maas - kira - faiz;
  S.bugun.maas += maas; S.bugun.diger += kira + faiz - yan;
  S.gecmis.push(Math.round(gunNet(S.bugun))); if (S.gecmis.length > 14) S.gecmis.shift();
  S.dun = S.bugun; S.bugun = bosGun();
  S.yakit = sinirla(S.yakit + rast(-.09, .09) + (1 - S.yakit) * .12, .7, 1.45); S.yakitGecmis.push(+S.yakit.toFixed(2)); if (S.yakitGecmis.length > 14) S.yakitGecmis.shift();
  if (S.sabit && --S.sabit.gun <= 0) S.sabit = null;
  if (S.reklam && --S.reklam.gun <= 0) S.reklam = null;
  S.etki.forEach(e => e.gun--); S.etki = S.etki.filter(e => e.gun > 0);
  if (S.gun % 2 === 1) { lotYenile(); duyur('lot'); }
  if (S.para < 0) {
    const ek = Math.ceil(-S.para / 500) * 500 + 500;
    if (S.borc + ek <= krediSinir()) { S.borc += ek; S.para += ek; duyur('eksi', ek); S.eksi = 0; }
    else if (++S.eksi >= 3) duyur('iflas'); else duyur('uyari', 3 - S.eksi);
  } else S.eksi = 0;
  duyur('gun', S.dun); kaydet();
}
function adim(dk) {
  S.dk += dk;
  if (S.dk >= 1440) { S.dk -= 1440; gunSonu(); }
  if (S.dk > 300 && S.dk < 1380) for (const k in S.hatlar) { const h = S.hatlar[k], g = gunlukTalep(k); h.bekleyen.forEach((b, i) => { h.bekleyen[i] = Math.min(b + g * HATLAR[k].pay[i] * dk / 1080, g * HATLAR[k].pay[i] * .45 + 1); }); }
  if (S.ekip.satis && S.satisGun !== S.gun && S.dk > 330) { S.satisGun = S.gun; for (const k in S.hatlar) if (donusYapan(k).length) S.hatlar[k].fiyat = enIyiFiyat(k); }
  for (const u of [...S.filo]) {
    if (u.durum === 'yerde' && !u.hat) continue;
    u.kalan -= dk; if (u.kalan > 0) continue;
    if (u.durum === 'ucus') inis(u);
    else if (u.durum === 'bakim') { u.kond = 100; u.durum = 'yerde'; u.kalan = u.sure = 15; duyur('bakim', u); }
    else if (u.durum === 'hangar') { u.durum = 'yerde'; u.kalan = u.sure = 15; duyur('hazir', u); }
    else {
      u.kalan = 0;
      if (S.ekip.bakim && u.kond < 68 && S.para > bakimBedeli(u) * 1.5) bakimaAl(u);
      else if (S.dk >= AYAR.ilkUcus && S.dk <= AYAR.sonUcus) kalkis(u);
    }
  }
  S.olaylar.forEach(o => { o.kalan -= dk; });
  const gec = S.olaylar.findIndex(o => o.kalan <= 0); if (gec >= 0) duyur('gecOlay', olayCoz(gec, 'b'));
  S.olayDk -= dk; if (S.olayDk <= 0) { S.olayDk = rast(600, 1300); olayCikar(); }
  hedefKontrol();
}
function ilerlet(saniye) { let dk = saniye * AYAR.dakikaHizi * S.hiz; while (dk > 0) { adim(Math.min(4, dk)); dk -= 4; } }

