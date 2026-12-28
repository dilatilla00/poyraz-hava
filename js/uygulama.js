// Oyunu telefona uygulama gibi kurma: yükleme düğmesi, adımlar, kayıt taşıma, internetsiz açılış
// App Store uygulamasının içindeysek kabuk bunu doldurur: { surum, titresim }. Tarayıcıda ve ana ekrana eklenmiş oyunda yoktur.
const YERLI = window.POYRAZ_YERLI || null;
const yerliGonder = m => { if (YERLI) webkit.messageHandlers.oyun.postMessage(m); };
// Titreşim yalnız iPhone uygulamasında var: 'dokun', 'iyi', 'kotu'
const titre = tur => { if (YERLI && YERLI.titresim && !(S && S.titresim === false)) yerliGonder({ is: 'titre', tur }); };
// Kazanılan rozetler Game Center'a başarı olarak gider, kabuk yalnız eksik olanları yollar
// Apple'ın puan penceresi iyi bir anın ardından istenir: ilk günden sonra ve en çok dört ayda bir. Çıkıp çıkmayacağına Apple karar verir.
const PUAN_KAYIT = 'poyraz-puan', GUN_MS = 864e5;
function puanZamani(K) {
  if (!K || S.lig || !(K.tur === 'lig' ? !K.gec && K.once && K.puan > K.once : K.tur === 'seviye' ? K.n >= 5 : ['kupa', 'rakip', 'muze', 'uzay', 'son'].includes(K.tur))) return false;
  try {
    const zaman = +localStorage.getItem(PUAN_KAYIT); if (zaman > Date.now()) return false;
    localStorage.setItem(PUAN_KAYIT, Date.now() + (zaman ? 120 : 1) * GUN_MS); return !!zaman;
  } catch (e) { return false; }
}
const puanIste = K => { if (YERLI && puanZamani(K)) setTimeout(() => yerliGonder({ is: 'puan' }), 700); };
const rozetYolla = yeni => { if (S && !S.lig) yerliGonder({ is: 'rozet', hepsi: Object.keys(S.rozet), yeni: yeni || '' }); };
let kurOnay = null; // tarayıcının kendi yükleme penceresi (Android ve bilgisayarda Chrome)
Object.assign(IKON, {
  indir: '<path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M5 21h14"/>',
  paylas: '<path d="M12 15V3"/><path d="m8 7 4-4 4 4"/><path d="M8 10H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-2"/>',
  ucNokta: '<g fill="currentColor"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></g>',
  artiKare: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8"/><path d="M8 12h8"/>',
  dil: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  titresim: '<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4.500 8v8M1.500 10v4M19.500 8v8M22.500 10v4"/>',
  kopya: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
});
const KAYIT_ETIKET = 'POYRAZ:';
const uygulamaMi = () => navigator.standalone === true || matchMedia('(display-mode: standalone)').matches || (matchMedia('(display-mode: fullscreen)').matches && !document.fullscreenElement);
const iosMu = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const kurulur = () => !uygulamaMi() && (!!kurOnay || matchMedia('(pointer:coarse)').matches);
const kurDug = () => kurulur() ? `<button class="kapa kurHap" data-a="kur">${ikon('indir')}Telefona yükle</button>` : '';
// iPhone'da ana ekrandaki uygulama Safari'nin kaydını göremez, oyuncu kaydını kendi taşır
const yapistirDug = () => uygulamaMi() && !YERLI && iosMu() && !S ? `<button class="dug" data-a="kayitYapistir">${ikon('kopya')}Safari'deki kaydımı getir</button>` : '';

function kurCiz() {
  H.menu = 'kur';
  const adim = iosMu() ? [
    ['paylas', 'Paylaş\'a dokun', 'Oyunu Safari\'de aç. Kutudan çıkan ok işaretine dokun. Göremezsen adres çubuğundaki menüde Paylaş yazar.'],
    ['artiKare', 'Ana Ekrana Ekle', 'Listeyi aşağı kaydır ve bu satırı seç.'],
    ['ucak', 'Ekle\'ye bas', 'İkon ana ekranına gelir. Oyunu artık oradan aç.'],
  ] : [
    ['ucNokta', 'Menüyü aç', 'Oyunu Chrome\'da aç, sağ üstteki üç noktaya dokun.'],
    ['indir', 'Ana ekrana ekle', 'Bu satırı seç. Bazı telefonlarda "Uygulamayı yükle" yazar.'],
    ['ucak', 'Yükle\'ye bas', 'İkon ana ekranına gelir. Kaydın da oradan devam eder.'],
  ];
  koy($('#katman'), sahneArka(`<div class="nasil"><div class="sat"><button class="kapa" data-a="anaMenu" aria-label="Geri">${ikon('sol')}</button><h1 class="dar" style="font-size:3rem">Telefona yükle</h1></div>
  <div class="adimlar">${adim.map(([i, b, m], n) => `<div class="kart"><span class="ares kurIkon">${ikon(i)}</span><div><h3>${n + 1}. ${b}</h3><p class="k">${m}</p></div></div>`).join('')}</div>
  ${iosMu() && S ? `<div class="kart kurKayit"><div class="bos"><h3>Kaydını yanında götür</h3><p class="k">Şimdi kopyala. Uygulamayı ilk açışında "Safari'deki kaydımı getir"e, sonra çıkan "Yapıştır"a dokun.</p></div><button class="dug ana" data-a="kayitKopyala">${ikon('kopya')}Kaydımı kopyala</button></div>` : ''}</div>`));
}

const UYG_EYLEM = {
  kur: () => {
    if (!kurOnay) return kurCiz();
    const o = kurOnay; kurOnay = null; o.prompt(); o.userChoice.catch(() => {}).then(() => anaMenu());
  },
  kayitKopyala: () => {
    kaydet();
    navigator.clipboard.writeText(KAYIT_ETIKET + JSON.stringify(S)).then(() => bildir('Kaydın kopyalandı. Şimdi uygulamayı ekle.', 'iyi')).catch(() => bildir('Telefon kopyalamaya izin vermedi.', 'kotu'));
  },
  kayitYapistir: () => {
    if (S) return;
    navigator.clipboard.readText().then(t => {
      t = t.trim(); let s = null;
      if (t.startsWith(KAYIT_ETIKET)) try { s = JSON.parse(t.slice(KAYIT_ETIKET.length)); } catch (e) { /* bozuk metin */ }
      if (!s || s.v !== 1 || !Array.isArray(s.filo) || !s.hatlar) return bildir('Kopyalanmış kayıt yok. Önce Safari\'de "Kaydımı kopyala"ya bas.', 'kotu');
      localStorage.setItem(AYAR.kayit, JSON.stringify(s));
      if (!yukle()) { kaydiSil(); return bildir('Bu kayıt açılamadı.', 'kotu'); }
      H.sesKapali = !S.ses; anaMenu(); bildir('Kaydın geldi, kaldığın yerden devam et.', 'iyi');
    }).catch(() => bildir('Yapıştırma izni gerekiyor, tekrar dene.', 'kotu'));
  },
};

const menuTazele = () => { if (H.menu === 'ana' && $('#sahne').hidden) anaMenu(); };
addEventListener('beforeinstallprompt', e => { e.preventDefault(); kurOnay = e; menuTazele(); });
addEventListener('appinstalled', () => { kurOnay = null; bildir('Oyun ana ekranına eklendi.', 'iyi'); menuTazele(); });
if (!YERLI && 'serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { /* internetsiz açılış olmaz, oyun yine çalışır */ }));
