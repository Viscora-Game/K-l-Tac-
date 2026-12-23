// Kamp sandığı penceresi: "sen yokken" birikenler ve toplama. Dalga ekranının üstünde açılır.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui, num = G.lang.num;

  G.campBox = function (onClose) {
    const box = h('div.camp-box.panel', { role: 'dialog', 'aria-label': T`Kamp sandığı` }), row = (icon, name, value) => h('li', null, G.sprites.ui(icon, 24), h('span', null, name), h('b', null, value)); let timer = 0, chest = null, watching = false, gone = false; // watching: reklam sürüyor
    const close = h('button', { 'data-k': 'leave', onclick: onClose }, T`Kapat`);
    function waiting() {
      const p = G.idle.peek(), up = G.depot.next(), extra = [p.items && T`${p.items} eşya`, p.shards && T`${p.shards} parça`].filter(Boolean).join(', ');
      const offer = p.hours >= D.ads.campHours && p.gold > 0 && G.ads.ready() && h('button', { 'data-k': 'double', onclick: watch }, G.ads.free() ? T`Altını x${D.ads.campGold} topla` : T`Reklam izle, altın x${D.ads.campGold}`);
      G.ui.fill(box, h('h2', null, T`Kamp sandığı`), h('div.depot-line', null, h('p.dim', null, p.full ? T`Sandık doldu.` : T`${G.campTime(p.hours)} birikti. Sandık ${p.cap} saatte dolar.`), up && up.open && h('button', { 'data-k': 'to-depot', onclick: () => G.app.go('shop', { tab: 'depot' }) }, T`Depoyu büyüt`)),
        h('span.bar.big-bar', { role: 'img', 'aria-label': T`Sandık yüzde ${Math.round(p.fill * 100)} dolu` }, h('i', { style: { width: p.fill * 100 + '%' } })),
        h('ul.camp-list', null, row('coin', T`Altın, saatte ${num(p.goldRate)}`, num(p.gold)), row('xp', T`Tecrübe, saatte ${num(p.xpRate)}`, num(p.xp)), row('chest', T`Her ${D.idle.itemHours} saatte bir eşya`, extra || T`Henüz yok`)),
        h('p.guards', null, p.guards ? T`${p.guards} yedek nöbette, kazanç +%${Math.round((p.boost - 1) * 100)}` : T`Yedekte bekleyen her yoldaş kazancı %10 artırır.`),
        h('div.row', null, h('button.primary', { 'data-k': 'collect', disabled: !p.ready || watching, onclick: () => take(1) }, p.ready ? T`Topla` : T`Birikiyor`), offer, close));
    }
    // İzlenen reklamın ödülü, pencere bu arada kapandıysa da verilir
    async function watch() {
      watching = true; waiting(); const won = await G.ads.reward(); watching = false;
      if (gone) { if (won) G.idle.collect(Date.now(), Math.random, D.ads.campGold); } else if (won) take(D.ads.campGold); else waiting();
    }
    function take(times) {
      const res = G.idle.collect(Date.now(), Math.random, times), s = S.get(); if (!res) return; clearInterval(timer); const ups = res.chars.filter((c) => c.to > c.from), extra = [h('p.camp-xp', null, T`Sahadaki ekip tecrübe kazandı`),
        ups.length ? h('ul.ups', { 'aria-label': T`Seviye atlayanlar` }, ups.map((c) => h('li', { title: s.chars[c.id].name }, G.sprites.portrait(S.lookOf(s.chars[c.id]), 48), h('b', null, T`Sv ${c.to}`), h('small', null, `+${c.to - c.from}`)))) : null];
      chest = G.chestOpen({ art: 'camp', name: T`Kamp sandığı`, title: T`Sandık boşaltıldı`, res, extra, onClose }); G.ui.fill(box, chest.el); chest.focus();
    }
    waiting(); timer = setInterval(waiting, 10000);
    return { el: box, back: () => (chest ? chest.back() : onClose()), stop() { gone = true; clearInterval(timer); if (chest) chest.stop(); } };
  };
})();
