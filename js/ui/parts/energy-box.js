// Atla enerjisinin görünen yüzleri: savaştaki Atla düğmesi, mağazadaki sayaç ve enerji bitince açılan pencere.
(function () {
  const G = globalThis.G, D = G.data, { h } = G.ui, P = G.sprites, { num, clock } = G.lang, A = G.energy;
  const offers = () => D.shop.filter((o) => o.energy), short = (ms) => clock(ms).slice(3);

  G.skipButton = function (onSkip) {
    const n = h('b'), el = h('button.skip-fight', { 'data-k': 'skip', onclick: onSkip }, h('span', null, T`Atla`), !A.free() && h('small', null, P.ui('bolt', 20), n)); let was = '';
    return { el, tick() { if (A.free()) { el.title = T`Savaşı hemen sonuçlandırır`; return; } const p = A.peek(), t = `${p.n}/${p.max}`; if (t === was) return; was = t; n.textContent = t; el.classList.toggle('dry', !p.ok); el.title = T`Savaşı hemen sonuçlandırır, ${D.energy.skip} enerji harcar`; } };
  };
  G.energyMeter = function () {
    const text = h('b'), next = h('span.dim'), el = h('p.energy-now', null, P.ui('bolt', 32), text, next);
    const tick = () => { const p = A.peek(); text.textContent = T`${p.n}/${p.max} enerji`; next.textContent = p.left ? T`Sıradaki ${short(p.left)}` : T`Atlamak ${D.energy.skip} enerji harcar`; };
    tick(); return { el, tick };
  };
  // Savaşta enerji yetmeyince. on: { close(), bought() }
  G.energyBox = function (on) {
    const meter = G.energyMeter(), s = G.state.get(), take = (o) => { if (G.shop.buy(o.id)) { G.sfx('rare'); on.bought(); } };
    const ad = offers().find((o) => o.cost.ad), more = ad && G.shop.quote(ad.id).ok && G.ads.ready(); let busy = false;
    async function watch() { if (busy) return; busy = true; if (await G.ads.reward()) take(ad); else busy = false; } // izlenen reklamın ödülü her durumda verilir
    const pack = (o) => h('button', { 'data-k': o.id, disabled: s.gems < o.cost.gems, 'aria-label': T`${o.energy} enerji, ${o.cost.gems} elmas`, onclick: () => take(o) }, h('b', null, P.ui('bolt', 24), '+' + num(o.energy)), h('span', null, P.ui('gem', 20), num(o.cost.gems)));
    const el = h('div.energy-box.panel', { role: 'dialog', 'aria-label': T`Enerjin yetmiyor` }, h('h2', null, T`Enerjin yetmiyor`), h('p', null, T`Savaşı izleyerek enerji harcamadan sürdürebilirsin.`), meter.el,
      h('div.energy-packs', null, more && h('button', { 'data-k': ad.id, onclick: watch }, h('b', null, P.ui('bolt', 24), '+' + ad.energy), h('span', null, G.ads.free() ? T`Ücretsiz al` : T`Reklam izle`)), offers().filter((o) => o.cost.gems).map(pack)),
      h('button.primary', { 'data-k': 'go-on', onclick: on.close }, T`Savaşa dön`));
    return { el, tick: meter.tick };
  };
})();
