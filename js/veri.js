// Oyunun bütün sayıları burada. Dengeyi değiştirmek için önce bu dosyaya bak.
// Para birimi: bin lira. Yani 1000 = 1 milyon TL.

const AYAR = {
  baslangicPara: 12000,
  dakikaHizi: 1,         // 1x hızda gerçek 1 saniye = oyunda 1 dakika (bir gün 24 dakika sürer)
  aySuresi: 5,           // bir ay kaç oyun günü
  ilkUcus: 6 * 60,       // günün ilk kalkışı 06.00
  sonUcus: 23 * 60,      // son kalkış 23.00
  gunlukFaiz: 0.006,
  bizCarpan: 2.2,        // business bileti kaç kat
  kayit: 'poyraz-hava-v1',
};

const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const LIGLER = ['Pırpır', 'Bölgesel', 'Charter', 'Ulusal', 'Kıtalar', 'Bayrak'];

// Yolcu tipleri. sinir: rakip fiyatına göre dayandığı seviye, yay: ne kadar keskin vazgeçtiği
const YOLCU = [
  { ad: 'Öğrenci', sinir: 0.80, yay: 0.09, renk: '#8CCBFF' },
  { ad: 'Aile', sinir: 1.02, yay: 0.12, renk: '#6BDCA8' },
  { ad: 'Turist', sinir: 1.25, yay: 0.15, renk: '#FFC24D' },
  { ad: 'İş insanı', sinir: 1.70, yay: 0.20, renk: '#FF7A1A' },
];

// pay: yolcu tiplerinin oranı, havuz: günde iki yönde uçmak isteyen kişi, sezon: aylara göre talep
const HATLAR = {
  ESB: { ad: 'Ankara', resim: 'ankara', km: 350, fiyat: 1800, havuz: 1100, slot: 0, sv: 1, pay: [.22, .23, .10, .45], sezon: [1, 1, 1.05, 1.05, 1, .9, .8, .8, 1, 1.1, 1.1, 1.05] },
  ADB: { ad: 'İzmir', resim: 'izmir', km: 330, fiyat: 1900, havuz: 1200, slot: 2500, sv: 1, pay: [.25, .30, .20, .25], sezon: [.8, .8, .9, 1, 1.1, 1.2, 1.25, 1.25, 1.1, 1, .85, .8] },
  ERZ: { ad: 'Erzurum', resim: 'erzurum', km: 1050, fiyat: 2800, havuz: 520, slot: 2400, sv: 1, pay: [.30, .25, .30, .15], sezon: [1.6, 1.6, 1.3, .8, .7, .8, .9, .9, .7, .7, .9, 1.5] },
  NAV: { ad: 'Kapadokya', resim: 'nevsehir', km: 590, fiyat: 2700, havuz: 620, slot: 3200, sv: 2, pay: [.10, .20, .62, .08], sezon: [.6, .6, .9, 1.4, 1.5, 1.2, 1.1, 1.1, 1.5, 1.4, .8, .6] },
  TZX: { ad: 'Trabzon', resim: 'trabzon', km: 900, fiyat: 2600, havuz: 1050, slot: 4500, sv: 2, pay: [.25, .38, .22, .15], sezon: [.8, .8, .8, .9, 1, 1.3, 1.5, 1.5, 1.1, .9, .8, .8] },
  GZT: { ad: 'Gaziantep', resim: 'gaziantep', km: 850, fiyat: 2500, havuz: 880, slot: 3600, sv: 2, pay: [.20, .32, .18, .30], sezon: [.9, .9, 1, 1.1, 1.1, 1, 1, 1, 1.2, 1.1, 1, .9] },
  VAN: { ad: 'Van', resim: 'van', km: 1250, fiyat: 3100, havuz: 720, slot: 4000, sv: 3, pay: [.30, .36, .22, .12], sezon: [.8, .8, .9, 1, 1.2, 1.2, 1.4, 1.4, 1.1, .9, .8, .9] },
  DIY: { ad: 'Diyarbakır', resim: 'diyarbakir', km: 1050, fiyat: 2700, havuz: 900, slot: 4200, sv: 3, pay: [.28, .38, .12, .22], sezon: [.9, .9, 1, 1.1, 1.1, 1, 1.1, 1.1, 1.1, 1, .9, .9] },
  AYT: { ad: 'Antalya', resim: 'antalya', km: 480, fiyat: 2200, havuz: 2400, slot: 9000, sv: 3, pay: [.14, .30, .46, .10], sezon: [.4, .4, .6, .9, 1.3, 1.5, 1.6, 1.6, 1.4, 1, .5, .4] },
  BJV: { ad: 'Bodrum', resim: 'bodrum', km: 440, fiyat: 2800, havuz: 1700, slot: 7500, sv: 4, pay: [.12, .24, .52, .12], sezon: [.3, .3, .5, .8, 1.3, 1.7, 1.9, 1.9, 1.4, .8, .4, .3] },
  GYD: { ad: 'Bakü', resim: 'baku', km: 1750, fiyat: 5200, havuz: 900, slot: 18000, sv: 5, yd: true, pay: [.12, .26, .22, .40], sezon: [.9, .9, 1.1, 1, 1, 1.1, 1.1, 1.1, 1, 1, 1, 1] },
  BER: { ad: 'Berlin', resim: 'berlin', km: 1730, fiyat: 6600, havuz: 1300, slot: 26000, sv: 6, yd: true, pay: [.16, .46, .20, .18], sezon: [.8, .8, .9, 1, 1, 1.3, 1.6, 1.6, 1.1, .9, .8, 1] },
  LHR: { ad: 'Londra', resim: 'londra', km: 2500, fiyat: 8200, havuz: 1600, slot: 42000, sv: 7, yd: true, pay: [.14, .22, .28, .36], sezon: [.9, .9, 1, 1, 1.1, 1.1, 1.2, 1.2, 1.1, 1, .9, 1.1] },
  DXB: { ad: 'Dubai', resim: 'dubai', km: 3000, fiyat: 8800, havuz: 1900, slot: 60000, sv: 8, yd: true, pay: [.08, .22, .34, .36], sezon: [1.4, 1.4, 1.2, 1, .8, .6, .6, .6, .8, 1.1, 1.3, 1.4] },
};

// p: peşin fiyat, kira: günlük, ortak: bilet gelirinden yüzde
const UCAKLAR = {
  serce: { ad: 'Serçe 70', cizim: 'prop', sira: [18, 17, 15], yan: 4, menzil: 1400, hiz: 500, p: 14000, kira: 240, ortak: 22, yk: .05, yer: 10, maas: 70, donus: 35, yipranma: .8, sv: 1, not: 'Kısa hatların ucuz işçisi' },
  kirlangic: { ad: 'Kırlangıç 180', cizim: 'jet', sira: [30, 28, 24], yan: 6, menzil: 5600, hiz: 800, p: 48000, kira: 820, ortak: 34, yk: .11, yer: 42, maas: 170, donus: 50, yipranma: .7, sv: 3, not: 'Yurt içinin ve yakın yurt dışının jeti' },
  leylek: { ad: 'Leylek 330', cizim: 'wide', sira: [42, 39, 34], yan: 8, menzil: 12000, hiz: 880, p: 165000, kira: 2800, ortak: 41, yk: .26, yer: 120, maas: 420, donus: 80, yipranma: .8, sv: 6, not: 'Uzun hatlarda koltuk denizi' },
};

const RENKLER = [['#FF7A1A', '#D95C05', 'Turuncu'], ['#18A7B5', '#0E7F8B', 'Turkuaz'], ['#E0383E', '#B3242A', 'Kırmızı'], ['#3FA45B', '#2C7C43', 'Çimen'], ['#3F6FE0', '#2B50AD', 'Lacivert'], ['#C2489A', '#962F75', 'Mürdüm']];
const ARALIK = ['Sıkışık', 'Standart', 'Ferah'];
const IKRAM = [['Yok', 0], ['Kek, çay', .05], ['Sıcak yemek', .16]];

const YATIRIM = {
  yer: { ad: 'Yer hizmetleri', ikon: 'bavul', renk: '#8CCBFF', p: 3000, gelir: 180, sv: 2, etki: 'Uçaklar yerde %6 daha az bekler' },
  mutfak: { ad: 'İkram mutfağı', ikon: 'tepsi', renk: '#FFC24D', p: 2500, gelir: 120, sv: 2, etki: 'İkram %12 ucuzlar' },
  hangar: { ad: 'Bakım hangarı', ikon: 'bakim', renk: '#FF9A52', p: 5000, gelir: 260, sv: 3, etki: 'Bakım %12 ucuz, uçak daha az yıpranır' },
  kargo: { ad: 'Kargo', ikon: 'koli', renk: '#6BDCA8', p: 6000, gelir: 0, sv: 3, etki: 'Her sefer %5 fazla kazandırır' },
  akademi: { ad: 'Uçuş akademisi', ikon: 'okul', renk: '#D3B3F0', p: 9000, gelir: 300, sv: 5, etki: 'Mürettebat maaşı %8 düşer' },
  terminal: { ad: 'Kendi terminalin', ikon: 'kule', renk: '#FF9C94', p: 40000, gelir: 2600, sv: 7, etki: 'Bütün hatlarda talep %4 artar' },
};

const EKIP = {
  satis: { ad: 'Satış müdürü', is: 'Her sabah bilet fiyatlarını kendisi ayarlar', maas: 90 },
  bakim: { ad: 'Bakım şefi', is: 'Yorulan uçağı gece bakıma alır', maas: 70 },
  kabin: { ad: 'Kabin şefi', is: 'Yolcu memnuniyetini 6 puan yükseltir', maas: 60 },
  pazar: { ad: 'Pazarlama müdürü', is: 'Bütün hatlarda talebi %10 artırır', maas: 110 },
};

const REKLAM = [
  { ad: 'Radyo spotu', p: 400, carpan: .15, gun: 2, iz: 0 },
  { ad: 'Televizyon reklamı', p: 1500, carpan: .35, gun: 3, iz: 2 },
  { ad: 'Forma sponsorluğu', p: 4000, carpan: .25, gun: 10, iz: 5 },
];

const RAKIPLER = [['Zirve Kanat', 2400000, '#8CCBFF'], ['Akdoruk Air', 1150000, '#FF9C94'], ['Mavi Rota', 520000, '#6BDCA8'], ['Lodos Jet', 210000, '#FFC24D'], ['Anadolu Pervane', 78000, '#D3B3F0'], ['Keklik Uçuş', 31000, '#C3CAD4']];

const HEDEFLER = [
  { ad: 'Ankara hattının bilet fiyatını değiştir', git: 'harita', odul: 400, bak: s => [s.sayac.fiyat, 1] },
  { ad: '300 yolcu taşı', git: 'ev', odul: 500, bak: s => [s.sayac.yolcu, 300] },
  { ad: 'İkinci hattını aç', git: 'harita', odul: 800, bak: s => [Object.keys(s.hatlar).length, 2] },
  { ad: 'İkinci uçağını al', git: 'ucak', odul: 1200, bak: s => [s.filo.length, 2] },
  { ad: 'Bir uçağını baştan donat', git: 'ucak', odul: 600, bak: s => [s.sayac.donat, 1] },
  { ad: 'Bir ihale kazan', git: 'ihale', odul: 1000, bak: s => [s.sayac.ihale, 1] },
  { ad: 'Holdinge ilk yatırımını yap', git: 'holding', odul: 1000, bak: s => [Object.values(s.yatirim).reduce((a, b) => a + b, 0), 1] },
  { ad: 'Kırlangıç 180 sahibi ol', git: 'ucak', odul: 2500, bak: s => [s.filo.filter(u => u.tip === 'kirlangic').length, 1] },
  { ad: '5 hatta uç', git: 'harita', odul: 3000, bak: s => [Object.keys(s.hatlar).length, 5] },
  { ad: '10.000 yolcu taşı', git: 'ev', odul: 4000, bak: s => [s.sayac.yolcu, 10000] },
  { ad: 'Yurt dışına uç', git: 'harita', odul: 8000, bak: s => [Object.keys(s.hatlar).filter(k => HATLAR[k].yd).length, 1] },
  { ad: 'Leylek 330 sahibi ol', git: 'ucak', odul: 15000, bak: s => [s.filo.filter(u => u.tip === 'leylek').length, 1] },
  { ad: 'Şirket değerini 1 milyar liraya çıkar', git: 'holding', odul: 30000, bak: s => [Math.round(sirketDegeri(s) / 1000), 1000] },
];
