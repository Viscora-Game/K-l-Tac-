// Google Play puanlama penceresi (yalnız Android uygulamasında). Bir bölüm ilk kez geçilince, sonuç ekranından ayrılırken sorulur.
// Play'in kuralı: önünde soru ya da düğme olmaz, pencerenin çıkıp çıkmadığı bilinmez; sık sorulursa Play göstermez.
(function () {
  const G = globalThis.G, D = G.data, app = () => (globalThis.KulApp && globalThis.KulApp.degerlendir ? globalThis.KulApp : null);
  // Bu sonuç sorulacak an mı? Öyleyse pencere önden hazırlanır
  function due(index, first) { const yes = !!app() && !!first && D.reviewStages.includes(index + 1); if (yes) app().degerlendirHazirla(); return yes; }
  G.review = { due, ask: () => G.ask('degerlendir') };
})();
