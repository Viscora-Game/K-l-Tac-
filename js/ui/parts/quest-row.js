// Görev satırı: simge, ad, ilerleme çubuğu, ödül ve tek düğme (Git, Al ya da Alındı).
(function () {
  const G = globalThis.G, { h } = G.ui, P = G.sprites, { num } = G.lang;
  // x: { have, need, done, got, gain }. onGo yoksa bitmemiş satırda düğme çıkmaz
  G.questRow = function (x, { id, icon, name, note, onGo, onClaim }) {
    const end = x.got ? h('span.took', null, T`Alındı`) : x.done ? h('button.primary', { 'data-k': 'q-' + id, 'data-sfx': 'coin', 'aria-label': `${name}: ${T`Al`}`, onclick: onClaim }, T`Al`) : onGo ? h('button', { 'data-k': 'q-' + id, 'aria-label': `${name}: ${T`Git`}`, onclick: onGo }, T`Git`) : h('span');
    return h('li.quest.panel' + (x.got ? '.got' : x.done ? '.done' : ''), null, P.ui(icon, 40),
      h('span.what', null, h('b', null, name), h('small.dim', null, note), h('span.step', null, h('i.bar', { 'aria-hidden': 'true' }, h('i', { style: { width: (x.have / x.need) * 100 + '%' } })), h('small', null, `${x.have}/${x.need}`))),
      h('span.gains', null, h('span.gem-gain', null, P.ui('gem', 24), '+' + x.gain.gems), x.gain.gold > 0 && h('span.gem-gain', null, P.ui('coin', 24), '+' + num(x.gain.gold))), end);
  };
})();
