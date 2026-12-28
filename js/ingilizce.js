// Türkçe metinlerin İngilizcesi: solda oyundaki metin, sağda karşılığı. * değişen yeri gösterir, $2 sırayı değiştirir.
// Yeni bir metin yazınca buraya da ekle. Eksik kalan metin Türkçe görünür, konsolda EKSIK_METIN ile listelenir.
const INGILIZCE = `
Ocak|January
Şubat|February
Mart|March
Nisan|April
Mayıs|May
Haziran|June
Temmuz|July
Ağustos|August
Eylül|September
Ekim|October
Kasım|November
Aralık|December
Pırpır|Puddle Jumper
Bölgesel|Regional
Charter|Charter
Ulusal|National
Kıtalar|Continental
Bayrak|Flagship
Öğrenci|Student
Aile|Family
Turist|Tourist
İş insanı|Business
Ankara|Ankara
İzmir|Izmir
Erzurum|Erzurum
Kapadokya|Cappadocia
Trabzon|Trabzon
Gaziantep|Gaziantep
Van|Van
Diyarbakır|Diyarbakir
Antalya|Antalya
Bodrum|Bodrum
Konya|Konya
Samsun|Samsun
Kars|Kars
Adana|Adana
Dalaman|Dalaman
Şanlıurfa|Sanliurfa
Bakü|Baku
Berlin|Berlin
Londra|London
Dubai|Dubai
Atina|Athens
Kahire|Cairo
Roma|Rome
Amsterdam|Amsterdam
Paris|Paris
Cape Town|Cape Town
New York|New York
Singapur|Singapore
Tokyo|Tokyo
Rio|Rio
Açık|Clear
Çok sıcak|Very hot
Bulutlu|Cloudy
Yağmurlu|Rainy
Karlı|Snowy
Sisli|Foggy
Fırtınalı|Stormy
Yılbaşı|New Year's Day
Yarıyıl tatili|Midterm break
Sevgililer Günü|Valentine's Day
Nevruz|Nowruz
Portakal Çiçeği Karnavalı|Orange Blossom Carnival
23 Nisan|Children's Day
19 Mayıs|Youth Day
Okullar kapandı|School's out
Yaz göçü|Summer rush
30 Ağustos|Victory Day
Okullar açıldı|Back to school
29 Ekim|Republic Day
İndirim haftası|Sale week
Şeb-i Arus|Rumi Festival
Yılbaşı telaşı|New Year rush
Serçe 70|Sparrow 70
Kısa hatların ucuz işçisi|Cheap workhorse for short routes
Martı 100|Gull 100
Küçük hatlara jet hızı getirir|Brings jet speed to small routes
Kırlangıç 180|Swallow 180
Yurt içinin ve yakın yurt dışının jeti|The jet for domestic and nearby routes
Pelikan Kargo|Pelican Cargo
Yolcu değil yük taşır, gece de uçar|Carries freight, not people, and flies at night
Ebabil 12|Swift 12
12 koltuk, her biri 7 bilet eder|12 seats, each worth 7 tickets
Turna 240|Crane 240
Dolu hatlara daha çok koltuk|More seats for busy routes
Leylek 330|Stork 330
Uzun hatlarda koltuk denizi|A sea of seats for long routes
Albatros 520|Albatross 520
İki katlı dev, okyanus aşırı hatlar için|Double-deck giant for ocean crossings
Turuncu|Orange
Turkuaz|Turquoise
Kırmızı|Red
Çimen|Grass
Lacivert|Navy
Mürdüm|Plum
Altın|Gold
Bordo|Burgundy
Zümrüt|Emerald
Mor|Purple
Pembe|Pink
Antrasit|Anthracite
Sıkışık|Tight
Standart|Standard
Ferah|Roomy
Yok|None
Kek, çay|Cake and tea
Sıcak yemek|Hot meal
Yer hizmetleri|Ground services
Uçaklar yerde %6 daha az bekler|Planes wait 6% less on the ground
İkram mutfağı|Catering kitchen
İkram %12 ucuzlar|Catering is 12% cheaper
Bakım hangarı|Repair hangar
Bakım %12 ucuz, uçak daha az yıpranır|Maintenance 12% cheaper, planes wear less
Kargo|Cargo
Her sefer %5 fazla kazandırır|Every flight earns 5% more
Uçuş akademisi|Flight academy
Mürettebat maaşı %8 düşer|Crew salaries drop 8%
Güneş tarlası|Solar farm
Yakıt gideri %3 düşer|Fuel costs drop 3%
Gümrüksüz mağaza|Duty-free shop
Yurt dışı seferler %5 fazla kazandırır|International flights earn 5% more
Havalimanı oteli|Airport hotel
Her gün itibarını biraz yükseltir|Raises your reputation a little every day
Kendi terminalin|Own terminal
Bütün hatlarda talep %4 artar|Demand up 4% on all routes
Satış müdürü|Sales manager
Nermin Hanım|Ms. Nermin
Her sabah bilet fiyatlarını kendisi ayarlar|Sets ticket prices every morning
Bakım şefi|Maintenance chief
Rıza Usta|Master Rıza
Yorulan uçağı kendisi bakıma alır|Sends tired planes to maintenance
Kabin şefi|Cabin chief
Selin Hanım|Ms. Selin
Yolcu memnuniyetini 6 puan yükseltir|Raises passenger satisfaction by 6 points
Pazarlama müdürü|Marketing manager
Bütün hatlarda talebi %10 artırır|Raises demand 10% on all routes
Baş pilot|Chief pilot
Kaptan Orhan|Captain Orhan
Kötü havanın gecikmesini yarıya indirir|Halves bad weather delays
Özel sefer sorumlusu|Charter manager
Deniz Bey|Mr. Deniz
Özel seferler %15 fazla öder|Charters pay 15% more
Radyo spotu|Radio spot
Televizyon reklamı|TV commercial
Vapur ve tramvay giydirme|Ferry and tram wrap
Dünya turu belgeseli|World tour documentary
Zirve Kanat|Summit Wings
Akdoruk Air|Whitehawk Air
Mavi Rota|Blue Route
Lodos Jet|Southwind Jet
Anadolu Pervane|Anatolian Props
Keklik Uçuş|Partridge Air
Takım deplasmanı|Away game
Futbol takımı|Football team
Oyuncular, malzemeciler ve sesi çok çıkan taraftarlar.|Players, kit staff and very loud fans.
Düğün alayı|Wedding party
Gelin tarafı|The bride's side
Davul zurna kabine alınır mı diye soruyorlar.|They're asking if drums are allowed in the cabin.
Fuar heyeti|Trade fair group
Ticaret odası|Chamber of commerce
Herkesin bavulunda katalog var, uçak ağır kalkacak.|Every suitcase is full of catalogs. Heavy takeoff ahead.
Okul gezisi|School trip
Müdür yardımcısı|Deputy principal
Üç öğretmen, sayısı her sayımda değişen öğrenciler.|Three teachers and a different number of students at every count.
Konser turnesi|Concert tour
Turne menajeri|Tour manager
Sahne ekibi gece uçmak istiyor, davulcu cam kenarı.|The crew wants to fly at night, the drummer wants a window.
Gurbetçi seferi|Homecoming flight
Dernek başkanı|Club president
Hediyelik dolu bavullar için ek ağırlık istiyorlar.|They need extra weight for suitcases full of gifts.
Kesme çiçek|Fresh flowers
Çiçek kooperatifi|Flower co-op
Laleler sabaha tezgâhta olmalı.|The tulips must be on the stall by morning.
Yarış atları|Race horses
Hara sahibi|Stable owner
Üç safkan ve hiç susmayan bir seyis.|Three thoroughbreds and a groom who never stops talking.
Yardım malzemesi|Relief supplies
Yardım kuruluşu|Relief agency
Çadır, battaniye ve su. Acil.|Tents, blankets and water. Urgent.
Müze eserleri|Museum pieces
Sergi küratörü|Exhibition curator
Her sandığın sigortası uçaktan pahalı.|Each crate is insured for more than the plane.
Film yıldızı|Movie star
Menajeri|The agent
Kırmızı halı saat sekizde, geç kalmak yok.|Red carpet at eight. No delays.
Patronlar toplantısı|Bosses' meeting
Holding sekreteri|Holding secretary
Altı patron, bir masa, sıfır sabır.|Six bosses, one table, zero patience.
İlk kalkış|First takeoff
İlk seferini tamamla|Complete your first flight
Yüz sefer|Hundred flights
100 sefer tamamla|Complete 100 flights
Bin sefer|Thousand flights
1.000 sefer tamamla|Complete 1,000 flights
Dolup taştı|Packed house
25 uçuşu tam dolu yap|Fill 25 flights completely
Halkın sevgilisi|People's favorite
İtibarını 80 yap|Reach 80 reputation
Fırtına kuşu|Storm bird
Fırtınada 40 iniş yap|Land 40 times in a storm
Çetin ceviz|Tough nut
Üç uçağı en az %10 indirimle al|Buy three planes at least 10% off
Masanın kurdu|Table shark
5 ihale kazan|Win 5 auctions
Özel müşteri|Special client
5 özel sefer yap|Fly 5 charters
Aranan numara|In demand
25 özel sefer yap|Fly 25 charters
Taşı da gel|Heavy lifter
1.000 ton yük taşı|Carry 1,000 tons of cargo
Kriz masası|Crisis desk
20 olayda karar ver|Decide on 20 events
Dünyanın çevresi|Around the world
40.000 km uç|Fly 40,000 km
Aya gittik|To the Moon
384.400 km uç|Fly 384,400 km
Küçük filo|Small fleet
5 uçağın olsun|Own 5 planes
Gökyüzü kalabalık|Crowded skies
15 uçağın olsun|Own 15 planes
Koleksiyoncu|Collector
6 farklı modelin olsun|Own 6 different models
Gökkuşağı filosu|Rainbow fleet
4 farklı desende uçağın olsun|Own planes in 4 different patterns
Memleketim|My homeland
Türkiye haritasını tamamla|Complete the map of Türkiye
Okyanus aşırı|Across the ocean
5 uzak hattın hepsini aç|Open all 5 long-haul routes
Bir yıl ayakta|One year standing
60 gün dayan|Last 60 days
Büyük balık|Big fish
Bir rakibini satın al|Buy a rival
Gökyüzünün sahibi|Ruler of the skies
Bütün rakiplerini satın al|Buy all your rivals
El sıkıştık|Shook hands
İlk sponsorluğunu imzala|Sign your first sponsorship
Tribün lideri|Fan leader
Desteklediklerin 20 kez kazansın|Have your teams win 20 times
Kupa dolabı|Trophy cabinet
Bir kupa kaldır|Lift a cup
Dolaba sığmıyor|Out of shelf space
5 kupa kaldır|Lift 5 cups
Sözünün eri|Good as your word
10 iş anlaşmasını tamamla|Complete 10 business deals
Bulutların üstü|Above the clouds
Gökdelene taşın|Move into the skyscraper
Müdür bey|Mr. Curator
Müze koleksiyonunu tamamla|Complete the museum collection
Patronun keyfi|Boss's treats
Kendine 4 şey al|Buy 4 things for yourself
Sayın patron|Honorable boss
Prestijini 50 yap|Reach 50 prestige
Kedi dostu|Cat person
Gizli rozet|Secret badge
Ankara hattının bilet fiyatını değiştir|Change the ticket price on the Ankara route
300 yolcu taşı|Carry 300 passengers
İkinci hattını aç|Open your second route
İkinci uçağını al|Buy your second plane
Bir uçağını baştan donat|Refit one of your planes
Bir ihale kazan|Win an auction
Holdinge ilk yatırımını yap|Make your first holding investment
Bir takıma ya da kulübe sponsor ol|Sponsor a team or a club
Kırlangıç 180 sahibi ol|Own a Swallow 180
5 hatta uç|Fly 5 routes
Bir iş anlaşmasını tamamla|Complete a business deal
10.000 yolcu taşı|Carry 10,000 passengers
Genel merkezini bahçeli ofise taşı|Move your head office to the garden office
Yurt dışına uç|Fly abroad
Leylek 330 sahibi ol|Own a Stork 330
Üç şirketle ortak ol|Partner with three companies
Şirket değerini 1 milyar liraya çıkar|Raise company value to 1 billion lira
3 özel sefer tamamla|Complete 3 charters
Kargo uçağı uçur, 200 ton taşı|Fly a cargo plane, carry 200 tons
12 hatta uç|Fly 12 routes
100.000 yolcu taşı|Carry 100,000 passengers
Müzene 4 parça koy|Put 4 pieces in your museum
Okyanusu aş, uzak bir hat aç|Cross the ocean, open a long-haul route
Albatros 520 sahibi ol|Own an Albatross 520
Ligde birinci ol|Top the league
Uzaya çık|Go to space
Poyraz|Poyraz
Bu slot zaten senin.|You already own this slot.
*. seviyede açılıyor.|Unlocks at level *.
Kasada yeterli para yok.|Not enough money in the till.
* artık * Hava ile bir uçuş uzakta|* is now one flight away with * Air
Şirket İstanbul çıkışlı yeni hattını açtı. * esnafı ilk uçağı bekliyor.|The company opened its new route from Istanbul. Shopkeepers in * await the first plane.
* yolda kaldı|* breaks down on the way
* kuyruklu uçak arıza yaptı. Şirket "bakımı aksatmadık" dedi, teknisyen öksürdü.|Plane * broke down. "We never skipped maintenance," the company said. The mechanic coughed.
Önce bu hattı açman gerekiyor.|You need to open this route first.
Bu uçağın menzili * için yetmiyor.|This plane can't reach *.
Uçak yere inince bakıma alabilirsin.|You can service the plane once it lands.
Son uçağını bırakamazsın.|You can't let go of your last plane.
Uçak havada, inmesini bekle.|The plane is in the air, wait for it to land.
Uçak yere inince hangara girebilir.|The plane can enter the hangar once it lands.
Bir şey değiştirmedin.|You didn't change anything.
Bu uçak reklam boyasında, anlaşma bitince boyayabilirsin.|This plane wears an ad livery. You can repaint it when the deal ends.
Uçak tertemiz, ilk sahibi sen olacaksın. Fiyatım belli.|Spotless plane, you'd be the first owner. The price is the price.
Bu sabah iki kişi daha sordu. Ciddiysen konuşalım.|Two more people asked this morning. If you're serious, let's talk.
Boyası kurumadan geldin. İyi göz var sende.|You came before the paint dried. You have a good eye.
Kirası günlük işler, uçak yerde yatsa da. Baştan söyleyeyim.|Rent runs daily, even if the plane sleeps. Just so you know.
Kiralık uçak, kiralık daire gibidir. Duvara çivi çakma.|A rented plane is like a rented flat. No nails in the walls.
Peşinat istemem. Ama her biletten payımı alırım.|No down payment. But I take my cut of every ticket.
Sen kazandıkça ben kazanırım. O yüzden çok uçur.|When you earn, I earn. So fly it a lot.
Anlaştık da kasan buna yetmiyor. Paranı topla, öyle gel.|We have a deal, but your till can't cover it. Get the money and come back.
Tamam, hayırlı olsun. Çayını bitir, sözleşmeyi hazırlatıyorum.|Fine, may it bring you luck. Finish your tea, I'll have the contract drawn up.
* Hava filosuna * kattı|* Air adds * to its fleet
Pazarlık çay eşliğinde sürdü. Sevda Hanım ayrıntı vermedi, sadece gülümsedi.|The haggling ran on tea. Ms. Sevda gave no details, just a smile.
Vaktimi alıyorsun. Bu uçağı bugün sana vermem.|You're wasting my time. I won't sell you this plane today.
Bu teklif uçağın sigortasını karşılamaz. Ciddi konuşalım.|That wouldn't cover the plane's insurance. Let's be serious.
Yaklaşıyorsun ama yetmez. Hatırın için biraz indim.|Getting closer, but not enough. I came down a little for you.
Çok az kaldı. Bir adım daha at, el sıkışalım.|So close. One more step and we shake on it.
*, en iyi saat|*, prime time
Bu hatta talep kalıcı olarak %25 artar|Demand on this route rises 25% for good
Hat senin olur, talebi de %10 fazla gelir|The route is yours, with 10% extra demand
İstanbul, sabah 08.00|Istanbul, 8:00 am
Bütün uçaklarda business yolcusu %15 artar|Business passengers up 15% on all planes
İkinci el *|Used *
Durumu %*, bakımdan geçince iş görür|Condition *%, good to go after maintenance
Metro istasyonu isim hakkı|Metro station naming rights
Bütün hatlarda talep kalıcı olarak %3 artar, itibar +5|Demand up 3% on all routes for good, reputation +5
* kargo deposu|* cargo depot
Bu hatta taşınacak yük kalıcı olarak %40 artar|Cargo on this route rises 40% for good
Körfez Fonu|Gulf Fund
Kuzey Yatırım|North Invest
Bozkır Holding|Steppe Holding
İlk teklifi veren masayı açar.|The first bid opens the table.
Kasanda bu kadar para yok.|You don't have that much money.
En üst teklif senin. Bakalım karşılık gelecek mi?|You hold the top bid. Let's see if anyone answers.
* artırdı.|* raised the bid.
Lot * şirketine gitti.|The lot went to *.
Kimse teklif vermedi, lot geri çekildi.|No one bid, the lot was withdrawn.
İhale salonunda çekiç * Hava için indi|The hammer falls for * Air
* * milyon liraya el değiştirdi. Rakipler salonu sessizce terk etti.|* sold for * million lira. Rivals left the room in silence.
Tebrikler, lot senin!|Congratulations, the lot is yours!
En üst seviyede.|Already at the top level.
Banka bu kadarını vermiyor.|The bank won't lend that much.
Ödeyecek bir şey yok.|Nothing to pay off.
Önce yayındaki reklam bitsin.|Let the current ad finish first.
Fiyat zaten sabit.|The price is already fixed.
Kargo uçağı ister|Needs a cargo plane
Özel jet ister|Needs a private jet
Yolcu uçağı ister|Needs a passenger plane
Menzili yetmiyor|Not enough range
* ton alır|Holds * tons
* koltuğu var|Has * seats
Sırada başka işi var|Has another job lined up
Özel seferde|On a charter
Hangarda|In the hangar
Bu iş artık yok.|This job is gone.
* için * Hava seçildi|$2 Air chosen for $1
* * yolculuğundan memnun döndü. "Bir dahaki sefere yine onları ararız" dediler.|* loved the trip to *. "We'd call them again next time," they said.
Bu şirket zaten senin.|You already own this company.
* Hava, * şirketini satın aldı|* Air buys *
Sektör sarsıldı. * uçakları bu sabahtan itibaren yeni patronları için uçuyor.|The industry is shaken. From this morning, *'s planes fly for their new boss.
* Hava bir günde en çok parasını kazandı|* Air has its best day ever
Muhasebe defteri iki kez kontrol etti, rakam doğru çıktı. * yolcu taşındı.|The books were checked twice and the figure is right. * passengers carried.
* Hava günü zararla kapattı|* Air closes the day at a loss
Uçaklar uçtu ama kasa aşağı indi. Uzmanlar bilet fiyatlarına bakmayı öneriyor.|The planes flew but the till went down. Experts suggest checking ticket prices.
Fırtına İstanbul'u salladı|Storm shakes Istanbul
Seferler gecikti, martılar yürüyerek dolaştı.|Flights ran late and the seagulls went on foot.
İstanbul beyaza büründü|Istanbul turns white
Pist temizleme ekibi sabaha kadar çalıştı, çay ocağı da.|Snow crews worked until morning. So did the tea house.
* geldi, bavullar hazır|* is here, bags are packed
En çok ilgi * hattına.|Most interest is in *.
Bütün hatlarda yolcu artışı bekleniyor.|More passengers expected on all routes.
Kordon Gücü|Kordon Force
Futbol, amatör lig|Football, amateur league
Kol reklamı|Sleeve ad
Göğüs reklamı|Chest ad
Stat ismi|Stadium name
İzmir'in en küçük stadı, en gürültülü tribünü.|Izmir's smallest stadium, its loudest stand.
Leylek Yolu Vakfı|Stork Route Foundation
Doğa|Nature
Yuva sahiplen|Adopt a nest
Rota gözcüsü|Route watcher
Ana destekçi|Main supporter
Göç yolundaki yuvaları koruyorlar. Destekledikçe uçaklarına kuş çarpmaz.|They protect nests on the migration route. Support them and birds won't hit your planes.
Marmara Smaç|Marmara Smash
Kadın voleybol|Women's volleyball
Salon ismi|Arena name
Smaçları bavuldan hızlı. Beş şehirde salon doluyor.|Their spikes are faster than luggage. Arenas fill up in five cities.
Peribacası Sokağı|Fairy Chimney Street
Televizyon dizisi|TV series
Jenerikte logo|Logo in the credits
Bir sahne|One scene
Başrolde uçağın|Your plane in the lead role
Herkes komşusunun sırrını biliyor, kimse söylemiyor. Kapadokya'da çekiliyor.|Everyone knows the neighbor's secret, no one tells. Filmed in Cappadocia.
Toros Ralli|Taurus Rally
Motor sporu|Motorsport
Kaput çıkartması|Hood sticker
Yan kapılar|Side doors
Bütün araç|Whole car
Yarışlar yurt dışında yayınlanıyor. Kopilot haritayı ters tutmazsa podyum yakın.|Races are broadcast abroad. If the co-driver holds the map right way up, the podium is close.
Lise Roket Kulübü|High School Rocket Club
Bilim|Science
Yakıt parası|Fuel money
Yeni atölye|New workshop
Fırlatma rampası|Launch pad
On yedi yaşındalar. Buluşları uçaklarının yakıtını azaltıyor.|They're seventeen. Their inventions cut your planes' fuel use.
Şef Defne ile Sofrada|Dining with Chef Defne
Yemek programı|Cooking show
Mutfak önlüğü|Kitchen apron
Menü danışmanlığı|Menu consulting
Uçakta canlı yayın|Live from the plane
Uçak yemeğini o yazıyor. Künefe konusunda pazarlık yok.|She writes the in-flight menu. Künefe is not up for negotiation.
Atlas İstanbul|Atlas Istanbul
Futbol, birinci lig|Football, top league
Maç günü şehirde trafik durur. Formanın önünde senin adın yazar.|City traffic stops on match day. Your name is on the front of the shirt.
Okyanus Yelken Takımı|Ocean Sailing Team
Dünya turu|World tour
Yelkende logo|Logo on the sail
Teknenin adı|Name of the boat
Takımın adı|Name of the team
Rio, Cape Town, Tokyo. Rüzgâr nereye, onlar oraya, yolcular peşlerinden.|Rio, Cape Town, Tokyo. They follow the wind, passengers follow them.
Toros Gücü|Taurus Force
Bozkır Atlıları|Steppe Riders
Liman Fırtına|Harbor Storm
Kule Spor|Tower Sports
Dağ Keçileri|Mountain Goats
Yayla Yıldızı|Highland Star
Demiryolu SK|Railway SC
Körfez Yunusları|Gulf Dolphins
Zeytinlik SK|Olive Grove SC
Pamuk Aslanları|Cotton Lions
Çınaraltı|Plane Tree FC
Rüzgârgülü SK|Pinwheel SC
Güneş Tur|Sun Tours
Mor Valiz Turizm|Purple Suitcase Travel
Ufuk Gezi|Horizon Trips
Dernekler Birliği|Union of Clubs
Biletleri onlar satıyor, sen uçuruyorsun.|They sell the tickets, you do the flying.
Kalkınma Ajansı|Development Agency
Belediye Başkanlığı|City Hall
Ticaret Odası|Chamber of Commerce
Şehir uçak istiyor, masrafın çoğunu onlar karşılıyor.|The city wants flights and covers most of the cost.
Martı Posta|Gull Post
Bereket Gıda|Bereket Foods
Çeyiz Mobilya|Trousseau Furniture
Yük anlaşması|Cargo deal
Hangi hattan gittiği fark etmez, yeter ki gitsin.|It doesn't matter which route, as long as it goes.
Öğrenci Birliği|Student Union
Genç Yurtlar|Young Dorms
Asker Aileleri Derneği|Soldiers' Families Association
* ucuz bilet|Cheap * tickets
Bileti sınırın altında tut, aradaki farkı her gün ödesinler.|Keep the ticket under the limit and they pay the difference every day.
Kuzey Kahve|North Coffee
Çıtır Simit|Crispy Simit
Pembe Diş Macunu|Pink Toothpaste
Zümrüt Banka|Emerald Bank
Mor Oyuncak|Purple Toys
Reklam uçağı|Ad plane
Uçağını kendi renklerine boyatıyorlar. Süre bitince eski boyasına döner.|They paint your plane in their colors. It gets its old look back when time is up.
Yastık Otelleri|Pillow Hotels
Seyyah Dergisi|Voyager Magazine
Bayram Bankası|Holiday Bank
Güven anlaşması|Trust deal
Adlarını senin yanına yazacaklar, itibarına bakıyorlar.|They'll put their name next to yours, so they watch your reputation.
Biletçi Teyze|Auntie Tickets
Bilet sitesi|Ticket site
Bütün hatlarda %9 fazla yolcu|9% more passengers on all routes
Kahve zinciri|Coffee chain
İkram %35 ucuzlar, memnuniyet 3 puan artar|Catering 35% cheaper, satisfaction up 3 points
Mil kartı|Miles Card
Sadakat programı|Loyalty program
Yolcu sana geri döner, talep %5 artar|Passengers come back to you, demand up 5%
Şemsiye Sigorta|Umbrella Cover
Uçak sigortası|Plane insurance
Bakım ve arıza yarı fiyatına iner|Maintenance and breakdowns at half price
Damla Yakıt|Droplet Fuel
Yakıt tedarikçisi|Fuel supplier
15 gün boyunca yakıt %10 ucuz|Fuel 10% cheaper for 15 days
Spree Hava|Spree Air
Ortak uçuş|Codeshare
Berlin, Amsterdam, Londra ve Paris'te %20 fazla yolcu|20% more passengers on Berlin, Amsterdam, London and Paris
Yedi Deniz İttifakı|Seven Seas Alliance
Havayolları birliği|Airline alliance
Bütün yurt dışı hatlarda %15 fazla yolcu|15% more passengers on all international routes
Kiralık konteyner|Rented container
Yazın fırın, kışın buzdolabı. Ama kira ucuz.|An oven in summer, a fridge in winter. But the rent is cheap.
Bahçeli ofis|Garden office
Çay bahçede içiliyor, toplantı da orada.|Tea is served in the garden. So are the meetings.
Taş bina|Stone building
Merdiveni gıcırdıyor, adresi iyi.|The stairs creak, but the address is good.
Cam plaza|Glass plaza
Güvenlik görevlisi seni ilk hafta içeri almadı.|Security didn't let you in for the first week.
İkiz kule|Twin towers
İki kule arasında yürüyen köprü, köprüde simitçi.|A bridge between two towers, and a simit seller on the bridge.
Gökdelen|Skyscraper
Bulutlu günde ofisin güneşli.|On cloudy days your office is sunny.
Tahta planör|Wooden glider
Yedi saniye uçmuş, yetmiş yıl anlatılmış.|Flew for seven seconds, talked about for seventy years.
Çift kanatlı posta uçağı|Biplane mail plane
Torpidosunda açılmamış bir mektup var.|There's an unopened letter in the glove box.
Deniz uçağı|Seaplane
Hem iskeleye hem piste yanaşır.|Docks at a pier, lands on a runway.
Yolcu zeplini|Passenger airship
Kırk yolcu, bir piyano.|Forty passengers, one piano.
İlk jet motoru|First jet engine
Hâlâ çalışıyor, komşular istemiyor.|It still runs. The neighbors wish it didn't.
Altın pervane|Golden propeller
Yarışı kazanan pilot onu saksı yapmış.|The pilot who won it used it as a flowerpot.
Uzay kapsülü|Space capsule
İçi sandığından dar, kokusu metal.|Tighter than it looks, smells like metal.
Ay taşı|Moon rock
Yüz gram. Ziyaretçiler fısıltıyla konuşuyor.|A hundred grams. Visitors speak in whispers.
Karavan|Camper van
Pist kenarında kahvaltı.|Breakfast by the runway.
Klasik araba|Classic car
Şoför istemedin, kendin sürüyorsun.|You didn't want a driver. You drive it yourself.
Pist'e saray|A palace for Runway
Kedinin kendi odası, kendi penceresi var.|The cat has its own room and its own window.
Tekne|Boat
Adını ilk uçağından aldı.|Named after your first plane.
Kendi heykelin|Your own statue
Burnu biraz büyük olmuş, sen beğendin.|The nose came out a bit big. You liked it.
Boğaz'da yalı|Bosphorus mansion
Sabah vapurlar selam veriyor.|Ferries say hello in the morning.
Özel ada|Private island
Bir palmiye, bir hamak, sıfır toplantı.|One palm tree, one hammock, zero meetings.
Uzay yolculuğu|Trip to space
Aşağı bakıp kendi pistini gösterdin.|You looked down and pointed at your own runway.
Bu anlaşma zaten sürüyor.|This deal is already running.
Yerin dolu. Genel merkezini büyütürsen yeni yer açılır.|Your slots are full. Expand your head office to get more.
* imza parası|* signing fee
* Hava, * ile anlaştı|* Air signs with *
* için el sıkışıldı. İmza töreninde kalem bulunamadı, pilot kalemini verdi.|Hands were shaken for *. No pen could be found at the ceremony, so the pilot lent theirs.
Böyle bir anlaşman yok.|You have no such deal.
Cayma bedeline paran yetmiyor.|You can't afford the exit fee.
* cayma bedeli|* exit fee
Primi zaten verdin, sonucu bekle.|You already gave the bonus. Wait for the result.
* kazandı, tribün sustu, uçak susmadı|* wins, the stand goes quiet, the plane doesn't
* karşısında *. Taraftarlar dönüş uçağında marşlarını söyledi.|$2 against $1. Fans sang all the way home on the plane.
* yenildi, hakem konuşuluyor|* loses, everyone blames the referee
* karşısında *. Teknik direktör rüzgârı suçladı.|$2 against $1. The coach blamed the wind.
* *. oldu|* finishes no. *
* podyuma çıktı|* makes the podium
*. sıra geldi. Ödülün * Hava payı kasaya girdi.|Finished no. *. * Air's share of the prize is in the till.
Roket rampada kaldı|The rocket stayed on the pad
Roket bulutları geçti|The rocket cleared the clouds
Lise roketi bulutları geçti|School rocket clears the clouds
Öğrenciler sevinçten ağladı, fizik öğretmeni gözlüğünü kırdı.|Students cried with joy, the physics teacher broke a pair of glasses.
Roket rampada bekledi|Rocket waits on the pad
Bir kablo ters takılmış. Çocuklar "bir dahaki sefere" dedi.|One cable was plugged in backwards. "Next time," said the kids.
az izlendi|few viewers
reyting birincisi|number one in the ratings
* bu akşam en çok izlenen oldu|* is tonight's most watched show
Sokaklar boşaldı. Uçağının göründüğü sahne üç kez tekrar edildi.|Streets were empty. The scene with your plane was replayed three times.
* kupa primi|* cup bonus
* kupayı kaldırdı|* lifts the cup
Kupa * Hava uçağıyla şehre geldi. Kaptan pistte iki tur attı, kimse şikâyet etmedi.|The cup came to town on a * Air plane. The captain did two laps of the runway and no one complained.
* ile anlaşma sona erdi|Deal with * ends
Bir sezon birlikte geçti. İki taraf da "yine olur" diyor.|A season together. Both sides say "let's do it again."
* hattında * yolcu taşı|Carry $2 passengers on the $1 route
* hattında * uçuş yap|Fly $2 flights on the $1 route
Kargo uçaklarınla * ton yük taşı|Carry * tons with your cargo planes
* biletini en çok ₺* yap|Keep the * ticket at ₺* or less
Süre bitince itibarın en az * olsun|Have at least * reputation when time is up
Uçağın bir süre onların renginde uçsun|Let one of your planes fly in their colors for a while
Son sözlerini söylediler.|They've said their final word.
* %20 artırdı.|* raised it by 20%.
* "bu kadar" dedi. Teklif masada duruyor.|* said "that's it." The offer stands.
* masadan kalktı.|* left the table.
Bu teklif artık yok.|This offer is gone.
Aynı anda en çok * iş anlaşman olabilir.|You can have * business deals at once.
O uçak artık filonda değil.|That plane is no longer in your fleet.
* avansı|* advance
* ödemesi|* payment
* ve * Hava işi bitirdi|* and * Air get it done
* zamanında tamamlandı. İki taraf da el sıkışırken fotoğraf çektirdi.|Finished on time: *. Both sides posed for a handshake photo.
* cezası|* penalty
Zaten ortaksınız.|You're already partners.
* anlaşması|* agreement
* Hava ile * ortak oldu|* Air and * become partners
*. Tokalaşma üç dakika sürdü.|*. The handshake lasted three minutes.
En yükseğindesin.|You're at the top.
Genel merkez: *|Head office: *
* Hava yeni merkezine taşındı|* Air moves to its new head office
Zaten müzende.|Already in your museum.
Müze: *|Museum: *
* artık * Müzesi'nde|* is now at the * Museum
* Kapıda kuyruk var.|* There's a queue at the door.
Müze tamamlandı, kuyruk piste uzandı|Museum complete, queue reaches the runway
Sekiz parçalık koleksiyon ülkenin en çok gezilen yeri oldu.|The eight-piece collection is now the country's most visited spot.
Zaten senin.|Already yours.
Önce bir kedin olmalı.|You need a cat first.
* Hava patronu görüntülendi: *|* Air's boss spotted: *
* şehirde|* cities
Yurt dışı|International
Uzak hatlar|Long-haul
Bütün hatlar|All routes
İtibarın|Your reputation
İsim hakları|Naming rights
* gün daha|* more days
Aldığın rakipler|Rivals you bought
Müze koleksiyonu|Museum collection
Yakıt gideri|Fuel cost
Yolcu memnuniyeti|Passenger satisfaction
Selin Hanım, kabin|Ms. Selin, cabin
Son olaylar|Recent events
*, * gün|*, * days
Bütün hatlar, bugün|All routes, today
*, bugün|*, today
* yolunda sis var|Fog on the way to *
Uçak havada bekliyor.|The plane is circling.
Beklet|Hold
Uçak bir saat gecikti.|The plane was an hour late.
Yönlendir|Divert
Yolcuya otobüs tuttun, kimse kızmadı.|You put passengers on a bus. No one minded.
Kabin ekibi zam istiyor|Cabin crew want a raise
Yarına kadar cevap bekliyorlar.|They expect an answer by tomorrow.
Zam yap|Give a raise
Ekip işinin başında, yüzler güldü.|The crew is at work, all smiles.
Reddet|Refuse
Yerdeki uçaklar 4 saat kalkamadı.|Planes on the ground couldn't leave for 4 hours.
Uçakta ünlü bir şarkıcı var|A famous singer is on board
Kabin amiri ne yapalım diye soruyor.|The cabin chief asks what to do.
Paylaş|Share it
Fotoğraf yayıldı, iki gün talep arttı.|The photo spread and demand rose for two days.
Rahat bırak|Leave them be
Teşekkür etti, itibarın yükseldi.|They thanked you and your reputation rose.
* kuş çarpması bildirdi|* reports a bird strike
Motor çalışıyor ama iz var.|The engine runs, but there's a mark.
Hangara al|To the hangar
Kontrol 3 saat sürecek, uçak sağlam çıkacak.|The check takes 3 hours and the plane will be like new.
Uçur|Keep flying
Motor yolda ses yaptı, haberlere çıktın.|The engine made a noise on the way. You made the news.
Şansın yaver gitti, sorun çıkmadı.|You got lucky, nothing happened.
Kırılan gitarın videosu yayıldı|Broken guitar video goes viral
Yolcu özür bekliyor.|The passenger wants an apology.
Öde|Pay
Yeni gitarını aldı, videoyu sildi.|They bought a new guitar and deleted the video.
Sessiz kal|Stay silent
Video büyüdü, itibarın düştü.|The video grew and your reputation fell.
Rakip * hattında indirime gitti|A rival cut prices on the * route
Yolcular ona kayıyor.|Passengers are drifting away.
Fiyat kır|Cut prices
Fiyatını %12 indirdin, yolcu sende kaldı.|You lowered your price 12% and kept the passengers.
Bekle|Wait
İki gün talep düşecek, sonra toparlanır.|Demand drops for two days, then recovers.
Bir okul gezi için indirim istiyor|A school wants a discount for a trip
60 öğrenci, yarı fiyat.|60 students, half price.
Kabul et|Accept
Çocuklar uçağa bayıldı.|The kids loved the plane.
Geri çevir|Decline
Okul başka şirketle gitti.|The school flew with someone else.
Film ekibi uçağını kiralamak istiyor|A film crew wants to rent your plane
Uçak 8 saat yerde kalır.|The plane stays on the ground for 8 hours.
Kiraya ver|Rent it out
Kirala|Lease
Kira peşin yattı.|The rent was paid up front.
İstemem|No thanks
Uçakların uçmaya devam ediyor.|Your planes keep flying.
Limanda ucuz yakıt var|Cheap fuel at the port
Bugün karar verirsen 4 gün %18 indirim.|Decide today and get 18% off for 4 days.
Al|Buy
Depolar doldu, 4 gün ucuz uçacaksın.|Tanks are full. You'll fly cheap for 4 days.
Geç|Pass
Tanker başka limana gitti.|The tanker went to another port.
Bayram tatili uzadı|The holiday got longer
İki gün herkes yollarda.|Everyone is on the road for two days.
Fiyatı artır|Raise prices
Fiyatlar %20 arttı. Bayram bitince indirmeyi unutma.|Prices went up 20%. Remember to lower them after the holiday.
Sabit tut|Hold prices
Yolcu bunu unutmaz, itibarın arttı.|Passengers won't forget this. Your reputation rose.
Bagaj bandında bir kedi uyuyor|A cat is asleep on the baggage belt
Kimse uyandırmaya kıyamıyor, bant durdu.|No one has the heart to wake it, so the belt stopped.
Sahiplen|Adopt it
Adını Pist koydunuz. Artık kontuarda oturuyor.|You named the cat Runway. It now sits at the counter.
Dışarı al|Put it outside
Kedi gitti, bant çalıştı. Herkes biraz üzgün.|The cat left, the belt runs. Everyone is a little sad.
* uçağında bebek dünyaya geldi|A baby was born on *
Anne de bebek de iyi, kabin ekibi ağlıyor.|Mother and baby are well, the cabin crew is crying.
Bilet hediye et|Gift a ticket
Bebeğe ömür boyu bilet verdin, herkes bunu konuşuyor.|You gave the baby tickets for life and everyone is talking about it.
Çiçek gönder|Send flowers
Aile çiçekler için teşekkür etti.|The family thanked you for the flowers.
Havacılık müfettişi kapıda|The aviation inspector is at the door
Bütün uçakların defterini görmek istiyor.|They want to see the logbook of every plane.
Defterleri ver|Hand over the logs
* uçak yorgun çıktı, ceza yazıldı.|* planes were worn out, a fine was issued.
Müfettiş her şeyi tertemiz buldu.|The inspector found everything spotless.
Çay ısmarla|Offer tea
Çayı içti, yarın gelirim dedi. Gelmedi.|They drank the tea and said they'd come tomorrow. They didn't.
Çayı içti, cezayı da yazdı.|They drank the tea, then wrote the fine.
Kaptan Yusuf bugün son kez uçuyor|Captain Yusuf flies for the last time today
31 yıl, 19.000 saat, sıfır kaza.|31 years, 19,000 hours, zero accidents.
Tören yap|Hold a ceremony
İtfaiye uçağı su kemeriyle karşıladı.|Fire trucks greeted the plane with an arch of water.
Plaket ver|Give a plaque
Plaketi aldı, elini sıktı.|The captain took the plaque and shook your hand.
Bir firma uçaklara internet kurmak istiyor|A company wants to put internet on your planes
Bir haftalık deneme öneriyorlar.|They offer a one-week trial.
Dene|Try it
Yolcular internete bayıldı, talep bir hafta yüksek.|Passengers loved it. Demand is high for a week.
Gerek yok|No need
Yolcular bulutlara bakmaya devam ediyor.|Passengers keep looking at the clouds.
Gezgin bir videocu kokpiti çekmek istiyor|A travel vlogger wants to film the cockpit
Dört milyon takipçisi var, kahvesi hep elinde.|Four million followers and always a coffee in hand.
Kokpite al|Let them in
Kahveyi panele döktü. Video çok izlendi, tamir de çok tuttu.|They spilled coffee on the panel. Lots of views, big repair bill.
Video patladı, üç gün talep yüksek.|The video took off. Demand is high for three days.
Kapıda çeksin|Film at the door
Güzel bir uçak videosu çıktı.|It made a nice plane video.
Köylüler gürültüden şikâyetçi|Villagers complain about the noise
Tavuklar yumurtlamıyormuş.|The hens have stopped laying, they say.
Ağaç dik|Plant trees
Beş yüz fidan diktin, muhtar börek yolladı.|You planted five hundred saplings. The village head sent pastries.
Rotayı uzat|Take the long way
Tavuklar mutlu. Dört gün biraz fazla yakıt yakacaksın.|The hens are happy. You'll burn a bit more fuel for four days.
Bilet sitesi çöktü|The ticket site crashed
Ekranda sadece dönen bir daire var.|The screen just shows a spinning circle.
Uzman çağır|Call an expert
Yarım saatte düzeldi, kimse fark etmedi.|Fixed in half an hour. No one noticed.
Kapat, aç|Turn it off and on
İnanılmaz ama işe yaradı.|Unbelievable, but it worked.
Düzelmedi. Bugün bilet satışı düşük.|Didn't work. Ticket sales are low today.
* şehrinde festival var|There's a festival in *
Belediye resmî havayolu arıyor.|The city is looking for an official airline.
Sponsor ol|Sponsor it
Afişlerde sen varsın, üç gün o hatta talep fırladı.|You're on the posters. Demand on that route soars for three days.
Afişlerde başka bir şirketin adı var.|Another company's name is on the posters.
İhracat rekoru kırıldı|Export record broken
Fabrikalar kargo uçağı bulamıyor.|Factories can't find cargo planes.
Depo kirala|Rent a depot
Dört gün boyunca taşınacak yük bol.|Plenty of cargo to carry for four days.
Böyle iyi|Fine as is
Yine de biraz fazla yük geldi.|A bit more cargo came anyway.
Yılın Havayolu yarışması başladı|Airline of the Year has begun
Jüri itibarına bakacak, katılım ücretli.|The jury looks at your reputation. There's an entry fee.
Katıl|Enter
* Hava yılın havayolu seçildi|* Air is Airline of the Year
Kupayı yer hizmetlerinden Hatice Hanım aldı, konuşması üç kelimeydi: bavulunuz bandda.|Ms. Hatice from ground services took the cup. Her speech: your bags are on the belt.
Kupa senin! Para ödülü de kasada.|The cup is yours! The prize money is in the till too.
Kupa başkasına gitti, akşam yemeği güzeldi.|Someone else got the cup. The dinner was nice.
Katılma|Skip it
Bu yıl uzaktan izledin.|You watched from afar this year.
Bir yolcu uçakta uyuyakalmış|A passenger fell asleep on the plane
Hangarda uyandı, gayet dinlenmiş.|Woke up in the hangar, well rested.
Özür dile|Apologize
Ücretsiz bilet verdin, hikâyeyi herkese anlatıyor.|You gave a free ticket. They tell everyone the story.
Kahvaltı ver|Serve breakfast
Menemen her şeyi çözdü.|Scrambled eggs fixed everything.
Kahvaltıyı yedi, şikâyeti de yazdı.|They ate the breakfast and filed the complaint too.
Kaptan anonsları şiirle yapıyor|The captain makes announcements in verse
Yolcuların yarısı alkışlıyor, yarısı uyumak istiyor.|Half the passengers clap, half want to sleep.
Sürdürsün|Keep going
Şiirli uçuşlar dillere düştü.|The poetry flights are the talk of the town.
Rica et, bitsin|Ask them to stop
Kaptan artık sadece hava durumunu söylüyor, biraz kırgın.|The captain now only gives the weather, slightly hurt.
Balonculardan ortak tur teklifi|Balloonists offer a joint tour
Uçak bileti ile balon turu birlikte satılacak.|Plane tickets and balloon rides, sold together.
Anlaş|Agree
Nevşehir uçakları dört gün dolacak.|Cappadocia planes will be full for four days.
Balonlar sensiz havalandı.|The balloons took off without you.
Çocuklar * kuyruğunu boyamak istiyor|Kids want to paint the tail of *
Resim öğretmeni boyaları getirmiş bile.|The art teacher already brought the paint.
Boyasınlar|Let them paint
Uçağın yeni deseni hazır, imzası da var.|The plane has a new pattern, signed and all.
Kâğıda çizsinler|Paint on paper
Resimler bekleme salonuna asıldı.|The pictures hang in the waiting lounge.
Koleksiyoncu * uçağını istiyor|A collector wants *
Değerinin beşte biri fazlasını veriyor.|They offer a fifth more than its value.
Sat|Sell
Uçak o sırada müsait değildi, vazgeçti.|The plane was busy at the time, so they gave up.
Uçak satıldı, para kasada.|Plane sold, money in the till.
Satmam|Don't sell
Ekip buna çok sevindi.|The crew was very happy about it.
Ünlü bir aşçı menü yazmak istiyor|A famous chef wants to write your menu
Tek şartı uçakta künefe olması.|One condition: künefe on the plane.
Künefe on bin metrede de güzel.|Künefe tastes great at ten thousand meters too.
Sandviç yeter|Sandwiches will do
Sandviçe devam. Kimse şikâyet etmedi, kimse övmedi de.|Sandwiches it is. No one complained, no one raved.
* yıldız oyuncu istiyor|* wants a star player
Başkan aradı, "yarısını siz verin" diyor.|The president called: "you pay half."
Yarısını ver|Pay half
Anlaşma bitmişti, para sende kaldı.|The deal was already over, you kept the money.
Yıldız imzayı attı. İlk antrenmana kramponsuz geldi.|The star signed. Came to the first practice without boots.
Gençlere güven|Trust the youth
Altyapıdan gelen on yedi yaşındaki oyuncu takımı sırtladı.|A seventeen-year-old from the academy carried the team.
Takım elindekiyle idare edecek.|The team will make do with what it has.
Formada adın yanlış basılmış|Your name is misprinted on the shirt
Bir harf eksik, maça iki saat var.|One letter missing, two hours to kickoff.
Yeniden bastır|Print it again
Baskıcı yetişti, mürekkep hâlâ ıslak.|The printer made it. The ink is still wet.
Öyle çıksınlar|Let them wear it
Yanlış forma koleksiyon oldu, herkes senden bahsediyor.|The misprint became a collector's item and everyone's talking about you.
Spiker maç boyunca adını yanlış okudu.|The commentator got your name wrong all match.
* taraftarı uçak istiyor|Fans of * want a plane
Yüz elli kişi ve bir davul. Uçak 5 saat meşgul olur.|A hundred and fifty people and one drum. The plane is busy for 5 hours.
Davul hiç susmadı. Takım tribünü dolu bulacak.|The drum never stopped. The team will find a full stand.
Otobüs öner|Suggest a bus
Yola erken çıktılar, davul da onlarla.|They left early, and so did the drum.
Senarist uçağını düşürmek istiyor|The writer wants to crash your plane
Yalnız dizide. "Reyting için" diyor.|Only in the show. "For the ratings," they say.
Asla|Never
Uçak düşmedi. Onun yerine damat uçaktan indi.|The plane didn't crash. The groom stepped off it instead.
Rüya olsun|Make it a dream
Rüya çıktı. Seyirci yine de arayıp geçmiş olsun dedi.|It was a dream. Viewers still called to wish you well.
Pist lambasına leylek yuva yaptı|Storks nested on a runway light
Üç yumurta var, lamba yanmıyor.|Three eggs, and the light is out.
Yuvayı koru|Protect the nest
Yanına yeni lamba diktin. Yavrular kalkışları izliyor.|You put a new light next to it. The chicks watch the takeoffs.
Vakfa taşıt|Have the foundation move it
Vakıf yuvayı üç saatte, tek çöp düşürmeden taşıdı.|They moved the nest in three hours without dropping a twig.
Pist ortalarda yok|Runway is missing
Kedinin mama kabı dolu, minderi boş.|The cat's bowl is full and the cushion is empty.
Herkes arasın|Everyone search
Kaptan koltuğunda uyuyormuş. Seferler biraz gecikti.|Asleep in the captain's seat. Flights ran a little late.
Acıkınca gelir|It'll come when hungry
Akşam geldi. Yanında bir kedi daha var.|It came back in the evening. With another cat.
Müzede bir çocuk sergiye tırmandı|A child climbed an exhibit in the museum
Üstünden inmiyor, pilot olacakmış.|Won't come down. Going to be a pilot.
Kokpiti gezdir|Show the cockpit
Kaptan şapkasını taktı. Annesi üç kutu fotoğraf çekti.|The captain lent the hat. The parents took three albums of photos.
Güvenliği çağır|Call security
İndi ama ağlayarak. Güvenlikçi de üzüldü.|The child came down in tears. The guard was sad too.
Genel merkezin asansörü bozuldu|The head office elevator broke
Yatırımcılar girişte, toplantı en üst katta.|Investors are downstairs, the meeting is on the top floor.
Tamirci çağır|Call a technician
Yirmi dakikada düzeldi, içinde kalan stajyer kurtuldu.|Fixed in twenty minutes. The intern inside was rescued.
Toplantıyı indir|Move the meeting down
Toplantı bahçede yapıldı, herkes çok sevdi.|You met in the garden and everyone loved it.
Girişte ayakta konuştunuz, kimse not alamadı.|You talked standing in the lobby. No one could take notes.
Kuzey Kahve yeni tat deniyor|North Coffee is testing a new flavor
Zeytinli kahve. Uçakta denemek istiyorlar.|Olive coffee. They want to try it on the plane.
Uçakta dene|Try it on board
İnanılmaz ama tuttu. Yolcular bunun için bilet alıyor.|Unbelievable, but it worked. People buy tickets for it.
Yolcular bir yudum alıp pencereye baktı, bardaklar dolu döndü.|Passengers took a sip and looked out the window. Cups came back full.
Klasik kalsın|Keep it classic
Sade kahve, bol köpük. Kimse şikâyet etmedi.|Plain coffee, extra foam. No one complained.
Biletçi Teyze yorumlara cevap yazıyor|Auntie Tickets is answering reviews
Üşüyen yolcuya "hırka al evladım" demiş.|She told a cold passenger to "wear a cardigan, dear."
Bırak yazsın|Let her write
Teyze meşhur oldu, bilet satışları arttı.|Auntie went viral and ticket sales rose.
Rica et, yazmasın|Ask her to stop
Küstü. Akşam barıştınız, börek de yolladı.|She was offended. You made up by evening, and she sent pastries.
Yılın patronu gecesine davetlisin|You're invited to the Boss of the Year gala
Smokin şart, konuşma üç dakika.|Black tie, three-minute speech.
Git|Go
Konuşman on bir dakika sürdü, alkış daha uzun.|Your speech took eleven minutes. The applause was longer.
Yerine pilot gitsin|Send a pilot
Kaptan ödülü aldı, gecenin en iyi giyineni de seçildi.|The captain took the award and was named best dressed.
Heykelini martılar mesken tuttu|Seagulls moved in on your statue
Uzaktan şapkalı görünüyorsun.|From afar you seem to wear a hat.
Temizlet|Have it cleaned
Heykel parladı. Martılar on dakika sonra döndü.|The statue shone. The gulls were back in ten minutes.
Kalsınlar|Let them stay
Turistler martılı heykelle fotoğraf çektiriyor.|Tourists take photos with the seagull statue.
Vaktinde kalktı, vaktinde indi. Daha ne olsun.|Left on time, landed on time. What more could you want.
Kabin ekibi güler yüzlüydü, bavulum da ilk çıkanlardandı.|The crew was friendly and my bag came out early.
Annemi yalnız gönderdim, ekip çok ilgilenmiş.|I sent my mom alone and the crew looked after her.
İnişi hissetmedim bile, kaptana selam.|Didn't even feel the landing. Regards to the captain.
Cam kenarı, güneş, bir de çay. Tamamdır.|Window seat, sunshine and tea. Perfect.
Bu fiyata bu hizmet, kimseye söylemeyeyim.|This service at this price? I won't tell anyone.
İdare eder, kötü değil.|It's okay, not bad.
Uçtu, indi. Fazlası eksiği yok.|It took off, it landed. Nothing more, nothing less.
Koltuğum biraz gıcırdıyordu ama vardık.|My seat creaked a bit but we got there.
Bir daha biner miyim? Belki.|Would I fly again? Maybe.
Bir daha binmem demiştim, yine bindim, yine diyorum.|I said never again, I flew again, I'm saying it again.
Kapıda beklemekten arkadaş edindim.|I waited so long at the gate I made friends.
Tek güzel yanı inmesiydi.|The best part was getting off.
Şikâyet kutusu da doluydu.|The complaint box was full too.
Bilete verdiğim parayla uçağın tekerini alırdım.|For the price of this ticket I could buy the plane's tire.
Fiyat uçaktan önce havalanmış.|The price took off before the plane.
Güzel uçak ama cüzdanım türbülansa girdi.|Nice plane, but my wallet hit turbulence.
Otobüsten ucuza uçtum, hâlâ inanamıyorum.|Cheaper than the bus. I still can't believe it.
Bu fiyata her hafta giderim.|At this price I'd go every week.
Dayımı, yengemi, herkesi aldım geldim.|I brought my uncle, my aunt, everyone.
Dizlerimle selamlaştık bütün yol.|My knees and I got to know each other.
Öndeki yatınca ben kitap ayracı oldum.|The seat in front reclined and I became a bookmark.
Koltuk aralığı değil, koltuk arasızlığı.|It's not legroom, it's leg gloom.
Bacaklarımı uzattım, evimde bu kadar yer yok.|I stretched my legs. I don't have this much room at home.
Boyum 1.96, ilk kez rahat ettim.|I'm 1.96 m and comfortable for the first time.
Diz mesafesi için teşekkürler.|Thanks for the knee room.
Su istedim, yağmuru bekleyin dediler sandım.|I asked for water. I think they said wait for rain.
Bir simit de mi yok?|Not even a simit?
Yan koltuktaki teyze olmasa aç inecektim.|Without the lady next to me I'd have landed hungry.
Yemek o kadar iyiydi ki tarif istedim.|The food was so good I asked for the recipe.
Uçakta sıcak yemek, eski günlerdeki gibi.|A hot meal on a plane, like the old days.
Tatlıyı ikinci kez getirdiler, evlat edinsinler beni.|They brought dessert twice. Please adopt me.
Kanattan ses geliyordu, ben de dua ettim.|There was a noise from the wing, so I prayed.
Uçak yorgun, belli. Biraz dinlendirin.|The plane is tired. Let it rest.
Tuvaletin kapısı kendi kendine açılıyor.|The toilet door opens by itself.
Fırtınada kaptan salladı ama düşürmedi.|The storm shook us but the captain didn't let go.
Türbülansta herkes birbirinin elini tuttu, güzeldi.|Everyone held hands in the turbulence. It was sweet.
Şimşekleri yandan izledim, unutamam.|I watched the lightning from the side. Unforgettable.
Koca uçakta altı kişiydik, sıra seçtim.|Six of us in a huge plane. I picked a whole row.
Üç koltuğa yatıp uyudum.|I slept across three seats.
Kabin ekibi benden kalabalıktı.|There were more crew than me.
Asansörden az bekledim, uçağım hazırdı.|I've waited longer for elevators. My plane was ready.
Kahvem tam istediğim sıcaklıktaydı.|My coffee was exactly the temperature I like.
Toplantı bitmeden inmişiz, bir tur daha atar mısınız?|We landed before the meeting ended. One more lap, please?
Tribünde davul krizi|Drum crisis in the stands
Davulcu evlenince tribün iki hafta sessiz kaldı. Yeni davulcu aranıyor.|The drummer got married and the stand fell silent for two weeks. A new drummer is wanted.
Voleybol topu bagajdan çıktı|Volleyball found in the luggage
Sahibi aranıyor. Şimdilik bagaj görevlileri molada oynuyor.|Its owner is wanted. Meanwhile baggage staff play on their breaks.
Dizi yüzünden sokaklar boş|Streets empty because of a TV series
Final bölümünde fırıncı bile dükkânı kapattı.|During the finale even the baker closed shop.
Vali bey simit dağıttı|Governor hands out simit
Sabah uçağının yolcuları güne susamla başladı.|Morning passengers started the day with sesame.
Pistte kaplumbağa alarmı|Turtle alert on the runway
Pisti geçmek isteyen kaplumbağa iki seferi bekletti. Yetkililer acele ettirmedi.|A turtle crossing the runway held up two flights. Officials did not rush it.
Kayıp eşyada en çok şemsiye var|Umbrellas top the lost and found
Kayıp eşya bürosu 412 şemsiye, 3 gelinlik ve 1 bağlama sahibini arıyor.|The office is looking for the owners of 412 umbrellas, 3 wedding dresses and 1 lute.
Simit fiyatı bilet fiyatını geçti|Simit now costs more than a ticket
Terminaldeki simitçi "taze" diyor, başka açıklama yapmıyor.|The terminal's simit seller says "they're fresh" and offers no further comment.
Trabzon uçağında horon|Folk dance on the Trabzon plane
Kabin ekibi kemer ışığı sönünce horona izin verdi. Uçak biraz sallandı.|The crew allowed it once the seatbelt sign went off. The plane swayed a little.
Van kedisi bekleme salonunda|Van cat spotted in the lounge
Bir gözü mavi bir gözü sarı misafir, en iyi koltuğu kaptı.|The guest with one blue eye and one yellow took the best seat.
Kule görevlisi 30 yıldır aynı bardağı kullanıyor|Tower controller has used the same mug for 30 years
Bardağın kulpu yok ama uğuru var.|It has no handle, but it brings luck.
Rakip şirket kurabiyeyi kaldırdı|Rival airline drops the cookie
Yolcular sosyal medyada bir günlük yas ilan etti.|Passengers declared a day of mourning on social media.
Pilot adayları simülatörde uyuyakaldı|Pilot trainees fall asleep in the simulator
Eğitmenler otomatik pilotun iyi çalıştığını söyledi.|Instructors confirmed the autopilot works well.
Bavul bandı saniyede bir metre hızlandı|Baggage belt speeds up by one meter per second
Çocuklar memnun, sırt fıtığı olanlar değil.|Kids are pleased. People with bad backs are not.
Gaziantep uçağı baklava koktu|Gaziantep plane smells of baklava
El bagajında sınırın kutu değil, vicdan olduğu öğrenildi.|It turns out the carry-on limit is not a box but your conscience.
Anonslar artık anlaşılıyor|Announcements can now be understood
Hoparlörler değişti. Yolcular ilk kez kapı numarasını duydu.|New speakers were installed. Passengers heard a gate number for the first time.
Erzurum pistinde kardan uçak|Snow plane on Erzurum's runway
Teknisyenler molada yaptı, kuyruk numarası bile var.|Mechanics built it on their break. It even has a tail number.
Bulut şeklinde bulut görüldü|Cloud-shaped cloud spotted
Uzmanlar "bulut" dedi. Bakanlar başka bir şey gördü.|Experts said "cloud." Onlookers saw something else.
Leylekler rota değiştirdi|Storks change their route
Kuş gözlemcileri yeni rotanın uçaklardan daha dakik olduğunu ölçtü.|Birdwatchers found the new route more punctual than the planes.
En uzun el sallama rekoru|Longest wave goodbye on record
Bir dede, torununun uçağına 47 dakika el salladı. Uçak rötarlıydı.|A grandfather waved at his grandchild's plane for 47 minutes. It was delayed.
Balonlar uçaklara el salladı|Balloons wave at planes
Kapadokya üstünde sabah trafiği yoğun ama nazikti.|Morning traffic over Cappadocia was heavy but polite.
Duty free kuyruğu piste taştı|Duty-free queue spills onto the runway
Uçağa yetişen de oldu, çikolataya yetişen de.|Some caught their plane, some caught the chocolate.
Hostes okuluna 9.000 başvuru|9,000 apply to cabin crew school
Sınavın en zor sorusu: kapılar nerede?|Hardest question on the exam: where are the doors?
Bodrum yolcusu montla geldi|Bodrum passenger arrives in a winter coat
Hava 34 derece. Yolcu "akşama serinler" dedi.|It was 34 degrees. "It cools down in the evening," the passenger said.
Yakıtçı Osman emekli oldu|Osman the fuel man retires
Son depoyu doldururken gözü doldu.|His eyes filled up along with the last tank.
Penguen değil, frak giymiş yolcu|Not a penguin, a passenger in a tailcoat
Güvenlik kamerasındaki görüntü aydınlandı.|The mystery on the security camera is solved.
Uçak yemeği tarifleri kitap oldu|In-flight recipes become a book
Birinci bölüm: Folyoyu yakmadan açmak.|Chapter one: opening the foil without burning yourself.
Adana uçağında kebap tartışması|Kebab debate on the Adana plane
Acılı mı acısız mı? Kaptan oylama yaptı, sonuç açıklanmadı.|Hot or mild? The captain held a vote. The result was not announced.
Hava trafik kulesine yeni çaydanlık|New teapot for the control tower
Görevliler "artık daha uyanığız" diyor.|"We're more awake now," say the staff.
5 üzerinden * yıldız|* out of 5 stars
*, * yolcusu *|*, * passenger *
Bilet ve yük|Tickets and cargo
Yakıt|Fuel
Maaşlar|Salaries
Anlaşmalar|Deals
Diğer gider|Other costs
Yan gelir|Side income
Bugün *.|Today: *.
Yarın|Tomorrow
* gün sonra|In * days
Her sabah açılsın|Open every morning
Kendiliğinden açılmıyor|Doesn't open by itself
Sabah gazetesi|Morning paper
*. gün, *|Day *, *
Gökyüzü Postası|The Sky Post
İstanbul **°|Istanbul **°
Dünün hesabı|Yesterday's books
Kalan|Left over
* yolcu, * sefer.*|* passengers, * flights.*
Güne başla|Start the day
*. seviye|Level *
* yenilik birden açıldı:|* new things unlocked at once:
Yeni açılanlar:|Newly unlocked:
* hattı|* route
Yeni genel merkez|New head office
Müzene yakışır|Would suit your museum
* artık senin|* is yours now
Filona katılan uçaklar:|Planes joining your fleet:
Hat vermeni bekliyor|Waiting for a route
Gökyüzü artık senin|The sky is yours now
Bütün rakiplerini satın aldın, patron. * günde * yolcu taşıdın, * kez dünyanın çevresini dolaştın.|You bought all your rivals, boss. In * days you carried * passengers and circled the world * times.
* tane sende|You have *
Uçmaya devam et|Keep flying
Devam et|Continue
* kişi|* people
Birkaç sefer yap, adın duyulsun. Telefon çalmaya başlar.|Fly a few flights and get your name out. The phone will start ringing.
Gün içinde yeni istekler gelir. Takımlar, düğünler, film yıldızları...|New requests come in during the day. Teams, weddings, movie stars...
Şu an özel sefer isteyen yok|No charter requests right now
Uçak seç|Choose a plane
Uygun uçak yok, bak|No suitable plane, take a look
* gidiş dönüş|* round trip
Ödeme|Payment
* Mn|*M
En üst|Top level
* / * yolcu|* / * passengers
ton yük|tons of cargo
anlaşma|deals
Rozetler, */*|Badges, */*
Yorumlar|Reviews
Takvim|Calendar
*. seviye, * ligi|Level *, * league
*, *. gün|*, day *
Bir olayda saklı|Hidden in an event
*. gün|Day *
* yolcusu|* passenger
Yolcular uçtukça yorumları burada birikir.|Reviews pile up here as passengers fly.
Bugün|Today
gün sonra|days away
Bütün hatlar %* fazla yolcu|*% more passengers on all routes
* Hava|* Air
* gündür gökyüzünde|* days in the sky
Bu iş kaçtı|You missed this one
Başka bir şirket aldı|Another company took it
* gidiş dönüş, *, *|* round trip, *, *
Sıraya al|Queue it
Gönder|Send
Uçak iş bitince kendi hattına döner.|The plane returns to its own route when the job is done.
Lig|League
Rakiplerini geç, sonra satın al|Pass your rivals, then buy them
Satın al|Buy
İncele|View
Değeri *|Value *
Talebe %3 katkı|Adds 3% to demand
Satın aldıkların|Ones you bought
Değeri *, satış fiyatı *|Value *, sale price *
Satın al, *|Buy, *
Bütün hatlarda kalıcı olarak %3 fazla yolcu|3% more passengers on all routes for good
Her gün *|* a day
Geri|Back
sıraya alındı.|is queued.
yola çıktı.|is on its way.
* artık senin.|* is yours now.
* şehir hattında|On * city routes
* hattında|On the * route
Yurt dışı hatlarda|On international routes
Uzak hatlarda|On long-haul routes
Bütün hatlarda|On all routes
* * fazla yolcu|* * more passengers
Her gün itibar +*, kuş çarpması yok|Reputation +* a day, no bird strikes
Yakıt gideri * düşer|Fuel costs drop *
Memnuniyet +* puan|Satisfaction +* points
* yok, önce onu aç|You don't have *, open it first
Uzak|Long-haul
* hattın yok, önce onu aç|You don't have the * route, open it first
** gün daha|$1$2 more days
İlk karşılaşma bekleniyor|Waiting for the first match
Prim verildi|Bonus given
Prim, *|Bonus, *
*. seviyede|At level *
Ayrıntı|Details
Görüşmeye otur|Sit down to talk
* *, * gün onların renginde uçar|* *, flies in their colors for * days
* gün sonra itibarın en az * olsun|Have at least $2 reputation in $1 days
gün böyle kalsın|days to hold
günün var|days left
Bu hattın yok.|You don't have this route.
Sözünü tutuyorsun|You're keeping your word
Fiyatın sınırın üstünde|Your price is over the limit
İtibarın *|Your reputation *
gün|days
Son söz|Final word
Fazlasını iste|Ask for more
Teklif * sonra kalkar|Offer expires in *
İmzala|Sign
Birkaç sefer daha yap, firmalar seni fark etsin.|Fly a few more flights and companies will notice you.
Gün içinde yeni firmalar kapını çalar.|New companies come knocking during the day.
Masada teklif yok|No offers on the table
İmzaladığın iş yok|No signed deals
Sözünü tutarsan para gelir, tutamazsan ceza ödersin.|Keep your word and you get paid. Break it and you pay a penalty.
Masadaki teklifler|Offers on the table
Yürüyen işler|Deals in progress
Ortak|Partner
Payı * gün|Share * a day
Günlük payı yok|No daily share
Bitir|End
Anlaş, *|Agree, *
Merkezini büyüt|Expand your head office
, yer açılsın| for more
, bir anlaşma * gün sürer|, a deal lasts * days
yer dolu*|slots full*
Prestijin|Your prestige
, firmalar %* fazla ödüyor|, companies pay *% more
Prestij kazandıkça firmalar daha çok öder|Companies pay more as you gain prestige
Ortaklık sen bitirene kadar sürer|A partnership lasts until you end it
Sponsorluk|Sponsorship
İş anlaşması|Business deals
Ortaklar|Partners
Sergide|On display
Senin|Yours
Al, *|Buy, *
En üst seviye|Top level
*. seviyede açılır|Unlocks at level *
Büyüt,|Expand,
Kur,|Build,
Taşın, *|Move in, *
Sıradaki|Next
+* prestij|+* prestige
Sponsorluk yeri|Sponsorship slots
Aynı anda iş anlaşması|Business deals at once
Daha yükseği yok|There is nothing higher
Pencereden bakınca martılar aşağıda kalıyor.|From the window, the seagulls are below you.
Yan işler ve müzeden her gün|Ventures and museum, every day
Koleksiyon tamam, bütün hatlarda|Collection complete, on all routes
%5 fazla yolcu|5% more passengers
parça, tamamlanınca %5 fazla yolcu|pieces, 5% more passengers when complete
, işler ve özel seferler %* fazla ödüyor|, jobs and charters pay *% more
Prestij kazandıkça işler daha çok öder|Jobs pay more as you gain prestige
Yan işler|Ventures
Genel merkez|Head office
Müze|Museum
Keyfin|Treats
Yan işler ve müze|Ventures and museum
Yer hizmeti, ikram, bakım|Ground service, catering, maintenance
Kira ve faiz|Rent and interest
Yolcu sayısı|Passengers
Memnuniyet|Satisfaction
Son * günün kazancı, en iyisi *|Earnings over the last * days, best *
Dün|Yesterday
Maaş, kira, yan işler ve sponsorluklar gece yarısı işlenir.|Salaries, rent, side businesses and sponsorships are booked at midnight.
Şu an etkileyen bir şey yok.|Nothing is affecting it right now.
Anlaşma imzaladıkça, bir şeyler aldıkça buraya yazılır.|Deals you sign and things you buy show up here.
Para nereden, nereye|Where the money comes and goes
Kasanda * var|You have * in the till
Hesap|Books
Neler etkiliyor|What affects it
Defter|Ledger
Sponsorluk yerin dolu, genel merkezini büyüt|Your sponsorship slots are full, expand your head office
Günde *, * gün|* a day, * days
* peşin|* up front
kez birinci|wins
başarılı fırlatma|successful launches
kazanç|wins
Sezonda * * kupayı getirir. Kupa primi günlük ücretin 12 katı.|* * in a season win the cup. The cup bonus is 12 times the daily fee.
Her gün itibarını yükseltir.|Raises your reputation every day.
Uçakların için yeni bir kuyruk deseni de açılır.|Also unlocks a new tail pattern for your planes.
*, * gün daha|*, * more days
* kazanç kaldı|* wins to go
Kupa garanti|Cup is guaranteed
Son sonuç: *|Last result: *
İlk karşılaşma yakında|First match coming soon
Verildi|Given
Prim ver|Give bonus
Sıradaki karşılaşmada kazanma şansı %15 artar|Chance to win the next match goes up 15%
Kapalı|Off
Sezon|Season
* / * gün|* / * days
Bitince yenile|Renew when it ends
Aynı paketle bir sezon daha|Same package for one more season
Anlaşmayı bitir|End the deal
Cayma bedeli *, itibar 2 düşer|Exit fee *, reputation drops 2
*. set|Set *
Bitti|Finished
Canlı karşılaşma|Live match
Genel merkez, *|Head office, *
* artık senin adınla.|* now carries your name.
* ile yollar ayrıldı.|You parted ways with *.
* soyunma odasında bayram var.|It's a party in the * dressing room.
Avans *.|Advance *.
* ile el sıkıştın.*|You shook hands with *.*
* artık ortağın.|* is your partner now.
* ortaklığı bitti.|Partnership with * is over.
Yeni merkezine taşındın.|You moved into your new head office.
* müzende.|* is in your museum.
* senin, güle güle kullan.|* is yours, enjoy it.
* kupayı aldı|* took the cup
Kupa senin uçağınla geldi. * prim kasada.|The cup came home on your plane. The * bonus is in the till.
Kupa *|Cup *
* kazanç, prestij +2|* wins, prestige +2
* sponsorluk yeri|* sponsorship slots
* iş anlaşması aynı anda, prestij *|* business deals at once, prestige *
Müze tamamlandı|Museum complete
Sekiz parçanın sekizi de sende. Bütün hatlarda %5 fazla yolcu.|You have all eight pieces. 5% more passengers on all routes.
Uzaydasın patron|You're in space, boss
Ankara seferiyle başladın, dünyayı pencereden gördün.|You started with a flight to Ankara and saw the world from the window.
Pencere kenarı, dünya manzaralı|Window seat, view of the world
*. günde|On day *
* maçı başladı.|* match has started.
ile bir sezon daha anlaştın.|: one more season agreed.
ile sezon bitti, istersen yenile.|: season over, renew if you like.
* iş teklif ediyor.|* offers you a job.
* işi tamam*|Job for * done*
* işini tutamadın, ceza *|You couldn't keep the deal with *, penalty *
* anlaşması bitti.|Deal with * is over.
Telefona yükle|Install on phone
Safari'deki kaydımı getir|Bring my save from Safari
Paylaş'a dokun|Tap Share
Oyunu Safari'de aç. Kutudan çıkan ok işaretine dokun. Göremezsen adres çubuğundaki menüde Paylaş yazar.|Open the game in Safari. Tap the arrow coming out of the box. If you can't see it, look for Share in the address bar menu.
Ana Ekrana Ekle|Add to Home Screen
Listeyi aşağı kaydır ve bu satırı seç.|Scroll down the list and choose this line.
Ekle'ye bas|Tap Add
İkon ana ekranına gelir. Oyunu artık oradan aç.|The icon lands on your home screen. Open the game from there from now on.
Menüyü aç|Open the menu
Oyunu Chrome'da aç, sağ üstteki üç noktaya dokun.|Open the game in Chrome and tap the three dots at the top right.
Ana ekrana ekle|Add to Home screen
Bu satırı seç. Bazı telefonlarda "Uygulamayı yükle" yazar.|Choose this line. Some phones say "Install app".
Yükle'ye bas|Tap Install
İkon ana ekranına gelir. Kaydın da oradan devam eder.|The icon lands on your home screen. Your save continues there.
Kaydını yanında götür|Take your save with you
Şimdi kopyala. Uygulamayı ilk açışında "Safari'deki kaydımı getir"e, sonra çıkan "Yapıştır"a dokun.|Copy it now. When you first open the app, tap "Bring my save from Safari", then "Paste".
Kaydımı kopyala|Copy my save
Kaydın kopyalandı. Şimdi uygulamayı ekle.|Your save is copied. Now add the app.
Telefon kopyalamaya izin vermedi.|The phone didn't allow copying.
Kopyalanmış kayıt yok. Önce Safari'de "Kaydımı kopyala"ya bas.|No copied save found. First tap "Copy my save" in Safari.
Bu kayıt açılamadı.|This save couldn't be opened.
Kaydın geldi, kaldığın yerden devam et.|Your save is here, pick up where you left off.
Yapıştırma izni gerekiyor, tekrar dene.|Paste permission is needed, try again.
Oyun ana ekranına eklendi.|The game was added to your home screen.
Bilgi toplamıyoruz|We collect no data
Oyun senden konum, rehber ya da başka bir kişisel bilgi istemez. Şirketine verdiğin ad da cihazından çıkmaz. Reklam ve takip yok.|The game does not ask for your location, contacts or any other personal information. The name you give your company stays on your device. No ads and no tracking.
Kaydın sende kalır|Your save stays with you
Şirketinin kaydı yalnızca bu cihazda durur. Oyunu silersen kaydın da silinir. Ayarlar'daki "Baştan başla" da kaydı siler.|Your company is stored only on this device. Deleting the game deletes your save. "Start over" in Settings also deletes it.
Game Center|Game Center
Game Center açıksa kazandığın rozetler ve haftalık ligdeki en iyi puanın Apple'a iletilir, onları Apple saklar. Puanın, Game Center takma adınla birlikte diğer oyunculara görünür. Game Center'ı iPhone ya da iPad ayarlarından kapatabilirsin.|If Game Center is on, the badges you earn and your best weekly league score are sent to Apple, and Apple stores them. Other players can see your score with your Game Center nickname. You can turn Game Center off in your iPhone or iPad settings.
Tarayıcı sürümü|Web version
Oyunun sayfası GitHub'da durur. GitHub, güvenlik için ziyaretçilerin IP adresini kendi kayıtlarında tutabilir.|The game's page is hosted on GitHub. GitHub may keep visitors' IP addresses in its logs for security.
Çocuklar|Children
Kimseden bilgi toplamadığımız için çocuklardan da toplamıyoruz.|We don't collect information from anyone, including children.
Yazı tipi: Barlow|Font: Barlow
Simgeler: Lucide|Icons: Lucide
Harita: Natural Earth|Map: Natural Earth
Türkiye ve yakın ülkeler haritası, kamu malı olan Natural Earth verisinden çizildi. naturalearthdata.com|The map of Türkiye and nearby countries is drawn from public domain Natural Earth data. naturalearthdata.com
, sürüm *|, version *
Yardım ve destek|Help and support
Gizlilik politikası|Privacy policy
Poyraz Hava|Poyraz Air
Havalimanı Simülatörü*|Airport Simulator*
Oyundaki havayolları, takımlar, firmalar, kişiler ve uçak modelleri uydurmadır. Gerçek kişi ve kurumlarla ilgisi yoktur.|The airlines, teams, companies, people and aircraft models in the game are made up. They have no connection to real people or organizations.
Tamamını oku|Read it all
Oyun|Game
Gizlilik|Privacy
Lisanslar|Licenses
Hakkında|About
* Mr|*B
Şirket logosu|Company logo
İniyor|Landing
Özel seferde, *|On a charter, *
Bakımda, * sa|In maintenance, *h
Hangarda, * sa|In the hangar, *h
Hattı yok|No route
Yük bekliyor|Waiting for cargo
Yolcu bekliyor|Waiting for passengers
Yükleniyor|Loading
Yolcu biniyor|Boarding
Sabahı bekliyor|Waiting for morning
Bakımda|In repair
Yük|Loading
Biniş|Gate
Bekliyor|Waiting
Uçak yok|No plane
Merkez|Home
Hatlar|Routes
Filo|Fleet
İhale|Auction
Anlaşma|Deals
Holding|Holding
* iş bekliyor|* items waiting
* kat hız|Speed *x
Duraklat|Pause
Şirketin, *. seviye|Your company, level *
Takvimi aç, hava *|Open calendar, weather *
Oyun hızı|Game speed
Kasa, bankayı aç|Till, open the bank
Ayarlar|Settings
* ligi|* league
Hat ver|Assign route
Bugünkü kazanç, dökümü aç|Today's earnings, open the breakdown
* müdür işte|* managers
Müdür yok|No managers
* gün sabit|Fixed for * days
, ucuz|, cheap
, pahalı|, expensive
Sağlam|All good
Yayında, * gün|On air, * days
Yayın yok|No ads
Borç *|Debt *
Borcun yok|No debt
*. sıradasın|You're no. *
Dün *|Yesterday *
İlk günün|Your first day
Gün bitince kazancın burada çubuk çubuk görünür.|When the day ends, your earnings show up here bar by bar.
Son günler|Profit
Personel|Staff
Bakım|Repairs
Reklam|Ads
Banka|Bank
Uçuş tablosu|Departures
* havada, * yerde|* in the air, * on the ground
Yeni uçak al|Buy a new plane
Türkiye|Türkiye
Yakın|Nearby
* uçak|* planes
Boş|Empty
Uçuş haritası|Flight map
İstanbul|Istanbul
Anlaşmalardan gelen yolcu artışı|Passenger boost from deals
* km|* km
En az * lazım.|You need at least *.
Slotu al, *|Buy the slot, *
Aylara göre talep|Demand by month
Günlük yolcu|Daily passengers
Ortalama bilet|Average ticket
Uçuş|Flight
Şimdi *|Now *
En çok * yolcusu var, günde * ton yük çıkar.*|Mostly * travelers, * tons of cargo a day.*
Günlük yük|Daily cargo
Uçmak isteyen|Want to fly
* uçak uçuyor, düzenle|* planes flying, edit
Bu hatta uçak ver|Put a plane on this route
Bilet fiyatı|Ticket price
Rakip *|Rival *
Doluluk|Occupancy
Günlük tahmin|Daily estimate
Peşin al|Buy
Gelir ortaklığı|Revenue share
Filom, *|My fleet, *
Uçak pazarı|Aircraft market
İstanbul, *|Istanbul, *
Hat bekliyor|Waiting for a route
Kira *|Rent *
Pay %*|Share *%
Hat|Route
Durum|Condition
Donat|Refit
Özel jet|Private jet
Koltuk|Seats
Menzil|Range
Peşin|Price
Günlük kira|Daily rent
Bilet gelirinden|Of ticket revenue
Pazarlığa otur|Sit down to haggle
Tek seferlik işler, normal seferden iyi öder.|One-off jobs that pay better than regular flights.
Masa kurulunca saat durur. İki günde bir yenilenir.|The clock stops during an auction. New lots every two days.
Açılış|Opening bid
Masaya otur|Take a seat
Masada lot kalmadı. Yarın yenileri gelir.|No lots left. New ones come tomorrow.
İhaleler, *|Auctions, *
Özel seferler, *|Charters, *
Kapat|Close
Gizlilik, destek ve lisanslar|Privacy, support and licenses
Mürettebat maaşları günlük *|Crew salaries * a day
Çalışıyor|Working
Fiyatın sabit, * gün kaldı|Your price is fixed, * days left
Fiyat her gece değişir|The price changes every night
Bugünkü fiyat|Today's price
%100 normal fiyat demek. Altındayken sabitlemek kazandırır.|100% is the normal price. Fixing it below that saves you money.
7 gün sabitle, *|Fix for 7 days, *
Durumu düşen uçak arıza yapar, yolcu da kızar|Worn planes break down and annoy passengers
* yayında, * gün kaldı|* is running, * days left
Bütün hatlarda talebi artırır|Raises demand on all routes
, itibar +*|, reputation +*
* gün boyunca talep %* artar*|Demand +$2% for $1 days$3
Borcun her gün %0,6 faiz işler|Your debt grows 0.6% a day
Hepsini|All of it
Borcun|Your debt
Günlük faiz|Daily interest
Çekebileceğin|You can borrow
Kredi çek|Take a loan
Borç öde|Pay debt
* uçakları|* planes
Havadaki uçak, inince yeni hattına geçer|A plane in the air switches to its new route after landing
Şimdi * hattında|Now on the * route
Boşta bekliyor|Idle
Uçuyor|Flying
Buraya ver|Assign here
* km, * uçak uçuyor|* km, * planes flying
Bu hatta|On this route
Seç|Choose
Sat, *|Sell, *
İade et|Return it
Hangi hatta uçsun?|Which route should it fly?
Yeni hat aç|Open a new route
Emin misin?|Are you sure?
Uçağı satarsan kasana * girer. Geri almak istersen sıfırını almak zorunda kalırsın.|Selling the plane puts * in your till. If you want it back, you'll have to buy a new one.
Uçağı iade edersen kira ve gelir payı da biter.|Returning the plane also ends its rent and revenue share.
Vazgeç|Cancel
Oyun her gün sonunda kendiliğinden kaydedilir|The game saves itself at the end of every day
Tam ekran|Full screen
Aç, kapat|Turn on or off
Titreşim|Vibration
Rozetlerin orada da görünür|See your badges there too
Aç|Open
Her sabah|Every morning
Ses|Sound
Ana menü|Main menu
Oyun kaydedilir|The game is saved
Çık|Exit
Gizlilik, destek, lisanslar|Privacy, support, licenses
Baştan başla|Start over
Şirketin ve bütün kaydın silinir|Your company and all progress will be deleted
Sil|Delete
Bunun geri dönüşü yok|There's no going back
* Hava, * uçak ve * günlük emeğin silinecek.|* Air, * planes and * days of work will be erased.
Sil ve baştan başla|Delete and start over
Anlaştığınız|Agreed price
Onun istediği|They ask
Senin teklifin|Your offer
İmzala ve hat ver|Sign and assign a route
Kalk|Leave
Teklif ver|Make an offer
Masadan kalk|Leave the table
Sabrı*|Patience*
Sevda Hanım|Ms. Sevda
Ardıç Leasing, filo müdürü|Ardıç Leasing, fleet manager
Masadaki uçak|Plane on the table
Deri koltuk, çalışma masası ve kendi mutfağı. Düzeni sabittir.|Leather seats, a work desk and its own kitchen. The layout is fixed.
Üstten koltuk planı|Seat plan from above
, kilitli|, locked
Renk, *|Color, *
Desen, *|Pattern, *
Azalt|Less
Artır|More
Koltuk aralığı|Seat spacing
Business sırası|Business rows
Bileti 2,2 kat, iş insanları alır|2.2x the ticket price, bought by business travelers
İkram|Catering
Yük uçağı|Cargo plane
Hepsi ekonomi|All economy
Kabin|Cabin
Boya|Paint
Yolcu başı ikram|Catering per passenger
Hangar süresi|Hangar time
3 saat|3 hours
Hangara gönder, *|Send to hangar, *
Bir şey değiştir|Change something
Uçağını donat|Refit your plane
Sensin|You
Lotu al|Take the lot
En yüksek teklif|Highest bid
Lider|Leader
Kasan *|Your till *
Sesi aç|Turn sound on
Sesi kapat|Turn sound off
Havalimanı Simülatörü|Airport Simulator
* Hava, *. gün, * uçak, *|* Air, day *, * planes, *
Yeni şirket kur|Start a new company
Oyuna başla|Start playing
Şirketini kur, ilk uçağını uçur|Set up your company, fly your first plane
Nasıl oynanır?|How to play
Şirketini kur|Set up your company
Şirketinin adı|Company name
Uçaklarının rengi ve deseni|Color and pattern of your planes
İlk uçuşu başlat|Start the first flight
Hat aç|Open routes
Haritadan şehir seç, kalkış hakkını al. Talep mevsime, havaya ve özel günlere göre değişir.|Pick a city on the map and buy its slot. Demand changes with the season, the weather and special days.
Uçak getir|Get planes
Peşin al, kirala ya da gelirini paylaş. Pazarlık etmeden imzalama. Kargo uçağı ve özel jet de var.|Buy, rent or share your revenue. Don't sign without haggling. There are cargo planes and private jets too.
Fiyatı ayarla|Set the price
Ucuz bilet uçağı doldurur, pahalı bilet iş insanını seçer. Yolcu yorumları sana yol gösterir.|Cheap tickets fill the plane, expensive ones attract business travelers. Passenger reviews show you the way.
Bakımı unutma|Don't skip maintenance
Yorulan uçak arıza yapar, yolcu da itibarın da gider. Fırtına uçağı daha çok yorar.|Tired planes break down and cost you passengers and reputation. Storms wear planes out faster.
Özel sefere çık|Fly charters
İhale ekranında takımlar, düğünler ve yıldızlar seni bekler. Süresi dolmadan uçak gönder.|Teams, weddings and stars wait on the auction screen. Send a plane before time runs out.
Anlaş ve büyü|Deal and grow
Takımlara sponsor ol, kupa kaldır. Merkezini büyüt, müzeni kur, rakiplerini satın al.|Sponsor teams and lift cups. Expand your head office, build your museum, buy your rivals.
Kasa bitti, patron|The till is empty, boss
Banka kredi vermiyor ve üç gündür ekside kaldın. * gün dayandın, * yolcu taşıdın.|The bank won't lend and you've been in the red for three days. You lasted * days and carried * passengers.
Yeniden başla|Start again
* hattı senin. Şimdi bir uçak ver.|The * route is yours. Now give it a plane.
* seferleri başlıyor.|Flights to * are starting.
Uçak boşa çıktı.|The plane is now idle.
Uçak filodan çıktı.|The plane left your fleet.
Uçak bakıma girdi, 4 saat sürecek.|The plane is in maintenance, it takes 4 hours.
Sevda Hanım bugün bu uçağı konuşmuyor. Yarın dene.|Ms. Sevda won't discuss this plane today. Try tomorrow.
* deseni * ile anlaşınca açılır.|The * pattern unlocks with a * deal.
Uçak hangara girdi, 3 saat sonra hazır.|The plane is in the hangar, ready in 3 hours.
En üst teklif senin, artık kalkamazsın.|You hold the top bid, you can't leave now.
* senin oldu.|* is yours.
* büyüdü.|* has grown.
* işe başladı.|* started work.
* ayrıldı.|* has left.
Yakıt fiyatın 7 gün sabit.|Your fuel price is fixed for 7 days.
Reklam yayında.|Your ad is on air.
Para kasada.|The money is in the till.
Borç ödendi.|Debt paid.
Sen yokken uçakların * kazandı.|Your planes earned * while you were away.
Hoş geldin patron. İlk uçağın Ankara için hazırlanıyor.|Welcome, boss. Your first plane is getting ready for Ankara.
Hedef tamam: *, *|Goal complete: *, *
*. seviyeye çıktın. Banka sınırın arttı.|You reached level *. Your bank limit went up.
Rozet kazandın: *, *|Badge earned: *, *
* özel sefer istiyor. İhale ekranına bak.|* requests a charter. Check the auction screen.
* tamamlandı, *|* complete, *
İstanbul üstünde fırtına var, seferler gecikecek.|Storm over Istanbul, flights will be delayed.
Merkezde kararını bekleyen bir iş var.|Something at home base needs your decision.
Karar vermedin. *|You didn't decide. *
* arıza yaptı, bakıma alındı.|* broke down and went into maintenance.
Kasa eksiye düştü, banka * kredi açtı.|The till went negative, the bank opened a * loan.
Kasa ekside ve kredi bitti. * günün var.|The till is in the red and credit has run out. You have * days.
Çizgili|Striped
Düz|Plain
Güneş|Sun
Dalga|Wave
Damalı|Checkered
Lale|Tulip
Yıldızlı|Starry
Nazar|Evil eye
Futbol|Football
Leylek|Stork
Balon|Balloon
Roket|Rocket
İstanbul *°|Istanbul *°
* ya da *|* or *
* ve *|* and *
Kayıtlı şirketin silinir ve * ile baştan başlarsın.|Your saved company is deleted and you start over with *.
Bir pervaneli uçak, Ankara hattı ve * sermayeyle başlıyorsun.|You start with a propeller plane, the Ankara route and * in capital.
öğrenci|student
aile|family
turist|tourist
iş insanı|business
sonra|later
Ekranı yan çevir|Turn your device sideways
Böyle devam et|Continue like this
Oyun tam açılmadı|The game didn't open fully
Bir parçası gelmedi. Kaydın duruyor.|A piece didn't arrive. Your save is safe.
Tekrar dene|Try again
Ana menü, dolaşma|Main menu, navigation
* ile bir sezon daha anlaştın.|One more season agreed with *.
* ile sezon bitti, istersen yenile.|The season with * is over, renew if you like.
* sıraya alındı.|* is queued.
* yola çıktı.|* is on its way.
Dil|Language
Toplu işlem|Manage all
* uçağın için tek dokunuşta|One tap for your * planes
Yorgunları bakıma al|Repair tired planes
Durumu %70 altında * uçak var, tutarı *|* planes are below 70% condition, cost *
* uçak inince bakıma girecek|* planes will be repaired after landing
Bütün uçakların iyi durumda|All your planes are in good shape
Bakıma al|Repair
Boştakileri dağıt|Assign idle planes
* uçak hat bekliyor. En çok kazandıracağı hatta gider.|* planes need a route. Each goes where it earns the most.
Boşta uçağın yok|You have no idle planes
Dağıt|Assign
* uçak bakıma girdi.|* planes went into maintenance.
* uçak inince bakıma girecek.|* planes will be repaired after landing.
* uçak bakıma girdi, * uçak inince girecek.|* planes went into maintenance, * more after landing.
* uçak hatlara dağıtıldı.|* planes were assigned to routes.
* uçak dağıtıldı, * uçak için kazançlı hat kalmadı.|* planes assigned, no profitable route left for * more.
Kazançlı hat kalmadı. Yeni bir hat aç ya da fiyatları düzelt.|No profitable route left. Open a new route or adjust your prices.
* slotu|* slot
yolcu|passengers
sefer|flights
prestij|prestige
* %* fazla|* +*%
# dk|* min
# sa|*h
# sa # dk|*h *m
# saat|* hours
# gün|* days
# gün # sa|*d *h
₺* gün|₺* a day
# Mn|*M
# Mr|*B
# ton|* tons
# yorgun|* tired
# prestij kazandırdı|* prestige earned
+# puan|+* points
# günün var|* days left
# gün böyle kalsın|* days to hold
* #-# *|* *-* *
* #. oldu|* finished no. *
* reyting birincisi|*, number one in the ratings
* az izlendi|*, few viewers
* turu|* stage
* eksik|* short
* gerekiyor|* needed
* ligindesin|You're in the * league
Kerem Bey|Mr. Kerem
Teklif|Offer:
sonra kalkar|left
İnince çıkar, * sürer, masrafı *|Leaves after landing, takes *, costs *
* sürer, masrafı *|Takes *, costs *
Kur, *|Build, *
Büyüt, *|Expand, *
Kur|Build
Büyüt|Expand
ucuz|cheap
pahalı|expensive
Sezonda * * kupayı getirir.|* * in a season win the cup.
Kupa primi günlük ücretin 12 katı.|The cup bonus is 12 times the daily fee.
* gibi hatların yok, önce onu aç|You don't have routes like *, open one first
+₺* gün|+₺* a day
−₺* gün|−₺* a day
* seferleri|* flights
*, ₺* gün|*, ₺* a day
Yurt dışı hattın yok, önce onu aç|You have no international routes, open one first
Uzak hattın yok, önce onu aç|You have no long-haul routes, open one first
Tam sürüm|Full game
Tam sürümde|In full game
Bu, tam sürümde açılıyor.|This opens in the full game.
Tam sürümü aç|Unlock full game
Sırada dünya var|The world is next
* Hava dünyaya uçmaya hazır.|* Air is ready to fly the world.
Türkiye bölümü ücretsiz, dünya tam sürümde.|Türkiye is free, the world is in the full game.
# yurt dışı hattı|$1 international routes
Paris, Londra, New York, Tokyo, Rio|Paris, London, New York, Tokyo, Rio
# yeni uçak|$1 new planes
Kargo uçağı, özel jet ve iki katlı Albatros 520|A cargo plane, a private jet and the double-deck Albatros 520
Cam plazadan gökdelene|From glass tower to skyscraper
Yeni merkezler, büyük takımlar, büyük ortaklar|New head offices, bigger teams, bigger partners
Yalı, özel ada, uzay yolculuğu|Mansion, private island, trip to space
Müzenin en değerli parçaları da burada|The museum's finest pieces are here too
Tek ödeme, abonelik yok. Şirketin aynen devam eder.|One payment, no subscription. Your company carries on.
Tam sürüm iPhone ve iPad uygulamasında.|The full game is in the iPhone and iPad app.
App Store'da aç|Open in App Store
App Store bekleniyor|Waiting for App Store
Onay bekleniyor|Waiting for approval
Fiyat alınıyor|Getting the price
Satın almayı geri yükle|Restore purchase
Aile onayı gerekiyor. Onaylanınca tam sürüm kendiliğinden açılır.|Family approval is needed. The full game opens by itself once it's approved.
App Store'a ulaşılamadı. İnternetini kontrol et.|Couldn't reach the App Store. Check your connection.
Satın alma tamamlanamadı. Biraz sonra yeniden deneyebilirsin.|The purchase didn't go through. You can try again in a moment.
Satın alma geri yüklenemedi. Biraz sonra yeniden dene.|The purchase couldn't be restored. Try again in a moment.
Bu Apple hesabında tam sürüm bulunamadı.|No full game purchase was found on this Apple account.
Tam sürüm açıldı. İyi uçuşlar patron.|Full game unlocked. Have a good flight, boss.
* Hava renklerinde Albatros 520|Albatros 520 in * Air colors
Dünya senin, patron|The world is yours, boss
Tam sürüm açıldı. Teşekkürler, şimdi uçaklar nereye isterse gitsin.|The full game is unlocked. Thank you! Now your planes can go anywhere.
Yurt dışı hatları|International routes
Haritada Yakın ve Uzak sekmelerinde|On the map, under Nearby and Long-haul
Büyük uçaklar|Bigger planes
Uçak pazarında seni bekliyor|Waiting for you in the plane market
Holding ekranında, Genel merkez|On the Holding screen, under Head office
Holding ekranında, Keyfin|On the Holding screen, under Treats
Açık, teşekkürler|Unlocked, thank you
Dünya hatları ve büyük uçaklar|World routes and bigger planes
Satın alma|Purchase
Tam sürümün ödemesini Apple alır. Kart bilgilerin bize gelmez, biz yalnızca tam sürümün açık olup olmadığını biliriz.|Apple takes the payment for the full game. We never receive your card details, the app only knows whether the full game is unlocked.
Haftalık Lig|Weekly League
Türkiye Ligi|Türkiye League
Dünya Ligi|World League
Türkiye Ligi sürüyor|Türkiye League in progress
Dünya Ligi sürüyor|World League in progress
# gün # saat kaldı|* days * hours left
# gün # saat|* days * hours
# saat kaldı|* hours left
# dakika kaldı|* minutes left
# dakika|* minutes
# gün kaldı|* days left
Son gün|Last day
Yeni şirket|New airline
16 şehir, 3 uçak modeli|16 cities, 3 plane models
30 şehir, bütün uçaklar|30 cities, every plane
Yaz sezonu|Summer season
Temmuz geldi, sahil hatları dolup taşıyor.|It's July and the beach routes are packed.
Pahalı yakıt|Pricey fuel
Yakıt %140 ile başlıyor. Uzun hatlar cep yakar.|Fuel starts at 140%. Long routes will hurt.
Yıl sonu telaşı|Year-end rush
Kasım bitiyor. İndirim haftası ve yılbaşı kapıda.|November is ending. Sale week and New Year are close.
Kötü ün|Bad reputation
İtibarın 25. Önce yolcunun gönlünü al.|Your reputation is 25. Win passengers back first.
Kış tatili|Winter break
Ocak ayı. Erzurum ve Kars dolu, sahiller boş.|It's January. Erzurum and Kars are full, the beaches are empty.
Bol para, az uçak|Rich but grounded
Kasan iki kat dolu ama elinde tek uçak var.|You have double the cash but only one plane.
Bahar bayramları|Spring holidays
Nevruz, karnaval ve 23 Nisan aynı haftada.|Nowruz, a carnival and Children's Day in one week.
Borçlu şirket|Company in debt
Bankaya borçlu bir şirketi devraldın. Faiz işliyor.|You took over a company that owes the bank. Interest is running.
en iyi puanın|your best score
sıran|your rank
biten yarış|races finished
Yarışa başla|Start the race
Yeniden yarış|Race again
Devam et, #. gün|Continue, day *
Herkes|Everyone
Arkadaşlar|Friends
Meydan oku|Challenge
Sıralama|Ranking
Kendi rekorunla yarış|Race your own best
Herkesin sıralaması iPhone ve iPad uygulamasında. Burada puanın yalnız sana görünür.|The shared ranking is in the iPhone and iPad app. Here, only you see your score.
Sıralama geliyor|Loading the ranking
Game Center'a soruluyor.|Asking Game Center.
Game Center kapalı|Game Center is off
Sıralamaya girmek için Game Center'a giriş yap. Puanın o zaman kendiliğinden yollanır.|Sign in to Game Center to join the ranking. Your score is then sent for you.
Giriş yap|Sign in
Sıralamaya ulaşılamadı|Couldn't reach the ranking
Yine de yarışabilirsin. İnternet gelince puanın yollanır.|You can still race. Your score is sent once you're online.
Haftalar uyuşmuyor|The weeks don't match
Cihazının tarih ve saatini kontrol et.|Check the date and time on your device.
Arkadaşların daha yarışmadı|Your friends haven't raced yet
Bu hafta ilk sen ol, sonra onları çağır.|Be the first this week, then invite them.
Tahta daha boş|The board is still empty
Bu haftanın ilk puanını sen yaz.|Set the first score of the week.
Geçen hafta # kişi arasında #. oldun.|Last week you came $2 out of $1.
Herkes aynı parayla başlar. 7 oyun günü sonunda şirketi en değerli olan kazanır.|Everyone starts with the same cash. After 7 game days, the most valuable company wins.
Yarış başladı. 7 gün sonra şirketin ne kadar ederse puanın o.|The race is on. Your score is what your company is worth after 7 days.
Son gün patron. Gece yarısı şirketinin değeri puanın olacak.|Last day, boss. At midnight, your company's value becomes your score.
Hafta bittiği için bu puan sıralamaya girmedi. Yeni hafta seni bekliyor.|The week is over, so this score didn't make the ranking. A new week awaits.
*, şu an #. sıradasın.|*, you're number * right now.
Haftanın ilk puanını yazdın. İstediğin kadar yeniden yarışabilirsin.|That's your first score this week. Race again as often as you like.
Kendi rekorunu * farkla geçtin.|You beat your own best by *.
Bu haftaki en iyi puanın *. Bir daha dene.|Your best this week is *. Give it another go.
En büyüğü *|Biggest: *
En değerlisi *|Most valuable: *
# hat|* routes
7 günde taşıdın|carried in 7 days
Şimdilik #.|Now number *
Herkes aynı şirketle başlar, * kaldı|Same start for everyone, * left
Bak|View
şirket değerin|company value
şimdi bitse|if it ended now
Uçak, hat, yatırım ve kasadaki para puan getirir. Borç ve bitmemiş işlerin avansı düşülür.|Planes, routes, investments and cash all count. Debt and advances on unfinished deals are taken off.
#. gün, 7 günlük yarış|Day *, 7-day race
Yarıştan çık|Leave the race
Yarış kaldığı yerde bekler|The race waits where you left it
Yarışı bırak|Quit the race
Bu yarış silinir, ana şirketine dokunulmaz|This race is deleted, your main airline stays as it is
Bırak|Quit
Türkiye Ligi, #. gün|Türkiye League, day *
Dünya Ligi, #. gün|World League, day *
Bu yarış silinir ve puan yazılmaz. En iyi puanın durur, istediğin zaman yeniden başlayabilirsin.|This race is deleted with no score. Your best score stays, and you can start again any time.
Yarış erken bitti|The race ended early
Kasa bitti, banka da kredi vermiyor. Bu yarıştan puan çıkmadı ama hafta bitmeden yeniden deneyebilirsin.|You're out of cash and the bank won't lend. No score this time, but you can try again before the week ends.
Lige dön|Back to the league
Bu yarışta kapalı|Closed in this race
Bu yarışta yalnız Türkiye var. Dünya hatları Dünya Ligi'nde.|This race is Türkiye only. World routes are in the World League.
# yolcu|* passengers
Hafta bitti patron. Bu yarışın puanı sıralamaya girmez.|The week is over, boss. This race won't count in the ranking.
Her hafta 30 şehirle yeni bir yarış|A new race across 30 cities every week
Yeni merkezler, özel ada, uzay yolculuğu|New headquarters, a private island, a trip to space
Sıralama tablosu yakında gelecek iPhone ve iPad uygulamasında. Burada puanın yalnız sana görünür.|The shared ranking is coming with the iPhone and iPad app. Here, only you see your score.
`;
