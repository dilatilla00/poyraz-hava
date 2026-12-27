# Poyraz Hava

Havalimanı Simülatörü: tek pervaneli uçakla başlayıp kendi havayolunu kurduğun, tarayıcıda oynanan Türkçe işletme oyunu. Yatay ekran için tasarlandı.

## Çalıştırma

Kurulum gerekmez. Klasörde basit bir sunucu başlat:

```bash
python3 -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000` adresini aç.

## Dosyalar

- `js/veri.js`: fiyatlar ve oyun dengesi
- `js/motor.js`: oyun kuralları
- `js/arayuz.js`: ekranlar
- `js/cizim.js`: çizimler
- `gorsel/`, `yazi/`, `css/`: görseller, yazı tipleri ve stil

Oyun kaydı tarayıcıda (localStorage) tutulur.
