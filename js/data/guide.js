// Öğretici adımları. Her rehber bir kez gösterilir ve kayda "g-ad" olarak yazılır.
// slim: ekranı kapatmayan ince şerit, adımlarında dock: 'top' | 'bottom'.
// screen: hangi ekranda, when: koşul, cue: bu öğe ekranda belirince (savaş içi ya da ekranın bir sekmesi), steps: { at: seçici, text, tap: öğeye dokununca geçer }
(function () {
  const D = globalThis.G.data, S = () => globalThis.G.state, first = (s) => s.cleared === 0 || s.guideAgain; // guideAgain: ayarlardan yeniden açıldı
  const byHand = () => !S().autoUlt() && !(S().autoOpen() && document.querySelector('.endless')); // sonsuz nöbette Oto açıksa elle kullanma anlatılmaz
  D.guides = [
    { id: 'map', screen: 'map', when: first, steps: [
      { at: '.stage-card', text: 'Sıradaki bölümün kartı burada: karşına kimler çıkacak, ne kazanacaksın, ne kadar güç gerekiyor.' },
      { at: '.enter', text: 'Hazır olunca savaşa buradan girersin. Dokun.', tap: true }] },
    { id: 'prep', screen: 'prep', when: first, steps: [
      { at: '.prep .field', text: 'Karakterlerini tutup karoların arasında sürükle. Zırhlılar öne, okçu ve büyücüler arkaya yakışır.' },
      { at: '.go .primary', text: 'Dizilim tamamsa savaşı başlat.', tap: true }] },
    { id: 'fight', screen: 'fight', when: first, steps: [
      { at: '.battle-hud', text: 'Ekibin kendi kendine dövüşür. Üstte iki tarafın canı, sağda savaş hızı var.' },
      { at: '.ults', text: 'Ekibin burada. Bir karakter 10. seviyeye gelince büyük yeteneği açılır, onu sen kullanırsın.' }] },
    { id: 'ult', screen: 'fight', cue: '.ult.ready', when: byHand, steps: [{ at: '.ult.ready', text: 'Portre öfkeyle doldu! Büyük yeteneği kullanmak için dokun.', tap: true }] },
    { id: 'flee', screen: 'fight', cue: '.flee', when: byHand, steps: [{ at: '.flee', text: 'Boss yeri işaretledi. Süre dolmadan dokun, ekibin alandan çıksın.', tap: true }] },
    { id: 'break', screen: 'fight', cue: '.ult.ready.break', when: byHand, steps: [{ at: '.ult.ready.break', text: 'Boss güç topluyor. Şimdi vuran bir büyük yetenek hamlesini kırar ve onu sersemletir.', tap: true }] },
    { id: 'auto', screen: 'fight', when: () => S().autoOpen() && !!document.querySelector('.ult:not(.shut)'), steps: [{ at: '.auto', text: 'Oto açıldı: istersen büyük yetenekleri buradan otomatiğe alabilirsin. Sonsuz nöbette kendiliğinden açıktır.' }] },
    { id: 'result', screen: 'result', when: (s) => (s.cleared === 1 || s.guideAgain) && !document.querySelector('.result.lose'), slim: true, // yenilgide ödül kutusu yok. Sayılar durunca açılır (result.js)
      steps: [
      { at: '.xp-card', dock: 'bottom', text: 'Savaşan herkes tecrübe kazanır. Mavi çubuk dolunca seviye atlar.' },
      { at: '.loot .tile', dock: 'top', text: 'Altınla seviye alır, eşyaları takar, parçalarla yıldız yükseltirsin.' }] },
    { id: 'chest', screen: 'map', when: (s) => s.cleared >= 1, steps: [{ at: '.camp-chest', text: 'Kampın sen yokken de altın ve tecrübe biriktirir. Dokun ve ekibinin nöbetini izle.', tap: true }] },
    { id: 'tower', screen: 'map', when: () => globalThis.G.tower.open() && !!document.querySelector('.tower-gate'), steps: [{ at: '.tower-gate', text: 'Kül Kulesi açıldı! Her katın kendi kuralı var, her hafta yeni bir kule kurulur. Dokun.', tap: true }] },
    { id: 'floors', screen: 'tower', when: () => !document.querySelector('.tower .veil'), steps: [
      { at: '.tower .rule', text: 'Bu katın kuralı ve kuleye özel düşmanları. Kimleri çıkaracağını ve dizilimini bunlara göre seç.' },
      { at: '.tower .go', text: 'Düşen yoldaş 2 kat, canı yarının altında bitiren 1 kat dinlenir. Boss katını geçince ve her yeni gün herkes iyileşir. Kaybedersen sahadakilerin hepsi düşmüş sayılır.' }] },
    { id: 'wave', screen: 'endless', when: () => !document.querySelector('.endless .veil'), // sandık penceresi açıkken beklenir
      steps: [
      { at: '.endless .mid', text: 'Burada düşman bitmez. Dalgalar gittikçe güçlenir, her on dalgada bir boss gelir.' },
      { at: '[data-k=take]', text: 'Biriken sandığı buradan toplarsın.' },
      { at: '[data-k=squad]', text: 'Kimin savaşacağını buradan değiştir. Ekip düşerse nöbet birkaç dalga geriden sürer; sen yokken de devam eder.' }] },
    { id: 'team', screen: 'map', when: (s) => s.cleared >= 2, steps: [{ at: '#nav [data-k=roster]', text: 'Yeni eşya ve altının var. Ekibini güçlendirme zamanı.', tap: true }] },
    // Ekip: kadro kartları, sonra karakterin her sayfası ilk açılışında kendini anlatır
    { id: 'kadro', screen: 'roster', cue: '.members', when: () => true, steps: [
      { at: '.suit', text: 'Tek dokunuşla herkese çantadaki en iyi eşyayı takar.' },
      { at: '.member', text: 'Karakterlerin burada. Sayfasını açmak için birine dokun.', tap: true }] },
    { id: 'bench', screen: 'roster', cue: '.members', when: () => S().reserves().length > 0, steps: [
      { at: '[data-k=t-bench]', text: 'Sahaya en fazla 6 kişi çıkar. Yedek tecrübe almaz, ama sahaya girince ekibe yakın seviyeye çıkar ve çıkanın eşyalarını devralır.' }] },
    { id: 'gear', screen: 'roster', cue: '.bag', when: () => true, steps: [
      { at: '.stage-row', text: 'Karakterin dört eşya yuvası var. Bir yuvaya dokununca ona uyan eşyalar yanda çıkar.' },
      { at: '.bag', text: 'Eşyaya dokunup takılı olanla karşılaştır, sonra tak. ▲ işareti daha iyisini gösterir.' },
      { at: '[data-k=t-growth]', text: 'Seviye ve yıldız Gelişim sekmesinde yükselir. Dokun.', tap: true }] },
    { id: 'growth', screen: 'roster', cue: '.growth', when: () => true, steps: [
      { at: '.growth', text: 'Altınla seviye, parçayla yıldız yükselir. Yıldız, seviye sınırını da açar.' }] },
    { id: 'skills', screen: 'roster', cue: '.skill-cards', when: () => true, slim: true, steps: [
      { at: '.skill-cards', dock: 'bottom', text: 'Her karakterin üç yeteneği var: ilki baştan açık, büyük yetenek 10, sonuncusu 30. seviyede açılır.' }] },
    { id: 'traits', screen: 'roster', cue: '.trait-cards', when: () => true, slim: true, steps: [
      { at: '.trait-cards', dock: 'bottom', text: 'Irk ve sınıf dövüşünü, köken hangi bölgede güçlü olduğunu belirler. Anlaşan ırklar sahada birlikteyken takım güçlenir.' }] },
    { id: 'shop', screen: 'map', when: (s) => s.cleared >= 3 && globalThis.G.shop.ready(), steps: [{ at: '#nav [data-k=shop]', text: 'Mağaza açık. Her gün ücretsiz bir sandığın var. Elmasını ise iyi sakla.', tap: true }] },
    { id: 'chests', screen: 'shop', cue: '.offers.chest', when: () => true, steps: [
      { at: '.offer .i-mark', text: 'Sandıktan ne çıkabileceğini görmek için i işaretine dokun.' },
      { at: '.shop-tabs', text: 'Altın keseleri kendi sekmesinde. Depo sekmesinde nöbet sandığını büyütürsün.' }] },
    { id: 'quests', screen: 'map', when: (s) => s.cleared >= 4, steps: [{ at: '#nav [data-k=quests]', text: 'Görevler açıldı. Her gün üç kısa görevle biraz altın ve elmas kazanırsın.', tap: true }] },
    { id: 'daily', screen: 'quests', cue: '.quest-time', when: () => true, steps: [
      { at: '.quest', text: 'Bitirdiğin görevin ödülünü buradan al. Git düğmesi seni işin yapıldığı yere götürür.' },
      { at: '[data-k=t-gems]', text: 'Elmasın geldiği diğer yollar da burada.' }] },
    { id: 'feats', screen: 'quests', cue: '.feat-list', when: () => true, steps: [{ at: '.quest', text: 'Başarımlar uzun hedeflerdir. Ödülünü alınca sıradaki basamak açılır. Bugüne kadar yaptıkların da sayılır.' }] },
    // Dizilim paneli: her biri ilk gerektiğinde bir kez
    { id: 'reserves', screen: 'prep', cue: '.reserves .chip', when: () => true, steps: [
      { at: '.side-tabs [data-k=tab-bench], .reserves', text: 'Yedeklerin burada, güçlüden zayıfa sıralı. Yeşil ok bu bölgede güçlü olanı gösterir. Sahaya sürükle ya da dokunup Sahaya al de.' }] },
    { id: 'ties', screen: 'prep', cue: '.tie', when: () => true, steps: [
      { at: '.tie', text: 'Bazı ırklar iyi geçinir, bazıları geçinemez. Kalp takımı biraz güçlendirir, kırık kalp biraz zayıflatır. Nedenini görmek için simgeye dokun.' }] },
    { id: 'event', screen: 'prep', cue: '[data-k=t-event]', when: (s) => s.cleared >= 10, steps: [{ at: '[data-k=t-event]', text: 'Her bölgenin savaşı değiştiren bir özelliği var. Ne yaptığını görmek için dokun, dizilimini buna göre kur.' }] },
  ];
})();
