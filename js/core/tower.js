// Kül Kulesi kuralları: haftanın planı, kat bölümü, yorgunluk, kuleye özel dizilim ve ödül. Savaşın kendisi battle.js'te.
// Kayıtta s.tower = { week, from (hafta başında geçilmiş bölüm), floor (bu hafta geçilen kat), day, rest: { id: kaç kat daha dinlenecek }, tier (kademe), best ve bestTier (rekor), tried (bu hafta 1: savaşıldı, 2: kule bitirildi), fell (yeni haftada kademe indi), teams: { sınır: dizilim }, home: hikâye dizilimi }
// Dinlenme: düşen iki kat, savaşı yaralı bitiren bir kat sahaya çıkamaz; ekip kat geçtikçe süre azalır. Boss katı geçilince ve gün dönünce herkes iyileşir.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, B = G.battle, T0 = D.tower;
  const dayOf = (t) => { const d = new Date(t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }, weekOf = (day) => Math.floor((day + 3) / 7); // hafta pazartesi başlar
  const open = () => S.get().cleared >= T0.from;

  // Kademe: zirveye çıkan aynı hafta bir üstte sürer. Hafta biterken yeterince çıkamamış olan bir iner; hiç denemeyen yerinde kalır
  const ascend = (t) => Object.assign(t, { tier: t.tier + 1, floor: 0, rest: {}, tried: 2 });
  function settle(t) { const R = T0.tier; t.fell = t.tier > 0 && t.tried === 1 && t.floor < R.keep; if (t.fell) t.tier--; else if (!t.tier && t.floor >= R.leave) t.tier = 1; }
  const rampOf = (f, tier = 1) => { const [a, b] = tier ? T0.ramp : T0.easy; return (a + (b - a) * ((f - 1) / (T0.floors - 1))) * T0.tier.step ** Math.max(0, tier - 1); }, bonus = (tier = 1) => 1 + Math.min(T0.tier.most, T0.tier.bonus * Math.max(0, tier - 1));
  const shards = (t) => Math.round(T0.shards(D.stages[t.from - 1].biome) * bonus(t.tier)); // ödüldeki bir parça payı

  // Haftası gelince kule sıfırlanır, gün dönünce herkes dinlenmiştir. Saat geri alınırsa eldeki sürer: ileri geri oynatmak yeni ödül vermez
  function now(at = Date.now()) {
    if (!open()) return null; const s = S.get(), day = dayOf(at), week = weekOf(day), t = (s.tower = s.tower || { week: -1, tier: 1, best: 0, bestTier: 0, teams: {} });
    if (t.week < week) { settle(t); Object.assign(t, { week, from: s.cleared, floor: 0, day, rest: {}, tried: 0 }); } if (t.floor >= T0.floors) ascend(t); if (t.day < day) { t.day = day; t.rest = {}; }
    return t;
  }

  // Haftanın kuralları ve özel düşmanları herkeste aynıdır. Yanlarındaki sıradan düşmanlar oyuncunun ulaştığı bölgelerden gelir ki ilerideki düşmanlar önceden görünmesin
  const shuffle = (list, rand) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wingOf = (f) => Math.min(D.towerWings.length, Math.ceil(f / T0.room)) - 1, isBoss = (f) => f % T0.room === 0, plans = new Map();
  function plan(week, tier = 1) {
    const key = week + '-' + tier; if (plans.has(key)) return plans.get(key); const rand = B.rng(week * 7919 + 17 + tier * 104729), rules = [], foes = [];
    for (let f = 0; f < T0.floors; f += 10) { const deck = shuffle(D.towerRules, rand), top = deck.filter((r) => r.boss).slice(0, 2), rest = deck.filter((r) => !top.includes(r)); rules.push(...rest.slice(0, 4), top[0], ...rest.slice(4, 8), top[1]); }
    for (const w of D.towerWings) { const [a, b, c, d] = shuffle(w.foes, rand); foes.push([a, b], [c, d], shuffle([a, c, d], rand), shuffle([a, b, c, d], rand).slice(0, 3), shuffle([a, b, c, d], rand).slice(0, 2)); } // ilk iki katta dördü de tanıtılır
    const rooms = Array.from({ length: T0.floors / T0.room }, () => rand()), v = { rules, foes, rooms }; plans.set(key, v); return v;
  }
  // special: katın özel düşmanları. Yakıncılar öne, menzilliler arkaya dizilir
  function enemiesOf(rule, home, special, f, rand) {
    const [first, step, top] = T0.helpers, out = [], used = new Set(), large = [], one = (l) => l[Math.floor(rand() * l.length)];
    const add = (id, row) => { for (let k = 0; k < 60; k++) { const depth = k < 12 ? row : (row + 1 + (k > 36)) % 3, lane = Math.floor(rand() * 4), key = depth + '-' + lane; if (used.has(key) || (D.enemies[id].note && k < 48 && large.some((c) => Math.abs(c[0] - depth) + Math.abs(c[1] - lane) < 2 + (c[0] === depth)))) continue; used.add(key); if (D.enemies[id].note) large.push([depth, lane]); out.push([id, depth, lane]); return; } }; // özel düşmanlar iridir: yan yana dizilmezler
    if (rule.count === 0 && !isBoss(f)) return [[special[0], 0, 1 + Math.floor(rand() * 2)]];
    if (isBoss(f)) { out.push([D.towerWings[wingOf(f)].boss, 0, 1 + Math.floor(rand() * 2)]); used.add('0-' + out[0][2]); large.push([0, out[0][2]]); }
    for (const id of special) add(id, D.enemies[id].style === 'melee' ? 0 : 1 + Math.floor(rand() * 2)); if (isBoss(f)) return out;
    const n = Math.round(Math.min(top, first + (f - 1) * step) * (rule.count || 1)); for (let i = 0; i < n; i++) if (i % 2) add(one(home.back), 1 + (i % 4 > 2)); else add(one(home.front), i % 4 ? 1 : 0); return out;
  }
  // Zarları sırayla 0..n-1 arasından seçer; seçenek bitmedikçe aynısı yeniden gelmez
  function draw(dice, n) { let left = []; return dice.map((v) => { if (!left.length) left = Array.from({ length: n }, (_, i) => i); return left.splice(Math.floor(v * left.length), 1)[0]; }); }
  // Kat, hikâye bölümü gibi davranır: dizilim ve savaş ekranları onu bölüm sanır. biome: sıradan düşmanların bölgesi, special: özel düşmanlar
  function build(f, rule, from, biome, special, seed, tier = 1) {
    const base = D.stages[from - 1], home = D.biomes[biome], P = D.towerPar, wing = wingOf(f), w = D.towerWings[wing], boss = isBoss(f), k = rampOf(f, tier);
    return { tower: f, name: rule.name, rule, wing, theme: w.theme, music: w.music, biome, special, level: base.level, hard: P.base[base.biome] * k * (boss ? P.boss[wing] : P.foes[wing]) * rule.hard, kind: boss ? 'boss' : 'normal', power: Math.round(base.power * k ** 0.8),
      enemies: enemiesOf(rule, home, special, f, B.rng(seed)), gold: Math.max(1, Math.round(base.base.gold * T0.share * bonus(tier))), xp: Math.max(1, Math.round(base.base.xp * T0.share)), chest: T0.chests[f] || null };
  }
  function stage(f, t = now()) {
    const p = plan(t.week, t.tier), won = Math.floor(t.from / D.perBiome), biome = draw(p.rooms, Math.min(D.biomes.length, won + 1))[wingOf(f)];
    return build(f, p.rules[f - 1], t.from, biome, p.foes[f - 1], t.week * 131 + f * 7 + 3 + (t.tier ?? 1) * 977, t.tier);
  }
  // Ekranların bölüm anahtarı: hikâyede sıra numarası, kulede 'kule'
  const stageAt = (index) => (index === 'kule' ? stage(Math.min(T0.floors, now().floor + 1)) : D.stages[index]);

  const rest = (id, t = now()) => t.rest[id] || 0, fresh = () => S.get().order.filter((id) => !rest(id)); // rest: kaç kat daha dinlenecek

  // --- Kuleye özel dizilim: hikâye ekibi kuleye girince saklanır, çıkınca yerine döner ---
  function seat(team) { // sahaya yeni gelenler ekibin seviyesine çıkar ve kendilerine yarayan boştaki eşyaları takar
    const s = S.get(), old = s.team, next = {};
    for (const id in team) if (s.chars[id]) { if (!old[id]) G.bench.enter(s.chars[id], s); next[id] = { ...team[id] }; } s.team = next;
    for (const id in s.team) if (!old[id]) S.equipBest(id);
  }
  const limitOf = (st) => Math.min(D.board.maxTeam, st.rule.team || D.board.maxTeam);
  function enter() {
    const s = S.get(), t = now(); if (t.home) return; const max = limitOf(stageAt('kule')); t.home = s.team; t.cap = max;
    const strong = (id) => S.power(s.chars[id]), can = new Set(fresh()), from = (t.teams = t.teams || {})[max] || t.teams[D.board.maxTeam] || t.home;
    const keep = Object.keys(from).filter((id) => can.has(id)).sort((a, b) => strong(b) - strong(a)).slice(0, max); if (!keep.length && can.size) keep.push([...can].sort((a, b) => strong(b) - strong(a))[0]);
    seat(Object.fromEntries(keep.map((id) => [id, from[id] || { depth: D.classes[s.chars[id].cls].prefRow, lane: 1 }]))); S.save();
  }
  // Dinlenenin yeri, başkası oturmadıysa saklanır: iyileşince kendi yerine döner
  function remember() {
    const s = S.get(), t = s.tower; if (!t.cap || !Object.keys(s.team).length) return; const old = (t.teams = t.teams || {})[t.cap] || {}, next = { ...s.team };
    for (const id in old) if (!next[id] && rest(id, t) && !Object.values(next).some((p) => p.depth === old[id].depth && p.lane === old[id].lane)) next[id] = old[id]; t.teams[t.cap] = next;
  }
  function leave() { const s = S.get(), t = s.tower; if (!t || !t.home) return; remember(); const home = t.home; delete t.home; delete t.cap; if (Object.keys(home).some((id) => s.chars[id])) seat(home); S.save(); }

  // Kat başlarken sahadakiler düşmüş yazılır, savaş bitince gerçeğe göre düzelir: savaşı yarıda kapatmak yenilgidir
  function begin() { const t = now(); t.tried = t.tried || 1; t.fell = false; remember(); for (const id in S.get().team) t.rest[id] = T0.rest.down; S.save(); }
  // units: savaş sonunda sahadakiler [{ id, part: kalan canın payı }]. Yenilgide hepsi düşmüş sayılır
  function heal(t, floor, units) {
    const team = S.get().team, down = [], hurt = []; for (const id in t.rest) if (!team[id] && --t.rest[id] <= 0) delete t.rest[id];
    for (const id in team) { const u = units.find((x) => x.id === id), part = u ? u.part : 1; delete t.rest[id]; if (part <= 0) { t.rest[id] = T0.rest.down; down.push(id); } else if (part < T0.rest.hurtAt) { t.rest[id] = T0.rest.hurt; hurt.push(id); } }
    if (isBoss(floor)) { t.rest = {}; return { down: [], hurt: [], healed: true }; } return { down, hurt, healed: false };
  }
  function finish(win, units = [], rng = Math.random) {
    const s = S.get(), t = s.tower, st = stageAt('kule'), res = { win, floor: st.tower, gold: 0, xp: 0, items: [], shards: [], levels: [], down: [], hurt: [], healed: false, top: false }; delete t.cap; // dizilim kat başlarken saklandı (begin): savaşla iyileşen, yerini kaybetmesin
    if (!win) { res.down = Object.keys(s.team); S.save(); return res; }
    Object.assign(res, heal(t, st.tower, units)); t.floor = st.tower; res.top = t.floor === T0.floors; if (t.tier > t.bestTier || (t.tier === t.bestTier && t.floor > t.best)) { t.best = t.floor; t.bestTier = t.tier; }
    res.gold = st.gold; res.xp = st.xp; s.gold += res.gold; const c = st.chest, lv = st.level;
    if (c && c.item) { const keys = Object.keys(D.items); res.items.push(S.addItem(keys[Math.floor(rng() * keys.length)], c.item, lv)); }
    if (c && c.shards) for (let k = 0; k < c.shards; k++) S.giveShards(shards(t), rng, res); if (res.top) ascend(t); res.tier = t.tier;
    G.bench.lift(s); for (const id of Object.keys(s.team)) { const ch = s.chars[id]; if (S.addXp(ch, S.xpFor(ch, res.xp, lv))) res.levels.push(id); }
    G.quests.bump('win'); S.save(); return res;
  }
  // Ekran değişirken: kule dizilimi yalnız kulenin hazırlık ve savaş ekranında, bir de oradan açılan ekip sayfasında sahada durur
  const follow = (name, arg) => { if (!(((name === 'prep' || name === 'fight') && arg === 'kule') || (name === 'roster' && arg && arg.back === 'kule'))) leave(); };
  // Savaşa çıkmaya engel: yorgun biri ya da kuralın kişi sınırı. Yoksa null
  function block() { const s = S.get(), ids = Object.keys(s.team), max = limitOf(stageAt('kule')), tired = ids.find((id) => rest(id)); return tired ? T`${s.chars[tired].name} dinleniyor. Yerine birini al.` : ids.length > max ? T`Bu katta en çok ${max} kişi. Birini yedeğe al.` : null; }
  // Ekran için: kaç gün kaldı, kaçıncı kat, rekor
  function view(at) { const t = now(at); if (!t) return null; return { floor: t.floor, tier: t.tier, fell: !!t.fell, best: t.best, bestTier: t.bestTier, days: Math.max(1, (t.week + 1) * 7 - 3 - t.day), fresh: fresh().length }; }

  // Açılışta okunan (state.js) ve yedekten gelen (backup.js) kayıt
  function clean(v, chars) {
    const int = (n, max) => (Number.isFinite(n) ? Math.max(0, Math.min(max, Math.floor(n))) : 0), obj = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? o : {}); if (!v || !Number.isFinite(v.week) || !Number.isFinite(v.day)) return null;
    const team = (x) => { const out = {}, used = new Set(); for (const id in obj(x)) { const p = obj(x[id]), key = p.depth + '-' + p.lane; if (chars[id] && Number.isInteger(p.depth) && Number.isInteger(p.lane) && p.depth >= 0 && p.depth < D.board.sideDepth && p.lane >= 0 && p.lane < D.board.lanes && !used.has(key) && used.size < D.board.sideDepth * D.board.lanes) { used.add(key); out[id] = { depth: p.depth, lane: p.lane }; } } return used.size ? out : null; };
    const out = { week: int(v.week, 1e5), day: int(v.day, 1e6), from: Math.max(T0.from, int(v.from, D.stages.length)), floor: int(v.floor, T0.floors), best: int(v.best, T0.floors), bestTier: int(v.bestTier, 999), tier: Number.isFinite(v.tier) ? int(v.tier, 999) : v.floor > 0 ? 0 : 1, tried: int(v.tried, 2), fell: v.fell === true, rest: {}, teams: {} }; // kademeden önce kurulmuş kule ısınma kademesinde sürer
    for (const id in obj(v.rest)) if (chars[id] && int(v.rest[id], T0.rest.down)) out.rest[id] = int(v.rest[id], T0.rest.down);
    for (const n in obj(v.teams)) if (+n > 0 && +n <= D.board.maxTeam) { const x = team(v.teams[n]); if (x) out.teams[+n] = x; } const home = team(v.home); if (home) { out.home = home; const cap = int(v.cap, D.board.maxTeam); if (cap) out.cap = cap; } return out;
  }
  G.tower = { open, now, plan, build, stage, stageAt, rampOf, shards, wingOf, isBoss, rest, heal, fresh, limitOf, enter, leave, follow, block, begin, finish, view, clean };
})();
