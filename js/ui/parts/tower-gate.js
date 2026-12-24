// Kül Kulesi'nin küçük yüzleri: haritadaki giriş düğmesi, dinlenen işareti, düşman notları ve kat sonucu penceresi.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui, P = G.sprites;

  G.towerGate = function (onOpen) { const v = G.tower.view(); if (!v) return null; return h('button.tower-gate', { onclick: onOpen, 'aria-label': T`Kül Kulesi, ${v.floor}/${D.tower.floors} kat` }, P.ui('tower', 32), h('span', null, h('small', null, T`Kule`), h('b', null, `${v.floor}/${D.tower.floors}`))); };
  G.tierName = (n) => (n ? T`Kademe ${n}` : T`Isınma`); // 0: ısınma kademesi
  G.towerRest = (id) => { const n = G.tower.rest(id); return n > 0 && h('span.rest', null, T`${n} kat`); };
  // Kattaki özel düşmanlar (boss önce) ve ne yaptıkları
  G.foeKinds = (st) => [...new Set(st.enemies.map((e) => e[0]))].filter((id) => D.enemies[id].note).sort((a, b) => !!D.enemies[b].boss - !!D.enemies[a].boss);
  G.foeNotes = (ids, size = 48) => h('ul.foe-notes', { 'aria-label': T`Düşmanlar` }, ids.map((id) => { const e = D.enemies[id]; return h('li' + (e.boss ? '.boss' : ''), null, P.portrait(e.look, size), h('div', null, h('b', null, e.name), h('span', null, e.note))); }));

  // Savaştan dönünce: kazanılan ödüller, düşenler ve yaralananlar
  G.towerResult = function (res, { onClose, onRetry }) {
    const fresh = G.tower.fresh().length, loot = G.lootReveal(res), names = (ids) => ids.map((id) => S.get().chars[id].name).join(', ');
    const faces = (ids, title, n) => ids.length > 0 && h('div.fallen', null, h('h3', null, title, ' ', h('small', null, T`${n} kat dinlenir`)), h('div', null, ids.map((id) => h('span', { title: S.get().chars[id].name }, P.portrait(S.lookOf(S.get().chars[id]), 48)))));
    const el = h('div.tower-box.panel', { role: 'dialog', 'aria-label': T`Kat sonucu` }, h('h2', null, res.top ? T`Kulenin zirvesindesin!` : res.win ? T`${res.floor}. kat geçildi` : T`${res.floor}. kat geçilemedi`));
    if (res.win) el.append(loot.el, h('p', null, T`Savaşan herkes ${G.lang.num(res.xp)} TP kazandı.`, ' ', res.levels.length ? T`${names(res.levels)} seviye atladı.` : '', ' ', res.top ? (res.tier > 1 ? T`Kademe ${res.tier} açıldı: düşmanlar daha güçlü, ödüller daha iyi.` : T`Kademe ${res.tier} açıldı: düşmanlar daha güçlü.`) : res.healed ? T`Boss düştü, bütün ekip iyileşti.` : ''));
    const lists = [faces(res.down, T`Düşenler`, D.tower.rest.down), faces(res.hurt, T`Yaralananlar`, D.tower.rest.hurt)].filter(Boolean); if (lists.length) el.append(h('div.fallen-row', null, lists));
    if (res.win) el.append(h('div.row', null, h('button.primary', { 'data-esc': true, onclick: onClose }, res.top ? T`Kademe ${res.tier}` : T`Yukarı çık`)));
    else el.append(h('p.dim', null, fresh ? T`Düşmanları ve kuralı oku, kalanlarla yeni bir ekip kur.` : T`Herkes yoruldu. Ekibin yarın yeniden hazır olur.`), h('div.row', null, h('button', { 'data-esc': true, onclick: onClose }, T`Kuleye dön`), fresh > 0 && h('button.primary', { onclick: onRetry }, T`Yeni ekip kur`)));
    return { el, start: () => { if (res.win) loot.start(); }, stop: loot.stop };
  };
})();
