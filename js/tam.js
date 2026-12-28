// Tam sürüm: oyunun Türkiye bölümü ücretsizdir, dünya bir kez ödeyince açılır.
// Satın almayı iPhone uygulamasının kabuğu Apple üzerinden yapar. Burada yalnız sonucu bilinir.
const MAGAZA_NO = '';            // App Store'daki uygulama numarası. Boşken internetteki oyun baştan sona açık kalır.
const UCRETSIZ_SEVIYE = 6;       // bu seviyeye kadar açılan şirket işleri ücretsiz
const TAM_UCAK = ['pelikan', 'ebabil', 'turna', 'leylek', 'albatros'];
// durum: bos, soruyor (Apple'ın penceresi açık), bekliyor (aile onayı), hata
const TAM = { var: false, bilindi: false, fiyat: '', durum: 'bos', not: '' };

// İnternetteki oyunda yalnız sınır konduktan sonra kurulan şirketler sınırlıdır, eskiler açık kalır
const tamMi = () => YERLI ? TAM.var : !MAGAZA_NO || !(S && S.deneme);
const tamIster = (tur, k) => {
  if (tur === 'hat') return !!HATLAR[k].yd;
  if (tur === 'ucak') return TAM_UCAK.includes(k);
  if (tur === 'rakip') return RAKIPLER[k][4].some(t => TAM_UCAK.includes(t));
  const t = { yatirim: YATIRIM, sponsor: SPONSOR, ortak: ORTAK, merkez: MERKEZLER, muze: MUZE, patron: PATRON }[tur][k];
  return t.sv > UCRETSIZ_SEVIYE || k === 'duty';   // gümrüksüz mağaza yurt dışı olmadan işe yaramaz
};
// Türkiye Ligi'nde dünya herkese kapalıdır, tam sürümü olana da: yarış eşit olsun
const tamKilit = (tur, k) => (S && S.lig ? S.lig.k === 'tr' : !tamMi()) && tamIster(tur, k);
const tamHedef = h => !!h.tam && !tamMi();   // ücretsiz bölümde ulaşılamayan hedef, tanıtımı açar
const LIG_KAPALI = 'Bu yarışta yalnız Türkiye var. Dünya hatları Dünya Ligi\'nde.';
const tamHata = () => S && S.lig ? LIG_KAPALI : 'Bu, tam sürümde açılıyor.';

// --- düğmeler: kilitli kartlarda "3. seviyede açılır" yerine bu çıkar ---
IKON.dunya = IKON.dil;
const tamDug = (stil = '', sinif = '') => S && S.lig ? `<button class="dug ${sinif}" ${stil ? `style="${stil}"` : ''} disabled>${ikon('kilit')}Bu yarışta kapalı</button>` : `<button class="dug altin ${sinif}" ${stil ? `style="${stil}"` : ''} data-a="tam">${ikon('dunya')}Tam sürümde</button>`;

// --- tanıtım ekranı ---
const tamSay = (tur, tablo) => Object.keys(tablo).filter(k => tamIster(tur, k)).length;
function tamDurumDug() {
  if (!YERLI) return `<a class="dug ana tamAl" href="https://apps.apple.com/app/id${MAGAZA_NO}" target="_blank" rel="noopener">${ikon('indir')}App Store'da aç</a>`;
  if (TAM.durum === 'soruyor') return '<button class="dug ana tamAl" disabled>App Store bekleniyor</button>';
  if (TAM.durum === 'bekliyor') return '<button class="dug ana tamAl" disabled>Onay bekleniyor</button>';
  if (!TAM.fiyat) return TAM.durum === 'fiyatYok' ? `<button class="dug tamAl" data-a="tamFiyat">${ikon('don')}Tekrar dene</button>` : '<button class="dug ana tamAl" disabled>Fiyat alınıyor</button>';
  return `<button class="dug ana tamAl" data-a="tamAl">${ikon('dunya')}<span>Tam sürümü aç</span><span lang="en">${kac(TAM.fiyat)}</span></button>`;
}
const TAM_NOT = {
  bekliyor: 'Aile onayı gerekiyor. Onaylanınca tam sürüm kendiliğinden açılır.',
  fiyatYok: 'App Store\'a ulaşılamadı. İnternetini kontrol et.',
  hata: 'Satın alma tamamlanamadı. Biraz sonra yeniden deneyebilirsin.',
  geriHata: 'Satın alma geri yüklenemedi. Biraz sonra yeniden dene.',
  yok: 'Bu Apple hesabında tam sürüm bulunamadı.',
};
function tamCiz() {
  const renk = S ? S.renk : girisRenk, desen = S ? S.desen : girisDesen, M = HARITA.uzak, ad = S ? S.ad : 'Poyraz';
  const hat = Object.keys(HATLAR).filter(k => HATLAR[k].uzak);
  const madde = [
    ['harita', tamSay('hat', HATLAR) + ' yurt dışı hattı', 'Paris, Londra, New York, Tokyo, Rio'],
    ['ucak', tamSay('ucak', UCAKLAR) + ' yeni uçak', 'Kargo uçağı, özel jet ve iki katlı Albatros 520'],
    ['bina', 'Cam plazadan gökdelene', 'Yeni merkezler, özel ada, uzay yolculuğu'],
    ['kupa', 'Dünya Ligi', 'Her hafta 30 şehirle yeni bir yarış'],
  ];
  return `<div class="pencere tamP" role="dialog" aria-label="Tam sürüm"><div class="tamGok"><svg viewBox="0 0 460 234" preserveAspectRatio="xMidYMin meet" aria-hidden="true"><path class="nokta" d="${M.nokta}"/>${hat.map(k => `<path class="tamYol" pathLength="1" d="${yolD(k)}"/><circle cx="${M.xy[k][0]}" cy="${M.xy[k][1]}" r="3.600" fill="#fff"/><text x="${M.xy[k][0]}" y="${M.xy[k][1] + 14}" text-anchor="middle">${HATLAR[k].ad}</text>`).join('')}<circle cx="${M.xy.IST[0]}" cy="${M.xy.IST[1]}" r="5" fill="#FF7A1A" stroke="#fff" stroke-width="2"/></svg>
  <img class="tamUcak" alt="${kac(ad)} Hava renklerinde Albatros 520" src="${ucakResim('albatros', renk, 0, 0, ad, desen)}"></div>
  <div class="yan tamYan"><div class="sat"><div class="bos"><h2 class="dar">Sırada dünya var</h2><p class="k">${S ? `${kac(S.ad)} Hava dünyaya uçmaya hazır.` : 'Türkiye bölümü ücretsiz, dünya tam sürümde.'}</p></div><button class="kapa" data-a="tamKapat" aria-label="Kapat">${ikon('carpi')}</button></div>
  <ul class="tamListe">${madde.map(([i, b, m]) => `<li>${ikon(i)}<div><b>${b}</b><span class="k">${m}</span></div></li>`).join('')}</ul>
  <div class="tamAlt">${TAM_NOT[TAM.not] ? `<p class="tamNot" role="status">${TAM_NOT[TAM.not]}</p>` : `<p class="k">${YERLI ? 'Tek ödeme, abonelik yok. Şirketin aynen devam eder.' : 'Tam sürüm iPhone ve iPad uygulamasında.'}</p>`}${tamDurumDug()}${YERLI ? `<button class="bag tamGeri" data-a="tamGeri" ${TAM.durum === 'soruyor' ? 'disabled' : ''}>Satın almayı geri yükle</button>` : ''}</div></div></div>`;
}
const tamAcik = () => H.tam || H.menu === 'tam' && $('#sahne').hidden;
function tamTazele() { if (H.tam) katmanCiz(); else if (tamAcik()) yaz($('#katman'), tamCiz()); }

// Kabuk her değişiklikte bunu çağırır: { tam, fiyat, olay }
window.poyrazMagaza = m => {
  const once = TAM.var; TAM.var = m.tam === true; TAM.bilindi = true; TAM.fiyat = m.fiyat || ''; TAM.not = '';
  if (m.olay) { TAM.durum = m.olay === 'bekliyor' || m.olay === 'fiyatYok' ? m.olay : 'bos'; if (TAM_NOT[m.olay]) TAM.not = m.olay; }
  else if (TAM.durum === 'fiyatYok' && TAM.fiyat) TAM.durum = 'bos';
  if (TAM.var && !once) {
    TAM.durum = 'bos'; const acikti = tamAcik(); H.tam = false;
    if (S && !$('#sahne').hidden) { if (m.olay) kutla({ tur: 'tam' }); else { if (acikti) katmanCiz(); ciz(true); } }
    else if (acikti || H.menu === 'ana') { if (H.ligden) { H.ligden = false; ligAc('dunya'); } else anaMenu(); if (m.olay) bildir('Tam sürüm açıldı. İyi uçuşlar patron.', 'iyi'); }
    return;
  }
  if (TAM.var !== once && S && !$('#sahne').hidden) ciz(true);
  if (TAM.not) titre('kotu');
  tamTazele(); if (H.menu === 'ana') menuTazele();
};
// Ücretsiz bölümün son seviyesine gelince bir kez kendiliğinden açılır, sonra yalnız dokununca
function tamDavet() { if (!S || S.lig || tamMi() || S.tamSoruldu || seviye() < UCRETSIZ_SEVIYE) return false; S.tamSoruldu = S.gun; TAM_EYLEM.tam(); return true; }

const TAM_EYLEM = {
  tam: () => {
    if (S && S.lig) return bildir(LIG_KAPALI);
    if (tamMi()) return; TAM.not = ''; if (TAM.durum === 'fiyatYok') TAM.durum = 'bos';
    if (YERLI && !TAM.fiyat) yerliGonder({ is: 'fiyat' });
    if ($('#sahne').hidden) { H.menu = 'tam'; koy($('#katman'), tamCiz()); } else { H.panel = null; H.tam = true; katmanCiz(); }
  },
  tamKapat: () => { TAM.not = ''; if (H.ligden) { H.ligden = false; return ligAc('dunya'); } if (H.tam) { H.tam = false; katmanCiz(); ciz(true); } else anaMenu(); },
  tamAl: () => { TAM.durum = 'soruyor'; TAM.not = ''; tamTazele(); yerliGonder({ is: 'al' }); },
  tamGeri: () => { TAM.durum = 'soruyor'; TAM.not = ''; tamTazele(); yerliGonder({ is: 'geriYukle' }); },
  tamFiyat: () => { TAM.durum = 'bos'; TAM.not = ''; tamTazele(); yerliGonder({ is: 'fiyat' }); },
};
// Ana menüdeki küçük düğme ve ayarlardaki satır
const tamMenuDug = () => YERLI && TAM.bilindi && !TAM.var || !YERLI && !tamMi() ? `<button class="kapa kurHap altin" data-a="tam">${ikon('dunya')}Tam sürüm</button>` : '';
const tamAyar = () => !YERLI && tamMi() ? '' : `<div class="kart oge"><span class="simge">${ikon('dunya')}</span><div class="bos"><h3>Tam sürüm</h3><div class="k">${tamMi() ? 'Açık, teşekkürler' : 'Dünya hatları ve büyük uçaklar'}</div></div>${tamMi() ? '' : '<button class="dug altin" data-a="tam">İncele</button>'}</div>`;
