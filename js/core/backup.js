// Kayıt yedeği: ilerlemeyi dosyaya yazar, dosyadan okur. Dosya elle değiştirilmiş olabilir: yalnız bilinen alanlar, geçerli değerlerle alınır.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, MARK = 'kul-taci';
  const num = (v, max, min = 0) => (Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : min), int = (v, max, min) => Math.floor(num(v, max, min)), obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {}), BIG = 1e12, has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

  const text = () => JSON.stringify({ game: MARK, save: S.get() });
  function parse(raw) { try { return read(JSON.parse(raw)); } catch (e) { return null; } }
  // Geçerliyse süzülmüş kayıt, değilse null
  function read(v) {
    v = v && v.game === MARK && v.save; if (!v || v.version !== 1 || !obj(v.chars).hero || !Array.isArray(v.items)) return null;
    const out = { version: 1, chars: {}, order: [], team: {}, items: [], gold: int(v.gold, BIG), gems: int(v.gems, BIG), cleared: int(v.cleared, D.stages.length), settings: {} }, uids = new Set();
    for (const i of v.items) if (i && has(D.items, i.base) && has(D.rarities, i.rarity) && Number.isInteger(i.uid) && i.uid > 0 && i.uid < BIG && !uids.has(i.uid)) { uids.add(i.uid); out.items.push({ uid: i.uid, base: i.base, rarity: i.rarity, lvl: int(i.lvl, 1000, 1) }); }
    out.nextUid = Math.max(0, ...uids) + 1;
    const ids = Object.keys(v.chars).filter((id) => id === 'hero' || has(D.recruits, id)), used = new Set();
    for (const id of [...new Set([...(Array.isArray(v.order) ? v.order : []).filter((k) => ids.includes(k)), ...ids])]) {
      const c = obj(v.chars[id]), base = id === 'hero' ? c : D.recruits[id]; if (!S.isClassAllowed(base.race, base.cls)) return null;
      const stars = int(c.stars, D.progress.maxStars, 1), level = int(c.level, D.progress.maxLevel, 1), me = out.chars[id] = { id, name: id === 'hero' ? String(c.name || '').slice(0, 14) || T`Yolcu` : base.name, race: base.race, cls: base.cls, level, xp: num(c.xp, D.progress.xpNeed(level) - 1), stars, shards: int(c.shards, BIG), equip: {} };
      for (const slot in D.slots) { const uid = obj(c.equip)[slot], it = out.items.find((i) => i.uid === uid); if (it && !used.has(uid) && D.items[it.base].slot === slot && S.canEquip(me, it).ok) { used.add(uid); me.equip[slot] = uid; } }
      out.order.push(id);
    }
    const seats = new Set(); for (const id of out.order) { const p = obj(v.team)[id]; if (!p || !Number.isInteger(p.depth) || !Number.isInteger(p.lane) || p.depth < 0 || p.depth >= D.board.sideDepth || p.lane < 0 || p.lane >= D.board.lanes || seats.has(p.depth + ',' + p.lane) || seats.size >= D.board.maxTeam) continue; seats.add(p.depth + ',' + p.lane); out.team[id] = { depth: p.depth, lane: p.lane }; }
    if (!seats.size) out.team.hero = { depth: 0, lane: 1 };
    const o = obj(v.settings); for (const k of ['shake', 'numbers', 'particles', 'autoUlt']) if (typeof o[k] === 'boolean') out.settings[k] = o[k];
    if ([1, 2, 4].includes(o.speed)) out.settings.speed = o.speed; for (const k of ['music', 'sfx']) if (Number.isFinite(o[k])) out.settings[k] = num(o[k], 100);
    if (Array.isArray(v.seen)) out.seen = v.seen.filter((k) => typeof k === 'string').slice(0, 500);
    if (Number.isFinite(v.campAt)) out.campAt = v.campAt; if (v.guideAgain) out.guideAgain = true;
    const w = obj(v.wave); out.wave = { best: int(w.best, 1e5), day: num(w.day, BIG * 10), count: int(w.count, 1e5) }; if (w.at > 0 && Number.isFinite(w.at)) out.wave.at = w.at; out.shopAt = {}; for (const f of D.shop) if (Number.isFinite(obj(v.shopAt)[f.id])) out.shopAt[f.id] = v.shopAt[f.id];
    if (Array.isArray(v.bought)) out.bought = v.bought.map(obj).filter((b) => typeof b.id === 'string' && b.n > 0).slice(-60).map((b) => ({ id: b.id.slice(0, 24), n: int(b.n, 1e4) }));
    const depot = int(v.depot, D.idle.depot.length); if (depot > 1) out.depot = depot;
    const tower = G.tower.clean(v.tower, out.chars); if (tower) out.tower = tower;
    const energy = G.energy.clean(v.energy); if (energy) out.energy = energy;
    const setback = G.setback.clean(v.setback, out.cleared); if (setback) out.setback = setback;
    const quest = G.quests.clean(obj(v.quest)); if (quest) out.quest = quest; const feats = G.feats.clean(obj(v.feats)); if (feats) out.feats = feats;
    out.adGames = int(v.adGames, 1e5); out.adBox = {}; for (const f of D.shop) { const a = obj(obj(v.adBox)[f.id]); if (f.cost.ad && a.n) out.adBox[f.id] = { day: num(a.day, BIG * 1e6), n: int(a.n, f.cost.ad) }; }
    return out;
  }
  function download() {
    const d = new Date(), two = (n) => String(n).padStart(2, '0'), name = `crown-of-ash-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}.json`;
    if (globalThis.KulApp) { KulApp.kaydet(name, text()); return; } // uygulamada yeri telefonun dosya ekranı sorar
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text()], { type: 'application/json' }));
    a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  G.backup = { text, parse, download };
})();
