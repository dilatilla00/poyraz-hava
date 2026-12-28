// Anlaşma ekranı, holding ekranı, gelir dökümü ve bunların panelleri. Kurallar anlasma.js'te.
// ekstra.js'ten sonra, arayuz.js'ten önce yüklenir. Paneller ve dokunuşlar orada listelere eklenir.

const IS_IKON = { mac: 'top', set: 'top', reyting: 'tv', yaris: 'bayrak', firlatma: 'roket' };
const ORTAK_IKON = { site: 'bilet', kahve: 'kahve', mil: 'kart', sigorta: 'semsiye', damla: 'damla', kod: 'ucak', ittifak: 'dunya' };
const yuzde = x => '%' + ondalik(x * 100, 1);
const gunYaz = dk => dk >= 1440 ? Math.floor(dk / 1440) + ' gün ' + (Math.floor(dk % 1440 / 60) ? Math.floor(dk % 1440 / 60) + ' sa' : '') : dk >= 60 ? Math.floor(dk / 60) + ' saat' : Math.max(1, Math.round(dk)) + ' dk';
const sekme = (eylem, l, secili, en) => `<div class="bolme" style="background:var(--kart);width:${en}rem;flex-shrink:0">${l.map(([k, ad, n]) => `<button data-a="${eylem}:${k}" class="${secili === k ? 'sec' : ''}">${ad}${n ? `<b class="say">${n}</b>` : ''}</button>`).join('')}</div>`;
const RES_YER = { smac: 12, leylek: 8, kordon: 92 }; // resmin önemli yeri kenardaysa kart oraya hizalanır
const simgeKutu = (i, renk, sinif = '') => `<span class="logoK ${sinif}" style="background:${renk}">${ikon(i)}</span>`;

// Bir paketin ne kazandırdığı, tek cümle
function sponsorEtki(k, p) {
  const t = SPONSOR[k], yer = t.hat ? (t.hat.length > 2 ? t.hat.length + ' şehir hattında' : HATLAR[t.hat[0]].ad + ' hattında') : t.bolge === 'yd' ? 'Yurt dışı hatlarda' : t.bolge === 'uzak' ? 'Uzak hatlarda' : 'Bütün hatlarda', l = [];
  if (t.talep) l.push(yer + ' ' + yuzde(t.talep[p]) + ' fazla yolcu'); if (t.itibar) l.push('Her gün itibar +' + ondalik(t.itibar[p]) + ', kuş çarpması yok'); if (t.yakit) l.push('Yakıt gideri ' + yuzde(t.yakit[p]) + ' düşer'); if (t.mem) l.push('Memnuniyet +' + t.mem[p] + ' puan');
  return l.join('. ');
}
// Kordon Gücü yalnız İzmir'e uçana yarar. Hattı yoksa oyuncuyu uyar.
function sponsorUyari(k) { const t = SPONSOR[k]; if (!t.hat && !t.bolge) return ''; if (Object.keys(S.hatlar).some(h => uyar(t, h))) return ''; return t.hat ? t.hat.slice(0, 2).map(h => HATLAR[h].ad).join(', ') + (t.hat.length > 2 ? ' gibi hatların' : ' hattın') + ' yok, önce onu aç' : (t.bolge === 'uzak' ? 'Uzak' : 'Yurt dışı') + ' hattın yok, önce onu aç'; }
const sonucAd = k => SPONSOR[k].is === 'mac' ? ['G', 'B', 'M'] : ['1', '–', '0'];
const seriCiz = (k, n = 10) => `<div class="seri">${S.sponsor[k].seri.slice(-n).map(x => `<i class="s${x}">${ikon(x === 0 ? 'tamam' : x === 1 ? 'eksi' : 'carpi')}</i>`).join('')}${Array.from({ length: Math.max(0, n - S.sponsor[k].seri.length) }, () => '<i></i>').join('')}</div>`;
const macBul = k => S.canli.find(m => m.k === k);

// --- Anlaşma ekranı ---
function sponsorKart(k) {
  const t = SPONSOR[k], s = S.sponsor[k], tk = !s && tamKilit('sponsor', k), kl = !s && !tk && seviye() < t.sv, m = s && macBul(k), yerYok = !s && Object.keys(S.sponsor).length >= sponsorYer();
  const etiket = m ? `<span class="hap canliHap">${C('macDk:' + k)}</span><span class="hap skor">${C('macSkor:' + k)}</span>` : s ? `<span class="hap y">${ikon('el')}${s.kalan} gün daha</span>` : kl ? '' : `<span class="hap t">${ikon(IS_IKON[t.is] || 'yaprak')}${t.dal}</span>`;
  const govde = s ? `<div class="k kes">${t.paket[s.p]}, ${para(s.gun)} gün</div>${t.is ? seriCiz(k, 9) + `<div class="k kes">${s.son || 'İlk karşılaşma bekleniyor'}</div>` : `<div class="k">${sponsorEtki(k, s.p)}</div>`}`
    : `<div class="k sMetin">${t.metin}</div>`;
  return `<article class="kart ukart sKart ${kl ? 'kilitli' : ''} ${s ? 'surer' : ''}" style="--r:${t.renk}"><div class="yer" style="${g('anlasma/' + k)}${RES_YER[k] ? `;background-position:50% ${RES_YER[k]}%` : ''}">${etiket}</div><div class="ic"><h3 class="kes">${t.ad}</h3>${govde}
  <div class="sat" style="margin-top:auto;gap:.6rem">${s && t.is ? `<button class="dug" data-a="prim:${k}" ${s.moral ? 'disabled' : ''}>${s.moral ? 'Prim verildi' : 'Prim, ' + para(primBedeli(s))}</button>` : ''}${tk ? tamDug() : `<button class="dug ${s || yerYok || kl ? '' : 'ana'}" data-a="sponsor:${k}" ${kl ? 'disabled' : ''}>${kl ? ikon('kilit') + t.sv + '. seviyede' : s ? 'Ayrıntı' : ikon('el') + 'Görüşmeye otur'}</button>`}</div></div></article>`;
}
function isSatir(o, i, surer) {
  const t = IS_TUR[o.tur], sehir = o.k ? HATLAR[o.k].ad : '', gunluk = isGunluk(o), od = surer ? o.odul : isOdul(o);
  const resim = o.tur === 'giydir' ? `<span class="isRenk" style="background:${RENKLER[o.renk][0]}">${desenSimge(o.desen, RENKLER[o.renk][0], RENKLER[o.renk][1])}</span>` : yuz(o.yuz), u = o.tur === 'giydir' && S.filo.find(x => x.id === o.u);
  const hedef = u ? UCAKLAR[u.tip].ad + ' ' + u.kuyruk + ', ' + o.gun + ' gün onların renginde uçar' : o.tur === 'itibar' && !surer ? o.gun + ' gün sonra itibarın en az ' + o.n + ' olsun' : isHedef(o) + (surer ? '' : ', ' + o.gun + (o.tur === 'ucuz' ? ' gün böyle kalsın' : ' günün var')), risk = !surer && o.tur === 'sefer' && !S.hatlar[o.k] ? ' Bu hattın yok.' : '';
  if (surer) return `<div class="kart isKart"><div class="sat">${resim}<div class="bos"><div class="sat ara"><h3 class="kes">${o.firma}</h3><span class="k" style="white-space:nowrap">${C('isKalan:' + i)}</span></div><div class="k">${hedef}</div></div></div><div class="sat">${gunluk || o.tur === 'itibar' ? `<span class="hap ${isTutuyor(o) ? 'y' : 'r'}">${ikon(isTutuyor(o) ? 'tamam' : 'uyari')}${isTutuyor(o) ? 'Sözünü tutuyorsun' : o.tur === 'ucuz' ? 'Fiyatın sınırın üstünde' : 'İtibarın ' + Math.round(S.itibar)}</span><span class="bos"></span>` : `<span class="bos">${cubuk('is:' + i, 'var(--yesil)')}</span><span class="k" style="white-space:nowrap">${C('isSay:' + i)}</span>`}<b class="dar yesil" style="font-size:1.8rem">${para(od, 1)}${gunluk ? ' gün' : ''}</b></div></div>`;
  return `<div class="kart isKart"><div class="sat">${resim}<div class="bos"><div class="sat ara"><h3 class="kes">${o.firma}</h3><b class="dar yesil" style="font-size:2.2rem;white-space:nowrap">${para(od, 1)}${gunluk ? ' gün' : ''}</b></div><div class="k">${hedef}${risk ? `.<span class="kirmizi">${risk}</span>` : ''}</div></div></div><div class="sat" style="gap:.6rem"><span class="k bos">${ikon('saat')}Teklif ${C('teklifKalan:' + i)} sonra kalkar</span><button class="dug kucuk" data-a="isPazar:${i}" ${o.pazar ? 'disabled' : ''}>${o.pazar ? 'Son söz' : 'Fazlasını iste'}</button><button class="dug ana kucuk" data-a="isImza:${i}">${ikon('imza')}İmzala</button></div></div>`;
}
const isTutuyor = o => o.tur === 'ucuz' ? !S.hatlar[o.k] || S.hatlar[o.k].fiyat <= o.n : o.tur === 'itibar' ? S.itibar >= o.n : true;
function ekranAnlasma() {
  const sk = H.anlSekme || 'sponsor', n = Object.keys(S.sponsor).length, yer = sponsorYer(), sv = seviye(); let ic;
  if (sk === 'sponsor') { const l = Object.keys(SPONSOR).sort((a, b) => !!S.sponsor[b] - !!S.sponsor[a] || tamKilit('sponsor', a) - tamKilit('sponsor', b) || (SPONSOR[a].sv > sv) - (SPONSOR[b].sv > sv) || (SPONSOR[a].sv > sv ? SPONSOR[a].sv - SPONSOR[b].sv : SPONSOR[b].sv - SPONSOR[a].sv)); ic = `<div class="vitrin serit">${l.map(sponsorKart).join('')}</div>`; }
  else if (sk === 'is') ic = `<div class="isler"><div class="sut"><div class="sat ara"><h2 class="dar">Masadaki teklifler</h2></div><div class="sut kaydir">${S.isTeklif.length ? S.isTeklif.map((o, i) => isSatir(o, i, 0)).join('') : `<div class="kart bosKart kisa">${yuz(12)}<h3>Masada teklif yok</h3><p class="k">${S.sayac.sefer < 8 ? 'Birkaç sefer daha yap, firmalar seni fark etsin.' : 'Gün içinde yeni firmalar kapını çalar.'}</p></div>`}</div></div>
   <div class="sut"><div class="sat ara"><h2 class="dar">Yürüyen işler</h2><span class="k">${S.isler.length} / ${isYer()}</span></div><div class="sut kaydir">${S.isler.length ? S.isler.map((o, i) => isSatir(o, i, 1)).join('') : `<div class="kart bosKart kisa"><span class="bosIkon">${ikon('imza')}</span><h3>İmzaladığın iş yok</h3><p class="k">Sözünü tutarsan para gelir, tutamazsan ceza ödersin.</p></div>`}</div></div></div>`;
  else ic = `<div class="uclu kaydir" style="flex:1 1 0;grid-auto-rows:max-content">${Object.keys(ORTAK).map(k => { const t = ORTAK[k], v = S.ortak[k], tk = !v && tamKilit('ortak', k), kl = !v && !tk && sv < t.sv, p = ortakImza(k), gd = ortakGunluk(k); return `<article class="kart oKart ${v ? 'surer' : ''}" style="--r:${t.renk}"><div class="sat">${simgeKutu(ORTAK_IKON[k], t.renk, kl ? 'kapali' : '')}<div class="bos"><h3 class="kes">${t.ad}</h3><div class="k kes">${t.dal}</div></div>${v ? `<span class="hap y">${v.kalan ? v.kalan + ' gün' : 'Ortak'}</span>` : ''}</div><div class="k bos2">${t.etki}</div><div class="sat ara"><span class="k">${gd > .5 ? 'Payı ' + para(gd) + ' gün' : 'Günlük payı yok'}</span>${v ? `<button class="dug kucuk" data-a="ortakBirak:${k}">Bitir</button>` : tk ? tamDug('', 'kucuk') : `<button class="dug kucuk ${kl || S.para < p ? '' : 'ana'}" data-a="ortak:${k}" ${kl ? 'disabled' : ''}>${kl ? t.sv + '. seviyede' : 'Anlaş, ' + para(p)}</button>`}</div></article>`; }).join('')}</div>`;
  const not = sk === 'sponsor' ? `<b>${n} / ${yer}</b> yer dolu${n >= yer && S.merkez < 5 ? '. <button class="bag" data-a="git:merkez">Merkezini büyüt</button>, yer açılsın' : ', bir anlaşma ' + SEZON + ' gün sürer'}` : sk === 'is' ? (prestij() ? `Prestijin <b>${prestij()}</b>, firmalar %${prestij()} fazla ödüyor` : 'Prestij kazandıkça firmalar daha çok öder') : 'Ortaklık sen bitirene kadar sürer';
  return `<div class="sut" style="gap:1rem">${`<div class="sat ara">${sekme('anlSekme', [['sponsor', 'Sponsorluk'], ['is', 'İş anlaşması', S.isTeklif.length], ['ortak', 'Ortaklar']], sk, 42)}<div class="k ustNot">${not}</div></div>`}${ic}</div>`;
}

// --- Holding ekranı: yan işler, genel merkez, müze, patronun keyfi ---
const vitrinKart = (tur, k, t, var_, ek = '') => { const tk = !var_ && tamKilit(tur, k), kl = !var_ && !tk && seviye() < t.sv; return `<article class="kart ukart mKart ${kl ? 'kilitli' : ''} ${var_ ? 'surer' : 'alinmadi'}" style="--r:var(--sari)"><div class="yer" style="${g(tur + '/' + k)}">${var_ ? `<span class="hap y">${ikon('tamam')}${tur === 'muze' ? 'Sergide' : 'Senin'}</span>` : `<span class="hap t">${ikon('elmas')}+${t.pr}</span>`}</div><div class="ic"><div class="sat ara"><h3 class="kes">${t.ad}</h3>${ek}</div><div class="k sMetin">${t.not}</div>${var_ ? `<div class="k yesil" style="min-height:4rem;display:flex;align-items:center">${ikon('elmas')}&nbsp;${t.pr} prestij kazandırdı</div>` : tk ? tamDug() : `<button class="dug ${kl || S.para < t.p ? '' : 'ana'}" data-a="${tur}Al:${k}" ${kl ? 'disabled' : ''}>${kl ? ikon('kilit') + t.sv + '. seviyede' : 'Al, ' + para(t.p)}</button>`}</div></article>`; };
function ekranHolding() {
  const sk = H.holSekme || 'yan', sv = seviye(); let ic;
  if (sk === 'yan') ic = `<div class="uclu kaydir" style="flex:1 1 0;grid-auto-rows:minmax(12rem,1fr);align-content:stretch">${Object.keys(YATIRIM).map(k => { const y = YATIRIM[k], n = yat(k), tk = n < 5 && tamKilit('yatirim', k), kl = !tk && sv < y.sv, f = yatirimFiyat(k, n); return `<article class="kart" style="padding:1rem 1.1rem;display:flex;flex-direction:column;gap:.6rem;min-height:11.6rem"><div class="sat" style="gap:1rem"><span class="yres ${kl ? 'kapali' : ''}">${cizimImg(k)}</span><div class="bos sut" style="gap:.6rem"><div class="sat ara"><span class="kes" style="font-weight:700;font-size:1.45rem;line-height:1.8rem">${y.ad}</span><span class="k yesil" style="white-space:nowrap">${y.gelir ? para(y.gelir * Math.max(1, n), 1) : ''}</span></div><div class="sat" style="gap:.4rem">${[0, 1, 2, 3, 4].map(i => `<span style="flex:1 1 0;height:.6rem;border-radius:.3rem;background:${i < n ? y.renk : 'var(--cizgi)'}"></span>`).join('')}</div></div></div><div class="k" style="flex:1 1 0">${y.etki}</div>${tk ? tamDug('min-height:3.8rem;font-size:1.4rem') : `<button class="dug ${n < 5 && !kl && S.para >= f ? 'ana' : ''}" style="min-height:3.8rem;font-size:1.4rem" data-a="yatirim:${k}" ${kl || n >= 5 ? 'disabled' : ''}>${n >= 5 ? 'En üst seviye' : kl ? y.sv + '. seviyede açılır' : (n ? 'Büyüt, ' : 'Kur, ') + para(f)}</button>`}</article>`; }).join('')}</div>`;
  else if (sk === 'merkez') {
    const m = MERKEZLER[S.merkez], s = MERKEZLER[S.merkez + 1], tk = s && tamKilit('merkez', S.merkez + 1), kl = s && sv < s.sv, yeni = s && [1 + S.merkez + 1, 2 + Math.floor((S.merkez + 1) / 2)];
    ic = `<div class="merkezE"><div class="kart mSahne" style="${g('pano-' + vakit())}"><img alt="${m.ad}" src="gorsel/merkez/${S.merkez}.svg"><div class="mYazi"><b class="dar">${m.ad}</b><span>${m.not}</span></div></div>
    <div class="sut"><div class="mYol">${MERKEZLER.map((x, i) => `<span class="${i < S.merkez ? 'gecti' : i === S.merkez ? 'simdi' : ''}"><img alt="${x.ad}" src="gorsel/merkez/${i}.svg"></span>`).join('')}</div>
    ${s ? `<div class="kart sut mSonra"><div class="sat ara"><div><div class="k">Sıradaki</div><h2 class="dar">${s.ad}</h2></div><span class="hap t">${ikon('elmas')}+${s.pr - m.pr} prestij</span></div><div class="mFark"><span>${ikon('el')}Sponsorluk yeri</span><b>${sponsorYer()}</b>${ikon('sag')}<b class="yesil">${yeni[0]}</b></div><div class="mFark"><span>${ikon('imza')}Aynı anda iş anlaşması</span><b>${isYer()}</b>${ikon('sag')}<b class="${yeni[1] > isYer() ? 'yesil' : ''}">${yeni[1]}</b></div>${tk ? tamDug('min-height:4.8rem;margin-top:auto') : `<button class="dug ${kl || S.para < s.p ? '' : 'ana'}" style="min-height:4.8rem;margin-top:auto" data-a="merkezAl" ${kl || S.para < s.p ? 'disabled' : ''}>${kl ? ikon('kilit') + s.sv + '. seviyede açılır' : S.para < s.p ? para(s.p) + ' gerekiyor' : ikon('bina') + 'Taşın, ' + para(s.p)}</button>`}</div>` : `<div class="kart bosKart" style="flex:1 1 0"><span class="bosIkon">${ikon('bina')}</span><h3>Daha yükseği yok</h3><p class="k">Pencereden bakınca martılar aşağıda kalıyor.</p></div>`}</div></div>`;
  } else if (sk === 'muze') ic = `<div class="vitrin serit">${Object.keys(MUZE).sort((a, b) => !!S.muze[a] - !!S.muze[b]).map(k => vitrinKart('muze', k, MUZE[k], S.muze[k], `<span class="k">${MUZE[k].yil}</span>`)).join('')}</div>`;
  else ic = `<div class="vitrin serit">${Object.keys(PATRON).filter(k => !PATRON[k].kedi || S.sayac.kedi).sort((a, b) => !!S.patron[a] - !!S.patron[b]).map(k => vitrinKart('patron', k, PATRON[k], S.patron[k])).join('')}</div>`;
  const nm = Object.keys(S.muze).length, tm = Object.keys(MUZE).length, not = sk === 'yan' ? `Yan işler ve müzeden her gün <b class="yesil">${para(yanGelir(), 1)}</b>` : sk === 'muze' ? (nm === tm ? 'Koleksiyon tamam, bütün hatlarda <b class="yesil">%5 fazla yolcu</b>' : `<b>${nm} / ${tm}</b> parça, tamamlanınca %5 fazla yolcu`) : prestij() ? `Prestijin <b>${prestij()}</b>, işler ve özel seferler %${prestij()} fazla ödüyor` : 'Prestij kazandıkça işler daha çok öder';
  return `<div class="sut" style="gap:1rem"><div class="sat ara">${sekme('holSekme', [['yan', 'Yan işler'], ['merkez', 'Genel merkez'], ['muze', 'Müze'], ['patron', 'Keyfin']], sk, 42)}<div class="k ustNot">${not}</div></div>${ic}</div>`;
}

// --- gelir dökümü ---
function hesapSatir(g) {
  const anl = g.anl || 0, kira = g.kira || 0, yan = g.yan || 0, kalan = g.diger + anl - kira + yan;
  return { bilet: g.bilet, yakit: -g.yakit, maas: -g.maas, anl, yan, kira: -kira, diger: -kalan, net: gunNet(g) };
}
const HESAP = [['bilet', 'Bilet ve yük', 'bilet'], ['yan', 'Yan işler ve müze', 'holding'], ['anl', 'Anlaşmalar', 'el'], ['yakit', 'Yakıt', 'yakit'], ['maas', 'Maaşlar', 'personel'], ['diger', 'Yer hizmeti, ikram, bakım', 'bavul'], ['kira', 'Kira ve faiz', 'banka']];
const ETKI_TUR = { talep: ['Yolcu sayısı', 'personel'], yakit: ['Yakıt gideri', 'yakit'], mem: ['Memnuniyet', 'yildiz'] };

// --- paneller ---
const ANL_PANEL = {
  gelir: () => {
    const sk = H.gelirSekme || 'hesap'; let ic;
    if (sk === 'hesap') { const b = hesapSatir(S.bugun), d = S.dun && hesapSatir(S.dun), son = S.gecmis, en = Math.max(1, ...son.map(Math.abs)); ic = `<div class="kart hesapT"><div class="hBas"><span></span><b>Bugün</b><b>Dün</b></div>${HESAP.map(([k, ad, i]) => `<div><span>${ikon(i)}${ad}</span><b class="${b[k] < -.5 ? 'kirmizi' : b[k] > .5 ? 'yesil' : 'soluk'}">${Math.abs(b[k]) < .5 ? '–' : para(b[k], 1)}</b><b class="${d && d[k] < -.5 ? 'kirmizi' : d && d[k] > .5 ? 'yesil' : 'soluk'}">${!d || Math.abs(d[k]) < .5 ? '–' : para(d[k], 1)}</b></div>`).join('')}<div class="hTop"><span>Kalan</span><b class="${b.net < 0 ? 'kirmizi' : ''}">${para(b.net, 1)}</b><b class="${d && d.net < 0 ? 'kirmizi' : ''}">${d ? para(d.net, 1) : '–'}</b></div></div>${son.length > 1 ? `<div class="kart" style="padding:1rem 1.3rem;flex:1 1 0;min-height:9rem;display:flex;flex-direction:column;gap:.6rem"><div class="k">Son ${son.length} günün kazancı, en iyisi ${para(Math.max(...son), 1)}</div><div class="gunler" style="flex:1 1 0;height:auto">${son.map((x, i) => `<i class="${x < 0 ? 'e' : i === son.length - 1 ? 's' : ''}" style="height:${6 + 94 * Math.abs(x) / en}%;max-width:none"></i>`).join('')}</div></div>` : ''}<p class="k">Maaş, kira, yan işler ve sponsorluklar gece yarısı işlenir.</p>`; }
    else if (sk === 'neden') { const l = etkiler(); ic = ['talep', 'yakit', 'mem'].map(t => { const x = l.filter(e => e[2] === t).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])); return x.length ? `<div class="k baslikK">${ikon(ETKI_TUR[t][1])}${ETKI_TUR[t][0]}</div>${x.map(e => { const iyi = t === 'yakit' ? e[1] < 0 : e[1] > 0; return `<div class="kart etkiS"><div class="bos"><h3 class="kes">${kac(e[0])}</h3><div class="k kes">${e[3]}</div></div><b class="dar ${iyi ? 'yesil' : 'kirmizi'}">${e[1] > 0 ? '+' : '−'}${t === 'mem' ? Math.abs(e[1]) + ' puan' : yuzde(Math.abs(e[1]))}</b></div>`; }).join('')}` : ''; }).join('') || '<p class="k">Şu an etkileyen bir şey yok.</p>'; }
    else ic = S.defter.length ? S.defter.slice().reverse().map(([gn, ad, v]) => `<div class="kart etkiS"><span class="k" style="width:5rem">${gn}. gün</span><div class="bos kes" style="font-weight:700;font-size:1.4rem">${kac(ad)}</div><b class="dar ${v < 0 ? 'kirmizi' : 'yesil'}">${para(v, 1)}</b></div>`).join('') : '<p class="k" style="font-size:1.4rem;line-height:2rem">Anlaşma imzaladıkça, bir şeyler aldıkça buraya yazılır.</p>';
    return panelBas('Para nereden, nereye', 'Kasanda ' + para(S.para) + ' var') + sekme('gelirSekme', [['hesap', 'Hesap'], ['neden', 'Neler etkiliyor'], ['defter', 'Defter']], sk, 41.2) + `<div class="sut kaydir" style="flex:1 1 0">${ic}</div>`;
  },
  sponsor: () => {
    const k = H.sponsorK, t = SPONSOR[k], s = S.sponsor[k], uy = sponsorUyari(k), yerYok = !s && Object.keys(S.sponsor).length >= sponsorYer();
    const ust = `<div class="kart sFoto" style="${g('anlasma/' + k)}">${s && macBul(k) ? `<span class="hap canliHap">${C('macDk:' + k)}</span><span class="hap skor">${C('macSkor:' + k)}</span>` : ''}</div>`;
    if (!s) return panelBas(t.ad, t.dal) + ust + (uy ? `<div class="uyariK">${ikon('uyari')}${uy}</div>` : yerYok ? `<div class="uyariK">${ikon('uyari')}Sponsorluk yerin dolu, genel merkezini büyüt</div>` : '') + `<div class="sut kaydir" style="flex:1 1 0">${t.paket.map((p, i) => { const f = sponsorFiyat(k, i), im = imzaBedeli(f), yok = S.para < im; return `<div class="kart pak"><div class="bos"><h3>${p}</h3><div class="k yesil">${sponsorEtki(k, i)}</div><div class="k">Günde ${para(f)}, ${SEZON} gün</div></div><button class="dug ${yok || yerYok ? '' : 'ana'}" data-a="sponsorOl:${k}:${i}" ${yok || yerYok ? 'disabled' : ''}><span>İmzala<small>${para(im)} peşin</small></span></button></div>`; }).join('')}<p class="k">${t.esik ? `Sezonda ${t.esik} ${t.is === 'reyting' ? 'kez birinci' : t.is === 'firlatma' ? 'başarılı fırlatma' : 'kazanç'} kupayı getirir. Kupa primi günlük ücretin 12 katı.` : 'Her gün itibarını yükseltir.'}${DESENLER.some(d => d.kilit && d.kilit.includes(k)) && !S.tanis[k] ? ' Uçakların için yeni bir kuyruk deseni de açılır.' : ''}</p></div>`;
    const kalan = t.esik ? Math.max(0, t.esik - s.say[0]) : 0;
    return panelBas(t.ad, t.paket[s.p] + ', ' + s.kalan + ' gün daha') + ust + `<div class="sut kaydir" style="flex:1 1 0"><div class="kart sut" style="padding:1rem 1.3rem;gap:.8rem;flex-shrink:0"><div class="sat"><span class="bos k">Sezon</span><span class="k">${SEZON - s.kalan} / ${SEZON} gün</span></div><div class="cubuk" style="height:.8rem"><i style="width:${100 * (SEZON - s.kalan) / SEZON}%;background:${t.renk}"></i></div><div class="k yesil">${sponsorEtki(k, s.p)}</div>
    ${t.is ? `<div class="sat ara"><div>${seriCiz(k, 10)}</div><span class="hap ${kalan ? 't' : 'y'}">${ikon('kupa')}${kalan ? kalan + ' kazanç kaldı' : 'Kupa garanti'}</span></div><div class="k">${s.son ? 'Son sonuç: ' + s.son : 'İlk karşılaşma yakında'}</div>` : ''}</div>
    ${t.is ? `<div class="kart oge"><span class="simge">${ikon('kalp')}</span><div class="bos"><h3>Prim ver</h3><div class="k">Sıradaki karşılaşmada kazanma şansı %15 artar</div></div><button class="dug ${s.moral ? 'ok' : 'ana'}" data-a="prim:${k}" ${s.moral ? 'disabled' : ''}>${s.moral ? 'Verildi' : para(primBedeli(s))}</button></div>` : ''}
    <div class="kart oge"><span class="simge">${ikon('don')}</span><div class="bos"><h3>Bitince yenile</h3><div class="k">Aynı paketle bir sezon daha</div></div><button class="dug ${s.oto ? 'ok' : ''}" data-a="sponsorOto:${k}">${s.oto ? 'Açık' : 'Kapalı'}</button></div>
    <div class="kart oge"><span class="simge" style="color:var(--kirmizi)">${ikon('cik')}</span><div class="bos"><h3>Anlaşmayı bitir</h3><div class="k">Cayma bedeli ${para(cayma(s))}, itibar 2 düşer</div></div><button class="dug" data-a="sponsorBirak:${k}">Bitir</button></div></div>`;
  },
};

// --- canlı yazılar ---
const macYaz = m => SPONSOR[m.k].is === 'set' ? (m.b + m.r + 1) + '. set' : Math.min(90, Math.floor(m.dk)) + "'";
const ANL_CANLI = {
  macDk: k => { const m = macBul(k); return m ? macYaz(m) : 'Bitti'; }, macSkor: k => { const m = macBul(k); return m ? m.b + ' - ' + m.r : ''; }, macRakip: k => { const m = macBul(k); return m ? m.rakip : ''; },
  isKalan: i => { const o = S.isler[i]; return o ? gunYaz(o.kalan) : ''; }, isSay: i => { const o = S.isler[i]; return o ? Math.min(o.n, Math.round(o.v)).toLocaleString(YEREL()) + ' / ' + o.n.toLocaleString(YEREL()) : ''; }, teklifKalan: i => { const o = S.isTeklif[i]; return o ? gunYaz(o.kalan) : ''; },
};
const ANL_EN = { is: i => { const o = S.isler[i]; return o && o.n ? 100 * Math.min(1, o.v / o.n) : 0; } };
const anlasmaImza = () => [H.anlSekme, H.holSekme, S.merkez, Object.keys(S.muze).length, Object.keys(S.patron).length, Object.keys(S.ortak).map(k => k + (S.ortak[k].kalan || '')), Object.keys(S.sponsor).map(k => k + S.sponsor[k].seri.length + S.sponsor[k].moral), S.canli.map(m => m.k), S.isTeklif.map(o => o.firma + o.odul + !!o.pazar), S.isler.map(o => o.firma + o.tur + isTutuyor(o))].join('~');

// Merkez manzarasındaki ekler: genel merkez binası, canlı maç ve gökyüzü süsleri
function manzaraEk() {
  const v = vakit(), sus = (ad, ust, en, sure, kay) => `<img alt="" class="bulut sus" src="gorsel/${ad}.svg" style="top:${ust}%;width:${en}%;animation-duration:${sure}s;${devam(sure, kay)};filter:brightness(${v === 'night' ? .55 : 1})">`;
  const kotu = S.hava.IST === 'firtina', m = S.canli[S.canli.length - 1];
  return `${S.muze.zeplin && !kotu ? sus('zeplin', 6, 13, 120, 40) : ''}${S.sponsor.leylek && !kotu ? sus('leylekler', 20, 7, 52, 8) : ''}${S.sponsor.dizi && !kotu && v !== 'night' ? sus('balonlar', 10, 9, 140, 90) : ''}
  <button class="gMerkez" data-a="git:merkez" aria-label="Genel merkez, ${MERKEZLER[S.merkez].ad}"><img alt="" src="gorsel/merkez/${S.merkez}.svg" style="filter:brightness(${v === 'night' ? .6 : v === 'dusk' ? .88 : 1})"></button>
  ${m ? `<button class="cam macCam" data-a="git:sponsor" aria-label="Canlı karşılaşma"><span class="canliN"></span><b class="dar">${C('macDk:' + m.k)}</b><i></i><span>${SPONSOR[m.k].ad}</span><b class="dar buyuk">${C('macSkor:' + m.k)}</b><span class="soluk">${C('macRakip:' + m.k)}</span></button>` : ''}`;
}

// --- dokunuşlar ---
const ANL_GIT = { sponsor: ['anlasma', 'anlSekme'], is: ['anlasma', 'anlSekme'], ortak: ['anlasma', 'anlSekme'], merkez: ['holding', 'holSekme'], muze: ['holding', 'holSekme'], patron: ['holding', 'holSekme'] };
const ANL_EYLEM = {
  anlSekme: s => { H.anlSekme = s; ciz(true); }, holSekme: s => { H.holSekme = s; ciz(true); }, gelirSekme: s => { H.gelirSekme = s; katmanCiz(); },
  sponsor: k => { H.sponsorK = k; H.panel = 'sponsor'; katmanCiz(); },
  sponsorOl: (k, p) => { if (sonuc(sponsorOl(k, +p), SPONSOR[k].ad + ' artık senin adınla.')) bip([[523, 0, .12], [659, .1, .12], [784, .2, .25]]); },
  sponsorOto: k => { S.sponsor[k].oto = !S.sponsor[k].oto; sonuc(null); }, sponsorBirak: k => { const h = sponsorBirak(k); if (!h) H.panel = null; sonuc(h, SPONSOR[k].ad + ' ile yollar ayrıldı.'); },
  prim: k => sonuc(primVer(k), SPONSOR[k].ad + ' soyunma odasında bayram var.'),
  isPazar: i => { const [t, c] = isPazarlik(+i); bildir(t, c); bip(c === 'iyi' ? [[660, 0, .1], [880, .09, .16]] : [[330, 0, .12]]); kaydet(); ciz(true); },
  isImza: i => { const o = S.isTeklif[+i], h = isImzala(+i); sonuc(h, o && o.firma + ' ile el sıkıştın.' + (o.avans ? ' Avans ' + para(o.avans, 1) + '.' : '')); },
  ortak: k => sonuc(ortakOl(k), ORTAK[k].ad + ' artık ortağın.'), ortakBirak: k => sonuc(ortakBirak(k), ORTAK[k].ad + ' ortaklığı bitti.'),
  merkezAl: () => { if (sonuc(merkezBuyut(), 'Yeni merkezine taşındın.')) kutla({ tur: 'merkez', n: S.merkez }); },
  muzeAl: k => { if (sonuc(muzeAl(k), MUZE[k].ad + ' müzende.') && muzeTam()) kutla({ tur: 'muze' }); },
  patronAl: k => { if (sonuc(patronAl(k), PATRON[k].ad + ' senin, güle güle kullan.') && k === 'uzay') kutla({ tur: 'uzay' }); },
};

// --- kutlamalar ---
function anlasmaKutla(K) {
  const kart = (r, ad, not) => `<div class="kart yeni"><span class="yRes" style="${g(r)}"></span><b>${ad}</b><small>${not}</small></div>`;
  if (K.tur === 'kupa') return [`<div class="madalyon">${ikon('kupa')}</div>`, SPONSOR[K.k].ad + ' kupayı aldı', 'Kupa senin uçağınla geldi. ' + para(K.odul, 1) + ' prim kasada.', kart('anlasma/' + K.k, 'Kupa ' + S.kupa.length, K.say[0] + ' kazanç, prestij +2')];
  if (K.tur === 'merkez') return [`<div class="madalyon">${ikon('bina')}</div>`, MERKEZLER[K.n].ad, MERKEZLER[K.n].not, `<div class="kart yeni genisY"><span class="yRes mRes" style="${g('pano-day')}"><img alt="" src="gorsel/merkez/${K.n}.svg"></span><b>${sponsorYer()} sponsorluk yeri</b><small>${isYer()} iş anlaşması aynı anda, prestij ${prestij()}</small></div>`];
  if (K.tur === 'muze') return [`<div class="madalyon">${ikon('muze')}</div>`, 'Müze tamamlandı', 'Sekiz parçanın sekizi de sende. Bütün hatlarda %5 fazla yolcu.', ['planor', 'zeplin', 'aytasi'].map(k => kart('muze/' + k, MUZE[k].ad, MUZE[k].yil)).join('')];
  return [`<div class="madalyon">${ikon('roket')}</div>`, 'Uzaydasın patron', 'Ankara seferiyle başladın, dünyayı pencereden gördün.', kart('patron/uzay', 'Pencere kenarı, dünya manzaralı', S.gun + '. günde')];
}

// --- motordan gelen haberler ---
function anlasmaDuy(o, v) {
  if (o === 'macBasla') { if (H.ekran !== 'ev' && H.ekran !== 'anlasma') bildir(SPONSOR[v.k].ad + ' maçı başladı.'); }
  if (o === 'gol') { document.querySelectorAll('.macCam,.canliHap').forEach(e => { e.classList.remove('golB', 'golR'); void e.offsetWidth; e.classList.add(v.biz ? 'golB' : 'golR'); }); if (H.ekran === 'ev' || H.ekran === 'anlasma') bip(v.biz ? [[523, 0, .08], [659, .07, .08], [784, .14, .18]] : [[262, 0, .16]]); }
  if (o === 'sonuc') { bildir(v.metin + (v.ek ? ', ' + para(v.ek, 1) : ''), v.sonuc === 0 ? 'iyi' : ''); if (v.sonuc === 0) bip([[523, 0, .1], [784, .1, .1], [1047, .2, .25]]); }
  if (o === 'sezon') { if (v.kupa) kutla({ tur: 'kupa', k: v.k, odul: v.odul, say: v.say }); else bildir(SPONSOR[v.k].ad + (v.yine ? ' ile bir sezon daha anlaştın.' : ' ile sezon bitti, istersen yenile.')); }
  if (o === 'isGeldi') { bildir(v.firma + ' iş teklif ediyor.'); bip([[587, 0, .1], [880, .12, .15]]); }
  if (o === 'isBitti') { bildir(v.o.firma + ' işi tamam' + (v.p ? ', ' + para(v.p, 1) : ''), 'iyi'); if (v.p) paraUcur(v.p); }
  if (o === 'isBozuldu') bildir(v.o.firma + ' işini tutamadın, ceza ' + para(v.c), 'kotu');
  if (o === 'ortakBitti') bildir(ORTAK[v].ad + ' anlaşması bitti.');
}
