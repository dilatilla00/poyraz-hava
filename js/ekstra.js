// Sonradan gelen ekranlar: gazete, kutlama, şirket sayfası, özel seferler, rakip satın alma ve hava efektleri.
// arayuz.js'ten önce yüklenir. Buradaki paneller ve dokunuşlar orada PANEL ve EYLEM listelerine eklenir.

// --- resim kutusu: sayı yüz, "ucak/..." uçak, gerisi gorsel/ içindeki çizim ---
const SAHNELI = ['personel', 'yakit', 'bakim', 'reklam', 'banka', 'lig'];
function resimKutu(r, sinif = '') {
  if (typeof r === 'number') return `<span class="${sinif} yuzlu">${yuz(r)}</span>`;
  if (r.startsWith('ucak/')) return `<span class="${sinif} ucaklik" style="${g('apron-day')}">${ucakImg(r.slice(5), S.renk, 1, 0)}</span>`;
  const simge = r.startsWith('menu/') && !SAHNELI.includes(r.slice(5)) || r.startsWith('merkez/');
  return `<span class="${sinif}" style="background:#B9CDDF url(gorsel/${r}.svg) 50% 50%/${simge ? 'auto 84%' : 'cover'} no-repeat"></span>`;
}
const yildizlar = n => `<span class="yildizlar" role="img" aria-label="5 üzerinden ${n} yıldız">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= n ? 'v' : ''}">★</i>`).join('')}</span>`;
const havaIkon = d => (d === 'acik' || d === 'sicak') && vakit() === 'night' ? 'hilal' : HAVA[d].ikon;
const havaHap = (k, h = S.hava) => `<span style="color:${HAVA[h[k]].renk}">${ikon(havaIkon(h[k]))}</span>${sicaklik(k, h)}°`;

// --- gökyüzü: gündüz, akşam ve gece resimleri üst üste durur, saat ilerledikçe birbirine karışır ---
function gokOran() {
  const y = (a, b) => sinirla((S.dk - a) / (b - a), 0, 1);
  return S.dk < 720 ? { aksam: 1 - y(375, 450), gece: 1 - y(300, 375) } : { aksam: y(990, 1080), gece: y(1170, 1260) };
}
const HAVA_KAT = {
  acik: '', sicak: '<div class="hv sicak"></div>', bulut: '<div class="hv kapali"></div>',
  yagmur: '<div class="hv kapali"></div><div class="hv yagmur"></div><div class="hv yagmur uzakta"></div>',
  kar: '<div class="hv karli"></div><div class="hv kar"></div><div class="hv kar uzakta"></div>',
  sis: '<div class="hv sis"></div><div class="hv sis iki"></div>',
  firtina: '<div class="hv firtinali"></div><div class="hv yagmur hizli"></div><div class="hv yagmur uzakta hizli"></div><div class="hv cakma"></div>',
};
function mevsimKat() {
  const m = ay(), t = m >= 2 && m < 5 ? 'cicek' : m >= 8 && m < 11 ? 'yaprak' : ''; if (!t || S.hava.IST === 'firtina' || S.hava.IST === 'yagmur') return '';
  const renk = t === 'cicek' ? ['#FFC2DB', '#FFE3EE', '#FF9FC4'] : ['#E08A35', '#C9562B', '#E8B53F'];
  return `<div class="hv ucusan">${Array.from({ length: 9 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${renk[i % 3]};animation-duration:${9 + i % 4 * 2.3}s;${devam(9 + i % 4 * 2.3, i * 3.1)}"></i>`).join('')}</div>`;
}

// --- sabah gazetesi ---
function gazeteCiz() {
  const G = S.gazete, [m, ...d] = G.l, b = G.g, net = G.net, o = ozelGun();
  const satir = (ad, v) => `<div><span>${ad}</span><b>${para(v, 1)}</b></div>`;
  return `<div class="gazete" role="dialog" aria-label="Sabah gazetesi"><header><span>${G.no}. gün, ${AYLAR[ay()]}</span><h1>Gökyüzü Postası</h1><span class="gHava">İstanbul ${ikon(hava('IST').ikon)}${sicaklik('IST')}°</span></header>
  <div class="gGovde"><article class="manset">${resimKutu(m.resim, 'gResim')}<h2>${kac(m.baslik)}</h2><p>${kac(m.metin)}</p></article>
  <div class="gOrta">${d.map(h => `<article>${resimKutu(h.resim, 'gKucuk')}<div><h3>${kac(h.baslik)}</h3><p>${kac(h.metin)}</p></div></article>`).join('')}
  ${G.yorum.length ? `<article class="gYorum">${G.yorum.slice(0, 1).map(y => `${yuz(y.yuz)}<div><p>"${y.m}"</p><small>${y.ad}, ${HATLAR[y.hat].ad} yolcusu ${yildizlar(y.y)}</small></div>`).join('')}</article>` : ''}</div>
  <aside><h3>Dünün hesabı</h3><div class="hesap">${satir('Bilet ve yük', b.bilet)}${satir('Yakıt', -b.yakit)}${satir('Maaşlar', -b.maas)}${b.anl ? satir('Anlaşmalar', b.anl) : ''}${satir(b.diger + (b.anl || 0) > 0 ? 'Diğer gider' : 'Yan gelir', -b.diger - (b.anl || 0))}<div class="top ${net < 0 ? 'eksi' : ''}"><span>Kalan</span><b>${para(net, 1)}</b></div></div>
  <p class="gNot">${Math.round(b.yolcu).toLocaleString(YEREL())} yolcu, ${b.sefer} sefer.${o ? ` <b>Bugün ${o.ad}.</b>` : G.yarin ? ` ${G.yarin.gun === 1 ? 'Yarın' : G.yarin.gun + ' gün sonra'} <b>${G.yarin.ad}</b>.` : ''}</p>
  <button class="dug ana" data-a="gazeteKapat">${ikon('gunes')}Güne başla</button><button class="gKapali" data-a="gazeteAyar" aria-pressed="${S.gazeteAc}">${ikon(S.gazeteAc ? 'tamam' : 'carpi')}${S.gazeteAc ? 'Her sabah açılsın' : 'Kendiliğinden açılmıyor'}</button></aside></div></div>`;
}

// --- kutlama: seviye atlama, rakip satın alma, oyunun sonu ---
const acilanlar = n => ({ u: Object.keys(UCAKLAR).filter(k => UCAKLAR[k].sv === n && !tamKilit('ucak', k)), h: Object.keys(HATLAR).filter(k => HATLAR[k].sv === n && !S.hatlar[k] && !tamKilit('hat', k)), y: Object.keys(YATIRIM).filter(k => YATIRIM[k].sv === n && !tamKilit('yatirim', k)), s: Object.keys(SPONSOR).filter(k => SPONSOR[k].sv === n && !S.sponsor[k] && !tamKilit('sponsor', k)), o: Object.keys(ORTAK).filter(k => ORTAK[k].sv === n && !S.ortak[k] && !tamKilit('ortak', k)), m: MERKEZLER.map((x, i) => i).filter(i => MERKEZLER[i].sv === n && i > S.merkez && !tamKilit('merkez', i)), z: Object.keys(MUZE).filter(k => MUZE[k].sv === n && !tamKilit('muze', k)), p: Object.keys(PATRON).filter(k => PATRON[k].sv === n && !tamKilit('patron', k) && (!PATRON[k].kedi || S.sayac.kedi)) });
const acilanSay = a => Object.values(a).reduce((t, l) => t + l.length, 0);
const konfeti = () => `<div class="konfeti" aria-hidden="true">${Array.from({ length: 44 }, (_, i) => `<i style="left:${(i * 61.8) % 100}%;background:${['#FF7A1A', '#FFC24D', '#6BDCA8', '#8CCBFF', '#F0709E', '#fff'][i % 6]};animation-delay:${(i * .37 % 1.6).toFixed(2)}s;animation-duration:${(2.6 + i * .29 % 1.8).toFixed(2)}s"></i>`).join('')}</div>`;
function kutlaCiz() {
  const K = H.kutla[0]; let ust, baslik, alt, ic;
  if (K.tur === 'seviye') {
    const a = acilanlar(K.n), kac5 = acilanSay(a), kart = (r, ad, not) => `<div class="kart yeni">${resimKutu(r, 'yRes')}<b>${ad}</b><small>${not}</small></div>`; ust = `<div class="madalyon"><b>${K.n}</b></div>`; baslik = K.n + '. seviye'; alt = (S.lig ? '' : lig() + ' ligindesin. ') + (kac5 > 5 ? kac5 + ' yenilik birden açıldı:' : 'Yeni açılanlar:');
    // Her türden birer tane göster, yer kalırsa ikincilere geç
    const l = [
      a.u.map(k => `<div class="kart yeni"><span class="yRes" style="${g('apron-day')}">${ucakImg(k, S.renk, 1, 0)}</span><b>${UCAKLAR[k].ad}</b><small>${UCAKLAR[k].not}</small></div>`),
      a.s.map(k => kart('anlasma/' + k, SPONSOR[k].ad, SPONSOR[k].dal)), a.h.map(k => kart(HATLAR[k].resim, HATLAR[k].ad + ' hattı', HATLAR[k].km.toLocaleString(YEREL()) + ' km')),
      a.m.map(i => kart('merkez/' + i, MERKEZLER[i].ad, 'Yeni genel merkez')), a.y.map(k => kart('menu/' + k, YATIRIM[k].ad, YATIRIM[k].etki)),
      a.o.map(k => `<div class="kart yeni"><span class="yRes yLogo" style="background:${ORTAK[k].renk}">${ikon(ORTAK_IKON[k])}</span><b>${ORTAK[k].ad}</b><small>${ORTAK[k].etki}</small></div>`),
      a.p.map(k => kart('patron/' + k, PATRON[k].ad, PATRON[k].not)), a.z.map(k => kart('muze/' + k, MUZE[k].ad, 'Müzene yakışır')),
    ]; ic = [0, 1, 2, 3, 4].flatMap(n => l.map(x => x[n]).filter(Boolean)).slice(0, 5).join('');
  } else if (K.tur === 'rakip') {
    const R = RAKIPLER[K.i]; ust = `<div class="madalyon">${ikon('lig')}</div>`; baslik = R[0] + ' artık senin'; alt = 'Filona katılan uçaklar:';
    ic = R[4].map(t => `<div class="kart yeni"><span class="yRes" style="${g('apron-day')}">${ucakImg(t, R[3], 1, 0)}</span><b>${UCAKLAR[t].ad}</b><small>Hat vermeni bekliyor</small></div>`).join('');
  } else if (K.tur === 'tam') {
    ust = `<div class="madalyon">${ikon('dunya')}</div>`; baslik = 'Dünya senin, patron'; alt = 'Tam sürüm açıldı. Teşekkürler, şimdi uçaklar nereye isterse gitsin.';
    ic = [['paris', 'Yurt dışı hatları', 'Haritada Yakın ve Uzak sekmelerinde'], ['ucak/albatros', 'Büyük uçaklar', 'Uçak pazarında seni bekliyor'], ['merkez/5', 'Gökdelen', 'Holding ekranında, Genel merkez'], ['patron/uzay', 'Uzay yolculuğu', 'Holding ekranında, Keyfin']].map(([r, ad, not]) => `<div class="kart yeni">${resimKutu(r, 'yRes')}<b>${ad}</b><small>${not}</small></div>`).join('');
  } else if (K.tur === 'lig') [ust, baslik, alt, ic] = ligKutla(K);
  else if (K.tur !== 'son') [ust, baslik, alt, ic] = anlasmaKutla(K);
  else {
    ust = `<div class="madalyon">${ikon('yildiz')}</div>`; baslik = 'Gökyüzü artık senin'; alt = `Bütün rakiplerini satın aldın, patron. ${S.gun} günde ${Math.round(S.sayac.yolcu).toLocaleString(YEREL())} yolcu taşıdın, ${Math.round(S.sayac.km / 40075).toLocaleString(YEREL())} kez dünyanın çevresini dolaştın.`;
    ic = ['serce', 'kirlangic', 'albatros'].map(t => `<div class="kart yeni"><span class="yRes" style="${g('apron-dusk')}">${ucakImg(t, S.renk, 1, 1, S.desen)}</span><b>${UCAKLAR[t].ad}</b><small>${S.filo.filter(u => u.tip === t).length} tane sende</small></div>`).join('');
  }
  return `${konfeti()}<div class="kutla" role="dialog" aria-label="${baslik}">${ust}<h2 class="dar">${kac(baslik)}</h2><p>${alt}</p><div class="yeniler">${ic}</div><button class="dug ana" data-a="kutlaKapat">${K.tur === 'son' ? 'Uçmaya devam et' : 'Devam et'}</button></div>`;
}
function kutla(k) { H.kutla.push(k); bip([[523, 0, .12], [659, .1, .12], [784, .2, .14], [1047, .32, .4]]); katmanCiz(); }

// --- özel seferler ---
const kacKisi = o => o.tur === 'kargo' ? o.ist + ' ton' : o.ist + ' kişi';
function ozelCiz() {
  if (!S.ozel.length) return `<div class="kart bosKart">${yuz(8)}<h3>Şu an özel sefer isteyen yok</h3><p class="k">${S.sayac.sefer < 6 ? 'Birkaç sefer yap, adın duyulsun. Telefon çalmaya başlar.' : 'Gün içinde yeni istekler gelir. Takımlar, düğünler, film yıldızları...'}</p></div>`;
  return S.ozel.map((o, i) => { const T = OZEL[o.t], uy = S.filo.filter(u => !ozelUygun(o, u)).length; return `<article class="kart ukart ozelKart"><div class="yer" style="${g(HATLAR[o.k].resim)}"><span class="hap r">${ikon('saat')}${C('ozel:' + i)}</span><span class="hap t oTur">${ikon(o.tur === 'kargo' ? 'koli' : o.tur === 'vip' ? 'yildiz' : 'koltuk')}${kacKisi(o)}</span></div><div class="ic"><div class="sat">${yuz(T.yuz)}<div class="bos"><h3 class="kes">${T.ad}</h3><div class="k kes">${HATLAR[o.k].ad} gidiş dönüş</div></div></div><div class="k oMetin">${T.metin}</div><div class="sat ara"><span class="k">Ödeme</span><span class="dar yesil" style="font-size:2.4rem">${para(ozelOdul(o), 1)}</span></div><button class="dug ${uy ? 'ana' : ''}" data-a="ozelSec:${i}">${uy ? 'Uçak seç' : 'Uygun uçak yok, bak'}</button></div></article>`; }).join('');
}

// --- paneller ---
const ROZET_SAY = () => Object.keys(S.rozet).length;
const EK_PANEL = {
  sirket: () => {
    const n = seviye(), a = seviyeSinir(n), b = seviyeSinir(n + 1), sk = S.lig && (H.sirketSekme || 'rozet') === 'rozet' ? 'yorum' : H.sirketSekme || 'rozet';
    const say = (v, ad) => `<div><div class="dar">${v}</div><div class="k">${ad}</div></div>`, bin = x => x >= 1e6 ? ondalik(x / 1e6, 1) + ' Mn' : Math.round(x).toLocaleString(YEREL());
    const ust = `<div class="kart sirketUst"><div class="sat"><span class="sLogo">${LOGO(RENKLER[S.renk][0])}</span><div class="bos"><div class="sat ara"><b>${n}. seviye, ${lig()} ligi</b><span class="k">${n >= 30 ? 'En üst' : bin(S.sayac.yolcu - a) + ' / ' + bin(b - a) + ' yolcu'}</span></div>${cubuk('seviye', 'var(--sari)')}</div></div><div class="sayilar">${say(bin(S.sayac.yolcu), 'yolcu')}${say(bin(S.sayac.sefer), 'sefer')}${say(bin(S.sayac.km), 'km')}${say(bin(S.sayac.yuk), 'ton yük')}${say(bin(S.sayac.anlasma), 'anlaşma')}${say(prestij(), 'prestij')}</div></div><div class="bolme" style="flex-shrink:0">${[['rozet', 'Rozetler, ' + ROZET_SAY() + '/' + ROZETLER.length], ['yorum', 'Yorumlar'], ['takvim', 'Takvim']].filter(x => !S.lig || x[0] !== 'rozet').map(([k, t]) => `<button data-a="sirketSekme:${k}" class="${sk === k ? 'sec' : ''}">${t}</button>`).join('')}</div>`;
    const ic = sk === 'rozet' ? `${S.kupa.length ? `<div class="kart kupaD"><b>Kupa dolabı</b><div>${S.kupa.slice(-9).map(x => `<span style="--r:${SPONSOR[x.k].renk}" role="img" aria-label="${SPONSOR[x.k].ad}, ${x.gun}. gün">${ikon('kupa')}</span>`).join('')}</div></div>` : ''}<div class="rozetler">${ROZETLER.slice().sort((x, y) => !!S.rozet[y.k] - !!S.rozet[x.k]).map(r => { const v = S.rozet[r.k], [s, m] = r.bak(S), gizli = r.k === 'kedi' && !v; return `<div class="kart roz ${v ? 'var' : ''}"><span>${ikon(gizli ? 'soru' : r.ikon)}</span><b>${gizli ? 'Gizli rozet' : r.ad}</b><small>${gizli ? 'Bir olayda saklı' : r.not}</small>${v ? `<em>${v}. gün</em>` : `<div class="cubuk"><i style="width:${100 * Math.min(1, Math.max(0, s) / m)}%"></i></div>`}</div>`; }).join('')}</div>`
      : sk === 'yorum' ? (S.yorum.length ? S.yorum.slice().reverse().map(y => `<div class="kart yorum">${yuz(y.yuz)}<div class="bos"><div class="sat ara"><b>${y.ad}</b>${yildizlar(y.y)}</div><p>${y.m}</p><small class="k">${HATLAR[y.hat].ad} yolcusu</small></div></div>`).join('') : '<p class="k" style="font-size:1.4rem;line-height:2rem">Yolcular uçtukça yorumları burada birikir.</p>')
      : Array.from({ length: 60 }, (_, i) => i).filter(i => ozelGun(S.gun + i)).slice(0, 7).map(i => { const o = ozelGun(S.gun + i); return `<div class="kart gunSatir ${i ? '' : 'bugun'}"><div class="gKac"><b class="dar">${i || 'Bugün'}</b>${i ? '<small>gün sonra</small>' : ''}</div><div class="bos"><h3>${o.ad}</h3><div class="k">${[o.talep ? 'Bütün hatlar %' + Math.round(o.talep * 100) + ' fazla yolcu' : '', o.hat ? o.hat.map(k => HATLAR[k].ad).join(', ') + ' %' + Math.round((o.talep + o.hatTalep) * 100) + ' fazla' : ''].filter(Boolean).join('. ')}</div></div>${ikon('takvim')}</div>`; }).join('');
    return panelBas(kac(S.ad) + ' Hava', S.gun + ' gündür gökyüzünde') + ust + `<div class="sut kaydir" style="flex:1 1 0">${ic}</div>`;
  },
  ozel: () => {
    const o = S.ozel[H.ozelNo]; if (!o) return panelBas('Bu iş kaçtı', 'Başka bir şirket aldı');
    const T = OZEL[o.t], l = S.filo.map(u => [u, ozelUygun(o, u)]).sort((a, b) => !!a[1] - !!b[1] || (a[0].durum === 'ucus') - (b[0].durum === 'ucus'));
    return panelBas(T.ad, HATLAR[o.k].ad + ' gidiş dönüş, ' + kacKisi(o) + ', ' + para(ozelOdul(o), 1)) + `<div class="sut kaydir" style="flex:1 1 0">${l.map(([u, h]) => `<div class="kart oge ${h ? 'sonuk' : ''}"><img alt="" style="width:9rem" src="${ucakU(u, 1, 0)}"><div class="bos"><h3>${UCAKLAR[u.tip].ad}, ${u.kuyruk}</h3><div class="k">${h || (u.durum === 'ucus' ? 'İnince çıkar, ' : '') + sureYaz(ozelSure(o, u.tip)) + ' sürer, masrafı ' + para(2 * seferGideri(u.tip, o.k))}</div></div><button class="dug ${h ? '' : 'ana'}" data-a="ozelGonder:${H.ozelNo}:${u.id}" ${h ? 'disabled' : ''}>${!h && u.durum === 'ucus' ? 'Sıraya al' : 'Gönder'}</button></div>`).join('')}</div><p class="k" style="font-size:1.3rem;line-height:1.7rem">Uçak iş bitince kendi hattına döner.</p>`;
  },
  lig: () => {
    const l = [...RAKIPLER.map((r, i) => ({ ad: r[0], v: rakipDeger(i), renk: r[2], i, al: S.rakip[i].alindi })).filter(r => !r.al), { ad: S.ad + ' Hava', v: sirketDegeri(), renk: RENKLER[S.renk][0], ben: 1 }].sort((x, y) => y.v - x.v), bende = RAKIPLER.map((r, i) => [r, S.rakip[i]]).filter(x => x[1].alindi);
    return panelBas(S.lig ? YARIS[S.lig.k].ad : 'Lig', S.lig ? S.gun + '. gün, ' + LIG_GUN + ' günlük yarış' : 'Rakiplerini geç, sonra satın al') + `<div class="sut kaydir" style="flex:1 1 0">${ligPanelUst()}<div class="kart" style="padding:.3rem 1.2rem">${l.map((r, n) => `<div class="kisi" ${n ? '' : 'style="border:0"'}><span class="dar" style="width:1.6rem;font-size:1.9rem">${n + 1}</span><b style="background:${r.renk}">${kac(r.ad[0])}</b><div class="bos"><div class="kes" style="font-weight:700;font-size:1.5rem;${r.ben ? 'color:#FF9A52' : ''}">${kac(r.ad)}</div><div class="k">Değeri ${para(r.v)}</div></div>${r.ben ? '' : `<button class="dug kucuk ${S.para >= rakipBedel(r.i) ? 'ana' : ''}" data-a="rakipSor:${r.i}">${S.para >= rakipBedel(r.i) ? 'Satın al' : 'İncele'}</button>`}</div>`).join('')}</div>${bende.length ? `<div class="k" style="font-size:1.3rem">Satın aldıkların</div>${bende.map(([r, s]) => `<div class="kart oge"><span class="simge" style="color:${r[2]}">${ikon('tamam')}</span><div class="bos"><h3>${r[0]}</h3><div class="k">Talebe %3 katkı</div></div><span class="dar yesil" style="font-size:2rem">${para(rakipGelir(s), 1)} gün</span></div>`).join('')}` : ''}</div>`;
  },
  rakip: () => {
    const i = H.rakipNo, r = RAKIPLER[i], b = rakipBedel(i), yok = S.para < b;
    return panelBas(r[0], 'Değeri ' + para(rakipDeger(i)) + ', satış fiyatı ' + para(b)) + `<div class="kart rakipUcak" style="${g('apron-' + vakit())}">${ucakImg(r[4][0], r[3], 1, vakit() !== 'day', 1, r[0].split(' ')[0])}</div><div class="kart sut" style="padding:1.2rem 1.4rem;gap:1rem"><div class="sat">${ikon('ucak')}<span>${r[4].map(t => UCAKLAR[t].ad).join(', ')}</span></div><div class="sat">${ikon('bilet')}<span>Bütün hatlarda kalıcı olarak %3 fazla yolcu</span></div><div class="sat">${ikon('banka')}<span>Her gün ${para(Math.round(b * .006), 1)}</span></div></div><div class="sat" style="margin-top:auto"><button class="dug bos" data-a="panel:lig">Geri</button>${tamKilit('rakip', i) ? tamDug('', 'bos') : `<button class="dug ana bos" data-a="rakipAl:${i}" ${yok ? 'disabled' : ''}>${yok ? para(b - S.para) + ' eksik' : 'Satın al, ' + para(b)}</button>`}</div>`;
  },
};

// --- dokunuşlar ---
const EK_EYLEM = {
  gazeteKapat: () => { H.gazete = false; katmanCiz(); ciz(true); }, gazeteAc: () => { H.gazete = true; H.panel = null; katmanCiz(); }, gazeteAyar: () => { S.gazeteAc = !S.gazeteAc; katmanCiz(); },
  kutlaKapat: () => { const K = H.kutla.shift(); if (!H.kutla.length && S.lig && S.lig.bitti) { ligCik(); return puanIste(K); } if (!H.kutla.length && tamDavet()) return; katmanCiz(); ciz(true); if (!H.kutla.length) puanIste(K); }, sirketSekme: s => { H.sirketSekme = s; katmanCiz(); }, takvim: () => { H.sirketSekme = 'takvim'; H.panel = 'sirket'; katmanCiz(); },
  ihaleSekme: s => { H.ihaleSekme = s; ciz(true); }, ozelSec: i => { H.ozelNo = +i; H.panel = 'ozel'; katmanCiz(); },
  ozelGonder: (i, id) => { const o = S.ozel[+i], u = uc(id), h = ozelBaslat(+i, u); if (!h) H.panel = null; sonuc(h, o && OZEL[o.t].ad + (u.sonra ? ' sıraya alındı.' : ' yola çıktı.')); },
  rakipSor: i => { H.rakipNo = +i; H.panel = 'rakip'; katmanCiz(); },
  rakipAl: i => { const h = rakipAl(+i); if (!h) H.panel = null; if (sonuc(h, RAKIPLER[+i][0] + ' artık senin.')) { kutla({ tur: 'rakip', i: +i }); if (S.rakip.every(r => r.alindi)) kutla({ tur: 'son' }); } },
};

// --- ses: kalkışta ve inişte esinti ---
let esinti = null;
function vinla(kalkis) {
  if (!S || !S.ses || !ses) return;
  try {
    if (!esinti) { esinti = ses.createBuffer(1, ses.sampleRate * 2, ses.sampleRate); const d = esinti.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const k = ses.createBufferSource(), f = ses.createBiquadFilter(), v = ses.createGain(), t = ses.currentTime, [a, b] = kalkis ? [260, 1500] : [1200, 240];
    k.buffer = esinti; k.loop = true; f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(a, t); f.frequency.exponentialRampToValueAtTime(b, t + 2.6);
    v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(.045, t + 1.5); v.gain.exponentialRampToValueAtTime(.0001, t + 3.2); k.connect(f).connect(v).connect(ses.destination); k.start(t); k.stop(t + 3.3);
  } catch (e) { /* ses yoksa sorun değil */ }
}
// --- inen uçağın kazancı kasanın altında yükselip kaybolur. Çok uçak varsa toplanır. ---
let ucanPara = 0, ucanSure = 0;
function paraUcur(x) {
  ucanPara += x; if (ucanSure) return;
  ucanSure = setTimeout(() => { const k = $('.kasa'), p = ucanPara; ucanPara = ucanSure = 0; if (!k || !S || Math.abs(p) < 1 || $('#sahne').hidden) return; const r = k.getBoundingClientRect(), d = document.createElement('div'); d.className = 'ucanPara dar ' + (p < 0 ? 'kirmizi' : 'yesil'); d.textContent = para(p, 1); d.style.left = r.left + r.width / 2 + 'px'; d.style.top = r.bottom + 'px'; document.body.append(d); setTimeout(() => d.remove(), 1500); }, 450);
}
