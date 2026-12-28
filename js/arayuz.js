// Ekranlar. Her ekran bir HTML metni üretir, sık değişen yazılar data-c ile yerinde güncellenir.
const $ = s => document.querySelector(s);
const H = { ekran: 'ev', bolge: 'tr', sehir: 'ESB', filoSekme: 'filo', odeme: 'pesin', panel: null, P: null, A: null, D: null, taslak: null, gazete: false, kutla: [] };
const ikon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IKON[n]}</svg>`;
const kac = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ondalik = (x, n = 1) => x.toLocaleString(YEREL(), { minimumFractionDigits: 0, maximumFractionDigits: n });
function para(k, isaret) {
  if (Math.abs(k) < .5) return '₺0';
  const a = Math.abs(k), on = k < -.5 ? '−₺' : isaret ? '+₺' : '₺';
  const [mr, mn, bin] = DIL === 'en' ? ['B', 'M', 'K'] : [' Mr', ' Mn', ' B'];
  return on + (a >= 1e6 ? ondalik(a / 1e6, 2) + mr : a >= 1000 ? ondalik(a / 1000, a >= 1e5 ? 0 : 1) + mn : Math.round(a) + bin);
}
const tl = x => '₺' + Math.round(x).toLocaleString(YEREL());
const saat = dk => String(Math.floor(dk / 60)).padStart(2, '0') + ':' + String(Math.floor(dk % 60)).padStart(2, '0');
const sureYaz = dk => dk >= 60 ? Math.floor(dk / 60) + ' sa ' + Math.round(dk % 60) + ' dk' : Math.max(1, Math.round(dk)) + ' dk';
const vakit = () => S.dk >= 360 && S.dk < 1020 ? 'day' : S.dk >= 1020 && S.dk < 1230 ? 'dusk' : 'night';
const cizimImg = (ad, stil = '') => `<img alt="" src="gorsel/menu/${ad}.svg" ${stil ? `style="${stil}"` : ''}>`;
// Ekran baştan çizilince hareketli çizimler kaldığı yerden sürsün diye
const devam = (sure, kay = 0) => `animation-delay:-${((performance.now() / 1000 + kay) % sure).toFixed(2)}s`;
// Ekranı silip baştan yazmadan yalnız değişen parçaları yeniler. Silinince resimler telefonda bir an kaybolup geri geliyor.
const kimlik = e => e.nodeType === 1 ? [e.nodeName, e.getAttribute('class') || '', e.getAttribute('src') || '', e.dataset && e.dataset.a || ''].join('|') : '#' + e.nodeType;
const ayniTur = (e, n) => e.nodeType === n.nodeType && e.nodeName === n.nodeName && (e.nodeName !== 'IMG' || e.getAttribute('src') === n.getAttribute('src'));
function parcaYaz(e, n) {
  if (n.nodeType !== 1) { if (e.data !== n.data) e.data = n.data; return; }
  const suren = e.getAttribute('class') === n.getAttribute('class') && /animation-delay/.test(e.getAttribute('style')) && /animation-delay/.test(n.getAttribute('style'));
  for (const a of [...e.attributes]) if (!n.hasAttribute(a.name)) e.removeAttribute(a.name);
  for (const a of n.attributes) if ((a.name === 'style' && e.ilkStil !== undefined ? e.ilkStil : e.getAttribute(a.name)) !== a.value) {
    if (a.name === 'style' && e.ilkStil !== undefined) e.ilkStil = a.value;
    const gecikme = suren && a.name === 'style' && e.style.animationDelay; // süren hareket yerinden oynamasın
    e.setAttribute(a.name, a.value); if (gecikme) e.style.animationDelay = gecikme;
  }
  if (e.nodeName === 'INPUT') { if (e.value !== n.value) e.value = n.value; return; }
  cocukYaz(e, n);
}
function cocukYaz(e, n) {
  const eski = [...e.childNodes], yeni = [...n.childNodes], ek = eski.map(kimlik), yk = yeni.map(kimlik); let p = 0;
  yeni.forEach((y, i) => {
    if (p < eski.length && ek[p] !== yk[i]) {
      const q = ek.indexOf(yk[i], p), sonra = yk.indexOf(ek[p], i) > 0;
      if (q > 0 && !sonra) while (p < q) eski[p++].remove();
      else if (sonra || !ayniTur(eski[p], y)) { e.insertBefore(y, eski[p]); if (!sonra) eski[p++].remove(); return; }
    }
    if (p < eski.length) parcaYaz(eski[p++], y); else e.append(y);
  });
  while (p < eski.length) eski[p++].remove();
}
function yaz(e, html) { const t = document.createElement('template'); t.innerHTML = html; cevirDom(t.content); cocukYaz(e, t.content); }
// Baştan yazar
function koy(e, html) { const t = document.createElement('template'); t.innerHTML = html; e.replaceChildren(cevirDom(t.content)); }
const g = (ad) => `background-image:url(gorsel/${ad}.svg)`;
const LOGO = c => `<svg class="logo" role="img" aria-label="Şirket logosu" viewBox="0 0 40 40"><rect width="40" height="40" rx="11" fill="#fff"/><path d="M9 33V7" stroke="#2B303A" stroke-width="3" stroke-linecap="round"/><path d="M11 8L17 9.200V20.800L11 22ZM23 10.400L29 11.600V18.400L23 19.600Z" fill="${c}"/><path d="M17 9.200L23 10.400V19.600L17 20.800ZM29 11.600L34 12.600V17.400L29 18.400Z" fill="${c}" opacity=".32"/></svg>`;

// --- uçak çizimi: renk ve şirket adı sonradan boyanır ---
const ucakBellek = {};
function ucakResim(tip, renk, teker, gece, ad = S ? S.ad : 'Poyraz', desen = 0) {
  const c = UCAKLAR[tip].cizim, a = [c, renk, teker, gece, ad, desen].join('|');
  if (ucakBellek[a]) return ucakBellek[a];
  const yer = UCAK_YER[c], kutu = UCAK_KUTU[c], yazi = ad.toLocaleUpperCase('tr-TR').slice(0, 12), boy = Math.min(yer[3], yer[2] / (yazi.length * .74));
  let s = desenle(UCAK_SVG[c + (teker ? 1 : 0)], desen).replaceAll('%C%', RENKLER[renk][0]).replaceAll('%D%', RENKLER[renk][1]);
  if (gece) s = s.replaceAll('#26364F', '#FFE7A8');
  if (boy) s += `<text x="${yer[0]}" y="${yer[1]}" font-family="Arial Narrow,Arial,sans-serif" font-weight="800" font-size="${boy.toFixed(1)}" letter-spacing="1" fill="${RENKLER[renk][1]}" stroke="#fff" stroke-width="${[3, 6, 9, 10].includes(desen) ? 3 : 0}" paint-order="stroke" stroke-linejoin="round">${kac(yazi)}</text>`;
  const b = kutu.split(' ');
  return ucakBellek[a] = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${kutu}" width="${b[2] * 2}" height="${b[3] * 2}">${s}</svg>`);
}
const ucakU = (u, teker, gece) => ucakResim(u.tip, u.renk, teker, gece, undefined, u.desen);
const ucakImg = (tip, renk, teker, gece, desen = S ? S.desen : 0, ad) => `<img class="ucak" alt="" src="${ucakResim(tip, renk, teker, gece, ad, desen)}">`;

// --- kısa ses efektleri ---
let ses = null;
function bip(notalar, tur = 'triangle') {
  if (!S || !S.ses) return;
  try { ses = ses || new (window.AudioContext || window.webkitAudioContext)(); notalar.forEach(([f, t, s]) => { const o = ses.createOscillator(), v = ses.createGain(), b = ses.currentTime + t; o.type = tur; o.frequency.value = f; v.gain.setValueAtTime(.07, b); v.gain.exponentialRampToValueAtTime(.001, b + s); o.connect(v).connect(ses.destination); o.start(b); o.stop(b + s); }); } catch (e) { /* ses yoksa sorun değil */ }
}
const sira = [];
function bildir(t, sinif = '') { if (sira.some(x => x[0] === t)) return; sira.push([t, sinif]); if (sira.length > 4) sira.splice(1, 1); if (sira.length === 1) bildirSiradaki(); }
function bildirSiradaki() { if (!sira.length) return; if (H.kutla.length || H.gazete) return void setTimeout(bildirSiradaki, 400); const [t, sinif] = sira[0], d = document.createElement('div'); d.className = sinif; d.textContent = cevir(t); $('#bildirim').replaceChildren(d); setTimeout(() => { d.remove(); sira.shift(); bildirSiradaki(); }, sira.length > 1 ? 1500 : 2600); }

// --- canlı yazılar ---
const uc = id => S.filo.find(u => u.id === +id);
const ucuyorMu = u => u.durum === 'ucus' || u.durum === 'ozel';
const durumYaz = u => u.durum === 'ucus' ? (u.kalan > 0 ? sureYaz(u.kalan) : 'İniyor') : u.durum === 'ozel' ? 'Özel seferde, ' + sureYaz(u.kalan) : u.durum === 'bakim' ? 'Bakımda, ' + Math.ceil(u.kalan / 60) + ' sa' : u.durum === 'hangar' ? 'Hangarda, ' + Math.ceil(u.kalan / 60) + ' sa' : !u.hat ? 'Hattı yok' : u.bekle ? (turu(u.tip) === 'kargo' ? 'Yük bekliyor' : 'Yolcu bekliyor') : u.kalan > 0 ? (turu(u.tip) === 'kargo' ? 'Yükleniyor' : 'Yolcu biniyor') : 'Sabahı bekliyor';
const CANLI = {
  ...ANL_CANLI, ...LIG_CANLI,
  kisa: a => { const u = uc(a); return !u ? '' : ucuyorMu(u) ? (u.kalan > 0 ? Math.ceil(u.kalan) + ' dk' : 'İniyor') : u.durum === 'bakim' ? 'Bakımda' : u.durum === 'hangar' ? 'Hangarda' : !u.hat ? 'Hattı yok' : u.kalan > 0 && !u.bekle ? (turu(u.tip) === 'kargo' ? 'Yük' : 'Biniş') : 'Bekliyor'; },
  para: () => para(S.para), paraSade: () => para(S.para).replace('₺', ''), saat: () => saat(S.dk), bugun: () => para(gunNet(S.bugun), 1), bilet: () => para(S.bugun.bilet), gider: () => para(-S.bugun.yakit - S.bugun.diger), yolcu: () => Math.round(S.bugun.yolcu).toLocaleString(YEREL()), itibar: () => Math.round(S.itibar),
  durum: a => { const u = uc(a); return u ? durumYaz(u) : ''; }, kond: a => { const u = uc(a); return u ? '%' + Math.round(u.kond) : ''; },
  hedef: () => { const h = HEDEFLER[S.hedef]; if (!h) return ''; const [v, m] = h.bak(S); return Math.min(v, m).toLocaleString(YEREL()) + ' / ' + m.toLocaleString(YEREL()); },
  fiyat: () => tl(S.hatlar[H.sehir].fiyat), razi: i => '%' + Math.round(razi(H.sehir, +i, S.hatlar[H.sehir].fiyat) * 100),
  tNet: () => { const t = tahmin(H.sehir, S.hatlar[H.sehir].fiyat); return donusYapan(H.sehir).length ? para(t.net, 1) : 'Uçak yok'; },
  tDolu: () => { const t = tahmin(H.sehir, S.hatlar[H.sehir].fiyat); return t.kapasite ? '%' + Math.round(Math.min(1, t.satis / t.kapasite) * 100) : '%0'; },
  tTalep: () => tahmin(H.sehir, S.hatlar[H.sehir].fiyat).isteyen.toLocaleString(YEREL()),
  teklif: () => teklifYaz(H.P.teklif, H.P.odeme),
  ozel: i => { const o = S.ozel[i]; return o ? Math.ceil(o.kalan / 60) + ' saat' : ''; }, tYuk: () => Math.round(gunlukYuk(H.sehir)) + ' ton',
};
const EN = {
  ...ANL_EN, ...LIG_EN,
  ucus: a => { const u = uc(a); return u ? 100 * (1 - u.kalan / u.sure) : 0; }, kond: a => { const u = uc(a); return u ? u.kond : 0; },
  hedef: () => { const h = HEDEFLER[S.hedef]; if (!h) return 0; const [v, m] = h.bak(S); return 100 * Math.min(1, v / m); },
  razi: i => razi(H.sehir, +i, S.hatlar[H.sehir].fiyat) * 100,
  seviye: () => { const n = seviye(), a = seviyeSinir(n), b = seviyeSinir(n + 1); return 100 * (S.sayac.yolcu - a) / (b - a); },
};
// Canlı değişen öğenin çizildiği andaki stili. Aynısı ikinci kez yazılırsa telefon arka plan resmini yeniden istiyor.
const stilTut = e => { if (e.ilkStil === undefined) e.ilkStil = e.getAttribute('style') || ''; return e.style; };
function canliGuncelle() {
  document.querySelectorAll('[data-c]').forEach(e => { const [k, a] = e.dataset.c.split(':'), t = cevir(String(CANLI[k](a))); if (e.textContent !== t) { e.textContent = t; if (k === 'tNet' || k === 'bugun') e.classList.toggle('kirmizi', t[0] === '−'); } });
  document.querySelectorAll('[data-w]').forEach(e => { const [k, a] = e.dataset.w.split(':'); stilTut(e).width = sinirla(EN[k](a), 0, 100).toFixed(1) + '%'; });
  document.querySelectorAll('[data-kus]').forEach(e => { const u = uc(e.dataset.kus); if (!u || !ucuyorMu(u)) return; const [k, r, geri] = ucakYer(u), [x, y, a] = yolNokta(k, r); e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a + (geri ? 180 : 0)).toFixed(0)})`); });
  document.querySelectorAll('[data-rakip]').forEach(e => { const [k, n] = e.dataset.rakip.split(':'), tur = 2.4 * ucusSuresi('kirlangic', k), f = ((S.gun * 1440 + S.dk + n * 137) % tur) / tur * 2, [x, y, a] = yolNokta(k, f < 1 ? f : 2 - f); e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a + (f < 1 ? 0 : 180)).toFixed(0)}) scale(.7)`); });
  const go = gokOran(); document.querySelectorAll('[data-gok]').forEach(e => { stilTut(e).opacity = (go[e.dataset.gok] * (e.dataset.kat || 1)).toFixed(2); });
}
const C = (k, sinif = '') => `<span data-c="${k}" class="${sinif}">${CANLI[k.split(':')[0]](k.split(':')[1])}</span>`;
const cubuk = (k, renk) => `<div class="cubuk"><i data-w="${k}" style="width:${sinirla(EN[k.split(':')[0]](k.split(':')[1]), 0, 100)}%${renk ? ';background:' + renk : ''}"></i></div>`;

// --- kabuk ---
const MENU = [['ev', 'merkez', 'Merkez'], ['harita', 'hatlar', 'Hatlar'], ['ucak', 'filo', 'Filo'], ['ihale', 'ihale', 'İhale'], ['anlasma', 'anlasma', 'Anlaşma'], ['holding', 'holding', 'Holding']];
const uyariSay = k => k === 'ev' ? S.olaylar.length : k === 'harita' ? Object.keys(S.hatlar).filter(h => !donusYapan(h).length).length : k === 'ucak' ? S.filo.filter(u => !u.hat && u.durum !== 'ozel' || u.kond < 50).length : k === 'ihale' ? S.ozel.filter(o => S.filo.some(u => !ozelUygun(o, u))).length : k === 'anlasma' ? S.isTeklif.length + S.isler.filter(o => !isTutuyor(o)).length : 0;
function kabuk() {
  const n = seviye(), hv = hava('IST'), og = ozelGun();
  yaz($('#ray'), MENU.map(([k, i, ad]) => { const s = uyariSay(k); return `<button data-a="git:${k}" class="${H.ekran === k ? 'sec' : ''}" ${H.ekran === k ? 'aria-current="page"' : ''}>${cizimImg(i)}<span>${ad}</span>${s ? `<b class="rozet" aria-label="${s} iş bekliyor">${s}</b>` : ''}</button>`; }).join(''));
  yaz($('#ust'), `<button class="amblem" data-a="panel:sirket" aria-label="Şirketin, ${n}. seviye" style="background:conic-gradient(var(--sari) ${EN.seviye().toFixed(0)}%,#454D5B 0)">${LOGO(RENKLER[S.renk][0])}<b>${n}</b></button><div style="width:13rem;min-width:0"><h1 class="kes">${kac(S.ad)} Hava</h1><div class="k kes">${S.lig ? YARIS[S.lig.k].ad : lig() + ' ligi'}</div></div><span class="bos"></span>
  <button class="takvim" data-a="takvim" aria-label="Takvimi aç, hava ${hv.ad}"><span class="tHava" style="color:${hv.renk}">${ikon(havaIkon(S.hava.IST))}<small>${sicaklik('IST')}°</small></span><span><span class="dar" style="font-size:2.1rem;display:block">${C('saat')}</span><span class="k kes" ${og ? 'style="color:var(--sari)"' : ''}>${og ? og.ad : S.gun + '. gün, ' + AYLAR[ay()]}</span></span></button>
  <div class="hiz" role="group" aria-label="Oyun hızı">${[[0, ikon('dur')], [1, '1x'], [3, '3x'], [6, '6x']].map(([h, t]) => `<button data-a="hiz:${h}" class="${S.hiz === h ? 'sec' : ''}" aria-label="${h ? h + ' kat hız' : 'Duraklat'}" aria-pressed="${S.hiz === h}">${t}</button>`).join('')}</div>
  <button class="kasa dar" data-a="panel:banka" aria-label="Kasa, bankayı aç"><i class="lira">₺</i><span data-c="paraSade">${CANLI.paraSade()}</span></button><button class="kapa disli" data-a="panel:ayar" aria-label="Ayarlar">${ikon('ayar')}</button>`);
}

// --- 1. Merkez ---
const harfler = t => [...t].map(c => c === ':' ? '<i class="iki">:</i>' : `<i class="h">${c}</i>`).join('');
const GENIS = { serce: 17, marti: 18, ebabil: 16, kirlangic: 21, pelikan: 22, turna: 23.5, leylek: 25, albatros: 29 };
function pistHtml() {
  const p = H.pistte; if (!p) return ''; const gecen = (performance.now() - p.t0) / 1000; if (gecen > 5) { H.pistte = null; return ''; }
  return `<img alt="" class="pistte ${p.tur}" style="width:${GENIS[p.tip]}%;animation-delay:-${gecen.toFixed(2)}s" src="${ucakU(p, 1, vakit() !== 'day')}">`;
}
function manzara() {
  const v = vakit(), yerde = [], h = HEDEFLER[S.hedef], hv = S.hava.IST, kapali = ['yagmur', 'kar', 'firtina', 'sis'].includes(hv); let dolu = 0;
  for (const u of S.filo) if (!ucuyorMu(u) && !(H.pistte && H.pistte.id === u.id) && yerde.length < 4 && dolu + GENIS[u.tip] + 2 <= 97) { yerde.push(u); dolu += GENIS[u.tip] + 2; }
  const ara = (98 - dolu) / (yerde.length + 1); let sol = 1;
  const park = yerde.map(u => { sol += ara; const x = sol; sol += GENIS[u.tip] + 2; return `<button class="park ${u.durum === 'bakim' || u.durum === 'hangar' ? 'iste' : ''}" data-a="ucakAc:${u.id}" aria-label="${UCAKLAR[u.tip].ad}, ${u.kuyruk}" style="left:${x.toFixed(1)}%;width:${GENIS[u.tip]}%"><img alt="" src="${ucakU(u, 1, v !== 'day')}">${u.durum === 'bakim' || u.durum === 'hangar' ? `<span class="hap">${ikon(u.durum === 'bakim' ? 'bakim' : 'firca')}</span>` : !u.hat ? '<span class="hap t">Hat ver</span>' : ''}</button>`; }).join('');
  const bulut = [[4, 15, 90, 0, .95], [18, 9, 64, 30, .8], ...(kapali || hv === 'bulut' ? [[1, 20, 76, 50, .9], [9, 13, 58, 12, .9], [0, 17, 82, 70, .9]] : [])].map(([ust, en, sure, kay, op]) => `<img alt="" class="bulut" src="gorsel/bulut.svg" style="top:${ust}%;width:${en}%;opacity:${(op * (v === 'night' ? .14 : v === 'dusk' ? .4 : 1)).toFixed(2)};animation-duration:${sure}s;${devam(sure, kay)}">`).join('');
  const ri = S.gun % RAKIPLER.length, rk = S.rakip[ri].alindi ? '' : `<img alt="" class="gokte" src="${ucakResim(RAKIPLER[ri][4][0], RAKIPLER[ri][3], 0, v !== 'day', RAKIPLER[ri][0].split(' ')[0])}" style="${devam(46)}">`;
  return `<section class="manzara" style="${g('pano-day')}"><div class="gok" data-gok="aksam" style="${g('pano-dusk')}"></div><div class="gok" data-gok="gece" style="${g('pano-night')}"></div>${bulut}${rk}
   <img alt="" class="arac" src="gorsel/menu/otobus.svg" style="width:5.4%;${devam(26)}"><img alt="" class="arac geri" src="gorsel/menu/cekici.svg" style="width:8.4%;${devam(38, 12)}">
   ${manzaraEk()}${hv === 'kar' ? '<div class="karOrtu"></div>' : ''}${park}${pistHtml()}${HAVA_KAT[hv]}${mevsimKat()}
   <button class="cam" style="left:.8rem" data-a="panel:gelir" aria-label="Bugünkü kazanç, dökümü aç"><span class="k">Bugün</span><b class="dar buyuk">${C('bugun')}</b><i></i>${ikon('personel')}<b class="dar">${C('yolcu')}</b><i></i>${ikon('yildiz')}<b class="dar">${C('itibar')}</b></button>
   ${S.lig ? ligSerit() : h ? `<button class="cam hedefCam" style="right:.8rem" data-a="${tamHedef(h) ? 'tam' : 'git:' + h.git}"><span class="sari">${ikon(tamHedef(h) ? 'dunya' : 'hedef')}</span><span class="hAd"><span class="kes">${h.ad}</span>${cubuk('hedef', 'var(--sari)')}</span><span class="dar">${C('hedef')}</span><span class="hap y">${para(h.odul, 1)}</span></button>` : ''}</section>`;
}
function tabloSatir(u) {
  const ucuyor = ucuyorMu(u), bekler = u.durum === 'bakim' || u.durum === 'hangar' || !u.hat && !ucuyor;
  let dk = S.dk + Math.max(0, u.kalan); if (!ucuyor && turu(u.tip) !== 'kargo' && (dk % 1440 > AYAR.sonUcus || dk % 1440 < AYAR.ilkUcus)) dk = AYAR.ilkUcus;
  const kod = u.durum === 'ozel' ? u.is.k : !u.hat ? '---' : u.yon ? 'IST' : u.hat;
  return `<button class="satir" data-a="ucakAc:${u.id}"><span class="yon ${ucuyor ? '' : 'kalk'}">${ikon(bekler ? 'bakim' : u.durum === 'ozel' ? 'yildiz' : ucuyor ? 'varis' : 'kalkis')}</span><span class="harf">${harfler(bekler && u.durum === 'yerde' ? '--:--' : saat(dk % 1440))}</span><span class="harf">${harfler(kod)}</span><img alt="" src="${ucakU(u, 0, 0)}"><span class="drm ${ucuyor ? 'mavi' : bekler ? 'kirmizi' : 'yesil'}">${C('kisa:' + u.id)}</span>${cubuk('ucus:' + u.id, ucuyor ? 'var(--mavi)' : '#7C8696')}</button>`;
}
function kutuDurum(k) {
  if (k === 'personel') { const n = Object.values(S.ekip).filter(Boolean).length; return [n ? n + ' müdür işte' : 'Müdür yok']; }
  if (k === 'yakit') return S.sabit ? [S.sabit.gun + ' gün sabit'] : ['%' + Math.round(yakitFiyat() * 100) + (S.yakit < .92 ? ', ucuz' : S.yakit > 1.1 ? ', pahalı' : '')];
  if (k === 'bakim') { const n = S.filo.filter(u => u.kond < 65).length; return [n ? n + ' yorgun' : 'Sağlam', n]; }
  if (k === 'reklam') return [S.reklam ? 'Yayında, ' + S.reklam.gun + ' gün' : 'Yayın yok'];
  if (k === 'banka') return [S.borc > .5 ? 'Borç ' + para(S.borc) : 'Borcun yok'];
  return [S.lig ? ligKutu() : ligSirasi() + '. sıradasın'];
}
function ekranEv() {
  const son = S.gecmis.slice(-7), en = Math.max(1, ...son.map(Math.abs)), filo = [...S.filo].sort((a, b) => ucuyorMu(b) - ucuyorMu(a) || a.kalan - b.kalan), ucan = S.filo.filter(ucuyorMu).length;
  const orta = S.olaylar.length ? S.olaylar.map((o, i) => `<div class="kart karar"><div class="sat" style="gap:1rem">${resimKutu(typeof OLAYLAR[o.k].r === 'function' ? OLAYLAR[o.k].r(o.c) : OLAYLAR[o.k].r, 'olayResim')}<div class="bos"><h3>${kac(OLAYLAR[o.k].ad(o.c))}</h3></div></div><div class="k" style="font-size:1.3rem;line-height:1.7rem">${OLAYLAR[o.k].metin}</div><div class="sat" style="margin-top:auto"><button class="dug ana" data-a="olay:${i}:a">${OLAYLAR[o.k].a[0]}</button><button class="dug" data-a="olay:${i}:b">${OLAYLAR[o.k].b[0]}</button></div></div>`).join('')
    : `<div class="kart karar" style="flex:1 1 0"><div class="sat ara"><h3>Son günler</h3><span class="k">${S.dun ? 'Dün ' + para(gunNet(S.dun), 1) : 'İlk günün'}</span></div>${S.gazete ? `<button class="gazeteAc" data-a="gazeteAc">${ikon('gazete')}<span class="kes">${kac(S.gazete.l[0].baslik)}</span></button>` : ''}${son.length ? `<div class="gunler" style="flex:1 1 0;height:auto">${son.map((x, i) => `<i class="${x < 0 ? 'e' : i === son.length - 1 ? 's' : ''}" style="height:${8 + 92 * Math.abs(x) / en}%"></i>`).join('')}</div>` : '<div class="k" style="flex:1 1 0;display:flex;align-items:center;font-size:1.35rem;line-height:1.9rem">Gün bitince kazancın burada çubuk çubuk görünür.</div>'}</div>`;
  return `<div class="ev">${manzara()}
  <section class="tablo"><div class="sat ara tabloBas"><h2 class="dar">Uçuş tablosu</h2><span class="k">${ucan} havada, ${S.filo.length - ucan} yerde</span></div><div class="kaydir satirlar">${filo.map(tabloSatir).join('')}<button class="satir bosSatir" data-a="pazaraGit"><span class="harf">${harfler('--:--')}</span><span class="harf">${harfler('---')}</span><span class="bos" style="font-weight:700">Yeni uçak al</span>${ikon('arti')}</button></div></section>
  <div class="sut kaydir" style="gap:.8rem">${orta}</div>
  <div class="kutular">${[['personel', 'Personel'], ['yakit', 'Yakıt'], ['bakim', 'Bakım'], ['reklam', 'Reklam'], ['banka', 'Banka'], ['lig', 'Lig']].map(([k, ad]) => { const [d, n] = kutuDurum(k); return `<button class="kutuR" data-a="panel:${k}"><span class="res" style="background-image:url(gorsel/menu/${k}.svg)"></span><span class="yz"><b>${ad}</b><span class="kes">${d}</span></span>${n ? `<b class="rozet">${n}</b>` : ''}</button>`; }).join('')}</div></div>`;
}

// --- 2. Hatlar ---
const bolgesi = k => HATLAR[k].uzak ? 'uzak' : HATLAR[k].yd ? 'yd' : 'tr';
const harita = k => HARITA[bolgesi(k)];
// Uçağın yolun neresinde olduğu: [hat, 0-1 arası yer, dönüyor mu]. Özel sefer gidip bekler, sonra döner.
function ucakYer(u) {
  const p = 1 - u.kalan / u.sure; if (u.durum !== 'ozel') return [u.hat, u.yon ? 1 - p : p, u.yon];
  const f = ucusSuresi(u.tip, u.is.k) / ozelSure(u.is, u.tip); return p < f ? [u.is.k, p / f, 0] : p > 1 - f ? [u.is.k, (1 - p) / f, 1] : [u.is.k, 1, 0];
}
const UCAK_YOL = 'M9 0L6 -1.800H2L-3 -8H-5L-2.500 -1.800H-6L-8 -4H-9L-8 0L-9 4H-8L-6 1.800H-2.500L-5 8H-3L2 1.800H6Z';
function yolEgri(k) { const m = harita(k).xy, a = m.IST, b = m[k], d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a, [(a[0] + b[0]) / 2 + (b[1] - a[1]) * .16, (a[1] + b[1]) / 2 - Math.abs(b[0] - a[0]) * .2 - d * .04], b]; }
const yolD = k => { const [a, c, b] = yolEgri(k); return `M${a} Q${c.map(x => x.toFixed(1))} ${b}`; };
function yolNokta(k, t) { const [a, c, b] = yolEgri(k), f = i => (1 - t) * (1 - t) * a[i] + 2 * t * (1 - t) * c[i] + t * t * b[i], d = i => 2 * (1 - t) * (c[i] - a[i]) + 2 * t * (b[i] - c[i]); return [f(0), f(1), Math.atan2(d(1), d(0)) * 180 / Math.PI]; }
function ekranHarita() {
  const M = HARITA[H.bolge], sv = seviye(), list = Object.keys(HATLAR).filter(k => bolgesi(k) === H.bolge).sort((a, b) => !!S.hatlar[b] - !!S.hatlar[a] || HATLAR[a].sv - HATLAR[b].sv), uzak = H.bolge === 'uzak';
  const zemin = uzak ? `<path class="nokta" d="${M.nokta}"/>` : `<path d="${M.base}" fill="#3F4C5B" stroke="#1B2833" stroke-width=".7"/><g stroke="#1B2833" stroke-width=".7">${Object.keys(M.il).map(k => `<path d="${M.il[k]}" fill="${k === 'IST' || S.hatlar[k] ? '#C9713A' : k === H.sehir ? '#7397AD' : '#5A7385'}"/>`).join('')}</g>`;
  const pin = list.map(k => { const [x, y] = M.xy[k], a = S.hatlar[k], kilit = !a && (HATLAR[k].sv > sv || tamKilit('hat', k)), [ex, ey] = ETIKET[k] || [0, 0], h = S.hava[k], hv = HAVA[h], goster = h !== 'acik' && h !== 'bulut'; return `<g class="pin" data-a="sehir:${k}"><circle cx="${x}" cy="${y}" r="15" fill="transparent"/>${k === H.sehir ? `<circle class="nabiz" cx="${x}" cy="${y}" r="9" fill="#fff" opacity=".28"/>` : ''}<circle cx="${x}" cy="${y}" r="${uzak ? 4.2 : 4.6}" fill="${a ? '#fff' : kilit ? '#7C8696' : '#8CCBFF'}" stroke="#10202B" stroke-width="1.500"/>${goster ? `<g transform="translate(${x + 4} ${y - 15}) scale(.5)" fill="#17303F" stroke="${hv.renk}" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round">${IKON[hv.ikon]}</g>` : ''}<text x="${x + ex}" y="${y + 14 + ey}" text-anchor="middle" ${kilit ? 'opacity=".6"' : ''}>${HATLAR[k].ad}</text></g>`; }).join('');
  const ucan = S.filo.filter(u => ucuyorMu(u) && list.includes(u.durum === 'ozel' ? u.is.k : u.hat)), yogun = new Set(ucan.map(u => u.durum === 'ozel' ? u.is.k : u.hat));
  const rk = RAKIPLER.map((r, i) => i).filter(i => !S.rakip[i].alindi).slice(0, uzak ? 2 : 4).map(i => `<g data-rakip="${list[(i * 5 + S.gun) % list.length]}:${i}" opacity=".75"><path d="${UCAK_YOL}" fill="${RAKIPLER[i][2]}" stroke="#10202B" stroke-width="1.200" stroke-linejoin="round"/></g>`).join('');
  return `<div class="hrt"><div class="sut"><div class="harita"><svg viewBox="0 0 460 234" preserveAspectRatio="xMidYMid ${H.bolge === 'yd' ? 'slice' : 'meet'}" role="group" aria-label="Uçuş haritası">${zemin}
   ${Object.keys(S.hatlar).filter(k => list.includes(k)).map(k => `<path d="${yolD(k)}" fill="none" stroke="#FFD2B0" stroke-width="${k === H.sehir ? 2.4 : 1.3}" opacity="${k === H.sehir ? 1 : .55}"/>${yogun.has(k) ? `<path class="akis" d="${yolD(k)}"/>` : ''}`).join('')}${!S.hatlar[H.sehir] && list.includes(H.sehir) ? `<path d="${yolD(H.sehir)}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/>` : ''}
   ${rk}${pin}<circle cx="${M.xy.IST[0]}" cy="${M.xy.IST[1]}" r="6.500" fill="#FF7A1A" stroke="#fff" stroke-width="2.500"/><text x="${M.xy.IST[0] - 4}" y="${M.xy.IST[1] - 10}" text-anchor="middle">İstanbul</text>
   ${ucan.map(u => `<g data-kus="${u.id}"><path d="${UCAK_YOL}" fill="${u.durum === 'ozel' ? '#FFC24D' : '#fff'}" stroke="${RENKLER[u.renk][1]}" stroke-width="1.300" stroke-linejoin="round"/></g>`).join('')}</svg><div class="hGece" data-gok="gece" data-kat=".45"></div>
   <div class="bolme">${[['tr', 'Türkiye'], ['yd', 'Yakın'], ['uzak', 'Uzak']].map(([b, a]) => `<button data-a="bolge:${b}" class="${H.bolge === b ? 'sec' : ''}">${a}</button>`).join('')}</div></div>
   <div class="serit">${list.map(k => { const a = S.hatlar[k], tk = !a && tamKilit('hat', k), kl = !a && !tk && HATLAR[k].sv > sv; return `<button class="sehir ${k === H.sehir ? 'sec' : ''} ${kl ? 'kapali' : ''}" data-a="sehir:${k}" style="${g(HATLAR[k].resim)}" aria-pressed="${k === H.sehir}"><span class="alt"><span class="kes">${HATLAR[k].ad}</span>${a ? `<span class="turuncu">${donusYapan(k).length ? donusYapan(k).length + ' uçak' : 'Boş'}</span>` : tk ? `<span class="sari">${ikon('dunya')}</span>` : kl ? ikon('kilit') : ''}</span></button>`; }).join('')}</div></div>${detay(H.sehir)}</div>`;
}
function detay(k) {
  const h = HATLAR[k], a = S.hatlar[k], ucl = donusYapan(k), en = Math.max(...h.sezon);
  const uy = Object.keys(UCAKLAR).filter(t => ulasir(t, k) && !UCAKLAR[t].tur)[0], og = ozelGun(), oz = og && takvimTalep(k) > .1;
  const foto = `<div class="foto" style="${g(h.resim)}"><p class="fHava">${havaHap(k)}<small>sonra</small>${havaHap(k, S.havaS)}</p>${oz ? `<p class="fOzel">${og.ad}, +%${Math.round(takvimTalep(k) * 100)}</p>` : anlasmaTalep(k) > .005 ? `<p class="fOzel fAnl" aria-label="Anlaşmalardan gelen yolcu artışı">${ikon('el')}+%${Math.round(anlasmaTalep(k) * 100)}</p>` : ''}<div><span class="dar" style="font-size:2.1rem">${h.ad}</span><span class="k" style="color:#fff">${h.km.toLocaleString(YEREL())} km</span></div></div>`;
  if (!a) return `<section class="kart detay">${foto}<div class="ic"><div class="sat ara"><div><div class="k">Günlük yolcu</div><div class="dar" style="font-size:2.2rem">${Math.round(gunlukTalep(k)).toLocaleString(YEREL())}</div></div><div><div class="k">Ortalama bilet</div><div class="dar" style="font-size:2.2rem">${tl(h.fiyat)}</div></div><div><div class="k">Uçuş</div><div class="dar" style="font-size:2.2rem">${sureYaz(ucusSuresi(uy, k))}</div></div></div>
   <div><div class="sezon" role="img" aria-label="Aylara göre talep">${h.sezon.map((x, i) => `<i class="${i === ay() ? 's' : ''}" style="height:${100 * x / en}%"></i>`).join('')}</div><div class="sat ara k" style="margin-top:.3rem"><span>Ocak</span><span class="turuncu">Şimdi ${AYLAR[ay()]}</span><span>Aralık</span></div></div>
   <div class="k" style="font-size:1.3rem;line-height:1.7rem">En çok ${YOLCU[h.pay.indexOf(Math.max(...h.pay))].ad.toLocaleLowerCase('tr-TR')} yolcusu var, günde ${Math.round(gunlukYuk(k))} ton yük çıkar.${uy === 'serce' ? '' : ' En az ' + UCAKLAR[uy].ad + ' lazım.'}</div>
   ${tamKilit('hat', k) ? tamDug('margin-top:auto;min-height:5rem') : `<button class="dug ana" style="margin-top:auto;min-height:5rem" data-a="slotAl:${k}" ${seviye() < h.sv ? 'disabled' : ''}>${seviye() < h.sv ? h.sv + '. seviyede açılır' : 'Slotu al, ' + para(h.slot)}</button>`}</div></section>`;
  const p = a.fiyat, mn = Math.round(h.fiyat * .5 / 50) * 50, mx = Math.round(h.fiyat * 1.9 / 50) * 50;
  return `<section class="kart detay">${foto}<div class="ic kaydir" style="gap:.6rem"><div class="sat ara" style="align-items:flex-end"><label for="fiyat"><span style="font-weight:700">Bilet fiyatı</span><span class="k" style="display:block">Rakip ${tl(rakipFiyat(k))}</span></label><span class="dar" style="font-size:3rem">${C('fiyat')}</span></div>
   <input id="fiyat" type="range" min="${mn}" max="${mx}" step="50" value="${p}" data-i="fiyat" style="--d:${100 * (p - mn) / (mx - mn)}%">
   ${YOLCU.map((y, i) => `<div class="grup"><span>${y.ad}</span>${cubuk('razi:' + i, y.renk)}${C('razi:' + i)}</div>`).join('')}
   <div class="sat ara" style="margin-top:.2rem"><div><div class="k">${ucl.length && ucl.every(u => turu(u.tip) === 'kargo') ? 'Günlük yük' : 'Uçmak isteyen'}</div><div class="dar" style="font-size:1.9rem">${C(ucl.length && ucl.every(u => turu(u.tip) === 'kargo') ? 'tYuk' : 'tTalep')}</div></div><div><div class="k">Doluluk</div><div class="dar" style="font-size:1.9rem">${C('tDolu')}</div></div><div style="text-align:right"><div class="k">Günlük tahmin</div><div class="dar yesil" style="font-size:1.9rem">${C('tNet')}</div></div></div>
   <button class="dug ${ucl.length ? '' : 'ana'}" style="margin-top:auto;flex-shrink:0" data-a="panel:ata">${ikon('ucak')}${ucl.length ? ucl.length + ' uçak uçuyor, düzenle' : 'Bu hatta uçak ver'}</button></div></section>`;
}

// --- 3. Filo ve pazar ---
const teklifYaz = (x, o) => o === 'pesin' ? para(x) : o === 'kira' ? para(x) + ' gün' : '%' + x;
function ekranUcak() {
  const bas = `<div class="sat"><div class="bolme" style="width:26rem;background:var(--kart)"><button data-a="filoSekme:filo" class="${H.filoSekme === 'filo' ? 'sec' : ''}">Filom, ${S.filo.length}</button><button data-a="filoSekme:pazar" class="${H.filoSekme === 'pazar' ? 'sec' : ''}">Uçak pazarı</button></div><span class="bos"></span>${H.filoSekme === 'filo' && S.filo.length > 2 ? `<button class="dug" data-a="panel:toplu">${ikon('bakim')}Toplu işlem</button>` : ''}${H.filoSekme === 'pazar' ? `<div class="bolme" style="width:36rem;background:var(--kart)">${[['pesin', 'Peşin al'], ['kira', 'Kirala'], ['ortak', 'Gelir ortaklığı']].map(([k, a]) => `<button data-a="odeme:${k}" class="${H.odeme === k ? 'sec' : ''}">${a}</button>`).join('')}</div>` : ''}</div>`;
  if (H.filoSekme === 'filo') return `<div class="sut" style="gap:1rem">${bas}<div class="uclu filo kaydir" style="flex:1 1 0">${S.filo.map(u => `<article class="kart ukart"><div class="yer" style="${g('apron-' + vakit())}">${ucakImg(u.tip, u.renk, 1, vakit() !== 'day', u.desen)}<span class="hap ${ucuyorMu(u) ? '' : u.hat ? 'y' : 'r'}">${C('durum:' + u.id)}</span></div><div class="ic"><div class="sat ara"><h3>${UCAKLAR[u.tip].ad}</h3><span class="k">${u.kuyruk}</span></div><div class="sat ara k" style="gap:1rem"><span class="kes">${u.hat ? 'İstanbul, ' + HATLAR[u.yeniHat || u.hat].ad : 'Hat bekliyor'}</span><span>${u.odeme === 'pesin' ? 'Senin' : u.odeme === 'kira' ? 'Kira ' + para(u.oran) : 'Pay %' + u.oran}</span></div><div class="sat"><span class="k">Durum</span><span class="bos">${cubuk('kond:' + u.id, u.kond > 65 ? '#6BDCA8' : u.kond > 45 ? '#FFC24D' : '#FF9C94')}</span><span class="k">${C('kond:' + u.id)}</span></div><div class="sat" style="gap:.6rem"><button class="dug ${u.hat ? '' : 'ana'}" data-a="ucakAc:${u.id}">${u.hat ? 'Hat' : 'Hat ver'}</button><button class="dug" data-a="donatAc:${u.id}">Donat</button><button class="dug" data-a="bakim:${u.id}">Bakım</button></div></div></article>`).join('')}</div></div>`;
  const sv = seviye();
  const deger = (ad, v, s = '') => `<div ${s}><div class="k">${ad}</div><div class="dar" style="font-size:1.8rem">${v}</div></div>`;
  return `<div class="sut pazar" style="gap:1rem">${bas}<div class="vitrin serit">${Object.keys(UCAKLAR).map(k => { const t = UCAKLAR[k], tk = tamKilit('ucak', k), kl = !tk && sv < t.sv; return `<article class="kart ukart ${kl ? 'kilitli' : ''}"><div class="yer" style="${g('apron-day')};flex:1 1 0">${ucakImg(k, S.renk, 1, 0)}${t.tur ? `<span class="hap t">${t.tur === 'kargo' ? 'Kargo' : 'Özel jet'}</span>` : ''}</div><div class="ic"><div><h3>${t.ad}</h3><div class="k">${t.not}</div></div><div class="sat ara">${t.tur === 'kargo' ? deger('Yük', t.yuk + ' ton') : deger('Koltuk', t.vip || koltuk(k, { a: 0, b: 0 }).eko)}${deger('Menzil', t.menzil.toLocaleString(YEREL()) + ' km')}${deger(H.odeme === 'pesin' ? 'Peşin' : H.odeme === 'kira' ? 'Günlük kira' : 'Bilet gelirinden', H.odeme === 'ortak' ? '%' + t.ortak : para(t[H.odeme === 'pesin' ? 'p' : 'kira']), 'style="text-align:right"')}</div>${tk ? tamDug() : `<button class="dug ana" data-a="masa:${k}" ${kl ? 'disabled' : ''}>${kl ? ikon('kilit') + t.sv + '. seviyede açılır' : ikon('el') + 'Pazarlığa otur'}</button>`}</div></article>`; }).join('')}</div></div>`;
}

// --- 4. İhale ---
function ekranIhale() {
  const oz = H.ihaleSekme === 'ozel';
  return `<div class="sut" style="gap:1rem"><div class="sat ara"><div class="bolme" style="width:34rem;background:var(--kart)"><button data-a="ihaleSekme:slot" class="${oz ? '' : 'sec'}">İhaleler, ${S.lotlar.length}</button><button data-a="ihaleSekme:ozel" class="${oz ? 'sec' : ''}">Özel seferler, ${S.ozel.length}</button></div><div class="k" style="text-align:right">${oz ? 'Tek seferlik işler, normal seferden iyi öder.' : 'Masa kurulunca saat durur. İki günde bir yenilenir.'}</div></div><div class="uclu" style="flex:1 1 0;align-content:stretch">${oz ? ozelCiz() : S.lotlar.length ? S.lotlar.map((L, i) => `<article class="kart ukart"><div class="yer" style="${g(L.hat ? HATLAR[L.hat].resim : L.tur === 'is' ? 'istanbul' : 'apron-dusk')};flex:1 1 0">${L.tur === 'ikinci' ? ucakImg(L.tip || 'serce', S.renk, 1, 1) : ''}</div><div class="ic"><div><h3>${L.ad}</h3><div class="k" style="min-height:3rem">${L.not}</div></div><div class="sat ara"><span class="k">Açılış</span><span class="dar" style="font-size:2.2rem">${para(Math.round(L.deger * .45 / 100) * 100)}</span></div><button class="dug ana" data-a="ihaleGir:${i}">${ikon('ihale')}Masaya otur</button></div></article>`).join('') : '<div class="kart" style="grid-column:1/-1;display:flex;align-items:center;justify-content:center"><span class="k" style="font-size:1.5rem">Masada lot kalmadı. Yarın yenileri gelir.</span></div>'}</div></div>`;
}

// --- yan paneller ---
const panelBas = (t, a) => `<div class="sat" style="gap:1.2rem">${['personel', 'yakit', 'bakim', 'reklam', 'banka', 'lig'].includes(H.panel) ? `<span class="panelResim" style="background-image:url(gorsel/menu/${H.panel}.svg)"></span>` : ''}<div class="bos"><h2 class="dar" style="font-size:2.5rem">${t}</h2><div class="k" style="font-size:1.3rem">${a}</div></div><button class="kapa" data-a="kapat" aria-label="Kapat">${ikon('carpi')}</button></div>`;
const PANEL = {
  ...EK_PANEL, ...ANL_PANEL,
  hakkinda: () => panelBas('Hakkında', 'Gizlilik, destek ve lisanslar') + hakIc(),
  personel: () => panelBas('Personel', 'Mürettebat maaşları günlük ' + para(S.filo.reduce((a, u) => a + UCAKLAR[u.tip].maas, 0) * (1 - yat('akademi') * .08))) + `<div class="sut kaydir">${Object.keys(EKIP).map(k => `<div class="kart oge"><span class="simge yuzlu">${yuz(EKIP[k].yuz)}</span><div class="bos"><h3>${EKIP[k].kisi} <span class="k">${EKIP[k].ad}</span></h3><div class="k">${EKIP[k].is}</div></div><button class="dug ${S.ekip[k] ? 'ok' : 'ana'}" data-a="ekip:${k}">${S.ekip[k] ? 'Çalışıyor' : para(EKIP[k].maas) + ' gün'}</button></div>`).join('')}</div>`,
  yakit: () => { const en = Math.max(...S.yakitGecmis); return panelBas('Yakıt', S.sabit ? 'Fiyatın sabit, ' + S.sabit.gun + ' gün kaldı' : 'Fiyat her gece değişir') + `<div class="kart" style="padding:1.4rem;display:flex;flex-direction:column;gap:1.2rem;flex:1 1 0"><div class="sat ara"><div><div class="k">Bugünkü fiyat</div><div class="dar" style="font-size:3.4rem">%${Math.round(yakitFiyat() * 100)}</div></div><div class="k" style="text-align:right;max-width:18rem">%100 normal fiyat demek. Altındayken sabitlemek kazandırır.</div></div><div class="gunler" style="flex:1 1 0;height:auto">${S.yakitGecmis.map((x, i) => `<i class="${i === S.yakitGecmis.length - 1 ? 's' : ''}" style="height:${100 * (x - .55) / (en - .55)}%"></i>`).join('')}</div></div><button class="dug ana" style="min-height:5rem" data-a="sabitle" ${S.sabit ? 'disabled' : ''}>7 gün sabitle, ${para(sabitBedel())}</button>`; },
  bakim: () => panelBas('Bakım', 'Durumu düşen uçak arıza yapar, yolcu da kızar') + `<div class="sut kaydir">${[...S.filo].sort((a, b) => a.kond - b.kond).map(u => `<div class="kart oge"><img alt="" style="width:9rem" src="${ucakU(u, 1, 0)}"><div class="bos sut" style="gap:.5rem"><h3>${UCAKLAR[u.tip].ad}, ${u.kuyruk}</h3><div class="sat"><span class="bos">${cubuk('kond:' + u.id, u.kond > 65 ? '#6BDCA8' : u.kond > 45 ? '#FFC24D' : '#FF9C94')}</span><span class="k">${C('kond:' + u.id)}</span></div></div><button class="dug ${u.kond < 70 ? 'ana' : ''}" data-a="bakim:${u.id}" ${u.durum === 'bakim' || u.kond > 98 ? 'disabled' : ''}>${u.durum === 'bakim' ? 'Bakımda' : para(bakimBedeli(u))}</button></div>`).join('')}</div>`,
  reklam: () => panelBas('Reklam', S.reklam ? REKLAM[S.reklam.i].ad + ' yayında, ' + S.reklam.gun + ' gün kaldı' : 'Bütün hatlarda talebi artırır') + `<div class="sut kaydir">${REKLAM.map((r, i) => `<div class="kart oge"><span class="simge">${ikon('reklam')}</span><div class="bos"><h3>${r.ad}</h3><div class="k">${r.gun} gün boyunca talep %${Math.round(r.carpan * 100)} artar${r.iz ? ', itibar +' + r.iz : ''}</div></div><button class="dug ana" data-a="reklam:${i}" ${S.reklam ? 'disabled' : ''}>${para(r.p)}</button></div>`).join('')}</div>`,
  banka: () => { const bos = Math.max(0, krediSinir() - S.borc); return panelBas('Banka', 'Borcun her gün %0,6 faiz işler') + `<div class="kart sat ara" style="padding:1.4rem 1.6rem"><div><div class="k">Borcun</div><div class="dar" style="font-size:3rem">${para(S.borc)}</div></div><div><div class="k">Günlük faiz</div><div class="dar kirmizi" style="font-size:3rem">${para(-S.borc * AYAR.gunlukFaiz)}</div></div><div style="text-align:right"><div class="k">Çekebileceğin</div><div class="dar yesil" style="font-size:3rem">${para(bos)}</div></div></div><div class="k" style="font-size:1.3rem">Kredi çek</div><div class="hizli">${[1000, 5000, 20000].map(m => `<button class="dug ana" data-a="kredi:${m}" ${m > bos ? 'disabled' : ''}>${para(m)}</button>`).join('')}</div><div class="k" style="font-size:1.3rem">Borç öde</div><div class="hizli">${[1000, 5000, 1e12].map(m => `<button class="dug" data-a="ode:${m}" ${S.borc < 1 || S.para < 1 ? 'disabled' : ''}>${m > 1e11 ? 'Hepsini' : para(m)}</button>`).join('')}</div>`; },
  ata: () => panelBas(HATLAR[H.sehir].ad + ' uçakları', 'Havadaki uçak, inince yeni hattına geçer') + `<div class="sut kaydir">${S.filo.map(u => { const bu = (u.yeniHat !== undefined ? u.yeniHat : u.hat) === H.sehir, ul = ulasir(u.tip, H.sehir); return `<div class="kart oge"><img alt="" style="width:9rem" src="${ucakU(u, 1, 0)}"><div class="bos"><h3>${UCAKLAR[u.tip].ad}, ${u.kuyruk}</h3><div class="k">${!ul ? 'Menzili yetmiyor' : u.hat ? 'Şimdi ' + HATLAR[u.hat].ad + ' hattında' : 'Boşta bekliyor'}</div></div><button class="dug ${bu ? 'ok' : ul ? 'ana' : ''}" data-a="ata:${u.id}:${bu ? '' : H.sehir}" ${ul ? '' : 'disabled'}>${bu ? 'Uçuyor' : 'Buraya ver'}</button></div>`; }).join('')}<button class="dug" data-a="pazaraGit">${ikon('arti')}Yeni uçak al</button></div>`,
  ucak: () => { const u = uc(H.ucakId); return panelBas(UCAKLAR[u.tip].ad + ', ' + u.kuyruk, durumYaz(u) + (u.sonra ? '. Sırada: ' + OZEL[u.sonra.t].ad : '')) + `<div class="k" style="font-size:1.3rem">Hangi hatta uçsun?</div><div class="sut kaydir" style="flex:1 1 0">${Object.keys(S.hatlar).map(k => { const bu = (u.yeniHat !== undefined ? u.yeniHat : u.hat) === k, ul = ulasir(u.tip, k); return `<div class="kart oge" style="padding:.7rem 1rem"><span style="width:7rem;height:4.4rem;border-radius:.8rem;background-size:cover;background-position:50%;${g(HATLAR[k].resim)}"></span><div class="bos"><h3>${HATLAR[k].ad}</h3><div class="k">${ul ? HATLAR[k].km.toLocaleString(YEREL()) + ' km, ' + donusYapan(k).length + ' uçak uçuyor' : 'Menzili yetmiyor'}</div></div><button class="dug ${bu ? 'ok' : ul ? 'ana' : ''}" data-a="ata:${u.id}:${k}" ${ul && !bu ? '' : 'disabled'}>${bu ? 'Bu hatta' : 'Seç'}</button></div>`; }).join('')}<button class="dug" data-a="git:harita">${ikon('arti')}Yeni hat aç</button></div><div class="sat"><button class="dug bos" data-a="donatAc:${u.id}">${ikon('firca')}Donat</button><button class="dug bos" data-a="birakSor:${u.id}">${u.odeme === 'pesin' ? 'Sat, ' + para(ucakDegeri(u)) : 'İade et'}</button></div>`; },
  toplu: () => { const y = yorgunlar(), b = bostakiler(), sirada = S.filo.filter(u => u.bakimSira).length;
    return panelBas('Toplu işlem', S.filo.length + ' uçağın için tek dokunuşta') + `<div class="sut kaydir"><div class="kart oge"><span class="simge">${ikon('bakim')}</span><div class="bos"><h3>Yorgunları bakıma al</h3><div class="k">${y.length ? 'Durumu %70 altında ' + y.length + ' uçak var, tutarı ' + para(y.reduce((a, u) => a + bakimBedeli(u), 0)) : sirada ? sirada + ' uçak inince bakıma girecek' : 'Bütün uçakların iyi durumda'}</div></div><button class="dug ${y.length ? 'ana' : ''}" data-a="topluBakim" ${y.length ? '' : 'disabled'}>Bakıma al</button></div><div class="kart oge"><span class="simge">${ikon('harita')}</span><div class="bos"><h3>Boştakileri dağıt</h3><div class="k">${b.length ? b.length + ' uçak hat bekliyor. En çok kazandıracağı hatta gider.' : 'Boşta uçağın yok'}</div></div><button class="dug ${b.length ? 'ana' : ''}" data-a="topluDagit" ${b.length ? '' : 'disabled'}>Dağıt</button></div></div>`; },
  birak: () => { const u = uc(H.ucakId); return panelBas('Emin misin?', UCAKLAR[u.tip].ad + ', ' + u.kuyruk) + `<p style="font-size:1.5rem;line-height:2.1rem">${u.odeme === 'pesin' ? 'Uçağı satarsan kasana ' + para(ucakDegeri(u)) + ' girer. Geri almak istersen sıfırını almak zorunda kalırsın.' : 'Uçağı iade edersen kira ve gelir payı da biter.'}</p><div class="sat" style="margin-top:auto"><button class="dug bos" data-a="ucakAc:${u.id}">Vazgeç</button><button class="dug ana bos" data-a="birak:${u.id}">${u.odeme === 'pesin' ? 'Sat' : 'İade et'}</button></div>`; },
  ayar: () => panelBas('Ayarlar', 'Oyun her gün sonunda kendiliğinden kaydedilir') + `<div class="sut kaydir">${S.lig ? ligAyar() : ''}<div class="kart oge"><span class="simge">${ikon(S.ses ? 'ses' : 'sessiz')}</span><div class="bos"><h3>Ses</h3></div><button class="dug" data-a="ses">${S.ses ? acik() : 'Kapalı'}</button></div><div class="kart oge"><span class="simge">${ikon('dil')}</span><div class="bos"><h3>Dil</h3></div><button class="dug" data-a="dil">${DIL === 'en' ? 'Türkçe' : 'English'}</button></div>${tamEkranVar() ? `<div class="kart oge"><span class="simge">${ikon('tam')}</span><div class="bos"><h3>Tam ekran</h3></div><button class="dug" data-a="tamEkran">Aç, kapat</button></div>` : ''}${YERLI && YERLI.titresim ? `<div class="kart oge"><span class="simge">${ikon('titresim')}</span><div class="bos"><h3>Titreşim</h3></div><button class="dug" data-a="titresimAyar">${S.titresim === false ? 'Kapalı' : 'Açık'}</button></div>` : ''}${S.lig ? '' : tamAyar()}${YERLI && !S.lig ? `<div class="kart oge"><span class="simge">${ikon('kupa')}</span><div class="bos"><h3>Game Center</h3><div class="k">Rozetlerin orada da görünür</div></div><button class="dug" data-a="gameCenter">Aç</button></div>` : ''}<div class="kart oge"><span class="simge">${ikon('gazete')}</span><div class="bos"><h3>Sabah gazetesi</h3></div><button class="dug" data-a="gazeteAyar">${S.gazeteAc ? 'Her sabah' : 'Kapalı'}</button></div>${S.lig ? '' : `<div class="kart oge"><span class="simge">${ikon('cik')}</span><div class="bos"><h3>Ana menü</h3><div class="k">Oyun kaydedilir</div></div><button class="dug" data-a="anaMenu">Çık</button></div><div class="kart oge"><span class="simge">${ikon('soru')}</span><div class="bos"><h3>Hakkında</h3><div class="k">Gizlilik, destek, lisanslar</div></div><button class="dug" data-a="hakkinda">Aç</button></div>`}${S.lig ? '' : `<div class="kart oge"><span class="simge">${ikon('don')}</span><div class="bos"><h3>Baştan başla</h3><div class="k">Şirketin ve bütün kaydın silinir</div></div><button class="dug" data-a="panel:sifirla">Sil</button></div>`}</div>`,
  sifirla: () => S.lig ? ligBirakPanel() : panelBas('Baştan başla', 'Bunun geri dönüşü yok') + `<p style="font-size:1.5rem;line-height:2.1rem">${kac(S.ad)} Hava, ${S.filo.length} uçak ve ${S.gun} günlük emeğin silinecek.</p><div class="sat" style="margin-top:auto"><button class="dug bos" data-a="panel:ayar">Vazgeç</button><button class="dug ana bos" data-a="sil">Sil ve baştan başla</button></div>`,
};

// --- tam ekran katmanlar ---
function masaCiz() {
  const P = H.P, t = UCAKLAR[P.tip], mx = P.ilk, d = 100 * (P.teklif - P.alt) / (mx - P.alt), son = P.bitti;
  return `<div class="pencere"><div class="masa"><button class="kapa" data-a="masaKalk" aria-label="Masadan kalk">${ikon('sol')}</button><div class="sabir">Sabrı${[0, 1, 2].map(i => `<i class="${i < P.sabir ? 'v' : ''}"></i>`).join('')}</div></div>
  <div class="yan"><div><h2 class="dar" style="font-size:2.6rem">Sevda Hanım</h2><div class="k" style="font-size:1.35rem">Ardıç Leasing, filo müdürü</div></div><div class="balon">${P.soz}</div>
  <div class="kart sat ara" style="padding:.9rem 1.4rem"><img alt="" style="width:11rem" src="${ucakResim(P.tip, S.renk, 1, 0, S.ad, S.desen)}"><div class="bos"><div class="k">Masadaki uçak</div><div style="font-weight:700;font-size:1.6rem">${t.ad}</div></div><div style="text-align:right"><div class="k">${P.anlasma ? 'Anlaştığınız' : 'Onun istediği'}</div><div class="dar turuncu" style="font-size:2.4rem">${teklifYaz(P.anlasma || P.istek, P.odeme)}</div></div></div>
  ${son ? '' : `<div class="kart" style="padding:.9rem 1.4rem .4rem"><div class="sat ara"><label for="teklif" style="font-weight:700;font-size:1.5rem">Senin teklifin</label><span class="dar" style="font-size:3.2rem">${C('teklif')}</span></div><input id="teklif" type="range" min="${P.alt}" max="${mx}" step="${P.odeme === 'pesin' ? 100 : P.odeme === 'kira' ? 5 : 1}" value="${P.teklif}" data-i="teklif" style="--d:${d}%"></div>`}
  <div class="sat" style="margin-top:auto">${son ? `<button class="dug ${P.anlasma ? 'ok' : 'ana'} bos" style="min-height:5rem" data-a="masaBitti">${P.anlasma ? 'İmzala ve hat ver' : 'Çık'}</button>` : `<button class="dug" style="min-height:5rem;width:12rem" data-a="masaKalk">Kalk</button><button class="dug ana bos" style="min-height:5rem" data-a="teklifVer">Teklif ver</button>`}</div></div></div>`;
}
function donatCiz() {
  const { u, d, renk, desen } = H.D, c = koltuk(u.tip, d), t = UCAKLAR[u.tip], b = donatBedeli(u, d, renk, desen), yari = { 4: [2, 2], 6: [3, 3], 8: [3, 2, 3], 10: [3, 4, 3] }[t.yan], mem = memnuniyet({ ...u, duzen: d }), boya = t.tur || H.D.sekme === 'boya';
  const kol = (n, s, f) => `<div class="${s}" style="flex:${f} 1 0">${n.map((x, i) => '<i></i>'.repeat(x) + (i < n.length - 1 ? '<i class="kor"></i>' : '')).join('')}</div>`;
  const bz = { 4: [1, 2], 6: [2, 2], 8: [2, 2, 2], 10: [2, 4, 2] }[t.yan], mxb = t.bmax;
  const plan = t.tur ? `<div class="ambar">${t.tur === 'kargo' ? '<b></b>'.repeat(10) : `${ikon('yildiz')}<span>Deri koltuk, çalışma masası ve kendi mutfağı. Düzeni sabittir.</span>`}</div>` : `<div class="kabin" role="img" aria-label="Üstten koltuk planı">${kol(yari, '', 1).repeat(c.ekoSira)}${kol(bz, 'b', 1.5).repeat(d.b)}</div>`;
  const sag = boya ? `<div class="k" style="font-size:1.35rem">Renk, ${RENKLER[renk][2]}</div><div class="renkIzgara">${RENKLER.map((r, i) => `<button data-a="dRenk:${i}" class="${renk === i ? 'sec' : ''}" aria-label="${r[2]}" aria-pressed="${renk === i}"><i style="background:${r[0]}"></i></button>`).join('')}</div><div class="k" style="font-size:1.35rem">Desen, ${DESENLER[desen].ad}</div><div class="desenIzgara">${DESENLER.map((x, i) => { const kl = x.kilit && !x.kilit.some(k => S.tanis[k]) && u.desen !== i; return `<button data-a="dDesen:${i}" class="${desen === i ? 'sec' : ''} ${kl ? 'kl' : ''}" aria-label="${x.ad}${kl ? ', kilitli' : ''}" aria-pressed="${desen === i}">${desenSimge(i, RENKLER[renk][0], RENKLER[renk][1])}${kl ? `<em>${ikon('kilit')}</em>` : ''}</button>`; }).join('')}</div>`
    : `<div class="k" style="font-size:1.35rem">Koltuk aralığı</div><div class="bolme">${ARALIK.map((a, i) => `<button data-a="dA:${i}" class="${d.a === i ? 'sec' : ''}">${a}</button>`).join('')}</div>
  <div class="sat ara"><div><div style="font-weight:700">Business sırası</div><div class="k">Bileti 2,2 kat, iş insanları alır</div></div><div class="sayac"><button data-a="dB:-1" aria-label="Azalt">${ikon('eksi')}</button><span class="dar">${d.b}</span><button data-a="dB:1" aria-label="Artır" data-m="${mxb}">${ikon('arti')}</button></div></div>
  <div class="k" style="font-size:1.35rem">İkram</div><div class="bolme">${IKRAM.map((a, i) => `<button data-a="dI:${i}" class="${d.i === i ? 'sec' : ''}">${a[0]}</button>`).join('')}</div>`;
  return `<div class="pencere"><div class="yan" style="flex:1.05 1 0;padding-right:.4rem"><div class="sat"><button class="kapa" data-a="kapat" aria-label="Geri">${ikon('sol')}</button><div class="bos"><h2 class="dar" style="font-size:2.5rem">Uçağını donat</h2><div class="k" style="font-size:1.3rem">${t.ad}, ${u.kuyruk}</div></div><div style="text-align:right"><div class="dar" style="font-size:2.6rem">${t.tur === 'kargo' ? c.yuk + ' ton' : (c.vip || c.eko + c.biz) + ' koltuk'}</div><div class="k">${t.tur === 'kargo' ? 'Yük uçağı' : t.tur ? 'Özel jet' : c.biz ? c.biz + ' business' : 'Hepsi ekonomi'}</div></div></div>
  <div class="hangar">${ucakImg(u.tip, renk, 1, 0, desen)}</div>${plan}</div>
  <div class="yan" style="flex:.95 1 0;gap:.8rem">${t.tur ? '' : `<div class="bolme donatSekme"><button data-a="dSekme:kabin" class="${boya ? '' : 'sec'}">${ikon('koltuk')}Kabin</button><button data-a="dSekme:boya" class="${boya ? 'sec' : ''}">${ikon('firca')}Boya</button></div>`}${sag}
  ${boya ? '' : `<div class="kart sat ara" style="padding:.6rem 1.4rem;margin-top:auto"><div><div class="k">Memnuniyet</div><div class="dar ${mem >= 70 ? 'yesil' : mem < 55 ? 'kirmizi' : ''}" style="font-size:2.1rem">%${mem}</div></div><div><div class="k">Yolcu başı ikram</div><div class="dar" style="font-size:2.1rem">${tl(ikramBedeli(d.i) * 1000)}</div></div><div style="text-align:right"><div class="k">Hangar süresi</div><div class="dar" style="font-size:2.1rem">3 saat</div></div></div>`}
  <button class="dug ana" style="min-height:4.8rem;margin-top:${boya ? 'auto' : 0}" data-a="donatOnay" ${b ? '' : 'disabled'}>${b ? 'Hangara gönder, ' + para(b) : 'Bir şey değiştir'}</button></div></div>`;
}
function ihaleCiz() {
  const A = H.A, L = A.L, ad = adimlar(L), kisi = [...A.r.map(r => [r.ad, r.v, r.renk, A.lider === r]), [S.ad + ' Hava', A.ben, RENKLER[S.renk][0], A.lider === 'ben', 1]].sort((a, b) => b[1] - a[1]), li = A.lider === 'ben';
  return `<div class="pencere"><div class="yan" style="flex:1.1 1 0"><div class="kart" style="overflow:hidden;flex:1 1 0;display:flex;flex-direction:column"><div style="flex:1 1 0;background-size:cover;background-position:50% 60%;${g(L.hat ? HATLAR[L.hat].resim : L.tur === 'is' ? 'istanbul' : 'apron-dusk')}"></div><div class="sat ara" style="padding:1.1rem 1.5rem"><div class="bos"><div style="font-weight:700;font-size:1.8rem;line-height:2.2rem">${L.ad}</div><div class="k" style="font-size:1.3rem">${L.not}</div></div><div class="dar sure ${A.sure <= 8 ? 'az' : ''}">00:${String(Math.max(0, A.sure)).padStart(2, '0')}</div></div><div class="sat ara" style="padding:0 1.5rem 1.1rem;align-items:flex-end"><div><div class="k">En yüksek teklif</div><div class="dar" style="font-size:4.4rem">${para(A.ust)}</div></div><div style="text-align:right"><div class="k">Lider</div><div style="font-weight:700;font-size:1.7rem" class="${li ? 'yesil' : ''}">${li ? 'Sensin' : A.lider ? A.lider.ad : 'Yok'}</div></div></div></div>
  ${A.bitti ? `<button class="dug ${A.kazandi ? 'ok' : 'ana'}" style="min-height:6rem" data-a="ihaleCik">${A.kazandi ? 'Lotu al' : 'Masadan kalk'}</button>` : `<div class="hizli">${ad.map((x, i) => `<button class="dug ${i === 1 ? 'ana' : ''} dar" style="min-height:6rem;font-size:2.2rem" data-a="artir:${x}" ${li || A.ust + x > S.para ? 'disabled' : ''}>+${para(x).slice(1)}</button>`).join('')}</div>`}</div>
  <div class="yan" style="flex:.9 1 0;padding-left:0"><div class="balon" style="min-height:5.4rem">${A.soz}</div><div class="kart" style="padding:.4rem 1.4rem;flex:1 1 0">${kisi.map((k, i) => `<div class="kisi" ${i ? '' : 'style="border:0"'}><b style="background:${k[2]}">${kac(k[0][0])}</b><span class="bos kes" style="font-weight:700;font-size:1.5rem;${k[4] ? 'color:#FF9A52' : ''}">${kac(k[0])}</span><span class="dar ${k[3] ? 'yesil' : k[1] ? '' : 'soluk'}" style="font-size:2rem">${k[1] ? para(k[1]) : 'Bekliyor'}</span></div>`).join('')}</div><div class="sat ara"><span class="k" style="font-size:1.3rem">Kasan ${para(S.para)}</span>${A.bitti ? '' : `<button class="dug" data-a="ihaleCik">Masadan kalk</button>`}</div></div></div>`;
}
let girisRenk = 0, girisDesen = 0;
const GECIT = [['leylek', 4, 2, 'Zirve', 9, 13, 34, 0], ['serce', 0, 4, 'Keklik', 20, 7, 46, 21], ['ebabil', 6, 6, 'Lodos', 5, 6, 27, 9]];
const sahneArka = ic => `<div class="giris"><i class="yildizTozu"></i><img alt="" class="bulut" src="gorsel/bulut.svg" style="top:8%;width:24%;opacity:.4;${devam(90)}"><img alt="" class="bulut" src="gorsel/bulut.svg" style="top:26%;width:14%;opacity:.3;animation-duration:64s;${devam(64, 30)}">${GECIT.map(([t, r, ds, ad, ust, en, sure, kay]) => `<img alt="" class="gecen" style="top:${ust}%;width:${en}%;animation-duration:${sure}s;${devam(sure, kay)}" src="${ucakResim(t, r, 0, 1, ad, ds)}">`).join('')}${ic}</div>`;
const tamEkranVar = () => !uygulamaMi() && !!document.documentElement.requestFullscreen;
const sagUst = ek => `<div class="sagUst">${ek || ''}<button class="kapa dilDug" data-a="dil" aria-label="${DIL === 'en' ? 'Türkçe' : 'English'}">${DIL === 'en' ? 'TR' : 'EN'}</button><button class="kapa" data-a="menuSes" aria-label="${H.sesKapali ? 'Sesi aç' : 'Sesi kapat'}">${ikon(H.sesKapali ? 'sessiz' : 'ses')}</button>${!tamEkranVar() ? '' : `<button class="kapa" data-a="tamEkran" aria-label="Tam ekran">${ikon('tam')}</button>`}</div>`;
const baslikLogo = r => `<div class="isim">${LOGO(RENKLER[r][0])}<div><h1 class="dar">Poyraz Hava</h1><p>Havalimanı Simülatörü</p></div></div>`;
function anaMenu() {
  H.menu = 'ana'; H.gazete = H.tam = false; H.kutla = []; $('#sahne').hidden = true; if (S) { girisRenk = S.renk; girisDesen = S.desen; }
  const en = S && S.filo.slice().sort((a, b) => UCAKLAR[b.tip].p - UCAKLAR[a.tip].p)[0];
  koy($('#katman'), sahneArka(`<img class="ucak" alt="" src="${en ? ucakU(en, 1, 1) : ucakResim('kirlangic', girisRenk, 1, 1, 'Poyraz', girisDesen)}">
  <div class="menuSol">${baslikLogo(girisRenk)}
  ${S ? `<button class="dug ana dev" data-a="devam">${ikon('oynat')}<span><b>Devam et</b><small>${kac(S.ad)} Hava, ${S.gun}. gün, ${S.filo.length} uçak, ${para(S.para)}</small></span></button>${ligMenuDug()}` : `<button class="dug ana dev" data-a="yeniForm">${ikon('kalkis')}<span><b>Oyuna başla</b><small>Şirketini kur, ilk uçağını uçur</small></span></button>`}
  <div class="sat ikiDug ${S ? 'uc' : ''}">${S ? '<button class="dug bos" data-a="yeniForm">Yeni şirket</button>' : ''}<button class="dug bos" data-a="nasil">${S ? '' : ikon('soru')}Nasıl oynanır?</button><button class="dug" data-a="hakkinda">Hakkında</button></div>${yapistirDug()}</div>${sagUst(tamMenuDug() + kurDug())}`));
}
function girisCiz() {
  H.menu = 'yeni'; $('#sahne').hidden = true; const ad = kac(($('#ad') || {}).value || 'Poyraz');
  koy($('#katman'), sahneArka(`<img class="ucak" alt="" src="${ucakResim('serce', girisRenk, 1, 1, ($('#ad') || {}).value || 'Poyraz', girisDesen)}" style="width:44%"><form class="menuSol kutulu genis"><div class="sat"><button type="button" class="kapa" data-a="anaMenu" aria-label="Geri">${ikon('sol')}</button><h1 class="dar" style="font-size:2.8rem">Şirketini kur</h1></div>
  <p class="k" style="font-size:1.35rem;line-height:1.8rem">${S ? 'Kayıtlı şirketin silinir ve ' : 'Bir pervaneli uçak, Ankara hattı ve '}${S ? para(AYAR.baslangicPara) + ' ile baştan başlarsın.' : para(AYAR.baslangicPara) + ' sermayeyle başlıyorsun.'}</p>
  <label class="k" style="font-size:1.3rem" for="ad">Şirketinin adı</label><input id="ad" type="text" maxlength="12" autocomplete="off" spellcheck="false" value="${ad}"><span class="k" style="font-size:1.3rem">Uçaklarının rengi ve deseni</span><div class="renkler">${RENKLER.map((r, i) => `<button type="button" data-a="gRenk:${i}" class="${girisRenk === i ? 'sec' : ''}" aria-label="${r[2]}" aria-pressed="${girisRenk === i}"><i style="background:${r[0]}"></i></button>`).join('')}</div><div class="desenIzgara tek">${DESENLER.filter(x => !x.kilit).map((x, i) => `<button type="button" data-a="gDesen:${i}" class="${girisDesen === i ? 'sec' : ''}" aria-label="${x.ad}" aria-pressed="${girisDesen === i}">${desenSimge(i, RENKLER[girisRenk][0], RENKLER[girisRenk][1])}</button>`).join('')}</div><button type="submit" class="dug ana" style="min-height:5rem">${ikon('kalkis')}İlk uçuşu başlat</button></form>${sagUst()}`));
}
function nasilCiz() {
  H.menu = 'nasil';
  koy($('#katman'), sahneArka(`<div class="nasil"><div class="sat"><button class="kapa" data-a="anaMenu" aria-label="Geri">${ikon('sol')}</button><h1 class="dar" style="font-size:3rem">Nasıl oynanır?</h1></div><div class="adimlar">${[['hatlar', 'Hat aç', 'Haritadan şehir seç, kalkış hakkını al. Talep mevsime, havaya ve özel günlere göre değişir.'], ['filo', 'Uçak getir', 'Peşin al, kirala ya da gelirini paylaş. Pazarlık etmeden imzalama. Kargo uçağı ve özel jet de var.'], ['banka', 'Fiyatı ayarla', 'Ucuz bilet uçağı doldurur, pahalı bilet iş insanını seçer. Yolcu yorumları sana yol gösterir.'], ['bakim', 'Bakımı unutma', 'Yorulan uçak arıza yapar, yolcu da itibarın da gider. Fırtına uçağı daha çok yorar.'], ['ihale', 'Özel sefere çık', 'İhale ekranında takımlar, düğünler ve yıldızlar seni bekler. Süresi dolmadan uçak gönder.'], ['anlasma', 'Anlaş ve büyü', 'Takımlara sponsor ol, kupa kaldır. Merkezini büyüt, müzeni kur, rakiplerini satın al.']].map(([r, b, m]) => `<div class="kart"><span class="ares">${cizimImg(r)}</span><div><h3>${b}</h3><p class="k">${m}</p></div></div>`).join('')}</div></div>`));
}
const iflasCiz = () => S.lig ? `<div class="panel" style="margin:auto;height:auto;border:0;border-radius:2rem;padding:2.4rem"><h2 class="dar" style="font-size:3rem">Yarış erken bitti</h2><p style="font-size:1.6rem;line-height:2.3rem">Kasa bitti, banka da kredi vermiyor. Bu yarıştan puan çıkmadı ama hafta bitmeden yeniden deneyebilirsin.</p><button class="dug ana" style="min-height:5.2rem" data-a="sil">Lige dön</button></div>` : `<div class="panel" style="margin:auto;height:auto;border:0;border-radius:2rem;padding:2.4rem"><h2 class="dar" style="font-size:3rem">Kasa bitti, patron</h2><p style="font-size:1.6rem;line-height:2.3rem">Banka kredi vermiyor ve üç gündür ekside kaldın. ${S.gun} gün dayandın, ${Math.round(S.sayac.yolcu).toLocaleString(YEREL())} yolcu taşıdın.</p><button class="dug ana" style="min-height:5.2rem" data-a="sil">Yeniden başla</button></div>`;

// --- çizim döngüsü ---
const EKRAN = { ev: ekranEv, harita: ekranHarita, ucak: ekranUcak, ihale: ekranIhale, anlasma: ekranAnlasma, holding: ekranHolding };
const imza = () => [H.ekran, tamMi(), S.lig && S.lig.k + ligTahmin(), H.bolge, H.sehir, H.filoSekme, H.odeme, S.gun, S.hiz, seviye(), S.hedef, S.olaylar.map(o => o.k), S.lotlar.length, S.ozel.map(o => o.t + o.k), S.rakip.map(r => r.alindi), Object.values(S.hava).join(''), vakit() === 'night', S.filo.map(u => u.id + u.durum + u.hat + u.yeniHat + u.yon + (u.kalan > 0) + u.renk + u.desen), Object.keys(S.hatlar), H.ekran === 'ev' || H.ekran === 'ucak' ? vakit() : '', H.ekran === 'ev' && H.pistte ? H.pistte.t0 : '', H.ihaleSekme, H.ekran === 'holding' || H.ekran === 'anlasma' ? JSON.stringify(S.yatirim) + Math.floor(S.para / 500) : '', anlasmaImza()].join('|');
let sonImza = '', surukle = false;
function ciz(zorla) {
  if (!S || $('#sahne').hidden) return;
  const im = imza();
  if ((zorla || im !== sonImza) && !surukle) {
    sonImza = im;
    const kay = [...document.querySelectorAll('#icerik .kaydir, #icerik .serit')].map(e => [e.scrollTop, e.scrollLeft]), once = $('#icerik').dataset.e;
    kabuk(); if (once === H.ekran) yaz($('#icerik'), EKRAN[H.ekran]()); else koy($('#icerik'), EKRAN[H.ekran]()); $('#icerik').dataset.e = H.ekran;
    if (once === H.ekran) document.querySelectorAll('#icerik .kaydir, #icerik .serit').forEach((e, i) => { if (kay[i]) { e.scrollTop = kay[i][0]; e.scrollLeft = kay[i][1]; } });
  }
  canliGuncelle();
}
function katmanCiz() {
  const k = $('#katman'), kay = k.querySelector('.kaydir'), y = kay ? kay.scrollTop : 0;
  const tur = H.iflas ? '' : H.A ? 'ihale' : H.kutla.length || H.gazete ? '' : H.tam ? 'tam' : H.P ? 'masa' : H.D ? 'donat' : H.panel ? 'panel:' + H.panel : '';
  const html = H.iflas ? iflasCiz() : H.A ? ihaleCiz() : H.kutla.length ? kutlaCiz() : H.gazete ? gazeteCiz() : H.tam ? tamCiz() : H.P ? masaCiz() : H.D ? donatCiz() : H.panel ? `<section class="panel">${PANEL[H.panel]()}</section>` : '';
  if (tur && k.dataset.tur === tur && k.firstChild) yaz(k, html); else koy(k, html);
  k.dataset.tur = tur;
  const n = k.querySelector('.kaydir'); if (n) n.scrollTop = y;
  if (H.panelEski === H.panel && H.panel) { const p = k.querySelector('.panel'); if (p) p.style.animation = 'none'; }
  H.panelEski = H.panel;
}
const kapat = () => { H.panel = H.D = H.P = H.A = null; H.tam = false; katmanCiz(); ciz(true); };
const sonuc = (hata, iyi) => { if (hata) { titre('kotu'); bildir(hata, 'kotu'); bip([[220, 0, .15]], 'square'); } else if (iyi) { bildir(iyi, 'iyi'); bip([[660, 0, .1], [880, .09, .16]]); } if (S) kaydet(); katmanCiz(); ciz(true); return !hata; };

// --- dokunuşlar ---
const EYLEM = {
  ...EK_EYLEM, ...ANL_EYLEM, ...UYG_EYLEM, ...HAK_EYLEM, ...TAM_EYLEM, ...LIG_EYLEM,
  git: e => { H.panel = null; if (e === 'lig') { H.panel = 'lig'; e = 'ev'; } if (e === 'ozel') { e = 'ihale'; H.ihaleSekme = 'ozel'; } if (ANL_GIT[e]) { H[ANL_GIT[e][1]] = e; e = ANL_GIT[e][0]; } H.ekran = e; katmanCiz(); ciz(true); }, hiz: h => { S.hiz = +h; ciz(true); }, panel: p => { H.panel = p; katmanCiz(); }, kapat,
  bolge: b => { H.bolge = b; if (bolgesi(H.sehir) !== b) H.sehir = Object.keys(S.hatlar).find(k => bolgesi(k) === b) || { tr: 'ESB', yd: 'GYD', uzak: 'JFK' }[b]; ciz(true); }, sehir: k => { H.sehir = k; H.bolge = bolgesi(k); ciz(true); },
  slotAl: k => { if (sonuc(hatAc(k), HATLAR[k].ad + ' hattı senin. Şimdi bir uçak ver.')) { H.panel = 'ata'; katmanCiz(); } },
  ata: (id, k) => sonuc(hatAta(uc(id), k || null), k ? HATLAR[k].ad + ' seferleri başlıyor.' : 'Uçak boşa çıktı.'),
  pazaraGit: () => { H.panel = null; H.ekran = 'ucak'; H.filoSekme = 'pazar'; katmanCiz(); ciz(true); },
  filoSekme: s => { H.filoSekme = s; ciz(true); }, odeme: o => { H.odeme = o; ciz(true); }, ucakAc: id => { H.ucakId = +id; H.panel = 'ucak'; katmanCiz(); },
  birakSor: id => { H.ucakId = +id; H.panel = 'birak'; katmanCiz(); }, birak: id => { const h = ucakBirak(uc(id)); if (!h) H.panel = null; else H.panel = 'ucak'; sonuc(h, 'Uçak filodan çıktı.'); },
  bakim: id => sonuc(bakimaAl(uc(id)), 'Uçak bakıma girdi, 4 saat sürecek.'),
  topluBakim: () => { const { giren, sirada, hata } = topluBakim(); sonuc(giren || sirada ? null : hata, giren && sirada ? giren + ' uçak bakıma girdi, ' + sirada + ' uçak inince girecek.' : giren ? giren + ' uçak bakıma girdi.' : sirada + ' uçak inince bakıma girecek.'); },
  topluDagit: () => { const b = bostakiler().length, n = topluDagit(); sonuc(n ? null : 'Kazançlı hat kalmadı. Yeni bir hat aç ya da fiyatları düzelt.', n < b ? n + ' uçak dağıtıldı, ' + (b - n) + ' uçak için kazançlı hat kalmadı.' : n + ' uçak hatlara dağıtıldı.'); },
  dil: () => dilSec(DIL === 'en' ? 'tr' : 'en'),
  masa: t => { if (tamKilit('ucak', t)) return TAM_EYLEM.tam(); if (S.kusgun[t] === S.gun) return bildir('Sevda Hanım bugün bu uçağı konuşmuyor. Yarın dene.', 'kotu'); H.P = pazarlikAc(t, H.odeme); katmanCiz(); },
  teklifVer: () => { teklifVer(H.P); bip(H.P.anlasma ? [[523, 0, .12], [659, .1, .12], [784, .2, .25]] : [[330, 0, .12]]); katmanCiz(); },
  masaKalk: () => { H.P = null; katmanCiz(); ciz(true); }, masaBitti: () => { const u = H.P.anlasma && S.filo[S.filo.length - 1]; H.P = null; if (u) { H.filoSekme = 'filo'; H.ucakId = u.id; H.panel = 'ucak'; } kaydet(); katmanCiz(); ciz(true); },
  donatAc: id => { const u = uc(id); H.panel = null; H.D = { u, d: { ...u.duzen }, renk: u.renk, desen: u.desen, sekme: 'kabin' }; katmanCiz(); }, dSekme: s => { H.D.sekme = s; katmanCiz(); }, dDesen: i => { const x = DESENLER[i]; if (x.kilit && !x.kilit.some(k => S.tanis[k]) && H.D.u.desen !== +i) return bildir(x.ad + ' deseni ' + x.kilit.map(k => SPONSOR[k].ad).join(' ya da ') + ' ile anlaşınca açılır.'); H.D.desen = +i; katmanCiz(); },
  dRenk: i => { H.D.renk = +i; katmanCiz(); }, dA: i => { H.D.d.a = +i; katmanCiz(); }, dI: i => { H.D.d.i = +i; katmanCiz(); }, dB: x => { H.D.d.b = sinirla(H.D.d.b + +x, 0, UCAKLAR[H.D.u.tip].bmax); katmanCiz(); },
  donatOnay: () => { const h = donat(H.D.u, H.D.d, H.D.renk, H.D.desen); if (!h) H.D = null; sonuc(h, 'Uçak hangara girdi, 3 saat sonra hazır.'); },
  ihaleGir: i => { H.A = ihaleAc(+i); katmanCiz(); }, artir: x => { ihaleTeklif(H.A, +x); bip([[700, 0, .08]]); katmanCiz(); }, ihaleCik: () => { const A = H.A; if (A.lider === 'ben' && !A.bitti) return bildir('En üst teklif senin, artık kalkamazsın.', 'kotu'); H.A = null; if (A.kazandi) bildir(A.L.ad + ' senin oldu.', 'iyi'); kaydet(); katmanCiz(); ciz(true); },
  yatirim: k => sonuc(yatirimYap(k), YATIRIM[k].ad + ' büyüdü.'), ekip: k => { S.ekip[k] = !S.ekip[k]; sonuc(null, S.ekip[k] ? EKIP[k].kisi + ' işe başladı.' : EKIP[k].kisi + ' ayrıldı.'); },
  sabitle: () => sonuc(yakitSabitle(), 'Yakıt fiyatın 7 gün sabit.'), reklam: i => sonuc(reklamVer(+i), 'Reklam yayında.'), kredi: m => sonuc(krediCek(+m), 'Para kasada.'), ode: m => sonuc(krediOde(+m), 'Borç ödendi.'),
  olay: (i, s) => { S.sayac.karar++; bildir(olayCoz(+i, s)); bip([[520, 0, .1]]); kaydet(); ciz(true); },
  ses: () => { S.ses = !S.ses; sonuc(null); }, titresimAyar: () => { S.titresim = S.titresim === false; sonuc(null); titre('iyi'); }, gameCenter: () => yerliGonder({ is: 'gameCenter', dil: DIL }), tamEkran: () => tamEkran(true), sil: () => { if (S.lig) return ligCik(true); kaydiSil(); S = null; sifirla(); anaMenu(); }, anaMenu: () => { if (S && S.lig) return ligCik(); if (S) kaydet(); H.panel = null; anaMenu(); }, yeniForm: () => girisCiz(), nasil: () => nasilCiz(), devam: () => { basla(); if (H.yokken) bildir('Sen yokken uçakların ' + para(H.yokken) + ' kazandı.', 'iyi'); H.yokken = 0; },
  menuSes: () => { H.sesKapali = !H.sesKapali; if (S) S.ses = !H.sesKapali; H.menu === 'yeni' ? girisCiz() : anaMenu(); },
  gRenk: i => { girisRenk = +i; girisCiz(); }, gDesen: i => { girisDesen = +i; girisCiz(); }, dikey: () => document.body.classList.add('dikey'),
};
const sifirla = () => { H.iflas = H.gazete = H.tam = false; H.kutla = []; H.ihaleSekme = 'slot'; H.anlSekme = 'sponsor'; H.holSekme = 'yan'; H.panel = null; H.ekran = 'ev'; H.sehir = 'ESB'; H.bolge = 'tr'; H.filoSekme = 'filo'; H.pistte = null; };
function tamEkran(ac) { const d = document, e = d.documentElement; try { if (d.fullscreenElement) { if (ac) d.exitFullscreen(); return; } const p = e.requestFullscreen && e.requestFullscreen(); if (p) p.then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {})).catch(() => {}); } catch (x) { /* desteklenmiyor */ } }
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; titre('dokun'); const [k, ...a] = b.dataset.a.split(':'); EYLEM[k](...a); });
document.addEventListener('input', e => {
  const i = e.target.dataset.i; if (!i) return; const v = +e.target.value; e.target.style.setProperty('--d', 100 * (v - e.target.min) / (e.target.max - e.target.min) + '%');
  if (i === 'fiyat') S.hatlar[H.sehir].fiyat = v; if (i === 'teklif') H.P.teklif = v; canliGuncelle();
});
document.addEventListener('change', e => { if (e.target.dataset.i === 'fiyat') { S.sayac.fiyat++; kaydet(); } });
document.addEventListener('pointerdown', e => { if (e.target.type === 'range') surukle = true; }); ['pointerup', 'pointercancel'].forEach(o => document.addEventListener(o, () => { surukle = false; }));
document.addEventListener('submit', e => { e.preventDefault(); const ad = $('#ad').value.trim() || 'Poyraz'; yeniOyun(ad, girisRenk, girisDesen); sifirla(); S.ses = !H.sesKapali; if (matchMedia('(pointer:coarse)').matches && !uygulamaMi()) tamEkran(); basla(); bildir('Hoş geldin patron. İlk uçağın Ankara için hazırlanıyor.'); });
document.addEventListener('contextmenu', e => e.preventDefault());

// --- motordan gelen haberler ---
dinleyici.push((o, v) => {
  anlasmaDuy(o, v);
  if ((o === 'kalkis' && !v.yon || o === 'inis' && !v.yon) && H.ekran === 'ev' && (!H.pistte || performance.now() - H.pistte.t0 > 5000)) { H.pistte = { id: v.id, tip: v.tip, renk: v.renk, desen: v.desen, tur: o, t0: performance.now() }; vinla(o === 'kalkis'); }
  if (o === 'inis' && v.sonNet) paraUcur(v.sonNet);
  if (o === 'inis' && H.ekran === 'ev') { const k = $('.kasa'); if (k && v.sonNet) { k.classList.add(v.sonNet > 0 ? 'art' : 'az'); setTimeout(() => k.classList.remove('art', 'az'), 500); } }
  if (o === 'hedef') { titre('iyi'); bildir('Hedef tamam: ' + v.ad + ', ' + para(v.odul, 1), 'iyi'); bip([[523, 0, .12], [659, .1, .12], [784, .2, .25]]); }
  if (o === 'seviye') { titre('iyi'); if (acilanSay(acilanlar(v))) kutla({ tur: 'seviye', n: v }); else if (tamDavet()) return; else { bildir(v + '. seviyeye çıktın. Banka sınırın arttı.', 'iyi'); bip([[659, 0, .12], [988, .12, .3]]); } }
  if (o === 'rozet') { titre('iyi'); rozetYolla(v.k); bildir('Rozet kazandın: ' + v.ad + ', ' + para(v.odul, 1), 'sari'); bip([[784, 0, .1], [988, .1, .1], [1319, .2, .3]]); }
  if (o === 'ozelGeldi') { bildir(v.kim + ' özel sefer istiyor. İhale ekranına bak.'); bip([[587, 0, .1], [880, .12, .15]]); }
  if (o === 'ozelBitti') { bildir(v.T.ad + ' tamamlandı, ' + para(v.g, 1), 'iyi'); paraUcur(v.g); }
  if (o === 'hava' && S.hava.IST === 'firtina') bildir('İstanbul üstünde fırtına var, seferler gecikecek.', 'kotu');
  if (o === 'olay') { if (H.ekran !== 'ev') bildir('Merkezde kararını bekleyen bir iş var.'); bip([[440, 0, .12], [440, .18, .12]]); }
  if (o === 'gecOlay') bildir('Karar vermedin. ' + v);
  if (o === 'ariza') bildir(UCAKLAR[v.tip].ad + ' arıza yaptı, bakıma alındı.', 'kotu');
  if (o === 'eksi') bildir('Kasa eksiye düştü, banka ' + para(v) + ' kredi açtı.', 'kotu');
  if (o === 'uyari') bildir('Kasa ekside ve kredi bitti. ' + v + ' günün var.', 'kotu');
  if (o === 'gun' && S.lig && S.gun === LIG_GUN) bildir('Son gün patron. Gece yarısı şirketinin değeri puanın olacak.', 'sari');
  if (o === 'gun' && S.lig && !S.lig.gec && S.lig.hafta !== ligHafta()) { S.lig.gec = 1; bildir('Hafta bitti patron. Bu yarışın puanı sıralamaya girmez.', 'sari'); }
  if (o === 'ligBitti') ligSon();
  if (o === 'iflas') { H.iflas = true; H.gazete = H.tam = false; H.kutla = []; H.panel = H.P = H.A = H.D = null; katmanCiz(); }
});

// --- başlat ---
let dongu = 0, once = 0, ihaleSayac = 0, sonKare = Date.now();
// Oyun açıkken arka plana atılıp geri dönülürse de uçaklar kazanmış olur
function donusKazanci() {
  if (!S || H.iflas) return; const k = yokkenKazanc(); if (!k) return;
  if ($('#sahne').hidden) { H.yokken = (H.yokken || 0) + k; menuTazele(); } else { bildir('Sen yokken uçakların ' + para(k) + ' kazandı.', 'iyi'); ciz(true); }
  kaydet();
}
const DURAN = [...document.querySelectorAll('#cevir p, #cevir button')].map(e => [e, e.textContent]); // index.html'de yazılı metinler
function dilSec(d) {
  DIL = d; ceviriBellek = new Map(); try { localStorage.setItem(DIL_KAYIT, d); } catch (e) { /* kayıt kapalı olabilir */ }
  document.documentElement.lang = d; document.title = cevir('Poyraz Hava'); DURAN.forEach(([e, t]) => { e.textContent = cevir(t); });
  if ($('#sahne').hidden) { if (H.menu === 'yeni') girisCiz(); else if (H.menu) anaMenu(); return; }
  kaydet(); sonImza = ''; katmanCiz(); ciz(true);
}
function kare() {
  const simdi = Date.now(); if (simdi - sonKare > 360000) donusKazanci(); sonKare = simdi;
  dongu = requestAnimationFrame(kare); const t = performance.now(), dt = Math.min(.25, (t - once) / 1000); once = t; if (!S || $('#sahne').hidden) return;
  if (H.A) { ihaleSayac += dt; if (ihaleSayac >= 1) { ihaleSayac = 0; if (!H.A.bitti) { ihaleSaniye(H.A); katmanCiz(); } } return; }
  if (!H.P && !H.D && !H.panel && !H.tam && !H.iflas && !H.gazete && !H.kutla.length) {
    ilerlet(dt); const G = S.gazete;
    if (G && S.gazeteAc && !G.okundu && G.no === S.gun && S.dk >= 360 && !H.kutla.length && !H.iflas && !surukle) { G.okundu = H.gazete = true; bip([[440, 0, .08], [554, .08, .12]]); katmanCiz(); }
  }
  kareSay = (kareSay + 1) % 4; if (!kareSay) ciz();
}
let kareSay = 0;
function basla() { H.iflas = false; if (!S.lig) rozetYolla(); $('#sahne').hidden = false; $('#katman').innerHTML = ''; ciz(true); kaydet(); if (!dongu) dongu = requestAnimationFrame(kare); }
document.addEventListener('visibilitychange', () => { if (document.hidden) kaydet(); else donusKazanci(); });
if (yukle()) { H.yokken = yokkenKazanc(); H.sesKapali = !S.ses; }
dilSec(DIL);
anaMenu();
