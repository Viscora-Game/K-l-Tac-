// Bölüm sonu: önce tecrübe çubukları dolar, sonra ödül kutuları sırayla açılır. Dokununca hepsi tamamlanır.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h, calm, loop } = G.ui, { screens, go } = G.app;
  const FILL = 2, GAP = 0.32, COUNT = 0.7; // saniye: çubukların dolması, kutular arası, kutu içi sayma

  let leaving = false, rate = false; // leaving: reklam ya da puanlama penceresi açıkken ikinci dokunuş sayılmaz. rate: bu sonuçtan çıkarken puan sorulacak
  function buttons(index, res) {
    const toMap = () => go('map', res.first ? { won: index } : { focus: index }), b = (label, fn, cls = '') => h('button' + cls, { onclick: async (e) => { e.stopPropagation(); if (leaving) return; leaving = true; try { if (rate) await G.review.ask(); else if (!res.outro) await G.ads.between(); } finally { leaving = false; } fn(); } }, label), prep = () => go('prep', index);
    if (res.outro) return [b(T`Hikâyeye geç`, () => go('scene', { id: res.outro, next: toMap }), '.primary')];
    if (!res.win) return [b(T`Ekibi geliştir`, () => go('roster', { back: index, tab: 'growth' })), b(T`Haritaya dön`, toMap), b(T`Dizilimi değiştir`, prep, res.hint ? '' : '.primary')];
    return [!res.first && b(T`Tekrar oyna`, prep), index + 1 < D.stages.length && b(T`Sonraki bölüm`, () => G.app.enterStage(index + 1)), b(T`Haritaya dön`, toMap, '.primary')].filter(Boolean);
  }

  // Yenilgide: güçlenmenin en kısa yolu ve bir önceki bölüm. Aynı bölümde takılana tekrar oynamak anlatılır (js/core/setback.js)
  function loss(index, res) {
    const a = G.advice.best(); // yedekteki yardımcı önerisinin düğmesi yok, aşağıdaki Dizilimi değiştir ona götürür
    return h('li.note', null, res.double && h('p.boost', null, T`Zorlu bölüm desteği: bu seferlik ${D.setback.xp} kat TP`), h('p', null, res.hint ? T`Önceki bölümleri tekrar oyna, altın ve TP topla, ekibini güçlendir.` : [T`Ekibin tecrübe kazandı ama henüz yetmedi.`, ' ', a && a.text]), h('div.row', null, a && a.go && h('button', { 'data-k': 'advice', onclick: () => a.go(index) }, a.label), index > 0 && h('button' + (res.hint ? '.primary' : ''), { 'data-k': 'prev', onclick: () => go('prep', index - 1) }, T`Bölüm ${index} tekrar`)));
  }

  screens.result = ({ index, res, units, timeout }) => {
    G.ads.played(res.first); rate = G.review.due(index, res.first); const st = D.stages[index], back = h('canvas.scenery', { 'aria-hidden': 'true' }), front = h('canvas.sparks', { 'aria-hidden': 'true' }), still = calm();
    const best = Math.max(1, ...units.map((u) => Math.max(u.dealt, u.healed))); let g = null, p = 2, W = 0, told = false, t = still ? 99 : -0.45, stop = null;
    const fx = G.fx.create(() => p);
    const spark = (node, colors, n) => { if (still || !g) return; const a = node.getBoundingClientRect(), b = front.getBoundingClientRect(), k = b.width / W || 1; fx.burst((a.x - b.x + a.width / 2) / k, (a.y - b.y + a.height / 2) / k, { n, colors, speed: 110, life: 0.9, up: true, spread: 26 }); };
    const cards = res.chars.map((c) => G.xpCard(c, c.xp, units.find((u) => u.id === c.id) || { dealt: 0, healed: 0, alive: true }, best, (node) => { G.sfx('level'); spark(node, ['#ffd98a', '#fff6d8', '#f08a3c'], 26); }, res.xp));
    const tiles = G.lootTiles(res);

    const el = h('section.result' + (res.win ? '' : '.lose'), { onclick: () => { t = 99; } }, back,
      h('header', null, h('h1', null, res.win ? T`Zafer` : timeout ? T`Süre doldu` : T`Yenilgi`), h('p', null, T`Bölüm ${index + 1}, ${st.name}`)),
      h('ul.xp-cards', { 'aria-label': T`Karakterlerin kazandığı tecrübe` }, cards.map((c) => c.el)),
      h('ul.loot', { 'aria-label': T`Ödüller` }, tiles.length ? tiles.map((x) => x.el) : loss(index, res)),
      h('footer', null, buttons(index, res)), front);

    function show(dt) {
      const q = Math.max(0, Math.min(1, t / FILL)), ease = q * q * (3 - 2 * q); cards.forEach((c) => c.set(ease));
      tiles.forEach((x, i) => {
        const at = t - FILL * 0.85 - i * GAP, on = at >= 0;
        if (on && !x.on) { x.on = true; x.el.classList.add('on'); G.sfx(x.el.matches('.gold') ? 'coin' : x.el.matches('.epic, .legend, .fine, .gem, .extra-tile') ? 'rare' : 'loot'); if (t < 90 && x.el.matches('.epic, .legend, .gem, .extra-tile, .gold')) spark(x.el, x.el.matches('.epic') ? ['#d58bea', '#ffffff'] : ['#ffd98a', '#fff6d8'], 18); }
        if (x.set) x.set(Math.max(0, Math.min(1, at / COUNT)));
      });
      if (g) { g.clearRect(0, 0, W, el.clientHeight); fx.draw(g, dt, W); }
    }
    function fit() {
      W = el.clientWidth; const hh = el.clientHeight; if (!W) return; p = Math.max(1, Math.round(hh / 170)); const w = Math.ceil(W / p), H = Math.ceil(hh / p);
      const b = G.field.canvas(W, hh, back); b.drawImage(G.sprites.bake(w, H, (r) => G.env.backdrop(r, w, H, st.theme)), 0, 0, w * p, H * p); b.fillStyle = 'rgba(15,11,23,.7)'; b.fillRect(0, 0, W, hh); g = G.field.canvas(W, hh, front, 0, true); // saydam: kartların üstünde durur
    }
    return { bare: true, hold: true, music: [st.theme], el, resize: fit, mount() { fit(); show(0); stop = loop((dt) => { t += dt; show(dt); if (!told && t > FILL + tiles.length * GAP + COUNT) { told = true; G.coach.enter('result'); } /* öğretici, sayılar durunca */ if (t > FILL + tiles.length * GAP + COUNT + 1 && !fx.busy()) stop(); }); }, destroy() { if (stop) stop(); } };
  };
})();
