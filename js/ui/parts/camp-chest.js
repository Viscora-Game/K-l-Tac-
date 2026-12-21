// Haritadaki kamp sandığı düğmesi: ne kadar dolduğunu ve biriken altını gösterir.
(function () {
  const G = globalThis.G, S = G.state, { h } = G.ui;

  // 200 dk → "3 sa 20 dk"
  G.campTime = (hours) => { const m = Math.floor(hours * 60), sa = Math.floor(m / 60), dk = m % 60; return [sa && T`${sa} sa`, (dk || !sa) && T`${dk} dk`].filter(Boolean).join(' '); };

  G.campChest = function (onOpen) {
    if (!S.get().cleared) { G.idle.peek(); return { el: null, stop() {} }; } // ilk bölüm geçilince ortaya çıkar
    const fill = h('i'), text = h('small'), el = h('button.camp-chest', { onclick: onOpen }, G.sprites.ui('chest', 32), h('span', null, text, h('i.bar', null, fill)));
    function paint() { const p = G.idle.peek(); fill.style.width = p.fill * 100 + '%'; text.textContent = p.full ? T`Dolu!` : T`${G.lang.num(p.gold)} altın`; el.classList.toggle('full', p.full); el.setAttribute('aria-label', T`Kamp sandığı, ${G.lang.num(p.gold)} altın birikti`); }
    paint(); const id = setInterval(paint, 10000);
    return { el, stop: () => clearInterval(id) };
  };
})();
