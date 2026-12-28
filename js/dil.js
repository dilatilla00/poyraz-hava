// Oyunun dili. Metinler kodda Türkçe durur, ekrana yazılırken İngilizceye çevrilir. Böylece eski kayıtlar da iki dilde açılır.
const DIL_KAYIT = 'poyraz-dil';
let DIL = (() => {
  const oku = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const secili = oku(DIL_KAYIT); if (secili === 'tr' || secili === 'en') return secili;
  const kayit = oku('poyraz-hava-v1'); if (kayit) try { return JSON.parse(kayit).dil || 'tr'; } catch (e) { return 'tr'; }
  return /^tr/i.test((window.POYRAZ_YERLI && POYRAZ_YERLI.dil) || navigator.language || 'tr') ? 'tr' : 'en';
})();
const acik = () => DIL === 'en' ? 'On' : 'Açık';   // düğmelerde. Sözlükteki Açık hava durumu içindir
const YEREL = () => DIL === 'en' ? 'en-US' : 'tr-TR';
const EKSIK_METIN = new Set();
let ceviriBellek = new Map(), sozluk = null, kaliplar = null;
function sozlukKur() {
  sozluk = new Map(); kaliplar = [];
  for (const satir of INGILIZCE.trim().split('\n')) {
    const [tr, en] = satir.split('|'); if (!/[*#]/.test(tr)) { sozluk.set(tr, en); continue; }
    // Kalıpta * her şey, # yalnız sayı. Sona bitişik * boş da kalabilir: "Sabrı*" hem "Sabrı" hem "Sabrı: 2" için
    let re = ''; const yan = []; let no = 0;
    [...tr].forEach((h, n) => {
      if (h === '#') { re += '([\\d.,]*\\d)'; no++; } else if (h !== '*') re += h.replace(/[.+?^${}()|[\]\\]/, '\\$&');
      else { re += n && n === tr.length - 1 && !/[\s(*]/.test(tr[n - 1]) ? '(.*)' : '(.+?)'; no++; if (tr.slice(n, n + 3) === '* *') yan.push(no); }
    });
    kaliplar.push([new RegExp('^' + re + '$', 's'), en, tr.replace(/[*#]/g, '').length, yan]);
  }
  kaliplar.sort((a, b) => b[2] - a[2]);
}
const TEKIL = /(^|[^\d.,])1 ((?:more )?(?:plane|passenger|day|win|ton|seat|star|flight|deal|manager|route|piece|slot|hour|item|badge|review))s\b( are\b| were\b| need\b)?/g, TEKIL_FIIL = { ' are': ' is', ' were': ' was', ' need': ' needs' };
let sessiz = 0;
const bilinen = t => { sessiz++; const c = cevirIc(t); sessiz--; return sozluk.has(t) || c !== t; };
function kalipla(t, enAz, enCok) {
  for (const [re, en, boy, yan] of kaliplar) {
    if (boy < enAz || boy >= enCok) continue; const m = re.exec(t); if (!m) continue;
    // Yan yana iki değişken: "Gelin tarafı Bodrum" doğru yerden bölünsün
    for (const y of yan) {
      const k = (m[y] + ' ' + m[y + 1]).split(' '); let iyi = 0;
      for (let n = 1; n < k.length; n++) { const a = k.slice(0, n).join(' '), b = k.slice(n).join(' '), puan = (bilinen(a) ? 2 : 0) + (sozluk.has(a) ? 1 : 0) + (bilinen(b) ? 2 : 0) + (sozluk.has(b) || /^[\d.,%₺MKB]+$/.test(b) ? 2 : 0); if (puan && puan >= iyi) { iyi = puan; m[y] = a; m[y + 1] = b; } }
    }
    let i = 0; return en.replace(/\$(\d)|\*/g, (x, n) => cevirParca(m[n ? +n : ++i] || ''));
  }
  return null;
}
function cevirIc(t) {
  if (!/[a-zçğıöşü]{2}/i.test(t)) return t;
  if (sozluk.has(t)) return sozluk.get(t);
  if (t.length > 2 && t[0] === '"' && t.indexOf('"', 1) === t.length - 1) return '"' + cevirIc(t.slice(1, -1)) + '"';
  const l = t.replace(/\. (?=["A-ZÇĞİÖŞÜ₺])|([^\d])\. (?=\d)/g, (m, o = '') => o + '.\n').split('\n'), cumle = l.length > 1; let c = t.length < 500 ? kalipla(t, cumle ? 12 : 0, 999) : null; if (c !== null) return c;
  if (cumle) { if (l.some(bilinen)) return l.map(cevirIc).join(' '); if ((c = kalipla(t, 0, 12)) !== null) return c; }
  const ekli = /^(.+)['’][a-zçğıöşü]{1,5}$/.exec(t); if (ekli && sozluk.has(ekli[1])) return sozluk.get(ekli[1]);
  const uc = /^([,.:(]\s*)?(.*?)([,.:)…]*)$/s.exec(t); if ((uc[1] || uc[3]) && uc[2] !== t) return (uc[1] || '') + cevirIc(uc[2]) + uc[3];
  if (t.includes(', ')) return t.split(', ').map(cevirIc).join(', ');
  if (!sessiz && /[A-Za-zÇĞİÖŞÜçğıöşü]{3}/.test(t)) EKSIK_METIN.add(t);
  return t;
}
const cevirParca = p => { const g = p.trim(); return g ? p.replace(g, () => cevirIc(g)) : p; };
function cevir(t) {
  if (DIL !== 'en' || !t) return t;
  let c = ceviriBellek.get(t); if (c !== undefined) return c;
  if (!sozluk) sozlukKur();
  const g = t.trim().replace(/\s+/g, ' '); if (!g) return t;
  c = (/^\s/.test(t) ? ' ' : '') + cevirIc(g) + (/\s$/.test(t) ? ' ' : '');
  c = c.replace(/%\s?(\d[\d.,]*\d|\d)/g, '$1%').replace(TEKIL, (m, once, ad, fiil) => once + '1 ' + ad + (TEKIL_FIIL[fiil] || '')).replace(/([^s]s)'s\b/g, "$1'");
  if (ceviriBellek.size > 4000) ceviriBellek = new Map();
  ceviriBellek.set(t, c); return c;
}
function cevirDom(kok) {
  if (DIL !== 'en') return kok;
  const gez = document.createTreeWalker(kok, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, n => n.nodeType === 1 && n.getAttribute('lang') === 'en' ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT);
  for (let n = gez.nextNode(); n; n = gez.nextNode()) {
    if (n.nodeType === 3) { const c = cevir(n.data); if (c !== n.data) n.data = c; }
    else for (const a of ['aria-label', 'placeholder', 'title']) { const v = n.getAttribute(a); if (v) n.setAttribute(a, cevir(v)); }
  }
  return kok;
}
