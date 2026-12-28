// Anlaşmalar ve harcama yerleri: sponsorluk, iş anlaşması, ortaklık, genel merkez, müze, patronun hayatı.
// motor.js'ten sonra yüklenir. Üstte sayılar, altta kurallar var. Ekranla ilgili hiçbir şey burada yok.
// Takım, firma ve kişi adlarının hepsi uydurmadır.

const SEZON = 20;      // bir sponsorluk kaç gün sürer

// gun: üç paketin en düşük günlük ücreti, oran: şirket büyüyünce ücretin bilet gelirine oranı
// talep: üç paketin yolcu artışı. hat: hangi şehirlerde, bolge: 'yd' yurt dışı, 'uzak' uzak hatlar, ikisi de yoksa her yerde
// is: ne yaptıkları, sans: [kazanma, beraberlik], ara: kaç günde bir, saat: günün hangi dakikasında, esik: kupa için kaç başarı
const SPONSOR = {
  kordon: { ad: 'Kordon Gücü', dal: 'Futbol, amatör lig', sv: 2, renk: '#1F9E93', gun: [30, 50, 100], hat: ['ADB'], talep: [.08, .14, .22], paket: ['Kol reklamı', 'Göğüs reklamı', 'Stat ismi'], is: 'mac', sans: [.5, .24], ara: 2, saat: 900, esik: 6, metin: 'İzmir\'in en küçük stadı, en gürültülü tribünü.' },
  leylek: { ad: 'Leylek Yolu Vakfı', dal: 'Doğa', sv: 3, renk: '#4F9E5B', gun: [40, 80, 170], oran: [.0026, .0052, .0091], itibar: [.8, 1.6, 3], paket: ['Yuva sahiplen', 'Rota gözcüsü', 'Ana destekçi'], metin: 'Göç yolundaki yuvaları koruyorlar. Destekledikçe uçaklarına kuş çarpmaz.' },
  smac: { ad: 'Marmara Smaç', dal: 'Kadın voleybol', sv: 4, renk: '#D6457F', gun: [80, 170, 310], hat: ['ESB', 'ADB', 'AYT', 'TZX', 'COV'], talep: [.05, .08, .13], paket: ['Kol reklamı', 'Göğüs reklamı', 'Salon ismi'], is: 'set', sans: [.68, 0], ara: 2, saat: 1080, esik: 7, metin: 'Smaçları bavuldan hızlı. Beş şehirde salon doluyor.' },
  dizi: { ad: 'Peribacası Sokağı', dal: 'Televizyon dizisi', sv: 5, renk: '#B0703C', gun: [80, 150, 270], hat: ['NAV'], talep: [.18, .3, .45], paket: ['Jenerikte logo', 'Bir sahne', 'Başrolde uçağın'], is: 'reyting', sans: [.52, 0], ara: 2, saat: 1230, esik: 6, metin: 'Herkes komşusunun sırrını biliyor, kimse söylemiyor. Kapadokya\'da çekiliyor.' },
  ralli: { ad: 'Toros Ralli', dal: 'Motor sporu', sv: 7, renk: '#E0383E', gun: [250, 470, 840], oran: [.0059, .0104, .0175], bolge: 'yd', talep: [.04, .07, .11], paket: ['Kaput çıkartması', 'Yan kapılar', 'Bütün araç'], is: 'yaris', sans: [.45, 0], ara: 3, saat: 840, esik: 3, metin: 'Yarışlar yurt dışında yayınlanıyor. Kopilot haritayı ters tutmazsa podyum yakın.' },
  roket: { ad: 'Lise Roket Kulübü', dal: 'Bilim', sv: 8, renk: '#7450DB', gun: [170, 320, 580], oran: [.0026, .0046, .0078], yakit: [.02, .035, .055], paket: ['Yakıt parası', 'Yeni atölye', 'Fırlatma rampası'], is: 'firlatma', sans: [.55, 0], ara: 4, saat: 780, esik: 3, metin: 'On yedi yaşındalar. Buluşları uçaklarının yakıtını azaltıyor.' },
  sef: { ad: 'Şef Defne ile Sofrada', dal: 'Yemek programı', sv: 9, renk: '#E5A823', gun: [270, 520, 910], oran: [.0046, .0084, .0137], mem: [3, 5, 8], paket: ['Mutfak önlüğü', 'Menü danışmanlığı', 'Uçakta canlı yayın'], is: 'reyting', sans: [.55, 0], ara: 2, saat: 1140, esik: 6, metin: 'Uçak yemeğini o yazıyor. Künefe konusunda pazarlık yok.' },
  atlas: { ad: 'Atlas İstanbul', dal: 'Futbol, birinci lig', sv: 11, renk: '#27449C', gun: [720, 1300, 2210], oran: [.0117, .0208, .0338], talep: [.05, .08, .13], paket: ['Kol reklamı', 'Göğüs reklamı', 'Stat ismi'], is: 'mac', sans: [.5, .24], ara: 2, saat: 1200, esik: 6, metin: 'Maç günü şehirde trafik durur. Formanın önünde senin adın yazar.' },
  yelken: { ad: 'Okyanus Yelken Takımı', dal: 'Dünya turu', sv: 15, renk: '#0E7F9E', gun: [2340, 4160, 7150], oran: [.0143, .0247, .039], bolge: 'uzak', talep: [.1, .16, .25], paket: ['Yelkende logo', 'Teknenin adı', 'Takımın adı'], is: 'yaris', sans: [.45, 0], ara: 3, saat: 720, esik: 3, metin: 'Rio, Cape Town, Tokyo. Rüzgâr nereye, onlar oraya, yolcular peşlerinden.' },
};
const RAKIP_TAKIM = ['Toros Gücü', 'Bozkır Atlıları', 'Liman Fırtına', 'Kule Spor', 'Dağ Keçileri', 'Yayla Yıldızı', 'Demiryolu SK', 'Körfez Yunusları', 'Zeytinlik SK', 'Pamuk Aslanları', 'Çınaraltı', 'Rüzgârgülü SK'];

// --- süreli iş anlaşmaları: firma adı, yüzü ve ne istediği ---
const IS_TUR = {
  yolcu: { firma: [['Güneş Tur', 6], ['Mor Valiz Turizm', 10], ['Ufuk Gezi', 1], ['Dernekler Birliği', 13]], ikon: 'personel', ad: (o, s) => s + ' turu', metin: 'Biletleri onlar satıyor, sen uçuruyorsun.' },
  sefer: { firma: [['Kalkınma Ajansı', 12], ['Belediye Başkanlığı', 13], ['Ticaret Odası', 4]], ikon: 'ucak', ad: (o, s) => s + ' seferleri', metin: 'Şehir uçak istiyor, masrafın çoğunu onlar karşılıyor.' },
  yuk: { firma: [['Martı Posta', 7], ['Bereket Gıda', 3], ['Çeyiz Mobilya', 14]], ikon: 'koli', ad: () => 'Yük anlaşması', metin: 'Hangi hattan gittiği fark etmez, yeter ki gitsin.' },
  ucuz: { firma: [['Öğrenci Birliği', 9], ['Genç Yurtlar', 5], ['Asker Aileleri Derneği', 2]], ikon: 'bilet', ad: (o, s) => s + ' ucuz bilet', metin: 'Bileti sınırın altında tut, aradaki farkı her gün ödesinler.' },
  giydir: { firma: [['Kuzey Kahve', 8, 7, 7], ['Çıtır Simit', 11, 6, 2], ['Pembe Diş Macunu', 1, 10, 3], ['Zümrüt Banka', 12, 8, 1], ['Mor Oyuncak', 10, 9, 6]], ikon: 'firca', ad: (o, s) => 'Reklam uçağı', metin: 'Uçağını kendi renklerine boyatıyorlar. Süre bitince eski boyasına döner.' },
  itibar: { firma: [['Yastık Otelleri', 14], ['Seyyah Dergisi', 5], ['Bayram Bankası', 4]], ikon: 'yildiz', ad: () => 'Güven anlaşması', metin: 'Adlarını senin yanına yazacaklar, itibarına bakıyorlar.' },
};

// --- kalıcı ortaklıklar: imza bir kere, pay her gün bilet gelirinden, ucak: uçak başına günlük ---
const ORTAK = {
  site: { ad: 'Biletçi Teyze', dal: 'Bilet sitesi', sv: 3, imza: 800, pay: .026, talep: .09, renk: '#F0709E', etki: 'Bütün hatlarda %9 fazla yolcu' },
  kahve: { ad: 'Kuzey Kahve', dal: 'Kahve zinciri', sv: 3, imza: 1500, ucak: 9, mem: 3, ikram: .35, renk: '#8A5A3C', etki: 'İkram %35 ucuzlar, memnuniyet 3 puan artar' },
  mil: { ad: 'Mil kartı', dal: 'Sadakat programı', sv: 4, imza: 3000, pay: .012, talep: .05, renk: '#4C7DF0', etki: 'Yolcu sana geri döner, talep %5 artar' },
  sigorta: { ad: 'Şemsiye Sigorta', dal: 'Uçak sigortası', sv: 5, imza: 1200, deger: .0004, bakim: .5, renk: '#18A7B5', etki: 'Bakım ve arıza yarı fiyatına iner' },
  damla: { ad: 'Damla Yakıt', dal: 'Yakıt tedarikçisi', sv: 6, gun: 15, yakit: .1, renk: '#E5A823', etki: '15 gün boyunca yakıt %10 ucuz' },
  kod: { ad: 'Spree Hava', dal: 'Ortak uçuş', sv: 7, imza: 9000, pay: .01, talep: .2, hat: ['BER', 'AMS', 'LHR', 'CDG'], renk: '#5B8C3A', etki: 'Berlin, Amsterdam, Londra ve Paris\'te %20 fazla yolcu' },
  ittifak: { ad: 'Yedi Deniz İttifakı', dal: 'Havayolları birliği', sv: 12, imza: 60000, pay: .018, talep: .15, bolge: 'yd', prestij: 3, renk: '#27449C', etki: 'Bütün yurt dışı hatlarda %15 fazla yolcu' },
};

// --- genel merkez: her kat yeni anlaşma yeri açar ---
const MERKEZLER = [
  { ad: 'Kiralık konteyner', p: 0, sv: 1, pr: 0, not: 'Yazın fırın, kışın buzdolabı. Ama kira ucuz.' },
  { ad: 'Bahçeli ofis', p: 3500, sv: 3, pr: 1, not: 'Çay bahçede içiliyor, toplantı da orada.' },
  { ad: 'Taş bina', p: 14000, sv: 6, pr: 3, not: 'Merdiveni gıcırdıyor, adresi iyi.' },
  { ad: 'Cam plaza', p: 55000, sv: 10, pr: 6, not: 'Güvenlik görevlisi seni ilk hafta içeri almadı.' },
  { ad: 'İkiz kule', p: 180000, sv: 16, pr: 10, not: 'İki kule arasında yürüyen köprü, köprüde simitçi.' },
  { ad: 'Gökdelen', p: 600000, sv: 22, pr: 16, not: 'Bulutlu günde ofisin güneşli.' },
];

// --- havacılık müzesi ve patronun hayatı ---
const MUZE = {
  planor: { ad: 'Tahta planör', yil: 1909, p: 1500, sv: 3, pr: 1, not: 'Yedi saniye uçmuş, yetmiş yıl anlatılmış.' },
  posta: { ad: 'Çift kanatlı posta uçağı', yil: 1926, p: 5000, sv: 5, pr: 1, not: 'Torpidosunda açılmamış bir mektup var.' },
  deniz: { ad: 'Deniz uçağı', yil: 1934, p: 11000, sv: 7, pr: 2, not: 'Hem iskeleye hem piste yanaşır.' },
  zeplin: { ad: 'Yolcu zeplini', yil: 1931, p: 20000, sv: 9, pr: 2, not: 'Kırk yolcu, bir piyano.' },
  motor: { ad: 'İlk jet motoru', yil: 1944, p: 38000, sv: 11, pr: 3, not: 'Hâlâ çalışıyor, komşular istemiyor.' },
  pervane: { ad: 'Altın pervane', yil: 1958, p: 70000, sv: 14, pr: 3, not: 'Yarışı kazanan pilot onu saksı yapmış.' },
  kapsul: { ad: 'Uzay kapsülü', yil: 1969, p: 140000, sv: 18, pr: 4, not: 'İçi sandığından dar, kokusu metal.' },
  aytasi: { ad: 'Ay taşı', yil: 1972, p: 300000, sv: 22, pr: 5, not: 'Yüz gram. Ziyaretçiler fısıltıyla konuşuyor.' },
};
const PATRON = {
  karavan: { ad: 'Karavan', p: 900, sv: 2, pr: 1, not: 'Pist kenarında kahvaltı.' },
  araba: { ad: 'Klasik araba', p: 3000, sv: 4, pr: 1, not: 'Şoför istemedin, kendin sürüyorsun.' },
  saray: { ad: 'Pist\'e saray', p: 4000, sv: 3, pr: 2, not: 'Kedinin kendi odası, kendi penceresi var.', kedi: true },
  tekne: { ad: 'Tekne', p: 16000, sv: 8, pr: 2, not: 'Adını ilk uçağından aldı.' },
  heykel: { ad: 'Kendi heykelin', p: 34000, sv: 10, pr: 2, not: 'Burnu biraz büyük olmuş, sen beğendin.' },
  yali: { ad: 'Boğaz\'da yalı', p: 90000, sv: 13, pr: 4, not: 'Sabah vapurlar selam veriyor.' },
  ada: { ad: 'Özel ada', p: 350000, sv: 19, pr: 6, not: 'Bir palmiye, bir hamak, sıfır toplantı.' },
  uzay: { ad: 'Uzay yolculuğu', p: 800000, sv: 24, pr: 9, not: 'Aşağı bakıp kendi pistini gösterdin.' },
};

// --- kayıtta eksik olanları tamamla ---
function anlasmaTamamla() {
  const ilk = { sponsor: {}, canli: [], kupa: [], isTeklif: [], isler: [], isDk: 240, ortak: {}, merkez: 0, muze: {}, patron: {}, gelirler: [], defter: [], tanis: {} };
  for (const k in ilk) if (S[k] === undefined) S[k] = ilk[k];
  for (const k of ['anlasma', 'galibiyet', 'sponsor']) if (S.sayac[k] === undefined) S.sayac[k] = 0;
  // Hedef listesine araya yenileri eklendi. Eski kayıtta kaldığı hedef kaymasın.
  if (!S.hedefV) { let i = S.hedef; HEDEF_YENI.forEach(n => { if (i >= n && S.hedef > 0) i++; }); S.hedef = i; S.hedefV = 2; }
}
// Kasadan çıkan ve giren büyük paralar. Banka ekranındaki defterde görünür.
function deftere(ad, tutar) { S.defter.push([S.gun, ad, Math.round(tutar)]); if (S.defter.length > 30) S.defter.shift(); }

// --- ortak hesaplar ---
const ortGelir = () => S.gelirler.length ? S.gelirler.reduce((a, b) => a + b, 0) / S.gelirler.length : Math.max(900, (S.gecmis.slice(-3).reduce((a, b) => a + b, 0) / Math.max(1, S.gecmis.slice(-3).length)) * 1.6);
const uyar = (t, k) => t.hat ? t.hat.includes(k) : t.bolge === 'yd' ? !!HATLAR[k].yd : t.bolge === 'uzak' ? !!HATLAR[k].uzak : true;
const muzeTam = () => Object.keys(MUZE).every(k => S.muze[k]);
const muzeGelir = () => Object.keys(S.muze).reduce((a, k) => a + MUZE[k].p * .004, 0);
const prestij = (s = S) => MERKEZLER[s.merkez].pr + Object.keys(s.muze).reduce((a, k) => a + MUZE[k].pr, 0) + Object.keys(s.patron).reduce((a, k) => a + PATRON[k].pr, 0) + Math.min(10, s.kupa.length) * 2 + Object.keys(s.ortak).reduce((a, k) => a + (ORTAK[k].prestij || 0), 0) + s.rakip.filter(r => r.alindi).length * 2;
const prestijKat = () => 1 + prestij() * .01;
function anlasmaTalep(k) {
  let t = 0;
  for (const s in S.sponsor) if (SPONSOR[s].talep && uyar(SPONSOR[s], k)) t += SPONSOR[s].talep[S.sponsor[s].p];
  for (const o in S.ortak) if (ORTAK[o].talep && uyar(ORTAK[o], k)) t += ORTAK[o].talep;
  return t + (muzeTam() ? .05 : 0);
}
const sponsorTopla = a => Object.keys(S.sponsor).reduce((t, k) => t + (SPONSOR[k][a] ? SPONSOR[k][a][S.sponsor[k].p] : 0), 0);
const ortakTopla = a => Object.keys(S.ortak).reduce((t, k) => t + (ORTAK[k][a] || 0), 0);
const anlasmaYakit = () => sponsorTopla('yakit') + ortakTopla('yakit');
const anlasmaMem = () => sponsorTopla('mem') + ortakTopla('mem');
function anlasmaDeger(s) { let d = 0; for (let i = 1; i <= s.merkez; i++) d += MERKEZLER[i].p * .6; for (const k in s.muze) d += MUZE[k].p * .8; for (const k in s.patron) d += PATRON[k].p * .6; return d; }
const anlasmaGider = x => { S.para -= x; S.bugun.diger += x; S.bugun.anl = (S.bugun.anl || 0) - x; };

// --- sponsorluk ---
const sponsorYer = () => 1 + S.merkez;
const sponsorFiyat = (k, p) => { const t = SPONSOR[k]; return Math.round(Math.max(t.gun[p], (t.oran ? t.oran[p] : 0) * ortGelir()) / 10) * 10; };
const imzaBedeli = g => g * 3;
function sponsorOl(k, p) {
  const t = SPONSOR[k], g = sponsorFiyat(k, p);
  if (S.sponsor[k]) return 'Bu anlaşma zaten sürüyor.';
  if (tamKilit('sponsor', k)) return tamHata();
  if (seviye() < t.sv) return t.sv + '. seviyede açılıyor.';
  if (Object.keys(S.sponsor).length >= sponsorYer()) return 'Yerin dolu. Genel merkezini büyütürsen yeni yer açılır.';
  if (S.para < imzaBedeli(g)) return 'Kasada yeterli para yok.';
  S.para -= imzaBedeli(g); deftere(t.ad + ' imza parası', -imzaBedeli(g));
  S.sponsor[k] = { p, gun: g, kalan: SEZON, say: [0, 0, 0], seri: [], moral: 0, guc: 0, oto: false }; S.sayac.sponsor++; S.tanis[k] = S.tanis[k] || S.gun;
  haber(58, S.ad + ' Hava, ' + t.ad + ' ile anlaştı', t.paket[p] + ' için el sıkışıldı. İmza töreninde kalem bulunamadı, pilot kalemini verdi.', 'anlasma/' + k);
  return null;
}
const cayma = s => Math.round(Math.min(5, s.kalan) * s.gun);
function sponsorBirak(k) {
  const s = S.sponsor[k]; if (!s) return 'Böyle bir anlaşman yok.'; const c = cayma(s); if (S.para < c) return 'Cayma bedeline paran yetmiyor.';
  anlasmaGider(c); deftere(SPONSOR[k].ad + ' cayma bedeli', -c); itibar(-2); delete S.sponsor[k]; S.canli = S.canli.filter(m => m.k !== k); return null;
}
// Maçtan önce verilen prim yalnız sıradaki karşılaşmada işe yarar
const primBedeli = s => Math.max(20, Math.round(s.gun * .8 / 10) * 10);
function primVer(k) { const s = S.sponsor[k]; if (!s) return 'Böyle bir anlaşman yok.'; const b = primBedeli(s); if (s.moral) return 'Primi zaten verdin, sonucu bekle.'; if (S.para < b) return 'Kasada yeterli para yok.'; anlasmaGider(b); s.moral = .15; return null; }
// Futbol ve voleybol canlı oynanır, gerisinin sonucu hemen belli olur
function karsilasma(k) {
  const t = SPONSOR[k], s = S.sponsor[k], z = ZAR() - s.moral - s.guc - s.p * .02, sonuc = z < t.sans[0] ? 0 : z < t.sans[0] + t.sans[1] ? 1 : 2;
  s.moral = 0;
  if (t.is !== 'mac' && t.is !== 'set') return sonucIsle(k, sonuc, null);
  let b, r; if (t.is === 'set') { b = sonuc ? sec([0, 1, 2]) : 3; r = sonuc ? 3 : sec([0, 0, 1, 2]); } else { r = sec([0, 0, 1, 1, 2]); b = sonuc === 1 ? r : 0; if (sonuc === 0) b = r + sec([1, 1, 2, 3]); if (sonuc === 2) { b = sec([0, 0, 1, 2]); r = b + sec([1, 1, 2]); } }
  let an; if (t.is === 'set') { an = [...Array(Math.min(b, 2)).fill('b'), ...Array(Math.min(r, 2)).fill('r')].sort(() => ZAR() - .5); an.push(sonuc ? 'r' : 'b'); if (sonuc ? b > 2 : r > 2) an = an.slice(0, 5); an = an.map((x, i) => [20 * (i + 1), x]); }
  else an = [...Array(b).fill('b'), ...Array(r).fill('r')].map(x => [Math.ceil(rast(2, 89)), x]).sort((x, y) => x[0] - y[0]);
  const m = { k, rakip: sec(RAKIP_TAKIM), dk: 0, sure: t.is === 'set' ? 20 * an.length + 1 : 92, an, i: 0, b: 0, r: 0, sonuc }; S.canli.push(m); duyur('macBasla', m);
}
function canliIlerle(dk) {
  for (const m of [...S.canli]) {
    m.dk += dk;
    while (m.i < m.an.length && m.an[m.i][0] <= m.dk) { m[m.an[m.i][1]]++; m.i++; duyur('gol', { m, biz: m.an[m.i - 1][1] === 'b' }); }
    if (m.dk >= m.sure) { S.canli = S.canli.filter(x => x !== m); if (S.sponsor[m.k]) sonucIsle(m.k, m.sonuc, m); }
  }
}
function sonucIsle(k, sonuc, m) {
  const t = SPONSOR[k], s = S.sponsor[k], kat = 1 + s.p * .5; s.say[sonuc]++; let metin, ek = '';
  if (sonuc === 0) S.sayac.galibiyet++;
  if (m) {
    const sk = m.b + '-' + m.r; metin = t.ad + ' ' + sk + ' ' + m.rakip;
    if (sonuc === 0) { itibar(1.2 * kat); S.etki.push({ tur: 'talep', hat: t.hat && t.hat.length === 1 ? t.hat[0] : undefined, v: .04, gun: 2 }); haber(44, t.ad + ' kazandı, tribün sustu, uçak susmadı', m.rakip + ' karşısında ' + sk + '. Taraftarlar dönüş uçağında marşlarını söyledi.', 'anlasma/' + k); }
    else if (sonuc === 2) { itibar(-.5); haber(24, t.ad + ' yenildi, hakem konuşuluyor', m.rakip + ' karşısında ' + sk + '. Teknik direktör rüzgârı suçladı.', 'anlasma/' + k); }
  } else if (t.is === 'yaris') {
    const d = sonuc ? Math.floor(rast(4, 12)) : sec([1, 2, 3]), odul = sonuc ? 0 : Math.round(s.gun * [0, 3, 2, 1.2][d] / 10) * 10; metin = t.ad + ' ' + d + '. oldu';
    if (!sonuc) { anlasmaGider(-odul); ek = odul; itibar(1.2 * kat); haber(44, t.ad + ' podyuma çıktı', d + '. sıra geldi. Ödülün ' + S.ad + ' Hava payı kasaya girdi.', 'anlasma/' + k); }
  } else if (t.is === 'firlatma') {
    metin = sonuc ? 'Roket rampada kaldı' : 'Roket bulutları geçti';
    if (!sonuc) { itibar(1.4 * kat); haber(46, 'Lise roketi bulutları geçti', 'Öğrenciler sevinçten ağladı, fizik öğretmeni gözlüğünü kırdı.', 'anlasma/' + k); } else haber(26, 'Roket rampada bekledi', 'Bir kablo ters takılmış. Çocuklar "bir dahaki sefere" dedi.', 'anlasma/' + k);
  } else {
    metin = t.ad + (sonuc ? ' az izlendi' : ' reyting birincisi');
    if (!sonuc) { itibar(1 * kat); S.etki.push({ tur: 'talep', hat: t.hat ? t.hat[0] : undefined, v: t.hat ? .12 : .03, gun: 2 }); haber(40, t.ad + ' bu akşam en çok izlenen oldu', 'Sokaklar boşaldı. Uçağının göründüğü sahne üç kez tekrar edildi.', 'anlasma/' + k); }
  }
  s.seri.push(sonuc); s.son = metin; duyur('sonuc', { k, sonuc, metin, ek });
}
function sezonSonu(k) {
  const t = SPONSOR[k], s = S.sponsor[k], kupa = !!t.esik && s.say[0] >= t.esik; delete S.sponsor[k]; S.canli = S.canli.filter(m => m.k !== k); let odul = 0;
  if (kupa) { odul = s.gun * 12; anlasmaGider(-odul); deftere(t.ad + ' kupa primi', odul); itibar(6); S.kupa.push({ k, gun: S.gun }); haber(94, t.ad + ' kupayı kaldırdı', 'Kupa ' + S.ad + ' Hava uçağıyla şehre geldi. Kaptan pistte iki tur attı, kimse şikâyet etmedi.', 'anlasma/' + k); }
  else haber(39, t.ad + ' ile anlaşma sona erdi', 'Bir sezon birlikte geçti. İki taraf da "yine olur" diyor.', 'anlasma/' + k);
  const yine = s.oto && !sponsorOl(k, s.p); if (yine) S.sponsor[k].oto = true;
  duyur('sezon', { k, kupa, odul, say: s.say, yine });
}

// --- iş anlaşmaları ---
const isYer = () => 2 + Math.floor(S.merkez / 2);
const isOdul = o => Math.round(o.odul * prestijKat() / 10) * 10;
const isHedef = o => o.tur === 'yolcu' ? HATLAR[o.k].ad + ' hattında ' + o.n.toLocaleString(YEREL()) + ' yolcu taşı' : o.tur === 'sefer' ? HATLAR[o.k].ad + ' hattında ' + o.n + ' uçuş yap' : o.tur === 'yuk' ? 'Kargo uçaklarınla ' + o.n.toLocaleString(YEREL()) + ' ton yük taşı' : o.tur === 'ucuz' ? HATLAR[o.k].ad + ' biletini en çok ₺' + o.n.toLocaleString(YEREL()) + ' yap' : o.tur === 'itibar' ? 'Süre bitince itibarın en az ' + o.n + ' olsun' : 'Uçağın bir süre onların renginde uçsun';
const isGunluk = o => o.tur === 'ucuz' || o.tur === 'giydir';
function isUret() {
  const ucak = S.filo.filter(u => u.hat), yolcuHat = [...new Set(ucak.filter(u => !UCAKLAR[u.tip].tur).map(u => u.hat))], varMi = t => S.isTeklif.some(o => o.tur === t) || S.isler.some(o => o.tur === t);
  const aday = ['yolcu', 'yolcu', 'yolcu', 'sefer', 'ucuz', 'giydir', 'giydir', 'itibar']; if (ucak.some(u => turu(u.tip) === 'kargo')) aday.push('yuk', 'yuk');
  const tur = sec(aday.filter(t => !varMi(t))); if (!tur) return; const f = sec(IS_TUR[tur].firma), o = { tur, firma: f[0], yuz: f[1], n: 0, v: 0, gun: 0, odul: 0, kalan: Math.round(rast(1500, 3200)) };
  if (tur === 'yolcu') { if (!yolcuHat.length) return; o.k = sec(yolcuHat); o.gun = Math.floor(rast(3, 7)); const t = tahmin(o.k, S.hatlar[o.k].fiyat).satis; if (t < 20) return; o.n = Math.max(50, Math.round(t * o.gun * rast(.8, 1.2) / 10) * 10); o.odul = o.n * HATLAR[o.k].fiyat / 1000 * rast(.14, .24); }
  if (tur === 'sefer') { const ks = Object.keys(HATLAR).filter(k => HATLAR[k].sv <= seviye() && !tamKilit('hat', k) && S.filo.some(u => !UCAKLAR[u.tip].tur && ulasir(u.tip, k)) && ucak.filter(u => u.hat === k).length < 2 && HATLAR[k].slot < Math.max(5000, S.para * 1.2)); if (!ks.length) return; o.k = sec(ks); o.gun = Math.floor(rast(4, 7)); o.n = o.gun * Math.floor(rast(2, 4)); const u = S.filo.filter(x => !UCAKLAR[x.tip].tur && ulasir(x.tip, o.k))[0]; o.odul = o.n * seferGideri(u.tip, o.k) * rast(1.2, 1.8) + (S.hatlar[o.k] ? 0 : HATLAR[o.k].slot * .3); }
  if (tur === 'yuk') { o.gun = Math.floor(rast(3, 6)); const ks = [...new Set(ucak.filter(u => turu(u.tip) === 'kargo').map(u => u.hat))], t = ks.reduce((a, k) => a + tahmin(k, S.hatlar[k].fiyat).ton, 0); if (t < 5) return; o.n = Math.round(t * o.gun * rast(.7, 1.05)); o.odul = o.n * ks.reduce((a, k) => a + tonFiyat(k), 0) / ks.length * rast(.18, .3); }
  if (tur === 'ucuz') { if (!yolcuHat.length) return; o.k = sec(yolcuHat); o.gun = Math.floor(rast(4, 8)); o.n = Math.round(HATLAR[o.k].fiyat * rast(.72, .88) / 50) * 50; const a = tahmin(o.k, enIyiFiyat(o.k)).net, b = tahmin(o.k, o.n).net; o.odul = Math.max(30, (Math.max(0, a - b) * 1.15 + Math.abs(a) * .12) * rast(.9, 1.1)); }
  if (tur === 'giydir') { const l = S.filo.filter(u => !u.giydir && !UCAKLAR[u.tip].tur); if (!l.length) return; const u = sec(l); o.u = u.id; o.renk = f[2]; o.desen = f[3]; o.gun = Math.floor(rast(6, 12)); o.odul = UCAKLAR[u.tip].p * .0065 * rast(.8, 1.3); }
  if (tur === 'itibar') { o.n = Math.round(Math.min(90, Math.max(50, S.itibar + rast(-2, 7)))); o.gun = Math.floor(rast(3, 6)); o.odul = ortGelir() * rast(.25, .45); }
  o.odul = Math.max(20, Math.round(o.odul)); S.isTeklif.push(o); duyur('isGeldi', o);
}
// Bir kere daha fazlasını isteyebilirsin. Yarı yarıya kabul ederler, bazen masadan kalkarlar.
function isPazarlik(i) {
  const o = S.isTeklif[i]; if (!o || o.pazar) return ['Son sözlerini söylediler.', 'kotu']; o.pazar = true; const z = ZAR() - prestij() * .004;
  if (z < .5) { o.odul = Math.round(o.odul * 1.2); return [o.firma + ' %20 artırdı.', 'iyi']; }
  if (z < .8) return [o.firma + ' "bu kadar" dedi. Teklif masada duruyor.', ''];
  S.isTeklif.splice(i, 1); return [o.firma + ' masadan kalktı.', 'kotu'];
}
function isImzala(i) {
  const o = S.isTeklif[i]; if (!o) return 'Bu teklif artık yok.'; if (S.isler.length >= isYer()) return 'Aynı anda en çok ' + isYer() + ' iş anlaşman olabilir.';
  if (o.tur === 'giydir') { const u = S.filo.find(x => x.id === o.u); if (!u) { S.isTeklif.splice(i, 1); return 'O uçak artık filonda değil.'; } u.giydir = [u.renk, u.desen]; u.renk = o.renk; u.desen = o.desen; }
  S.isTeklif.splice(i, 1); o.odul = isOdul(o); o.v = 0; o.kalan = o.gun * 1440; o.avans = isGunluk(o) || o.tur === 'itibar' ? 0 : Math.round(o.odul * .2);
  if (o.avans) { anlasmaGider(-o.avans); deftere(o.firma + ' avansı', o.avans); } S.isler.push(o); return null;
}
function boyaGeri(o) { const u = o.tur === 'giydir' && S.filo.find(x => x.id === o.u); if (u && u.giydir) { [u.renk, u.desen] = u.giydir; delete u.giydir; } }
function isKapat(o, oldu) {
  S.isler = S.isler.filter(x => x !== o); boyaGeri(o); const s = o.k ? HATLAR[o.k].ad : '';
  if (oldu) { const p = isGunluk(o) ? 0 : o.odul - (o.avans || 0); if (p) { anlasmaGider(-p); deftere(o.firma + ' ödemesi', p); } S.sayac.anlasma++; itibar(1.5); haber(41, o.firma + ' ve ' + S.ad + ' Hava işi bitirdi', IS_TUR[o.tur].ad(o, s) + ' zamanında tamamlandı. İki taraf da el sıkışırken fotoğraf çektirdi.', o.k ? HATLAR[o.k].resim : 'menu/anlasma'); duyur('isBitti', { o, p }); }
  else { const c = Math.round((o.avans || 0) + (isGunluk(o) ? o.odul : o.odul * .12)); anlasmaGider(c); deftere(o.firma + ' cezası', -c); itibar(-3); duyur('isBozuldu', { o, c }); }
}
// Satış müdürü sabah fiyat ayarlarken söz verilen sınırı aşmaz
const fiyatTavan = k => S.isler.reduce((a, o) => o.tur === 'ucuz' && o.k === k ? Math.min(a, o.n) : a, 1e9);
function anlasmaInis(u, k) {
  for (const o of [...S.isler]) {
    if (o.tur === 'yolcu' && o.k === k) o.v += u.dolu; else if (o.tur === 'sefer' && o.k === k) o.v++; else if (o.tur === 'yuk' && u.ton) o.v += u.ton; else continue;
    if (o.v >= o.n) isKapat(o, true);
  }
}

// --- ortaklıklar ---
const ortakImza = k => ORTAK[k].gun ? Math.round(Math.max(600, S.filo.reduce((a, u) => a + (u.hat ? 14 * HATLAR[u.hat].km * UCAKLAR[u.tip].yk / Math.max(2, ucusSuresi(u.tip, u.hat) / 60) : 0), 0) * ORTAK[k].gun * .055) / 10) * 10 : ORTAK[k].imza;
const ortakGunluk = (k, bilet = ortGelir()) => { const t = ORTAK[k]; return (t.pay || 0) * bilet + (t.ucak || 0) * S.filo.length + (t.deger || 0) * S.filo.reduce((a, u) => a + UCAKLAR[u.tip].p, 0); };
function ortakOl(k) {
  const t = ORTAK[k], p = ortakImza(k); if (S.ortak[k]) return 'Zaten ortaksınız.'; if (tamKilit('ortak', k)) return tamHata(); if (seviye() < t.sv) return t.sv + '. seviyede açılıyor.'; if (S.para < p) return 'Kasada yeterli para yok.';
  S.para -= p; deftere(t.ad + ' anlaşması', -p); S.ortak[k] = t.gun ? { kalan: t.gun } : {}; haber(43, S.ad + ' Hava ile ' + t.ad + ' ortak oldu', t.etki + '. Tokalaşma üç dakika sürdü.', 'menu/anlasma'); return null;
}
const ortakBirak = k => { delete S.ortak[k]; return null; };

// --- genel merkez, müze, patron ---
function merkezBuyut() { const m = MERKEZLER[S.merkez + 1]; if (!m) return 'En yükseğindesin.'; if (tamKilit('merkez', S.merkez + 1)) return tamHata(); if (seviye() < m.sv) return m.sv + '. seviyede açılıyor.'; if (S.para < m.p) return 'Kasada yeterli para yok.'; S.para -= m.p; S.merkez++; deftere('Genel merkez: ' + m.ad, -m.p); haber(72, S.ad + ' Hava yeni merkezine taşındı', m.not, 'merkez/' + S.merkez); return null; }
function muzeAl(k) { const t = MUZE[k]; if (S.muze[k]) return 'Zaten müzende.'; if (tamKilit('muze', k)) return tamHata(); if (seviye() < t.sv) return t.sv + '. seviyede açılıyor.'; if (S.para < t.p) return 'Kasada yeterli para yok.'; S.para -= t.p; S.muze[k] = S.gun; deftere('Müze: ' + t.ad, -t.p); haber(62, t.ad + ' artık ' + S.ad + ' Müzesi\'nde', t.not + ' Kapıda kuyruk var.', 'muze/' + k); if (muzeTam()) haber(88, 'Müze tamamlandı, kuyruk piste uzandı', 'Sekiz parçalık koleksiyon ülkenin en çok gezilen yeri oldu.', 'muze/' + k); return null; }
function patronAl(k) { const t = PATRON[k]; if (S.patron[k]) return 'Zaten senin.'; if (tamKilit('patron', k)) return tamHata(); if (t.kedi && !S.sayac.kedi) return 'Önce bir kedin olmalı.'; if (seviye() < t.sv) return t.sv + '. seviyede açılıyor.'; if (S.para < t.p) return 'Kasada yeterli para yok.'; S.para -= t.p; S.patron[k] = S.gun; deftere(t.ad, -t.p); haber(50, S.ad + ' Hava patronu görüntülendi: ' + t.ad, t.not, 'patron/' + k); return null; }

// --- zaman: motor.js her adımda ve her gün sonunda bunları çağırır ---
function anlasmaAdim(dk) {
  let n = 0; for (const k of Object.keys(S.sponsor)) { const t = SPONSOR[k], s = S.sponsor[k]; if (t.is && s.sonGun !== S.gun && (S.gun + n) % t.ara === 0 && S.dk >= t.saat && S.dk < t.saat + 120) { s.sonGun = S.gun; karsilasma(k); } n = Object.keys(SPONSOR).indexOf(k) + 1; }
  if (S.canli.length) canliIlerle(dk);
  for (const o of [...S.isler]) { o.kalan -= dk; if (o.kalan <= 0) isKapat(o, o.tur === 'itibar' ? S.itibar >= o.n : isGunluk(o)); else if (o.tur === 'giydir' && !S.filo.some(u => u.id === o.u)) isKapat(o, false); }
  S.isTeklif.forEach(o => { o.kalan -= dk; }); if (S.isTeklif.some(o => o.kalan <= 0)) S.isTeklif = S.isTeklif.filter(o => o.kalan > 0);
  if ((S.isDk -= dk) <= 0) { S.isDk = rast(500, 1000); if (S.isTeklif.length < 3 && S.sayac.sefer >= 8) isUret(); }
}
function anlasmaGun() {
  for (const k of Object.keys(S.sponsor)) { const s = S.sponsor[k]; anlasmaGider(s.gun); if (SPONSOR[k].itibar) itibar(SPONSOR[k].itibar[s.p]); if (--s.kalan <= 0) sezonSonu(k); }
  for (const k of Object.keys(S.ortak)) { anlasmaGider(ortakGunluk(k, S.bugun.bilet)); if (S.ortak[k].kalan && --S.ortak[k].kalan <= 0) { delete S.ortak[k]; duyur('ortakBitti', k); } }
  for (const o of [...S.isler]) if (o.tur === 'giydir') anlasmaGider(-o.odul); else if (o.tur === 'ucuz') { if (S.hatlar[o.k] && S.hatlar[o.k].fiyat <= o.n) anlasmaGider(-o.odul); else isKapat(o, false); }
  S.gelirler.push(Math.round(S.bugun.bilet)); if (S.gelirler.length > 5) S.gelirler.shift();
}

// --- talebi, yakıtı ve memnuniyeti etkileyen her şeyin listesi: [ad, yüzde ya da puan, tür, ayrıntı] ---
function etkiler() {
  const l = [], yer = t => t.hat ? (t.hat.length > 2 ? t.hat.length + ' şehirde' : t.hat.map(k => HATLAR[k].ad).join(', ')) : t.bolge === 'yd' ? 'Yurt dışı' : t.bolge === 'uzak' ? 'Uzak hatlar' : 'Bütün hatlar', ek = (ad, v, tur, ay) => { if (Math.abs(v) > .0005) l.push([ad, v, tur, ay]); };
  ek('İtibarın', (S.itibar - 54) / 100 * .65, 'talep', 'Bütün hatlar'); ek('Kerem Bey, pazarlama', S.ekip.pazar ? .1 : 0, 'talep', 'Bütün hatlar'); ek('Kendi terminalin', yat('terminal') * .04, 'talep', 'Bütün hatlar'); ek('İsim hakları', S.talepHepsi, 'talep', 'Bütün hatlar');
  if (S.reklam) ek(REKLAM[S.reklam.i].ad, S.reklam.carpan, 'talep', S.reklam.gun + ' gün daha'); ek('Aldığın rakipler', S.rakip.filter(r => r.alindi).length * .03, 'talep', 'Bütün hatlar'); ek('Müze koleksiyonu', muzeTam() ? .05 : 0, 'talep', 'Bütün hatlar');
  for (const k in S.sponsor) { const t = SPONSOR[k], p = S.sponsor[k].p; if (t.talep) ek(t.ad, t.talep[p], 'talep', yer(t)); if (t.yakit) ek(t.ad, -t.yakit[p], 'yakit', 'Yakıt gideri'); if (t.mem) ek(t.ad, t.mem[p], 'mem', 'Yolcu memnuniyeti'); }
  for (const k in S.ortak) { const t = ORTAK[k]; if (t.talep) ek(t.ad, t.talep, 'talep', yer(t)); if (t.yakit) ek(t.ad, -t.yakit, 'yakit', S.ortak[k].kalan + ' gün daha'); if (t.mem) ek(t.ad, t.mem, 'mem', 'Yolcu memnuniyeti'); }
  ek('Güneş tarlası', -yat('gunes') * .03, 'yakit', 'Yakıt gideri'); ek('Selin Hanım, kabin', S.ekip.kabin ? 6 : 0, 'mem', 'Yolcu memnuniyeti');
  S.etki.forEach(e => { if (e.tur === 'talep') ek('Son olaylar', e.v, 'talep', (e.hat ? HATLAR[e.hat].ad : 'Bütün hatlar') + ', ' + e.gun + ' gün'); if (e.tur === 'yakit') ek('Son olaylar', -e.v, 'yakit', e.gun + ' gün'); });
  const o = ozelGun(); if (o) ek(o.ad, o.talep || o.hatTalep, 'talep', o.talep ? 'Bütün hatlar, bugün' : HATLAR[o.hat[0]].ad + ', bugün');
  return l;
}
