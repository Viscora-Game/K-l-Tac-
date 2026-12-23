// Reklamlar: geçiş reklamı savaş aralarında, ödüllü reklam yalnız oyuncu isteyince. Yükleme ve izin penceresi uygulamanın yerel tarafında (android/…/Reklam.java).
// Tarayıcıda, eski pakette ya da reklam gelmediğinde oyun hiç beklemeden sürer.
(function () {
  const G = globalThis.G, D = G.data, S = G.state; let busy = false;
  const app = () => (globalThis.KulApp && globalThis.KulApp.reklamHazir ? globalThis.KulApp : null);
  const free = () => G.iap.has('reklamsiz'); // Reklamsız Oyun alınmış: geçiş reklamı çıkmaz, ödüller izlemeden gelir
  const ready = (kind) => !!app() && !busy && (kind === 'odul' && free() ? true : app().reklamHazir(kind));
  async function show(kind) { if (!ready(kind)) return false; if (free()) return kind === 'odul'; busy = true; try { return (await G.ask('reklamGoster', kind)).ok; } finally { busy = false; if (G.cloud.settle) setTimeout(G.cloud.settle, 1500); } } // reklam sürerken bekleyen bulut kararı

  // Biten savaşı sayar. first: bölüm bu savaşta ilk kez geçildi (10. bölümü geçiren savaş da reklamsız döneme aittir)
  function played(first) {
    const s = S.get(); if (!app() || s.cleared - (first ? 1 : 0) < D.ads.freeStages) return;
    s.adGames = (s.adGames || 0) + 1; S.save();
  }
  // Sırası geldiyse geçiş reklamını gösterir; hazır değilse sıra bir sonraki savaşa kalır
  async function between() {
    const s = S.get(); if (free() || (s.adGames || 0) < D.ads.every || !ready('gecis')) return;
    s.adGames = 0; S.save(); await show('gecis');
  }
  G.ads = {
    on: () => !!app(), free, busy: () => busy, ready: () => ready('odul'), reward: () => show('odul'), played, between,
    poll: () => { if (app() && !free()) app().reklamBasla(); }, // ilk çağrıda izin sorulur ve reklamlar yüklenir, sonrakiler eksik ya da eskimiş olanı yeniden yükler
    consent: () => !!app() && app().reklamIzni(), askConsent: () => G.ask('reklamIzniAc'),
  };
})();
