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
  vipCarpan: 7,          // özel jet koltuğu kaç bilet eder
  havaSuresi: 480,       // hava kaç oyun dakikasında bir değişir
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
  ESB: { ad: 'Ankara', resim: 'ankara', km: 350, fiyat: 1800, havuz: 1100, slot: 0, sv: 1, pay: [.22, .23, .10, .45], sezon: [1, 1, 1.05, 1.05, 1, .9, .8, .8, 1, 1.1, 1.1, 1.05], iklim: 'bozkir' },
  ADB: { ad: 'İzmir', resim: 'izmir', km: 330, fiyat: 1900, havuz: 1200, slot: 2500, sv: 1, pay: [.25, .30, .20, .25], sezon: [.8, .8, .9, 1, 1.1, 1.2, 1.25, 1.25, 1.1, 1, .85, .8], iklim: 'akdeniz', yuk: 1.6 },
  ERZ: { ad: 'Erzurum', resim: 'erzurum', km: 1050, fiyat: 2800, havuz: 520, slot: 2400, sv: 1, pay: [.30, .25, .30, .15], sezon: [1.6, 1.6, 1.3, .8, .7, .8, .9, .9, .7, .7, .9, 1.5], iklim: 'soguk', kayak: true },
  NAV: { ad: 'Kapadokya', resim: 'nevsehir', km: 590, fiyat: 2700, havuz: 620, slot: 3200, sv: 2, pay: [.10, .20, .62, .08], sezon: [.6, .6, .9, 1.4, 1.5, 1.2, 1.1, 1.1, 1.5, 1.4, .8, .6], iklim: 'bozkir', yuk: .6 },
  TZX: { ad: 'Trabzon', resim: 'trabzon', km: 900, fiyat: 2600, havuz: 1050, slot: 4500, sv: 2, pay: [.25, .38, .22, .15], sezon: [.8, .8, .8, .9, 1, 1.3, 1.5, 1.5, 1.1, .9, .8, .8], iklim: 'karadeniz' },
  GZT: { ad: 'Gaziantep', resim: 'gaziantep', km: 850, fiyat: 2500, havuz: 880, slot: 3600, sv: 2, pay: [.20, .32, .18, .30], sezon: [.9, .9, 1, 1.1, 1.1, 1, 1, 1, 1.2, 1.1, 1, .9], iklim: 'col', yuk: 2 },
  VAN: { ad: 'Van', resim: 'van', km: 1250, fiyat: 3100, havuz: 720, slot: 4000, sv: 3, pay: [.30, .36, .22, .12], sezon: [.8, .8, .9, 1, 1.2, 1.2, 1.4, 1.4, 1.1, .9, .8, .9], iklim: 'soguk' },
  DIY: { ad: 'Diyarbakır', resim: 'diyarbakir', km: 1050, fiyat: 2700, havuz: 900, slot: 4200, sv: 3, pay: [.28, .38, .12, .22], sezon: [.9, .9, 1, 1.1, 1.1, 1, 1.1, 1.1, 1.1, 1, .9, .9], iklim: 'col' },
  AYT: { ad: 'Antalya', resim: 'antalya', km: 480, fiyat: 2200, havuz: 2400, slot: 9000, sv: 3, pay: [.14, .30, .46, .10], sezon: [.4, .4, .6, .9, 1.3, 1.5, 1.6, 1.6, 1.4, 1, .5, .4], iklim: 'akdeniz', plaj: true },
  BJV: { ad: 'Bodrum', resim: 'bodrum', km: 440, fiyat: 2800, havuz: 1700, slot: 7500, sv: 4, pay: [.12, .24, .52, .12], sezon: [.3, .3, .5, .8, 1.3, 1.7, 1.9, 1.9, 1.4, .8, .4, .3], iklim: 'akdeniz', plaj: true, yuk: .5 },
  KYA: { ad: 'Konya', resim: 'konya', km: 470, fiyat: 2000, havuz: 680, slot: 2200, sv: 1, pay: [.30, .32, .18, .20], sezon: [.8, .8, .9, 1, 1.1, 1, .9, .9, 1.1, 1.1, 1, 1.6], iklim: 'bozkir', yuk: 1.4 },
  SZF: { ad: 'Samsun', resim: 'samsun', km: 620, fiyat: 2300, havuz: 760, slot: 2900, sv: 2, pay: [.28, .36, .16, .20], sezon: [.8, .8, .9, 1, 1.3, 1.2, 1.2, 1.2, 1.1, 1, .9, .8], iklim: 'karadeniz', yuk: 1.3 },
  KSY: { ad: 'Kars', resim: 'kars', km: 1200, fiyat: 3000, havuz: 460, slot: 2800, sv: 2, pay: [.26, .22, .42, .10], sezon: [1.8, 1.7, 1.2, .7, .7, .8, .9, .9, .8, .8, 1, 1.6], iklim: 'soguk', kayak: true, yuk: .7 },
  COV: { ad: 'Adana', resim: 'adana', km: 710, fiyat: 2400, havuz: 1150, slot: 4200, sv: 2, pay: [.24, .32, .14, .30], sezon: [.9, .9, 1, 1.4, 1.1, 1, 1, 1, 1.1, 1.1, 1, .9], iklim: 'akdeniz', yuk: 1.7 },
  DLM: { ad: 'Dalaman', resim: 'dalaman', km: 480, fiyat: 2600, havuz: 1300, slot: 6200, sv: 3, pay: [.12, .24, .56, .08], sezon: [.3, .3, .5, .9, 1.4, 1.6, 1.8, 1.8, 1.5, 1, .4, .3], iklim: 'akdeniz', plaj: true, yuk: .5 },
  GNY: { ad: 'Şanlıurfa', resim: 'urfa', km: 1000, fiyat: 2700, havuz: 780, slot: 3900, sv: 3, pay: [.24, .34, .28, .14], sezon: [.8, .9, 1.2, 1.4, 1.2, .8, .7, .7, 1.1, 1.3, 1, .8], iklim: 'col' },
  GYD: { ad: 'Bakü', resim: 'baku', km: 1750, fiyat: 5200, havuz: 900, slot: 18000, sv: 5, yd: true, pay: [.12, .26, .22, .40], sezon: [.9, .9, 1.1, 1, 1, 1.1, 1.1, 1.1, 1, 1, 1, 1], iklim: 'bozkir', yuk: 1.6 },
  BER: { ad: 'Berlin', resim: 'berlin', km: 1730, fiyat: 6600, havuz: 1300, slot: 26000, sv: 6, yd: true, pay: [.16, .46, .20, .18], sezon: [.8, .8, .9, 1, 1, 1.3, 1.6, 1.6, 1.1, .9, .8, 1], iklim: 'okyanus', yuk: 1.8 },
  LHR: { ad: 'Londra', resim: 'londra', km: 2500, fiyat: 8200, havuz: 1600, slot: 42000, sv: 7, yd: true, pay: [.14, .22, .28, .36], sezon: [.9, .9, 1, 1, 1.1, 1.1, 1.2, 1.2, 1.1, 1, .9, 1.1], iklim: 'okyanus', yuk: 1.6 },
  DXB: { ad: 'Dubai', resim: 'dubai', km: 3000, fiyat: 8800, havuz: 1900, slot: 60000, sv: 8, yd: true, pay: [.08, .22, .34, .36], sezon: [1.4, 1.4, 1.2, 1, .8, .6, .6, .6, .8, 1.1, 1.3, 1.4], iklim: 'col', yuk: 2 },
  ATH: { ad: 'Atina', resim: 'atina', km: 560, fiyat: 2900, havuz: 850, slot: 14000, sv: 4, yd: true, pay: [.16, .24, .42, .18], sezon: [.7, .7, .9, 1.1, 1.2, 1.3, 1.4, 1.4, 1.2, 1, .8, .7], iklim: 'akdeniz' },
  CAI: { ad: 'Kahire', resim: 'kahire', km: 1260, fiyat: 5000, havuz: 1100, slot: 17000, sv: 5, yd: true, pay: [.14, .26, .36, .24], sezon: [1.3, 1.3, 1.2, 1.1, .9, .7, .7, .7, .9, 1.1, 1.2, 1.3], iklim: 'col', yuk: 1.6 },
  FCO: { ad: 'Roma', resim: 'roma', km: 1380, fiyat: 5900, havuz: 1250, slot: 22000, sv: 5, yd: true, pay: [.16, .22, .42, .20], sezon: [.7, .8, 1, 1.3, 1.3, 1.2, 1.2, 1.2, 1.2, 1, .8, .8], iklim: 'akdeniz', yuk: 1.2 },
  AMS: { ad: 'Amsterdam', resim: 'amsterdam', km: 2200, fiyat: 7600, havuz: 1350, slot: 34000, sv: 7, yd: true, pay: [.20, .30, .26, .24], sezon: [.8, .8, 1, 1.5, 1.3, 1.1, 1.2, 1.2, 1, .9, .8, .9], iklim: 'okyanus', yuk: 2.2 },
  CDG: { ad: 'Paris', resim: 'paris', km: 2240, fiyat: 7800, havuz: 1700, slot: 38000, sv: 7, yd: true, pay: [.14, .24, .36, .26], sezon: [.9, 1.1, 1, 1.1, 1.2, 1.2, 1.2, 1.1, 1.1, 1, .9, 1.1], iklim: 'okyanus', yuk: 1.5 },
  CPT: { ad: 'Cape Town', resim: 'capetown', km: 8400, fiyat: 21000, havuz: 700, slot: 80000, sv: 9, yd: true, uzak: true, pay: [.10, .20, .48, .22], sezon: [1.5, 1.4, 1.2, 1, .8, .7, .7, .7, .9, 1.1, 1.3, 1.5], iklim: 'guney' },
  JFK: { ad: 'New York', resim: 'newyork', km: 8000, fiyat: 24000, havuz: 1950, slot: 120000, sv: 10, yd: true, uzak: true, pay: [.14, .22, .28, .36], sezon: [.9, .8, .9, 1, 1.1, 1.2, 1.2, 1.2, 1.1, 1, 1, 1.3], iklim: 'dogu', yuk: 2 },
  SIN: { ad: 'Singapur', resim: 'singapur', km: 8700, fiyat: 22000, havuz: 1550, slot: 110000, sv: 11, yd: true, uzak: true, pay: [.10, .20, .30, .40], sezon: [1.1, 1.1, 1, 1, .9, 1, 1, 1, 1, 1, 1.1, 1.2], iklim: 'tropik', yuk: 2.4 },
  HND: { ad: 'Tokyo', resim: 'tokyo', km: 9000, fiyat: 26000, havuz: 1600, slot: 140000, sv: 12, yd: true, uzak: true, pay: [.12, .18, .38, .32], sezon: [.8, .9, 1.4, 1.6, 1.1, .9, .9, .9, 1, 1.2, 1.1, 1], iklim: 'dogu', yuk: 1.8 },
  GIG: { ad: 'Rio', resim: 'rio', km: 10300, fiyat: 25000, havuz: 800, slot: 95000, sv: 13, yd: true, uzak: true, pay: [.14, .16, .58, .12], sezon: [1.6, 1.8, 1.3, .9, .7, .7, .8, .8, .9, 1, 1.2, 1.5], iklim: 'tropik', plaj: true },
};

// --- hava ---
// sure: uçuş süresi katsayısı, yer: yerde fazladan dakika, talep: yolcu isteği, yip: yıpranma katsayısı
const HAVA = {
  acik: { ad: 'Açık', ikon: 'gunes', renk: '#FFD15C', sure: 1, yer: 0, talep: .02, yip: 1, isi: 1 },
  sicak: { ad: 'Çok sıcak', ikon: 'gunes', renk: '#FF8F4D', sure: 1, yer: 0, talep: 0, yip: 1.1, isi: 6 },
  bulut: { ad: 'Bulutlu', ikon: 'bulut', renk: '#C3CAD4', sure: 1, yer: 0, talep: 0, yip: 1, isi: -1 },
  yagmur: { ad: 'Yağmurlu', ikon: 'yagmur', renk: '#8CCBFF', sure: 1.05, yer: 5, talep: -.03, yip: 1.05, isi: -3 },
  kar: { ad: 'Karlı', ikon: 'kar', renk: '#E6F2FF', sure: 1.1, yer: 20, talep: -.05, yip: 1.1, isi: -8 },
  sis: { ad: 'Sisli', ikon: 'sis', renk: '#AEB6C2', sure: 1.08, yer: 25, talep: 0, yip: 1, isi: -3 },
  firtina: { ad: 'Fırtınalı', ikon: 'simsek', renk: '#D3B3F0', sure: 1.25, yer: 15, talep: -.12, yip: 1.7, isi: -4 },
};
// Her iklimin mevsimlere göre (kış, ilkbahar, yaz, sonbahar) hava ağırlıkları. Sıra HAVA ile aynı.
const IKLIM = {
  marmara: { fark: 0, h: [[2, 0, 4, 4, 2, 2, 1], [4, 0, 3, 3, 0, 1, 1], [6, 3, 2, 1, 0, 0, 1], [3, 0, 4, 4, 0, 2, 1]] },
  bozkir: { fark: -2, h: [[3, 0, 3, 1, 4, 2, 0], [4, 0, 3, 3, 0, 1, 1], [6, 3, 1, 1, 0, 0, 1], [4, 0, 3, 2, 0, 2, 0]] },
  soguk: { fark: -9, h: [[2, 0, 2, 0, 7, 1, 1], [3, 0, 3, 2, 3, 1, 0], [6, 0, 3, 1, 0, 0, 1], [3, 0, 3, 2, 2, 1, 0]] },
  karadeniz: { fark: 0, h: [[2, 0, 3, 4, 2, 1, 1], [2, 0, 3, 4, 0, 3, 1], [4, 0, 4, 3, 0, 1, 1], [2, 0, 3, 5, 0, 1, 2]] },
  akdeniz: { fark: 4, h: [[4, 0, 3, 4, 0, 0, 2], [6, 0, 2, 2, 0, 0, 1], [5, 6, 1, 0, 0, 0, 0], [5, 1, 2, 2, 0, 0, 2]] },
  col: { fark: 8, h: [[6, 0, 2, 1, 0, 1, 0], [6, 2, 1, 1, 0, 0, 1], [3, 8, 0, 0, 0, 0, 1], [6, 2, 1, 0, 0, 0, 0]] },
  okyanus: { fark: -3, h: [[2, 0, 4, 4, 1, 2, 1], [3, 0, 4, 4, 0, 1, 0], [5, 0, 3, 2, 0, 0, 1], [2, 0, 4, 5, 0, 2, 1]] },
  dogu: { fark: 0, h: [[3, 0, 3, 1, 4, 0, 1], [4, 0, 3, 3, 0, 0, 0], [4, 3, 2, 2, 0, 0, 2], [4, 0, 3, 2, 0, 0, 2]] },
  tropik: { sabit: 28, h: [[4, 1, 2, 3, 0, 0, 1], [4, 1, 2, 3, 0, 0, 1], [4, 1, 2, 3, 0, 0, 1], [4, 1, 2, 3, 0, 0, 1]] },
  guney: { ters: true, fark: 2, h: [[4, 0, 3, 4, 0, 0, 2], [6, 0, 2, 2, 0, 0, 1], [6, 3, 1, 0, 0, 0, 1], [5, 1, 2, 2, 0, 0, 1]] },
};
const ISI = [6, 6, 9, 13, 18, 23, 26, 26, 22, 17, 12, 8];   // İstanbul'un aylık ortalaması

// --- takvim: yılın 60 gününden özel olanlar. hat yoksa bütün hatları etkiler ---
const TAKVIM = {
  0: { ad: 'Yılbaşı', talep: .35 }, 6: { ad: 'Yarıyıl tatili', talep: .15, hat: ['ERZ', 'KSY'], hatTalep: .6 }, 8: { ad: 'Sevgililer Günü', talep: .05, hat: ['CDG', 'FCO', 'NAV'], hatTalep: .7 },
  13: { ad: 'Nevruz', talep: .05, hat: ['DIY', 'VAN', 'GYD'], hatTalep: .5 }, 16: { ad: 'Portakal Çiçeği Karnavalı', talep: 0, hat: ['COV'], hatTalep: .9 }, 19: { ad: '23 Nisan', talep: .3 },
  23: { ad: '19 Mayıs', talep: .15, hat: ['SZF'], hatTalep: .8 }, 27: { ad: 'Okullar kapandı', talep: .35 }, 32: { ad: 'Yaz göçü', talep: .1, hat: ['AYT', 'BJV', 'DLM', 'ADB'], hatTalep: .4 },
  39: { ad: '30 Ağustos', talep: .15, hat: ['ESB'], hatTalep: .5 }, 42: { ad: 'Okullar açıldı', talep: .25 }, 49: { ad: '29 Ekim', talep: .25, hat: ['ESB'], hatTalep: .5 },
  53: { ad: 'İndirim haftası', talep: .3 }, 56: { ad: 'Şeb-i Arus', talep: 0, hat: ['KYA'], hatTalep: 1 }, 59: { ad: 'Yılbaşı telaşı', talep: .4 },
};

// p: peşin fiyat, kira: günlük, ortak: bilet gelirinden yüzde, b0: fabrikadan çıkan business sırası, bmax: en çok kaç sıra
// tur: 'yolcu' yazmaya gerek yok. 'kargo' yük taşır ve gece de uçar, 'vip' az koltukla pahalı bilet satar.
const UCAKLAR = {
  serce: { ad: 'Serçe 70', cizim: 'prop', sira: [18, 17, 15], yan: 4, eksik: 2, b0: 0, bmax: 3, menzil: 1250, hiz: 500, p: 14000, kira: 240, ortak: 22, yk: .05, yer: 10, maas: 70, donus: 35, yipranma: .8, sv: 1, not: 'Kısa hatların ucuz işçisi' },
  marti: { ad: 'Martı 100', cizim: 'rj', sira: [25, 23, 20], yan: 4, b0: 1, bmax: 4, menzil: 2700, hiz: 760, p: 27000, kira: 460, ortak: 28, yk: .078, yer: 24, maas: 115, donus: 40, yipranma: .75, sv: 2, not: 'Küçük hatlara jet hızı getirir' },
  kirlangic: { ad: 'Kırlangıç 180', cizim: 'jet', sira: [30, 28, 24], yan: 6, b0: 2, bmax: 5, menzil: 5600, hiz: 800, p: 48000, kira: 820, ortak: 34, yk: .11, yer: 42, maas: 170, donus: 50, yipranma: .7, sv: 3, not: 'Yurt içinin ve yakın yurt dışının jeti' },
  pelikan: { ad: 'Pelikan Kargo', cizim: 'kargo', tur: 'kargo', yuk: 30, sira: [0, 0, 0], yan: 0, b0: 0, bmax: 0, menzil: 9200, hiz: 800, p: 58000, kira: 980, ortak: 36, yk: .125, yer: 46, maas: 150, donus: 65, yipranma: .75, sv: 4, not: 'Yolcu değil yük taşır, gece de uçar' },
  ebabil: { ad: 'Ebabil 12', cizim: 'biz', tur: 'vip', vip: 12, sira: [0, 0, 0], yan: 0, b0: 0, bmax: 0, menzil: 11500, hiz: 900, p: 62000, kira: 1050, ortak: 38, yk: .03, yer: 14, maas: 140, donus: 30, yipranma: .5, sv: 5, not: '12 koltuk, her biri 7 bilet eder' },
  turna: { ad: 'Turna 240', cizim: 'uzun', sira: [40, 37, 32], yan: 6, b0: 2, bmax: 6, menzil: 7400, hiz: 830, p: 68000, kira: 1150, ortak: 37, yk: .145, yer: 58, maas: 230, donus: 60, yipranma: .7, sv: 5, not: 'Dolu hatlara daha çok koltuk' },
  leylek: { ad: 'Leylek 330', cizim: 'wide', sira: [42, 39, 34], yan: 8, eksik: 6, b0: 2, bmax: 5, menzil: 12000, hiz: 880, p: 165000, kira: 2800, ortak: 41, yk: .26, yer: 120, maas: 420, donus: 80, yipranma: .8, sv: 6, not: 'Uzun hatlarda koltuk denizi' },
  albatros: { ad: 'Albatros 520', cizim: 'cift', sira: [52, 48, 42], yan: 10, b0: 4, bmax: 9, menzil: 14500, hiz: 900, p: 300000, kira: 5000, ortak: 45, yk: .39, yer: 210, maas: 720, donus: 110, yipranma: .8, sv: 11, not: 'İki katlı dev, okyanus aşırı hatlar için' },
};
const turu = tip => UCAKLAR[tip].tur || 'yolcu';

const RENKLER = [['#FF7A1A', '#D95C05', 'Turuncu'], ['#18A7B5', '#0E7F8B', 'Turkuaz'], ['#E0383E', '#B3242A', 'Kırmızı'], ['#3FA45B', '#2C7C43', 'Çimen'], ['#3F6FE0', '#2B50AD', 'Lacivert'], ['#C2489A', '#962F75', 'Mürdüm'], ['#E5A823', '#B57D0E', 'Altın'], ['#9C2145', '#701330', 'Bordo'], ['#12936F', '#0B6B50', 'Zümrüt'], ['#7450DB', '#5333AE', 'Mor'], ['#F0709E', '#C74676', 'Pembe'], ['#4D586A', '#343C4A', 'Antrasit']];
const ARALIK = ['Sıkışık', 'Standart', 'Ferah'];
const IKRAM = [['Yok', 0], ['Kek, çay', .05], ['Sıcak yemek', .16]];

const YATIRIM = {
  yer: { ad: 'Yer hizmetleri', ikon: 'bavul', renk: '#8CCBFF', p: 3000, gelir: 180, sv: 2, etki: 'Uçaklar yerde %6 daha az bekler' },
  mutfak: { ad: 'İkram mutfağı', ikon: 'tepsi', renk: '#FFC24D', p: 2500, gelir: 120, sv: 2, etki: 'İkram %12 ucuzlar' },
  hangar: { ad: 'Bakım hangarı', ikon: 'bakim', renk: '#FF9A52', p: 5000, gelir: 260, sv: 3, etki: 'Bakım %12 ucuz, uçak daha az yıpranır' },
  kargo: { ad: 'Kargo', ikon: 'koli', renk: '#6BDCA8', p: 6000, gelir: 0, sv: 3, etki: 'Her sefer %5 fazla kazandırır' },
  akademi: { ad: 'Uçuş akademisi', ikon: 'okul', renk: '#D3B3F0', p: 9000, gelir: 300, sv: 5, etki: 'Mürettebat maaşı %8 düşer' },
  gunes: { ad: 'Güneş tarlası', ikon: 'gunes', renk: '#FFD15C', p: 8000, gelir: 0, sv: 4, etki: 'Yakıt gideri %3 düşer' },
  duty: { ad: 'Gümrüksüz mağaza', ikon: 'bavul', renk: '#F29BC0', p: 14000, gelir: 0, sv: 5, etki: 'Yurt dışı seferler %5 fazla kazandırır' },
  otel: { ad: 'Havalimanı oteli', ikon: 'bina', renk: '#9BB8FF', p: 22000, gelir: 1100, sv: 6, etki: 'Her gün itibarını biraz yükseltir' },
  terminal: { ad: 'Kendi terminalin', ikon: 'kule', renk: '#FF9C94', p: 40000, gelir: 2600, sv: 7, etki: 'Bütün hatlarda talep %4 artar' },
};

const EKIP = {
  satis: { ad: 'Satış müdürü', kisi: 'Nermin Hanım', yuz: 10, is: 'Her sabah bilet fiyatlarını kendisi ayarlar', maas: 90 },
  bakim: { ad: 'Bakım şefi', kisi: 'Rıza Usta', yuz: 13, is: 'Yorulan uçağı kendisi bakıma alır', maas: 70 },
  kabin: { ad: 'Kabin şefi', kisi: 'Selin Hanım', yuz: 14, is: 'Yolcu memnuniyetini 6 puan yükseltir', maas: 60 },
  pazar: { ad: 'Pazarlama müdürü', kisi: 'Kerem Bey', yuz: 5, is: 'Bütün hatlarda talebi %10 artırır', maas: 110 },
  kaptan: { ad: 'Baş pilot', kisi: 'Kaptan Orhan', yuz: 4, is: 'Kötü havanın gecikmesini yarıya indirir', maas: 100 },
  ozel: { ad: 'Özel sefer sorumlusu', kisi: 'Deniz Bey', yuz: 8, is: 'Özel seferler %15 fazla öder', maas: 80 },
};

const REKLAM = [
  { ad: 'Radyo spotu', p: 400, carpan: .15, gun: 2, iz: 0 },
  { ad: 'Televizyon reklamı', p: 1500, carpan: .35, gun: 3, iz: 2 },
  { ad: 'Vapur ve tramvay giydirme', p: 4000, carpan: .25, gun: 10, iz: 5 },
  { ad: 'Dünya turu belgeseli', p: 18000, carpan: .4, gun: 12, iz: 10 },
];

// ad, başlangıç değeri, liste rengi, uçak rengi (RENKLER sırası), satın alınca gelen uçaklar
const RAKIPLER = [
  ['Zirve Kanat', 2400000, '#8CCBFF', 4, ['leylek', 'leylek', 'albatros']], ['Akdoruk Air', 1150000, '#FF9C94', 2, ['leylek', 'turna', 'turna']], ['Mavi Rota', 520000, '#6BDCA8', 1, ['kirlangic', 'kirlangic', 'pelikan']],
  ['Lodos Jet', 210000, '#FFC24D', 6, ['kirlangic', 'ebabil']], ['Anadolu Pervane', 78000, '#D3B3F0', 9, ['marti', 'serce']], ['Keklik Uçuş', 31000, '#C3CAD4', 11, ['serce']],
];

// --- özel seferler: tek seferlik işler ---
const OZEL = [
  { ad: 'Takım deplasmanı', kim: 'Futbol takımı', tur: 'yolcu', metin: 'Oyuncular, malzemeciler ve sesi çok çıkan taraftarlar.', it: 2, yuz: 6 },
  { ad: 'Düğün alayı', kim: 'Gelin tarafı', tur: 'yolcu', metin: 'Davul zurna kabine alınır mı diye soruyorlar.', it: 2, yuz: 1 },
  { ad: 'Fuar heyeti', kim: 'Ticaret odası', tur: 'yolcu', metin: 'Herkesin bavulunda katalog var, uçak ağır kalkacak.', it: 1, yuz: 13 },
  { ad: 'Okul gezisi', kim: 'Müdür yardımcısı', tur: 'yolcu', metin: 'Üç öğretmen, sayısı her sayımda değişen öğrenciler.', it: 3, yuz: 10 },
  { ad: 'Konser turnesi', kim: 'Turne menajeri', tur: 'yolcu', metin: 'Sahne ekibi gece uçmak istiyor, davulcu cam kenarı.', it: 2, yuz: 8 },
  { ad: 'Gurbetçi seferi', kim: 'Dernek başkanı', tur: 'yolcu', metin: 'Hediyelik dolu bavullar için ek ağırlık istiyorlar.', it: 2, yuz: 3 },
  { ad: 'Kesme çiçek', kim: 'Çiçek kooperatifi', tur: 'kargo', metin: 'Laleler sabaha tezgâhta olmalı.', it: 1, yuz: 11 },
  { ad: 'Yarış atları', kim: 'Hara sahibi', tur: 'kargo', metin: 'Üç safkan ve hiç susmayan bir seyis.', it: 2, yuz: 7 },
  { ad: 'Yardım malzemesi', kim: 'Yardım kuruluşu', tur: 'kargo', metin: 'Çadır, battaniye ve su. Acil.', it: 5, yuz: 2 },
  { ad: 'Müze eserleri', kim: 'Sergi küratörü', tur: 'kargo', metin: 'Her sandığın sigortası uçaktan pahalı.', it: 3, yuz: 14 },
  { ad: 'Film yıldızı', kim: 'Menajeri', tur: 'vip', metin: 'Kırmızı halı saat sekizde, geç kalmak yok.', it: 4, yuz: 9 },
  { ad: 'Patronlar toplantısı', kim: 'Holding sekreteri', tur: 'vip', metin: 'Altı patron, bir masa, sıfır sabır.', it: 2, yuz: 12 },
];

// --- rozetler ---
const ROZETLER = [
  { k: 'ilk', ad: 'İlk kalkış', not: 'İlk seferini tamamla', ikon: 'kalkis', odul: 100, bak: s => [s.sayac.sefer, 1] },
  { k: 'sefer100', ad: 'Yüz sefer', not: '100 sefer tamamla', ikon: 'ucak', odul: 800, bak: s => [s.sayac.sefer, 100] },
  { k: 'sefer1000', ad: 'Bin sefer', not: '1.000 sefer tamamla', ikon: 'ucak', odul: 12000, bak: s => [s.sayac.sefer, 1000] },
  { k: 'dolu', ad: 'Dolup taştı', not: '25 uçuşu tam dolu yap', ikon: 'koltuk', odul: 1200, bak: s => [s.sayac.tamDolu, 25] },
  { k: 'sevilen', ad: 'Halkın sevgilisi', not: 'İtibarını 80 yap', ikon: 'yildiz', odul: 2500, bak: s => [Math.round(s.itibar), 80] },
  { k: 'firtina', ad: 'Fırtına kuşu', not: 'Fırtınada 40 iniş yap', ikon: 'simsek', odul: 1500, bak: s => [s.sayac.firtina, 40] },
  { k: 'cetin', ad: 'Çetin ceviz', not: 'Üç uçağı en az %10 indirimle al', ikon: 'el', odul: 2000, bak: s => [s.sayac.pazarlik, 3] },
  { k: 'masa', ad: 'Masanın kurdu', not: '5 ihale kazan', ikon: 'ihale', odul: 3000, bak: s => [s.sayac.ihale, 5] },
  { k: 'ozel5', ad: 'Özel müşteri', not: '5 özel sefer yap', ikon: 'yildiz', odul: 2000, bak: s => [s.sayac.ozel, 5] },
  { k: 'ozel25', ad: 'Aranan numara', not: '25 özel sefer yap', ikon: 'yildiz', odul: 15000, bak: s => [s.sayac.ozel, 25] },
  { k: 'yuk', ad: 'Taşı da gel', not: '1.000 ton yük taşı', ikon: 'koli', odul: 5000, bak: s => [Math.round(s.sayac.yuk), 1000] },
  { k: 'karar', ad: 'Kriz masası', not: '20 olayda karar ver', ikon: 'uyari', odul: 2000, bak: s => [s.sayac.karar, 20] },
  { k: 'tur', ad: 'Dünyanın çevresi', not: '40.000 km uç', ikon: 'harita', odul: 1500, bak: s => [Math.round(s.sayac.km), 40000] },
  { k: 'ay', ad: 'Aya gittik', not: '384.400 km uç', ikon: 'harita', odul: 10000, bak: s => [Math.round(s.sayac.km), 384400] },
  { k: 'filo5', ad: 'Küçük filo', not: '5 uçağın olsun', ikon: 'ucak', odul: 1500, bak: s => [s.filo.length, 5] },
  { k: 'filo15', ad: 'Gökyüzü kalabalık', not: '15 uçağın olsun', ikon: 'ucak', odul: 20000, bak: s => [s.filo.length, 15] },
  { k: 'cesit', ad: 'Koleksiyoncu', not: '6 farklı modelin olsun', ikon: 'ucak', odul: 15000, bak: s => [new Set(s.filo.map(u => u.tip)).size, 6] },
  { k: 'renk', ad: 'Gökkuşağı filosu', not: '4 farklı desende uçağın olsun', ikon: 'firca', odul: 2500, bak: s => [new Set(s.filo.map(u => u.desen)).size, 4] },
  { k: 'yurt', ad: 'Memleketim', not: 'Türkiye haritasını tamamla', ikon: 'harita', odul: 15000, bak: s => [Object.keys(s.hatlar).filter(k => !HATLAR[k].yd).length, Object.keys(HATLAR).filter(k => !HATLAR[k].yd).length] },
  { k: 'kita', ad: 'Okyanus aşırı', not: '5 uzak hattın hepsini aç', ikon: 'harita', odul: 60000, bak: s => [Object.keys(s.hatlar).filter(k => HATLAR[k].uzak).length, 5] },
  { k: 'yil', ad: 'Bir yıl ayakta', not: '60 gün dayan', ikon: 'takvim', odul: 6000, bak: s => [s.gun, 61] },
  { k: 'yut', ad: 'Büyük balık', not: 'Bir rakibini satın al', ikon: 'lig', odul: 8000, bak: s => [s.rakip.filter(r => r.alindi).length, 1] },
  { k: 'tek', ad: 'Gökyüzünün sahibi', not: 'Bütün rakiplerini satın al', ikon: 'lig', odul: 250000, bak: s => [s.rakip.filter(r => r.alindi).length, 6] },
  { k: 'el', ad: 'El sıkıştık', not: 'İlk sponsorluğunu imzala', ikon: 'el', odul: 600, bak: s => [s.sayac.sponsor, 1] },
  { k: 'tribun', ad: 'Tribün lideri', not: 'Desteklediklerin 20 kez kazansın', ikon: 'top', odul: 8000, bak: s => [s.sayac.galibiyet, 20] },
  { k: 'kupa', ad: 'Kupa dolabı', not: 'Bir kupa kaldır', ikon: 'kupa', odul: 5000, bak: s => [s.kupa.length, 1] },
  { k: 'kupa5', ad: 'Dolaba sığmıyor', not: '5 kupa kaldır', ikon: 'kupa', odul: 50000, bak: s => [s.kupa.length, 5] },
  { k: 'soz', ad: 'Sözünün eri', not: '10 iş anlaşmasını tamamla', ikon: 'imza', odul: 12000, bak: s => [s.sayac.anlasma, 10] },
  { k: 'kule', ad: 'Bulutların üstü', not: 'Gökdelene taşın', ikon: 'bina', odul: 80000, bak: s => [s.merkez, 5] },
  { k: 'muze', ad: 'Müdür bey', not: 'Müze koleksiyonunu tamamla', ikon: 'muze', odul: 90000, bak: s => [Object.keys(s.muze).length, Object.keys(MUZE).length] },
  { k: 'keyif', ad: 'Patronun keyfi', not: 'Kendine 4 şey al', ikon: 'gunes', odul: 9000, bak: s => [Object.keys(s.patron).length, 4] },
  { k: 'saygin', ad: 'Sayın patron', not: 'Prestijini 50 yap', ikon: 'elmas', odul: 60000, bak: s => [prestij(s), 50] },
  { k: 'kedi', ad: 'Kedi dostu', not: 'Gizli rozet', ikon: 'yildiz', odul: 500, bak: s => [s.sayac.kedi, 1] },
];

const HEDEFLER = [
  { ad: 'Ankara hattının bilet fiyatını değiştir', git: 'harita', odul: 400, bak: s => [s.sayac.fiyat, 1] },
  { ad: '300 yolcu taşı', git: 'ev', odul: 500, bak: s => [s.sayac.yolcu, 300] },
  { ad: 'İkinci hattını aç', git: 'harita', odul: 800, bak: s => [Object.keys(s.hatlar).length, 2] },
  { ad: 'İkinci uçağını al', git: 'ucak', odul: 1200, bak: s => [s.filo.length, 2] },
  { ad: 'Bir uçağını baştan donat', git: 'ucak', odul: 600, bak: s => [s.sayac.donat, 1] },
  { ad: 'Bir ihale kazan', git: 'ihale', odul: 1000, bak: s => [s.sayac.ihale, 1] },
  { ad: 'Holdinge ilk yatırımını yap', git: 'holding', odul: 1000, bak: s => [Object.values(s.yatirim).reduce((a, b) => a + b, 0), 1] },
  { yeni: 1, ad: 'Bir takıma ya da kulübe sponsor ol', git: 'sponsor', odul: 1200, bak: s => [s.sayac.sponsor, 1] },
  { ad: 'Kırlangıç 180 sahibi ol', git: 'ucak', odul: 2500, bak: s => [s.filo.filter(u => u.tip === 'kirlangic').length, 1] },
  { ad: '5 hatta uç', git: 'harita', odul: 3000, bak: s => [Object.keys(s.hatlar).length, 5] },
  { yeni: 1, ad: 'Bir iş anlaşmasını tamamla', git: 'is', odul: 2500, bak: s => [s.sayac.anlasma, 1] },
  { ad: '10.000 yolcu taşı', git: 'ev', odul: 4000, bak: s => [s.sayac.yolcu, 10000] },
  { yeni: 1, ad: 'Genel merkezini bahçeli ofise taşı', git: 'merkez', odul: 2500, bak: s => [s.merkez, 1] },
  { tam: 1, ad: 'Yurt dışına uç', git: 'harita', odul: 8000, bak: s => [Object.keys(s.hatlar).filter(k => HATLAR[k].yd).length, 1] },
  { tam: 1, ad: 'Leylek 330 sahibi ol', git: 'ucak', odul: 15000, bak: s => [s.filo.filter(u => u.tip === 'leylek').length, 1] },
  { yeni: 1, ad: 'Üç şirketle ortak ol', git: 'ortak', odul: 12000, bak: s => [Object.keys(s.ortak).length, 3] },
  { ad: 'Şirket değerini 1 milyar liraya çıkar', git: 'holding', odul: 30000, bak: s => [Math.round(sirketDegeri(s) / 1000), 1000] },
  { ad: '3 özel sefer tamamla', git: 'ozel', odul: 6000, bak: s => [s.sayac.ozel, 3] },
  { tam: 1, ad: 'Kargo uçağı uçur, 200 ton taşı', git: 'ucak', odul: 12000, bak: s => [Math.round(s.sayac.yuk), 200] },
  { ad: '12 hatta uç', git: 'harita', odul: 15000, bak: s => [Object.keys(s.hatlar).length, 12] },
  { yeni: 1, ad: 'Bir kupa kaldır', git: 'sponsor', odul: 18000, bak: s => [s.kupa.length, 1] },
  { ad: 'Bir rakibini satın al', git: 'lig', odul: 20000, bak: s => [s.rakip.filter(r => r.alindi).length, 1] },
  { ad: '100.000 yolcu taşı', git: 'ev', odul: 40000, bak: s => [s.sayac.yolcu, 100000] },
  { yeni: 1, tam: 1, ad: 'Müzene 4 parça koy', git: 'muze', odul: 35000, bak: s => [Object.keys(s.muze).length, 4] },
  { tam: 1, ad: 'Okyanusu aş, uzak bir hat aç', git: 'harita', odul: 50000, bak: s => [Object.keys(s.hatlar).filter(k => HATLAR[k].uzak).length, 1] },
  { tam: 1, ad: 'Albatros 520 sahibi ol', git: 'ucak', odul: 60000, bak: s => [s.filo.filter(u => u.tip === 'albatros').length, 1] },
  { ad: 'Ligde birinci ol', git: 'lig', odul: 100000, bak: s => [ligSirasi(s) === 1 ? 1 : 0, 1] },
  { tam: 1, ad: 'Bütün rakiplerini satın al', git: 'lig', odul: 200000, bak: s => [s.rakip.filter(r => r.alindi).length, 6] },
  { tam: 1, ad: 'Gökdelene taşın', git: 'merkez', odul: 150000, bak: s => [s.merkez, 5] },
  { tam: 1, ad: 'Müze koleksiyonunu tamamla', git: 'muze', odul: 150000, bak: s => [Object.keys(s.muze).length, Object.keys(MUZE).length] },
  { tam: 1, ad: 'Uzaya çık', git: 'patron', odul: 300000, bak: s => [s.patron.uzay ? 1 : 0, 1] },
];
// Araya sonradan giren hedeflerin yeri. Eski kayıtlar bununla kaydırılır.
const HEDEF_YENI = HEDEFLER.map((h, i) => h.yeni ? i : -1).filter(i => i >= 0);
