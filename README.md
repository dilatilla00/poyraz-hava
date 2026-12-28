# Poyraz Hava

Havalimanı Simülatörü: tek pervaneli uçakla başlayıp kendi havayolunu kurduğun, tarayıcıda oynanan Türkçe işletme oyunu. Yatay ekran için tasarlandı.

## Oyunda neler var

- 30 şehir: 16 yurt içi, 14 yurt dışı
- 8 uçak modeli: yolcu, kargo ve özel jet; 12 renk, 12 kuyruk deseni
- Şehir şehir hava durumu, mevsimler ve bayram takvimi
- Özel seferler, slot ihaleleri, pazarlık masası
- Sponsorluk: 9 takım, kulüp ve proje. Maçlar canlı oynanır, sezon sonunda kupa gelir
- İş anlaşmaları: süreli hedefler, pazarlık, avans ve ceza. 7 kalıcı ortak
- Genel merkez (6 basamak), uçak müzesi (8 parça) ve patronun keyfine 8 alışveriş; hepsi prestij kazandırır
- Paranın nereden gelip nereye gittiğini gösteren hesap defteri
- Sabah gazetesi, yolcu yorumları, 39 olay, 33 rozet, 31 hedef
- Satın alınabilen rakip havayolları
- Haftalık Lig: herkes aynı şirketle 7 gün yarışır, en değerli şirket kazanır. Sıralama iPhone ve iPad uygulamasında Game Center'dan gelir

## Telefona yükleme

Oyunun linkini telefonda aç. iPhone'da Safari'de Paylaş, Ana Ekrana Ekle; Android'de Chrome'da menüden Ana ekrana ekle. Ana menüdeki "Telefona yükle" düğmesi adımları gösterir. Bir kez açıldıktan sonra internetsiz de çalışır.

## Çalıştırma

Kurulum gerekmez. Klasörde basit bir sunucu başlat:

```bash
python3 -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000` adresini aç.

## Dosyalar

- `js/veri.js`: fiyatlar ve oyun dengesi
- `js/motor.js`: oyun kuralları
- `js/anlasma.js`: sponsorluk, iş anlaşması, ortaklık, genel merkez, müze ve prestij kuralları
- `js/anlasma-ekran.js`: Anlaşma ve Holding ekranları
- `js/olaylar.js`: olaylar, yolcu yorumları ve gazete haberleri
- `js/arayuz.js`: ekranlar
- `js/ekstra.js`: gazete, kutlama, şirket, lig ve özel sefer ekranları
- `js/uygulama.js`: telefona yükleme ve kayıt taşıma
- `js/tam.js`: ücretsiz bölümün sınırı ve tam sürüm ekranı. App Store numarası `MAGAZA_NO`'ya yazılana kadar tarayıcı sürümü baştan sona açıktır
- `js/lig.js`: haftalık ligin kuralları, haftanın 8 teması ve ekranı
- `js/hakkinda.js`: sürüm, gizlilik ve lisanslar
- `sw.js`: internetsiz açılış. Yeni görsel ya da kod dosyası eklenince buradaki listeye de yazılmalı
- `js/cizim.js`, `js/cizim2.js`: çizimler, uçaklar ve haritalar
- `gorsel/`, `yazi/`, `css/`: görseller, yazı tipleri ve stil

Oyun kaydı tarayıcıda (localStorage) tutulur.
