// Harita ekranı. arg.won: az önce ilk kez geçilen bölüm (çarpı ve yürüyüş animasyonu), arg.focus: seçili gelecek bölüm.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui, { screens, go } = G.app;

  G.app.enterStage = (i) => {
    const id = D.stages[i].intro;
    if (id && S.firstView(id)) go('scene', { id, next: () => go('prep', i) }); else go('prep', i);
  };

  screens.map = (arg) => {
    const cleared = S.get().cleared, won = arg && arg.won != null ? arg.won : null, last = D.stages.length - 1;
    const foot = h('div.map-foot'), title = h('div.region'), chest = G.campChest(() => go('endless')), start = won != null ? won : arg && arg.focus != null ? arg.focus : Math.min(cleared, last);
    const world = G.mapWorld({ cleared: won != null ? won : cleared, onPick: pick, onBiome: region });
    function pick(i) { world.select(i); foot.replaceChildren(G.mapPanel(i, () => G.app.enterStage(i))); }
    function region(bi) {
      const jump = (d, label, sign) => h('button', { 'aria-label': label, disabled: !D.biomes[bi + d], onclick: () => world.showBiome(bi + d) }, sign), open = bi * D.perBiome <= cleared;
      title.replaceChildren(jump(-1, T`Önceki bölge`, '◀'), h('div', { 'aria-live': 'polite' }, h('h2', null, D.biomes[bi].name), h('small', null, open ? T`${Math.min(D.perBiome, cleared - bi * D.perBiome)}/${D.perBiome} bölüm` : T`Henüz keşfedilmedi`)), jump(1, T`Sonraki bölge`, '▶'));
    }
    return {
      hold: won != null, // öğretici zafer animasyonundan sonra başlar
      el: h('section.map', null, h('div.map-view', null, world.el, title, chest.el, G.towerGate(() => go('tower'))), foot), resize: () => { world.fit(); },
      mount() {
        foot.replaceChildren(G.mapPanel(start, () => G.app.enterStage(start))); // alt kart ölçümden önce yerinde olmalı ki harita yüksekliği doğru çıksın
        world.fit(); world.select(start); world.showStage(start); world.start();
        if (won != null) world.celebrate(won).then(() => { if (!foot.isConnected) return; if (won < last) pick(won + 1); G.coach.enter('map'); });
      },
      destroy() { world.stop(); chest.stop(); },
    };
  };
})();
