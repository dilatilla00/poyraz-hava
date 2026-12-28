// Haftalık lig: herkes haftaya aynı şirketle başlar, 7 oyun günü sonunda şirketi en değerli olan kazanır.
// Yarış ana şirkete dokunmaz, kendi kaydı vardır. Sıralamayı iPhone uygulamasında Game Center tutar.
const LIG_KAYIT = 'poyraz-lig-v1', LIG_GUN = 7;
const HAFTA0 = Date.UTC(2026, 11, 27, 21), HAFTA_MS = 7 * 864e5;   // 28 Aralık 2026 Pazartesi, Türkiye saatiyle 00.00
const ligHafta = (t = Date.now()) => Math.floor((t - HAFTA0) / HAFTA_MS) + 1;
const YARIS = {
  tr: { ad: 'Türkiye Ligi', resim: 'nevsehir', sv: 5, para: 25000, filo: [['marti', 'ADB'], ['serce', 'ESB']], not: '16 şehir, 3 uçak modeli' },
  dunya: { ad: 'Dünya Ligi', resim: 'newyork', sv: 10, para: 70000, filo: [['turna', 'LHR'], ['kirlangic', 'AYT']], not: '30 şehir, bütün uçaklar' },
};
// Her hafta bir tanesi sırayla gelir. kay: takvimi kaç gün ileri alır (bir ay 5 oyun günü)
const HAFTANIN = [
  { ad: 'Yaz sezonu', not: 'Temmuz geldi, sahil hatları dolup taşıyor.', ikon: 'gunes', kay: 5 },
  { ad: 'Pahalı yakıt', not: 'Yakıt %140 ile başlıyor. Uzun hatlar cep yakar.', ikon: 'yakit', yakit: 1.4 },
  { ad: 'Yıl sonu telaşı', not: 'Kasım bitiyor. İndirim haftası ve yılbaşı kapıda.', ikon: 'takvim', kay: 28 },
  { ad: 'Kötü ün', not: 'İtibarın 25. Önce yolcunun gönlünü al.', ikon: 'yildiz', itibar: 25 },
  { ad: 'Kış tatili', not: 'Ocak ayı. Erzurum ve Kars dolu, sahiller boş.', ikon: 'kar', kay: 35 },
  { ad: 'Bol para, az uçak', not: 'Kasan iki kat dolu ama elinde tek uçak var.', ikon: 'banka', para: 2, tek: true },
  { ad: 'Bahar bayramları', not: 'Nevruz, karnaval ve 23 Nisan aynı haftada.', ikon: 'takvim', kay: 48 },
  { ad: 'Borçlu şirket', not: 'Bankaya borçlu bir şirketi devraldın. Faiz işliyor.', ikon: 'banka', borc: .8 },
];
const haftaKural = (h = ligHafta()) => HAFTANIN[((h - 1) % HAFTANIN.length + HAFTANIN.length) % HAFTANIN.length];

// --- haftanın zarı: aynı hafta, aynı lig ve aynı gün herkese aynı sayılar gelir ---
function zarYap(metin) {
  let a = 2166136261; for (const c of metin) a = Math.imul(a ^ c.charCodeAt(0), 16777619);
  return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function ligZar(ad, f) {
  if (!S || !S.lig) return f();
  const once = ZAR; ZAR = zarYap(S.lig.hafta + S.lig.k + ad);
  try { return f(); } finally { ZAR = once; }
}

// --- başlangıç paketi (yeniOyun çağırır) ---
function ligPaket(lig) {
  const y = YARIS[lig.k], h = haftaKural(lig.hafta);
  S.lig = lig; S.sayac.yolcu = seviyeSinir(y.sv); S.borc = Math.round(y.para * (h.borc || 0)); S.para = y.para * (h.para || 1) + S.borc * .5;
  S.kay = h.kay || 0; if (h.yakit) S.yakit = h.yakit; if (h.itibar) S.itibar = h.itibar;
}
function ligFilo() {
  const y = YARIS[S.lig.k], filo = haftaKural(S.lig.hafta).tek ? y.filo.slice(0, 1) : y.filo;
  y.filo.forEach(([, k]) => { if (!S.hatlar[k]) hatAc(k, true); }); filo.forEach(([tip, k]) => { ucakEkle(tip, 'pesin', 0).hat = k; });
}
const ligPuan = () => Math.max(0, sirketDegeri());
// Gece yarısı: son gün bittiyse yarış kapanır
function ligGun() { if (S.gun <= LIG_GUN) return; S.lig.bitti = 1; S.lig.puan = ligPuan(); duyur('ligBitti', S.lig); }

// === EKRAN ===
Object.assign(IKON, { meydan: '<path d="M4 21V4"/><path d="M4 5c5-3 8 3 16 0v9c-8 3-11-3-16 0"/>' });
let LIG = null, ANA = null;          // LIG: bu haftanın rekorları ve yarım kalan yarışlar. ANA: yarış sürerken kenarda bekleyen ana şirket
const LISTE = {};                    // kabuktan gelen sıralamalar, "trherkes" gibi anahtarla
const ligBos = () => ({ enIyi: 0, deneme: 0, kayit: null });
// Haftanın kaydı. Yeni hafta gelince rekorlar ve yarım kalan yarış silinir.
function ligOku() {
  if (!LIG) try { LIG = JSON.parse(localStorage.getItem(LIG_KAYIT)); } catch (e) { /* bozuk ya da kapalı kayıt */ }
  if (!LIG || !LIG.tr || !LIG.dunya || LIG.hafta !== ligHafta()) { for (const k in LISTE) delete LISTE[k]; LIG = { hafta: ligHafta(), secili: LIG && LIG.secili || 'tr', tr: ligBos(), dunya: ligBos() }; }
  return LIG;
}
function ligYaz() { try { localStorage.setItem(LIG_KAYIT, JSON.stringify(LIG)); } catch (e) { /* kayıt kapalı olabilir */ } }
// Geçen haftadan kalan yarış oynanabilir ama yeni haftanın kaydına karışmaz
function ligKaydet() { if (S.lig.hafta !== LIG.hafta) return; LIG[S.lig.k].kayit = S.lig.bitti ? null : S; ligYaz(); }
function ligKalan() {
  const dk = Math.max(1, Math.ceil((HAFTA0 + ligHafta() * HAFTA_MS - Date.now()) / 60000)), g = Math.floor(dk / 1440), s = Math.floor(dk % 1440 / 60);
  return g ? g + ' gün' + (s ? ' ' + s + ' saat' : '') : s ? s + ' saat' : dk + ' dakika';
}

// --- sıralama: kabuk Game Center'dan getirir, bitmiş en iyi puanı da aynı istekle yollar ---
const ligKapsam = () => H.ligKapsam || 'herkes';
function ligIste(k, kapsam = ligKapsam()) {
  if (!YERLI) return; const a = k + kapsam, L = ligOku();
  if (!LISTE[a] || LISTE[a].durum !== 'tamam') LISTE[a] = { durum: 'bekliyor' };
  yerliGonder({ is: 'lig', k, kapsam, puan: L[k].enIyi, bas: HAFTA0 + (L.hafta - 1) * HAFTA_MS });
}
// { k, kapsam, durum: tamam | kapali | baglanti | hafta, liste: [{ sira, ad, puan, ben }], ben: { sira, puan }, toplam, gecen: { sira, toplam }, meydan }
window.poyrazLig = m => {
  // Game Center'a yeni girildi: bekleyen puanlar gitsin, açık ekran yenilensin
  if (m.girdi) { for (const k in YARIS) if (ligOku()[k].enIyi) ligIste(k, 'herkes'); if (H.menu === 'lig' && $('#sahne').hidden) { ligIste(ligOku().secili); ligTazele(); } return; }
  const a = m.k + m.kapsam, once = LISTE[a]; LISTE[a] = m;
  // Yeni puan Apple'ın listesine birkaç saniye geç düşebilir, bir kez daha sor
  if (m.durum === 'tamam' && ligOku()[m.k].enIyi > (m.ben ? m.ben.puan : 0) && !(once && once.tekrar)) { m.tekrar = 1; setTimeout(() => ligIste(m.k, m.kapsam), 4000); }
  if (H.menu === 'lig' && $('#sahne').hidden) ligTazele(); else if (S && S.lig) { if (H.kutla.length) katmanCiz(); ciz(true); }
};
const ligEnIyi = k => Math.max(ligOku()[k].enIyi, LISTE[k + 'herkes'] && LISTE[k + 'herkes'].ben ? LISTE[k + 'herkes'].ben.puan : 0);
// Yarış şu an bitse kaçıncı olunur? Liste bilinmiyorsa ya da daha aşağıdaysa söylemez.
function ligTahmin(puan = ligPuan()) {
  const l = LISTE[S.lig.k + 'herkes']; if (!l || l.durum !== 'tamam') return 0;
  const o = l.liste.filter(x => !x.ben), n = o.filter(x => x.puan > puan).length; return n < o.length || l.toplam <= l.liste.length ? n + 1 : 0;
}
const sirali = n => n + (DIL === 'en' ? '' : '.');
const ligAd = t => `<span lang="en" class="bos kes ligAd">${kac(t)}</span>`;
function ligListe(k) {
  const L = LISTE[k + ligKapsam()], bos = (i, b, m, d = '') => `<div class="ligBos">${ikon(i)}<h3>${b}</h3><p class="k">${m}</p>${d}</div>`, tekrar = `<button class="dug" data-a="yarisTazele">${ikon('don')}Tekrar dene</button>`;
  if (!YERLI) return bos('kupa', 'Kendi rekorunla yarış', MAGAZA_NO ? 'Herkesin sıralaması iPhone ve iPad uygulamasında. Burada puanın yalnız sana görünür.' : 'Sıralama tablosu yakında gelecek iPhone ve iPad uygulamasında. Burada puanın yalnız sana görünür.');
  if (!L || L.durum === 'bekliyor') return bos('saat', 'Sıralama geliyor', 'Game Center\'a soruluyor.');
  if (L.durum === 'kapali') return bos('kupa', 'Game Center kapalı', 'Sıralamaya girmek için Game Center\'a giriş yap. Puanın o zaman kendiliğinden yollanır.', `<button class="dug ana" data-a="yarisGC">Giriş yap</button>`);
  if (L.durum === 'baglanti') return bos('dunya', 'Sıralamaya ulaşılamadı', 'Yine de yarışabilirsin. İnternet gelince puanın yollanır.', tekrar);
  if (L.durum === 'hafta') return bos('takvim', 'Haftalar uyuşmuyor', 'Cihazının tarih ve saatini kontrol et.', tekrar);
  if (!L.liste.length) return ligKapsam() === 'arkadas' ? bos('personel', 'Arkadaşların daha yarışmadı', 'Bu hafta ilk sen ol, sonra onları çağır.') : bos('kupa', 'Tahta daha boş', 'Bu haftanın ilk puanını sen yaz.');
  const satir = r => `<li class="${r.ben ? 'ben' : ''} ${r.sira <= 3 ? 'ilk' + r.sira : ''}"><b class="dar">${r.sira}</b>${ligAd(r.ad || S.ad)}<span class="dar">${para(r.puan)}</span></li>`;
  return `<ol class="ligListe kaydir">${L.liste.map(satir).join('')}</ol>${L.ben && !L.liste.some(r => r.ben) ? `<ol class="ligListe ligBen">${satir({ ...L.ben, ben: 1 })}</ol>` : ''}`;
}
function ligHtml() {
  const L = ligOku(), k = L.secili, y = YARIS[k], b = L[k], h = haftaKural(L.hafta), acik = k === 'tr' || tamMi(), l = LISTE[k + 'herkes'], iyi = ligEnIyi(k), gecen = l && l.gecen, sira = l && l.ben ? l.ben.sira : 0;
  const say = (v, ad) => `<div><b class="dar">${v}</b><span class="k">${ad}</span></div>`;
  return sahneArka(`<div class="ligE"><header class="sat"><button class="kapa" data-a="anaMenu" aria-label="Geri">${ikon('sol')}</button><h1 class="dar">Haftalık Lig</h1><span class="bos"></span><span class="hap t ligSure">${ikon('saat')}${ligKalan()} kaldı</span></header>
  <div class="ligG"><section class="ligSol"><div class="bolme">${Object.keys(YARIS).map(x => `<button data-a="yarisSec:${x}" class="${x === k ? 'sec' : ''}" aria-pressed="${x === k}">${YARIS[x].ad}</button>`).join('')}</div>
  <div class="kart ligKart"><div class="ligRes" style="${g(y.resim)}"><span class="hap">${y.not}</span></div><div class="ligKural"><span class="simge">${ikon(h.ikon)}</span><div class="bos"><h3>${h.ad}</h3><p class="k">${h.not}</p></div></div>
  <div class="ligSay">${say(iyi ? para(iyi) : '–', 'en iyi puanın')}${YERLI ? say(sira ? sirali(sira) : '–', 'sıran') : ''}${say(b.deneme, 'biten yarış')}</div></div>
  ${!acik ? `<button class="dug altin ligDug" data-a="yarisGir:${k}">${ikon('dunya')}Tam sürümde</button>` : `<button class="dug ana ligDug" data-a="yarisGir:${k}">${ikon('oynat')}${b.kayit ? 'Devam et, ' + b.kayit.gun + '. gün' : b.deneme ? 'Yeniden yarış' : 'Yarışa başla'}</button>`}</section>
  <section class="kart ligSag"><div class="sat ligBas">${YERLI ? `<div class="bolme">${[['herkes', 'Herkes'], ['arkadas', 'Arkadaşlar']].map(([x, ad]) => `<button data-a="yarisKapsam:${x}" class="${x === ligKapsam() ? 'sec' : ''}" aria-pressed="${x === ligKapsam()}">${ad}</button>`).join('')}</div>` : '<h3>Sıralama</h3>'}<span class="bos"></span>${l && l.meydan ? `<button class="dug kucuk" data-a="yarisMeydan">${ikon('meydan')}Meydan oku</button>` : ''}</div>
  ${ligListe(k)}<p class="k ligAlt">${gecen && gecen.sira ? `Geçen hafta ${gecen.toplam} kişi arasında ${gecen.sira}. oldun.` : 'Herkes aynı parayla başlar. 7 oyun günü sonunda şirketi en değerli olan kazanır.'}</p></section></div></div>`);
}
function ligCiz() { H.menu = 'lig'; $('#sahne').hidden = true; koy($('#katman'), ligHtml()); }
function ligTazele() { const e = $('.ligListe'), y = e ? e.scrollTop : 0; yaz($('#katman'), ligHtml()); const n = $('.ligListe'); if (n) n.scrollTop = y; }
function ligAc(k) { if (k) ligOku().secili = k; ligCiz(); ligIste(ligOku().secili); if (ligKapsam() !== 'herkes') ligIste(LIG.secili, 'herkes'); }

// --- yarışa giriş ve çıkış ---
function ligGir(k) {
  const L = ligOku(), a = S; kaydet(); ANA = a; sira.length = 0;
  if (L[k].kayit) { S = L[k].kayit; tamamla(); } else { yeniOyun(a.ad, a.renk, a.desen, { k, hafta: L.hafta }); S.gazeteAc = a.gazeteAc; }
  S.ses = a.ses; if (a.titresim !== undefined) S.titresim = a.titresim;
  const yeni = !L[k].kayit; sifirla(); basla(); ligIste(k, 'herkes');
  if (yeni) bildir('Yarış başladı. 7 gün sonra şirketin ne kadar ederse puanın o.');
}
function ligCik(birak) {
  const k = S.lig.k, yarim = S; if (birak) LIG[k].kayit = null; else kaydet();
  ANA.ses = yarim.ses; if (yarim.titresim !== undefined) ANA.titresim = yarim.titresim;
  S = ANA; ANA = null; sira.length = 0; ligYaz(); sifirla(); H.yokken = (H.yokken || 0) + yokkenKazanc(); kaydet(); ligAc(k);
}
// Son günün gece yarısında motor haber verir
function ligSon() {
  const k = S.lig.k, L = LIG[k], puan = S.lig.puan, once = L.enIyi, gec = S.lig.hafta !== ligHafta();
  if (H.iflas) return; if (!gec) { L.deneme++; if (puan > once) L.enIyi = puan; } H.kutla.length = 0;
  H.panel = H.P = H.A = H.D = null; H.gazete = false; kutla({ tur: 'lig', k, puan, once, gec }); if (!gec) ligIste(k, 'herkes');
}
function ligKutla(K) {
  const L = LISTE[K.k + 'herkes'], ben = L && L.durum === 'tamam' && L.ben && L.ben.puan >= K.puan && K.puan > K.once ? L.ben.sira : 0, en = S.filo.slice().sort((a, b) => UCAKLAR[b.tip].p - UCAKLAR[a.tip].p)[0], hat = Object.keys(S.hatlar).sort((a, b) => HATLAR[b].slot - HATLAR[a].slot)[0];
  const alt = K.gec ? 'Hafta bittiği için bu puan sıralamaya girmedi. Yeni hafta seni bekliyor.' : ben ? `${YARIS[K.k].ad}, şu an ${ben}. sıradasın.` : !K.once ? 'Haftanın ilk puanını yazdın. İstediğin kadar yeniden yarışabilirsin.' : K.puan > K.once ? `Kendi rekorunu ${para(K.puan - K.once)} farkla geçtin.` : `Bu haftaki en iyi puanın ${para(K.once)}. Bir daha dene.`;
  return [`<div class="madalyon">${ikon('kupa')}</div>`, para(K.puan), alt, `<div class="kart yeni"><span class="yRes" style="${g('apron-dusk')}">${ucakImg(en.tip, S.renk, 1, 1, S.desen)}</span><b>${S.filo.length} uçak</b><small>En büyüğü ${UCAKLAR[en.tip].ad}</small></div><div class="kart yeni">${resimKutu(HATLAR[hat].resim, 'yRes')}<b>${Object.keys(S.hatlar).length} hat</b><small>En değerlisi ${HATLAR[hat].ad}</small></div><div class="kart yeni">${resimKutu('menu/personel', 'yRes')}<b>${Math.round(S.sayac.yolcu - seviyeSinir(YARIS[K.k].sv)).toLocaleString(YEREL())} yolcu</b><small>7 günde taşıdın</small></div>`];
}

// --- oyun içindeki parçalar: merkezdeki şerit, Lig paneli ---
const LIG_CANLI = { ligPuan: () => para(ligPuan()) }, LIG_EN = { ligGun: () => 100 * (S.gun - 1 + S.dk / 1440) / LIG_GUN };
const ligKalanGun = () => S.gun < LIG_GUN ? LIG_GUN - S.gun + 1 + ' gün kaldı' : S.gun === LIG_GUN ? 'Son gün' : 'Bitti';
const ligSerit = () => `<button class="cam hedefCam" style="right:.8rem" data-a="panel:lig"><span class="sari">${ikon('kupa')}</span><span class="hAd"><span class="kes">${YARIS[S.lig.k].ad}</span>${cubuk('ligGun', 'var(--sari)')}</span><span class="dar">${C('ligPuan')}</span><span class="hap y">${ligKalanGun()}</span></button>`;
const ligKutu = () => { const n = ligTahmin(); return n ? 'Şimdilik ' + n + '.' : ligKalanGun(); };
function ligPanelUst() {
  if (!S.lig) return `<div class="kart oge ligCagri"><span class="simge">${ikon('kupa')}</span><div class="bos"><h3>Haftalık Lig</h3><div class="k">Herkes aynı şirketle başlar, ${ligKalan()} kaldı</div></div><button class="dug ana" data-a="yarisAc">Bak</button></div>`;
  const n = ligTahmin(), iyi = ligEnIyi(S.lig.k);
  return `<div class="kart ligDurum"><div class="ligSay"><div><b class="dar">${C('ligPuan')}</b><span class="k">şirket değerin</span></div><div><b class="dar">${iyi ? para(iyi) : '–'}</b><span class="k">en iyi puanın</span></div><div><b class="dar">${n ? sirali(n) : '–'}</b><span class="k">şimdi bitse</span></div></div><p class="k">Uçak, hat, yatırım ve kasadaki para puan getirir. Borç ve bitmemiş işlerin avansı düşülür.</p></div>`;
}
const ligAyar = () => `<div class="kart oge"><span class="simge">${ikon('cik')}</span><div class="bos"><h3>Yarıştan çık</h3><div class="k">Yarış kaldığı yerde bekler</div></div><button class="dug" data-a="anaMenu">Çık</button></div><div class="kart oge"><span class="simge">${ikon('don')}</span><div class="bos"><h3>Yarışı bırak</h3><div class="k">Bu yarış silinir, ana şirketine dokunulmaz</div></div><button class="dug" data-a="panel:sifirla">Bırak</button></div>`;
const ligBirakPanel = () => panelBas('Yarışı bırak', YARIS[S.lig.k].ad + ', ' + S.gun + '. gün') + `<p style="font-size:1.5rem;line-height:2.1rem">Bu yarış silinir ve puan yazılmaz. En iyi puanın durur, istediğin zaman yeniden başlayabilirsin.</p><div class="sat" style="margin-top:auto"><button class="dug bos" data-a="panel:ayar">Vazgeç</button><button class="dug ana bos" data-a="sil">Yarışı bırak</button></div>`;
const ligMenuDug = () => { const L = ligOku(), k = L.tr.kayit ? 'tr' : L.dunya.kayit ? 'dunya' : ''; return `<button class="dug ligMenu" data-a="yarisAc:${k}">${ikon('kupa')}<b class="bos">Haftalık Lig</b><small>${k ? YARIS[k].ad + ' sürüyor' : ligKalan() + ' kaldı'}</small></button>`; };

const LIG_EYLEM = {
  yarisAc: k => { if (S.lig) return ligCik(); kaydet(); H.panel = null; $('#sahne').hidden = true; ligAc(k); },
  yarisSec: k => { ligOku().secili = k; ligYaz(); ligIste(k); if (ligKapsam() !== 'herkes') ligIste(k, 'herkes'); ligTazele(); },
  yarisKapsam: x => { H.ligKapsam = x; ligIste(ligOku().secili); ligTazele(); },
  yarisTazele: () => { ligIste(ligOku().secili); ligTazele(); },
  yarisGir: k => { if (k === 'dunya' && !tamMi()) { H.ligden = true; return TAM_EYLEM.tam(); } ligGir(k); },
  yarisGC: () => yerliGonder({ is: 'gameCenter', dil: DIL, k: ligOku().secili }),
  yarisMeydan: () => yerliGonder({ is: 'meydan' }),
};
