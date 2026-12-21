// Öğretici adımları. Her rehber bir kez gösterilir ve kayda "g-ad" olarak yazılır.
// screen: hangi ekranda, when: koşul, cue: bu öğe ekranda belirince (savaş içi), steps: { at: seçici, text, tap: öğeye dokununca geçer }
(function () {
  const D = globalThis.G.data, S = () => globalThis.G.state, first = (s) => s.cleared === 0 || s.guideAgain; // guideAgain: ayarlardan yeniden açıldı
  D.guides = [
    { id: 'map', screen: 'map', when: first, steps: [
      { at: '.stage-card', text: 'Sıradaki bölümün kartı burada: karşına kimler çıkacak, ne kazanacaksın, ne kadar güç gerekiyor.' },
      { at: '.enter', text: 'Hazır olunca savaşa buradan girersin. Dokun.', tap: true }] },
    { id: 'prep', screen: 'prep', when: first, steps: [
      { at: '.prep .field', text: 'Karakterlerini tutup karoların arasında sürükle. Zırhlılar öne, okçu ve büyücüler arkaya yakışır.' },
      { at: '.go .primary', text: 'Dizilim tamamsa savaşı başlat.', tap: true }] },
    { id: 'fight', screen: 'fight', when: first, steps: [
      { at: '.battle-hud', text: 'Ekibin kendi kendine dövüşür. Üstte iki tarafın canı, sağda savaş hızı var.' },
      { at: '.ults', text: 'Portreler savaştıkça öfkeyle dolar. Dolunca büyük yeteneği sen kullanırsın.' }] },
    { id: 'ult', screen: 'fight', cue: '.ult.ready', when: (s) => (s.cleared < 12 || s.guideAgain) && !S().autoUlt(), steps: [{ at: '.ult.ready', text: 'Öfke doldu! Büyük yeteneği kullanmak için dokun.', tap: true }] },
    { id: 'flee', screen: 'fight', cue: '.flee', when: () => !S().autoUlt(), steps: [{ at: '.flee', text: 'Boss yeri işaretledi. Süre dolmadan dokun, ekibin alandan çıksın.', tap: true }] },
    { id: 'break', screen: 'fight', cue: '.ult.ready.break', when: () => !S().autoUlt(), steps: [{ at: '.ult.ready.break', text: 'Boss güç topluyor. Şimdi vuran bir büyük yetenek hamlesini kırar ve onu sersemletir.', tap: true }] },
    { id: 'auto', screen: 'fight', when: () => S().autoOpen(), steps: [{ at: '.auto', text: 'Oto açıldı: istersen büyük yetenekleri buradan otomatiğe alabilirsin. Sonsuz nöbette kendiliğinden açıktır.' }] },
    { id: 'result', screen: 'result', when: (s) => (s.cleared === 1 || s.guideAgain) && !document.querySelector('.result.lose'), // yenilgide ödül kutusu yok
      steps: [
      { at: '.xp-cards', text: 'Savaşan herkes tecrübe puanı (TP) kazanır. Mavi çubuk dolunca seviye atlar; canı, saldırısı ve savunması artar.' },
      { at: '.xp-cards', text: 'TP seviyeye göre değişir: bölümün gerisinde kalan karakter fazladan, çok önüne geçen daha az alır. Yedekler de pay alır.' },
      { at: '.loot', text: 'Altınla seviye alırsın, eşyaları takar ya da birleştirirsin, parçalarla yıldız yükseltirsin.' }] },
    { id: 'chest', screen: 'map', when: (s) => s.cleared >= 1, steps: [{ at: '.camp-chest', text: 'Kampın sen yokken de altın ve tecrübe biriktirir. Dokun ve ekibinin nöbetini izle.', tap: true }] },
    { id: 'wave', screen: 'endless', when: () => !document.querySelector('.endless .veil'), // sandık penceresi açıkken beklenir
      steps: [
      { at: '.endless .mid', text: 'Burada düşman bitmez. Dalgalar gittikçe güçlenir, her on dalgada bir boss gelir.' },
      { at: '[data-k=take]', text: 'Biriken sandığı buradan toplarsın.' },
      { at: '[data-k=squad]', text: 'Kimin savaşacağını buradan değiştir. Ekip düşerse nöbet birkaç dalga geriden sürer.' }] },
    { id: 'team', screen: 'map', when: (s) => s.cleared >= 2, steps: [{ at: '#nav [data-k=roster]', text: 'Yeni eşya ve altının var. Ekibini güçlendirme zamanı.', tap: true }] },
    { id: 'roster', screen: 'roster', when: () => true, steps: [
      { at: '.hero-panel', text: 'Yuvalara dokunup eşya seç. Alttaki çubuklar güçlü yanlarını, açık renk eşyadan geleni gösterir.' },
      { at: '.tabbar', text: 'Gelişim sekmesinde altınla seviye, parçayla yıldız yükselir. Yıldız, seviye sınırını da açar.' },
      { at: '.left-foot', text: 'Tek dokunuşla herkese çantadaki en iyi eşyayı takar.' }] },
    { id: 'shop', screen: 'map', when: (s) => s.cleared >= 3 && globalThis.G.shop.ready(), steps: [{ at: '#nav [data-k=shop]', text: 'Mağaza açık. Her gün ücretsiz bir sandığın var. Elmasını ise iyi sakla.', tap: true }] },
    { id: 'event', screen: 'prep', cue: '.region-event', when: (s) => s.cleared >= 100, steps: [{ at: '.region-event', text: 'Bu bölgenin kendi olayı var. Dizilimini buna göre kur.' }] },
  ];
})();
