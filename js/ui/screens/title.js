// Ana menü.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui, { screens, go } = G.app;

  screens.title = () => {
    const s = S.get(), has = S.hasGame(), canvas = h('canvas.scenery', { 'aria-hidden': 'true' }), box = h('div.menu');
    const party = has ? s.order.filter((id) => s.team[id]).slice(0, 5).map((id) => S.lookOf(s.chars[id])) : [{ race: 'human', cls: 'warrior', alt: true }, { race: 'dwarf', cls: 'guardian', id: 'bram' }];
    const camp = G.campfire(canvas, party);
    const L = G.uiArt.logo(D.title), logo = G.sprites.make(L.W, L.H, L.paint);
    logo.className = 'logo px'; logo.setAttribute('role', 'img'); logo.setAttribute('aria-label', D.title);

    const crown = G.sprites.copy(G.crownArt(22).cv, 0, 'crown px'); crown.style.height = ''; crown.style.width = (crown.width / L.W) * 100 + '%'; // logoyla aynı piksel boyu
    crown.setAttribute('aria-hidden', 'true');

    const begin = () => { G.screenLock.enterPlay(); go('cinema', { next: () => go('create') }); };
    const resume = () => { G.screenLock.enterPlay(); G.app.resume(); };
    const confirmNew = () => { box.replaceChildren(h('div.panel.ask', { role: 'alertdialog', 'aria-label': T`Yeni oyun` }, h('b', null, T`Yeni oyuna başlansın mı?`),
      h('p.dim', null, T`${s.chars.hero.name} ve ekibinin ilerlemesi silinecek.`),
      h('div.row', null, h('button.danger', { onclick: () => { S.reset(); begin(); } }, T`Sil ve başla`), h('button', { 'data-esc': true, onclick: () => { menu(); box.querySelector('[data-k=new]').focus(); } }, T`Vazgeç`)))); box.querySelector('[data-esc]').focus(); };
    function menu() {
      const no = Math.min(s.cleared, D.stages.length - 1), list = [];
      if (has) {
        const hero = s.chars.hero;
        list.push(h('button.primary.go-on', { onclick: resume }, G.sprites.portrait(S.lookOf(hero), 72), h('span', null, h('b', null, T`Devam et`), h('small', null, T`Bölüm ${no + 1}, ${D.biomes[D.stages[no].biome].name}`), h('small', null, T`${hero.name}, seviye ${hero.level}`), h('span.bar', { 'aria-hidden': 'true' }, h('i', { style: { width: (s.cleared / D.stages.length) * 100 + '%' } })))));
      }
      else list.push(h('button.primary.big', { onclick: begin }, h('b', null, T`Yeni oyun`)));
      list.push(h('div.pair', null, has && h('button', { 'data-k': 'new', onclick: confirmNew }, T`Yeni oyun`), h('button', { onclick: () => go('settings', { from: 'title' }) }, T`Ayarlar`)));
      box.replaceChildren(...list);
    }
    menu();
    return { bare: true, el: h('section.title', null, canvas, h('div.title-box', null, h('h1', null, crown, logo), box)), mount: camp.start, resize: camp.fit, destroy: camp.stop };
  };
})();
