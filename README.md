# Poyraz Hava

Havalimanı Simülatörü: tek pervaneli uçakla başlayıp kendi havayolunu kurduğun, tarayıcıda oynanan Türkçe işletme oyunu. Yatay ekran için tasarlandı.

## Oyunda neler var

- 30 şehir: 16 yurt içi, 14 yurt dışı
- 8 uçak modeli: yolcu, kargo ve özel jet; 12 renk, 8 kuyruk deseni
- Şehir şehir hava durumu, mevsimler ve bayram takvimi
- Özel seferler, slot ihaleleri, pazarlık masası
- Sabah gazetesi, yolcu yorumları, 27 olay, 24 rozet
- Satın alınabilen rakip havayolları

## Çalıştırma

Kurulum gerekmez. Klasörde basit bir sunucu başlat:

```bash
python3 -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000` adresini aç.

## Dosyalar

- `js/veri.js`: fiyatlar ve oyun dengesi
- `js/motor.js`: oyun kuralları
- `js/olaylar.js`: olaylar, yolcu yorumları ve gazete haberleri
- `js/arayuz.js`: ekranlar
- `js/ekstra.js`: gazete, kutlama, şirket, lig ve özel sefer ekranları
- `js/cizim.js`, `js/cizim2.js`: çizimler, uçaklar ve haritalar
- `gorsel/`, `yazi/`, `css/`: görseller, yazı tipleri ve stil

Oyun kaydı tarayıcıda (localStorage) tutulur.
