// Satın alma (yalnız Android uygulamasında, Google Play ödemesi). Ürünler js/data/shop.js'te cost: { real } ile durur; ödeme penceresi uygulamanın yerel tarafında (android/…/Alim.java).
// Sıra önemlidir: elmas önce kayda yazılır, sonra Google'a teslim edildi denir. Arada uygulama kapanırsa sıradaki açılışta tamamlanır; işlenmiş satın alma kayıtta (s.bought) durduğu için iki kez verilmez.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, KEY = 'kul-taci.alim', MAX = 60;
  const app = () => (globalThis.KulApp && globalThis.KulApp.alimYap ? globalThis.KulApp : null), find = (sku) => D.shop.find((o) => o.cost.real === sku);
  let own = [], prices = {}, busy = false, run = null, given = 0; // own: kalıcı ürünler. Kayda değil cihaza yazılır: yedek dosyasıyla taşınmaz, Google hesabından geri gelir
  try { const v = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(v)) own = v; } catch (e) { /* ilk açılış */ }
  const tell = () => { if (G.iap.onChange) G.iap.onChange(); }, list = (r) => { try { const v = JSON.parse(r.data); return r.ok ? v : null; } catch (e) { return null; } };

  // Google'daki satın almaları oyuna işler. Döner: { gems, wait: onay bekleyen ödeme var }, sorulamadıysa null
  function settle() { return !app() ? Promise.resolve(null) : run || (run = work().finally(() => { run = null; })); }
  async function work() {
    const all = list(await G.ask('alimListe')); if (!all) return null;
    const done = all.filter((p) => p.tamam && find(p.sku)), got = { gems: 0, wait: all.some((p) => !p.tamam) }, now = done.filter((p) => !find(p.sku).gems).map((p) => p.sku), changed = String(now) !== String(own);
    own = now; if (changed) try { localStorage.setItem(KEY, JSON.stringify(own)); } catch (e) { /* kayıt alanı yok */ } // iade edilen ürün listeden düşer
    for (const p of done) {
      const { gems } = find(p.sku); if (!gems) { if (!p.islendi) await G.ask('alimBitir', p.jeton, false); continue; }
      if (!S.hasGame() || G.cloud.clash()) { got.wait = true; continue; } // hangi kaydın süreceği belli olunca verilir
      const s = S.get(), id = p.jeton.slice(-24), had = s.bought || [];
      if (!had.some((b) => b.id === id)) {
        s.bought = [...had, { id, n: gems }].slice(-MAX); s.gems += gems;
        if (!S.save()) { s.bought = had; s.gems -= gems; continue; } // yazılamadı: teslim edildi denmez, sonra yeniden denenir
        given += gems; got.gems += gems;
      }
      await G.ask('alimBitir', p.jeton, true);
    }
    if (got.gems) G.cloud.flush(); if (got.gems || changed) tell(); return got;
  }
  // Döner: 'tamam' | 'iptal' | 'bekliyor' (ödeme sonra onaylanacak) | 'hata'
  async function buy(sku) {
    if (!app() || busy) return 'iptal'; busy = true; const was = given;
    try {
      const r = await G.ask('alimYap', sku); if (r.data === 'iptal' || r.data === 'bekliyor') return r.data;
      if (run) await run; const got = await settle(); return given > was || own.includes(sku) ? 'tamam' : got && got.wait ? 'bekliyor' : 'hata';
    } finally { busy = false; }
  }
  // Fiyatlar Google'dan, oyuncunun kendi para biriminde gelir; gelmeden satış açılmaz
  async function load() {
    if (!app()) return; const v = list(await G.ask('alimUrunler', JSON.stringify(D.shop.filter((o) => o.cost.real).map((o) => o.cost.real)))); if (v && String(Object.values(v)) !== String(Object.values(prices))) { prices = v; tell(); }
  }
  // İki kayıttan biri seçilince, ötekinde kalan satın alınmış elmaslar seçilene eklenir
  function carry(from, to) {
    const have = to.bought || [], miss = (from.bought || []).filter((b) => !have.some((x) => x.id === b.id)); if (!miss.length) return false;
    to.bought = [...have, ...miss].slice(-MAX); to.gems += miss.reduce((a, b) => a + b.n, 0); return true;
  }
  // sold: fiyatlar geldiyse, listede olmayan ürün oyuncunun ülkesinde satılmıyordur (Brezilya'da elmas paketi yok)
  G.iap = {
    on: () => !!app(), busy: () => busy, has: (sku) => !!app() && own.includes(sku), price: (sku) => prices[sku] || '', sold: (sku) => !Object.keys(prices).length || !!prices[sku] || own.includes(sku), buy, settle, load, carry, onChange: null, onGift: null,
    async start() {
      if (!app()) return; const look = async () => { if (busy) return; const got = await settle(); if (got && got.gems && !busy && G.iap.onGift) G.iap.onGift(got.gems); };
      G.told.alimGeldi = look; document.addEventListener('visibilitychange', () => { if (!document.hidden) look(); }); load(); await look();
    },
  };
})();
