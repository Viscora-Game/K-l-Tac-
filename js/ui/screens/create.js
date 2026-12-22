// Karakter oluşturma: ırk → o ırkın sınıfları → isim.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h, fill } = G.ui, { screens, go } = G.app;
  const STATS = [['hp', T`Can`, 230], ['atk', T`Saldırı`, 24], ['def', T`Savunma`, 30]]; // son sayı: çubuğun tam dolduğu değer

  screens.create = () => {
    let race = 'human', cls = 'warrior', name = '';
    const el = h('section.create');
    const card = (k, on, pick, look, d) => h('button.pick', { 'data-k': k, 'aria-pressed': String(on), onclick: pick, title: d.desc }, G.sprites.portrait(look, 48), h('b', null, d.name));
    const start = () => { G.keypad.close(); S.createHero(name.trim() || T`Yolcu`, race, cls); G.track('hero_created', { hero_race: race, hero_class: cls }); go('scene', { id: 'prologue', next: () => go('map') }); };

    function preview() {
      const c = D.classes[cls], m = D.races[race].mult;
      return h('div.panel.hero', null, G.sprites.portrait({ race, cls, alt: true }, 192), h('h2', null, `${D.races[race].name} ${c.name}`),
        h('dl.stats', null, STATS.map(([k, label, max]) => { const v = Math.round(c.base[k] * m[k]); return h('div', null, h('dt', null, label), h('dd', null, String(v)), h('span.bar', null, h('i', { style: { width: Math.min(100, (v / max) * 100) + '%' } }))); })));
    }
    function paint() {
      fill(el, preview(), h('div.choices', null,
        h('h2', null, T`Irkını seç`), h('div.picks', null, Object.keys(D.races).map((id) => card('r-' + id, race === id, () => { race = id; if (!S.isClassAllowed(id, cls)) cls = D.races[id].classes[0]; paint(); }, { race: id, cls: D.races[id].classes[0] }, D.races[id]))),
        h('p.dim', null, D.races[race].desc, ' ', D.origins[D.races[race].origin].desc),
        h('h2', null, T`Sınıfını seç`), h('div.picks', null, D.races[race].classes.map((id) => card('c-' + id, cls === id, () => { cls = id; paint(); }, { race, cls: id, alt: true }, D.classes[id]))),
        h('p.dim', null, T`${D.classes[cls].desc} Yetenekler: ${D.classes[cls].skills.map((k) => D.skills[k].name).join(', ')}.`),
        h('div.row.name-row', null, h('label', { for: 'hero-name' }, T`Adı`), G.keypad.attach(h('input', { id: 'hero-name', maxlength: 14, value: name, placeholder: T`Yolcu`, autocomplete: 'off', oninput: (e) => { name = e.target.value; }, onkeydown: (e) => { if (e.key === 'Enter' && !e.isComposing && !e.repeat) start(); } })),
          h('button.primary', { onclick: start }, T`Yola çık`), h('button', { onclick: () => go('title') }, T`Geri`))));
    }
    paint();
    return { bare: true, el, back: () => go('title'), destroy: G.keypad.close };
  };
})();
