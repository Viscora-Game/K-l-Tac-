// Sandık açma: sandık düşer, sallanır, aralığından ışık sızar, kapağı açılır, ödüller sırayla belirir.
// Mağaza ve kamp sandığı ortak kullanır. Işığın rengi içindeki en değerli ödülden gelir. Dokununca açılış atlanır.
(function () {
  const G = globalThis.G, D = G.data, { h, calm, loop } = G.ui, P = G.sprites;
  const LAND = 0.3, OPEN = 1.25, H = 62, ART = 32; // saniye: yere iniş, kapağın açılması; sahne boyu ve sandık (piksel)

  function best(res) {
    const order = Object.keys(D.rarities), rank = Math.max(-1, ...res.items.map((i) => order.indexOf(i.rarity)));
    if (rank > 0) return { rank, color: D.rarities[order[rank]].color };
    return { rank: Math.max(0, rank), color: res.gems >= 5 ? '#9af0f4' : res.shards.length && !res.gold ? '#7fe6cc' : '#ffd98a' };
  }
  // art: çizim adı (js/art/ui/boxes.js), res: ödüller, title: açıldıktan sonraki başlık, extra: ödüllerin altına gelenler
  G.chestOpen = function ({ art, name, title, res, extra, onClose }) {
    const shut = P.ui('box-' + art, ART), open = P.ui('box-' + art + '-open', ART), top = best(res), loot = G.lootReveal(res), fx = G.fx.create(() => 1);
    const canvas = h('canvas', { 'aria-hidden': 'true' }), head = h('h2', { 'aria-live': 'polite' }, T`${name} açılıyor`), btn = h('button.primary', { 'data-k': 'leave', onclick: (e) => { e.stopPropagation(); if (opened) onClose(); else skip(); } }, T`Geç`);
    const el = h('div.chest-open', { onclick: () => skip() }, canvas, head, loot.el, extra && h('div.later', null, extra), h('div.row', null, btn));
    let t = 0, W = 0, g = null, landed = false, opened = false;

    function skip() { if (!opened) { t = Math.max(t, OPEN); unlock(); } }
    function unlock() {
      opened = true; el.classList.add('open'); head.textContent = title; btn.textContent = T`Tamam`; loot.start(); G.sfx(top.rank > 1 ? 'rare' : 'crack');
      if (!g || calm()) return; const x = W / 2, y = H - 20;
      fx.burst(x, y, { n: 26 + top.rank * 16, colors: ['#ffffff', top.color, '#ffe9a8'], speed: 90 + top.rank * 14, life: 0.9, up: true, spread: 10 }); fx.ring(x, y, 24 + top.rank * 5, top.color, 0.5);
    }
    // Işık demetleri: açılınca dışarı uzar, yavaşça döner
    function rays(q) {
      const x = W / 2, y = H - 20, n = 7 + top.rank * 2, len = 76 * Math.min(1, q * 3); g.fillStyle = top.color; g.globalAlpha = 0.1 + 0.14 * Math.max(0, 1 - q * 0.8) + top.rank * 0.02;
      for (let i = 0; i < n; i++) { const a = -Math.PI * ((i + 0.5) / n) + Math.sin(t * 0.7 + i) * 0.06, w = 0.07 + (i % 2) * 0.05; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a - w) * len, y + Math.sin(a - w) * len); g.lineTo(x + Math.cos(a + w) * len, y + Math.sin(a + w) * len); g.fill(); }
      g.globalAlpha = 1;
    }
    function frame(dt) {
      if (!g) fit(); if (!g) return; if (!calm()) t += dt; else if (!opened) skip();
      if (!landed && t >= LAND) { landed = true; if (!opened) G.sfx('stamp'); fx.dust(W / 2, H - 3, 12); }
      if (!opened && t >= OPEN) unlock();
      g.clearRect(0, 0, W, H); const x = Math.round(W / 2 - ART / 2), floor = H - ART - 2, after = t - OPEN;
      if (opened) rays(calm() ? 1 : Math.max(0, after));
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + 1, H - 4, ART - 2, 2);
      if (!opened) {
        // Sallanma açılışa doğru sertleşir; aralıktan sızan ışık da büyür
        const k = Math.max(0, (t - LAND - 0.1) / (OPEN - LAND - 0.1)), drop = t < LAND ? Math.round((1 - (t / LAND) ** 2) * -(floor + ART)) : 0, dx = k ? Math.round(Math.sin(t * 46) * (0.6 + k * 1.6)) : 0, hop = k ? -Math.round(Math.abs(Math.sin(t * 13)) * k * 3) : 0;
        g.drawImage(shut, x + dx, floor + drop + hop); if (k > 0.15) { g.globalAlpha = k * 0.9; g.fillStyle = top.color; const w = Math.round((ART - 4) * k); g.fillRect(Math.round(W / 2 - w / 2) + dx, floor + 14 + hop, w, 2); g.globalAlpha = k * 0.3; g.fillRect(Math.round(W / 2 - w / 2) - 1 + dx, floor + 11 + hop, w + 2, 8); g.globalAlpha = 1; }
      } else {
        g.drawImage(open, x, floor + (after < 0.1 && !calm() ? -2 : 0)); if (after < 0.16 && !calm()) { g.globalAlpha = 0.7 * (1 - after / 0.16); g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
        if (!calm() && Math.random() < dt * (3 + top.rank * 3)) fx.burst(W / 2, H - 22, { n: 1, colors: [top.color, '#ffffff'], speed: 34, life: 1, up: true, spread: 10 });
      }
      fx.draw(g, dt, W);
    }
    // Küçük tuval, CSS büyütür: pikseller sandıkla aynı boyda kalır
    function fit() { const hh = canvas.clientHeight; if (!hh) return; W = canvas.width = Math.round((canvas.clientWidth / hh) * H); canvas.height = H; g = canvas.getContext('2d'); g.imageSmoothingEnabled = false; }
    const stop = loop(frame); addEventListener('resize', fit);
    return { el, focus: () => btn.focus({ preventScroll: true }), back: () => { if (opened) onClose(); else skip(); }, stop() { stop(); removeEventListener('resize', fit); loot.stop(); } };
  };
})();
