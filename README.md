# Crown of Ash

Yandan görünümlü, yatay ekranda oynanan pixel-art idle RPG. Kurulum, derleme ve bağımlılık yok.

## Başlatma

`index.html` dosyasına çift tıkla.

Telefonda denemek için (Node.js gerekir): `node tools/serve.js --lan` çalıştır, yazdığı adresi aynı ağdaki telefonda aç.
Bilgisayardaki sunucu adresi ile çift tıklanan dosyanın kayıtları ayrıdır; yedek indirip yükleyerek taşıyabilirsin.

Kural ve denge testi: `node tests/run.js` (tek ırk için `node tests/run.js elf`). Sekiz ırkı ayrı ayrı aynı anda çalıştırmak çok daha hızlıdır.

## Oyun

- 200 bölüm: 20 biyom, her birinde 10 bölüm ve sonda boss. Her bölgenin savaşı değiştiren bir özelliği var (buzda yavaş yürüyüş, lavda can kaybı, kum fırtınası, gelgit gibi).
- Akış: harita, dizilim (sürükle-bırak), savaş, bölüm sonu, harita.
- Ekip: 24 karakter. Bram baştan ekiptedir; diğerleri 2, 10, 15, 25, 35, 40, 50, 55, 60, 65, 70, 80, 85, 90, 109, 119, 129, 139, 149, 159, 169 ve 179. bölümlerin sonunda katılır. Sahaya en fazla 6 kişi çıkar. Yedekler tecrübe almaz; sahaya girince kadronun en iyi altısının sonuncusuna göre biraz geriden başlar (`js/core/bench.js`).
- Büyük yetenek: savaşta her karakterin öfkesi dolar, alttaki portresine dokununca kullanılır. Yetenekler seviyeyle açılır: ilki 1, büyük yetenek 10, ikincisi 30. seviyede. "Oto" düğmesi 20. bölüm geçilince açılır; sonsuz nöbette o andan sonra hep açıktır.
- Boss'lar 3 saniye hazırlanıp bütün ekibe vurur. O sırada vuran bir büyük yetenek hamleyi bozar ve boss'u sersemletir. Ayrıca yeri işaretler: süre dolmadan "Kaç!" düğmesine basılırsa ekip alandan çıkar. Canı azaldıkça güçlenerek yeni evrelere geçer.
- Ekip ekranı: Sahada ve Yedek sekmelerinde karakter kartları durur. Karta dokununca karakterin sayfası açılır: Eşya, Gelişim, Yetenek, Özellik.
- Sonsuz nöbet: haritadaki sandığa dokununca açılır. Ekip bitmeyen dalgalarla savaşır, onuncu dalgalarda boss gelir. Ekip savaş sürerken değiştirilebilir.
- Kamp sandığı: oyun kapalıyken de altın, tecrübe ve eşya birikir. Sandık 8 saatte dolar, yedekteki her karakter kazancı %10 artırır (en çok %50).
- Eşya birleştirme: aynı eşyadan üç tanesi bir üst nadirliğe döner. En üst nadirlik Efsanevi.
- Çanta: "Sıradanları sat" işe yaramayan sıradan eşyaları toplu satar. Destansı ve Efsanevi satışı onay ister.
- Güçlenme önerisi: bölüm ağır geliyorsa dizilimde ve yenilgide ekibi en çabuk güçlendirecek iş tek düğmeyle önerilir. Üst çubuktaki sayılara dokununca ne oldukları yazar.
- Mağaza fiyatı, kamp ve nöbet geliri son geçilen bölümün temel altınına bakar (`base`, `js/data/stages.js`): boss geçilince sıçramaz.
- Elmas ve mağaza: elmas boss'ların ve zorlu bölümlerin ilk geçişinden, nöbet rekorlarından ve günlük sandıktan gelir. Mağaza üç sekmedir: Sandıklar, Altın, Elmas; gerçek para yok. Sekiz sandık var (Android'de reklamlı Gezgin Sandığı ile dokuz); Silah ve Zırh sandıkları yalnız kendi yuvalarının eşyasını, Ejder Sandığı kesin bir Efsanevi verir. Kartta yalnız ad ve fiyat durur, içerik ve oranlar "i" penceresindedir. Günlük hediye her gece yarısı yenilenir.
- Kayıt: cihazda kendiliğinden tutulur. Android uygulamasında kopyası oyuncunun kendi Google yedeğine girer ve yeniden kurulumda geri gelir. Tarayıcıda elle taşımak için Ayarlar > Diğer > Yedek dosyası.
- Dil: Türkçe ve İngilizce. Cihazın dili Türkçeyse ya da saat dilimi Türkiye ise Türkçe, değilse İngilizce açılır. Ayarlar > Oyun'dan değiştirilir.
- Reklam (yalnız Android): ilk 10 bölüm geçilene kadar geçiş reklamı yok, sonra 3 savaşta bir. İsteyene ödüllü reklam: kamp sandığında iki kat altın, mağazada günde üç Gezgin Sandığı. Sayılar `js/data/ads.js`, kurallar `js/core/ads.js`, yükleme ve izin penceresi `android/…/Reklam.java`.
- Tam ekran tuval 1,25 milyon noktayla sınırlıdır (`js/render/field.js`), arka plan kendi küçük boyunda hazırlanıp tek seferde basılır (`js/render/scenery.js`). Yeni canlı çizim eklenince tablette kare hızı ölçülmeli.
- Google Play puanlama penceresi 3., 25. ve 60. bölüm ilk kez geçilince sorulur (`js/core/review.js`); çıkıp çıkmayacağına Play karar verir.
- Öğretici: ilk bölümlerde adım adım çıkar, Ayarlar'dan yeniden açılır.
- Klavye: savaşta 1-6 büyük yetenek, A otomatik, boşluk kaçış, Esc durdur; diğer ekranlarda 1-4 menü, Esc geri ya da açık pencereyi kapatma, sahnelerde boşluk ilerletme ve Esc geçme, ekip ekranında sol/sağ ok ile karakter değiştirme.

## Dosya yapısı

| Klasör | İçerik |
| --- | --- |
| `js/data/` | Oyun verisi: karakterler, eşyalar, bölümler, hikâye |
| `js/i18n/` | Dil: motor (`lang.js`) ve İngilizce sözlükler. Türkçe metin anahtardır |
| `js/core/` | Kurallar: savaş simülasyonu, büyük yetenekler, boss hamleleri, bölge olayları, sonsuz nöbet, mağaza, kayıt ve ilerleme. Arayüzden bağımsız |
| `js/art/` | Kodla üretilen çizimler: karakterler, `biomes/`, harita, arayüz çerçeveleri ve simgeler |
| `js/render/` | Çizimleri ekrana basma, efektler, hareketli arka plan |
| `js/audio/` | Kodla üretilen ses: motor, efektler, bölge ezgileri, ekranlara bağlantı |
| `js/ui/screens/` | Her ekran ayrı dosya: ana menü, oluşturma, harita, dizilim, savaş, sonuç, hikâye, ekip, sonsuz nöbet, mağaza, ayarlar |
| `js/ui/parts/` | Ekranların parçaları: XP kartı, ödül kutusu, eşya paneli, sürükleme ve diğerleri |
| `css/` | Her ekranın kendi stil dosyası |

Yeni dosya eklersen `index.html` içindeki listeye de ekle. Sıra önemlidir: bir dosya, kullandığı dosyadan sonra gelir.

## Sık yapılacak değişiklikler

- **Irk, sınıf, yetenek:** `js/data/characters.js`
- **Büyük yetenekler, öfke hızı, Oto'nun açıldığı bölüm:** `js/data/ults.js`
- **Boss alanları ve evreleri:** `js/data/bosses.js`
- **Bölge özellikleri:** `js/data/events.js`
- **Irk geçimi ve köken (pasifler):** `js/data/bonds.js`
- **Sonsuz nöbet:** `js/data/endless.js`
- **Mağaza ve elmas:** `js/data/shop.js`
- **İngilizce metinler:** `js/i18n/en-*.js`. Kodda görünen her metin T`…` ile yazılır; eksik kalanları `node tests/lang.js` bulur
- **Öğretici adımları:** `js/data/guide.js`
- **Önerilen güç:** denge değişince `node tools/power.js` ile yeniden ölçülür
- **Kamp nöbeti kazancı:** `js/data/idle.js`
- **Biyom zorluğu:** `js/data/enemies.js` içindeki `D.hardness`
- **Gelişim hızı (tecrübe, seviye ve yıldız):** `js/data/characters.js` içindeki `D.progress`
- **Ses efektleri ve ezgiler:** `js/audio/sfx.js`, `js/audio/songs.js`
- **Eşya:** `js/data/items.js`
- **Bölüm, düşman, ödül, zorluk:** `js/data/stages.js`
- **Diyalog ve oyunun adı:** `js/data/story.js`; 101. bölümden sonrası `js/data/story-2.js`; varışlar `story-road.js`, kamp ateşi `story-camp.js`, yeni yoldaşların katılması `story-allies.js`, ortak sahne adımları `story-kit.js`. Hangi sahnenin hangi bölüme bağlı olduğu `js/data/stages.js` içinde; bağı kopuk sahneyi `tests/story.js` yakalar
- **Sahne oynatıcı:** `js/ui/parts/stage-play.js` (yürüme, jest, duygu balonu, küle dönüşme)
- **Kurtkan, Ejderkan, Peri ve Mızrakçı, Ozan, Ruh Çağıran:** `js/data/characters-2.js`; kuyruk, kanat ve boynuzları `js/art/races.js`
- **101-200. bölümlerin düşmanları:** `js/data/enemies-2.js`; yeni ırk ve sınıflardan düşmanlar `js/data/enemies-3.js`
- **Açılış hikâyesi:** metin ve süreler `js/data/intro.js`, çizimler `js/art/cinema/`
- **Yol arkadaşlarının görünümü:** `js/art/persons.js`, `js/art/persons-2.js`
- **Bosslar:** `js/art/bosses/` (120×120 tuval; ortak parçalar `kit.js`). Ekrandaki boyları `js/data/enemies.js` içindeki `big` değeri
- **Vuruş, büyü ve ölüm hareketleri:** `js/art/motion/` (`motion.js` kare sırası, `death.js` ölüm türleri, `tween.js` ara kare üretimi)
- **Merminin çıktığı nokta:** `js/art/anchors.js`
- **Yeni biyom:** `js/art/biomes/` altına bir dosya, `js/data/biomes-2.js` listesine bir kayıt, `js/data/enemies.js` içindeki `D.hardness` listesine bir sayı, `js/audio/songs.js` içine bir ezgi, `js/i18n/en-places.js` içine İngilizce adlar. Sonra `node tools/power.js`. Dosyada `scene` uzak planı, `live` hareketli katmanı, `front` ön silüeti çizer.

## Gerçek görselleri bağlama

Çizimler taslaktır ve kodla üretilir. PNG kopyaları `assets/taslak/` altındadır; `node tools/export-art.js` ile yenilenir. Oyun bu PNG dosyalarını okumaz.
Paketler alınınca `js/render/sprites.js` içinde look ve poz için sprite sheet karesi döndürmek yeterlidir.
Vuruş, mermi ve can çubuğu noktaları `js/art/anchors.js` dosyasından gelir. Savaş kuralları (`js/core/battle.js`) çizimleri hiç kullanmaz; görsel değişince hasar, menzil ve hız aynı kalır.

## Bilinen eksikler

- Görseller taslak. Sesler ve müzik kodla üretilen basit tonlardır, gerçek kayıt değildir.
- Takılan eşya statları değiştirir ama karakterin üzerinde görünmez.
- Kamp nöbeti cihaz saatine güvenir: saat ileri alınırsa sandık erken dolar.
- Yatay kilit tarayıcıya bağlıdır. iPhone Safari kilide izin vermez; telefon dik tutulursa "yan çevir" uyarısı çıkar.
- Yayın: `main` dalına gönderim GitHub Actions ile siteyi yeniler (`tools/build-web.js`; js ve css dosyalarını tek dosyada birleştirir, kaynak parçalı kalır). Android paketi `android/`, mağaza metinleri `magaza/`.
- Tarayıcıda kayıt yalnızca o tarayıcıda tutulur, verisi silinirse gider (yedek indirmek bunu önler). Google girişi ve bulut kaydı yalnız Android uygulamasında var (`js/core/cloud.js`, `android/…/Hesap.java`, kurallar `firebase/firestore.rules`). PvP, arkadaş desteği, gerçek parayla satın alma ve reklam bilerek eklenmedi.
- 101-200. bölümlerin hikâyesi kısa tutuldu, sonradan netleşecek.
