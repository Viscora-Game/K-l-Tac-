// Ödül kutuları: altın, elmas, karakter parçası, eşya, yeni bölge, yeni yol arkadaşı.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h, calm, loop } = G.ui, P = G.sprites;
  const LABEL = { hp: T`Can`, atk: T`Saldırı`, def: T`Savunma`, crit: T`Kritik` };
  const stat = (k, v) => `${LABEL[k]} +${k === 'crit' ? T`%${Math.round(v * 100)}` : G.lang.num(v)}`;
  const tile = (cls, art, title, ...rest) => ({ el: h('li.tile.panel' + cls, null, h('div.art', null, art), h('div.info', null, title, rest)) });

  function gold(n) {
    const total = S.get().gold, num = h('b.big', null, '+0'), sub = h('small', null, ''), t = tile('.gold', P.ui('coin', 40), num, sub);
    t.set = (q) => { num.textContent = '+' + G.lang.num(Math.round(n * q)); sub.textContent = T`Toplam ${G.lang.num(Math.round(total - n * (1 - q)))}`; };
    return t;
  }
  // Parça kimin, sonraki yıldıza ne kadar kaldı
  function shards({ id, n }) {
    const c = S.get().chars[id], max = c.stars >= D.progress.maxStars, need = max ? 0 : D.progress.starCost(c.stars).shards, fill = h('i'), sub = h('small');
    const t = tile('.shard', P.portrait(S.lookOf(c), 48), h('b', null, T`${c.name} parçası +${n}`), !max && h('span.bar', null, fill), sub);
    t.set = (q) => { const have = Math.round(c.shards - n * (1 - q)); fill.style.width = Math.min(100, (have / need) * 100) + '%'; sub.textContent = max ? T`Yıldızı dolu` : have >= need ? T`Yıldız yükseltilebilir` : T`Yıldız için ${have}/${need}`; t.el.classList.toggle('ready', !max && have >= need); };
    return t;
  }
  function item(it) {
    const b = D.items[it.base], r = D.rarities[it.rarity], st = S.itemStats(it), t = tile('.item.' + it.rarity, P.icon(it, 48), h('b', { style: { color: r.color } }, b.name), h('small', null, T`${r.name}, sv ${it.lvl || 1}`), h('small', null, Object.keys(st).map((k) => stat(k, st[k])).join(', ')));
    return t;
  }
  const biome = (i) => tile('.extra-tile', P.ui('map', 40), h('b', null, T`Yeni bölge açıldı`), h('small', null, D.biomes[i].name));
  const recruit = (id) => { const d = D.recruits[id]; return tile('.extra-tile', P.portrait(G.state.lookOf({ ...d, id }), 48), h('b', null, T`${d.name} ekibe katılıyor`), h('small', null, `${D.races[d.race].name} ${D.classes[d.cls].name}`)); };

  const gems = (n) => tile('.gem', P.ui('gem', 40), h('b.big', null, '+' + n), h('small', null, T`${n} elmas`.replace(/^\S+ /, '')));
  const auto = () => tile('.extra-tile', P.ui('power', 40), h('b', null, T`Oto açıldı`), h('small', null, T`Büyük yetenekleri otomatiğe alabilirsin`));

  G.lootTiles = (res) => [res.gold > 0 && gold(res.gold), res.gems > 0 && gems(res.gems), ...res.shards.map(shards), ...res.items.map(item), res.autoOpened && auto(), res.recruit && recruit(res.recruit), res.biome != null && biome(res.biome)].filter(Boolean);
  // Kutuları kendiliğinden sırayla açan liste (sandık açma). start() çağrılana dek kapalı durur
  G.lootReveal = function (res) {
    const tiles = G.lootTiles(res); let t = calm() ? 99 : 0, stop = null; tiles.forEach((x) => { if (x.set) x.set(0); });
    const start = () => { stop = stop || loop((dt) => { t += dt; tiles.forEach((x, i) => { const at = t - i * 0.3; if (at >= 0 && !x.on) { x.on = true; x.el.classList.add('on'); G.sfx(x.el.matches('.gold') ? 'coin' : x.el.matches('.fine, .epic, .legend, .gem') ? 'rare' : 'loot'); } if (x.set) x.set(Math.max(0, Math.min(1, at / 0.7))); }); if (t > tiles.length * 0.3 + 1) stop(); }); };
    return { el: h('ul.loot', { 'aria-label': T`Ödüller` }, tiles.map((x) => x.el)), start, stop: () => { if (stop) stop(); } };
  };
})();
