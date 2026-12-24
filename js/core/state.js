// Oyuncu durumu: karakterler, takım, envanter, ilerleme, kayıt. Arayüzden bağımsızdır.
(function () {
  const G = globalThis.G, D = G.data;
  const KEY = 'kul-taci.save.v1';
  let s = null;

  const fresh = () => ({ version: 1, chars: {}, order: [], team: {}, items: [], nextUid: 1, gold: 100, gems: 0, cleared: 0, settings: { speed: 1 } });

  // Kayıt yeri tek noktada: ileride sunucu kaydı eklenirse yalnızca burası değişir.
  // Android uygulamasında kaydın bir kopyası da uygulamanın dosyasında durur: telefon onu yedekler, uygulama yeniden kurulunca kayıt oradan gelir.
  const read = (f) => { try { return JSON.parse(f()); } catch (e) { return null; } }, app = () => (globalThis.KulApp && globalThis.KulApp.sakla ? globalThis.KulApp : null);
  const store = {
    load() { return read(() => localStorage.getItem(KEY)) || (app() ? read(() => app().saklanan()) : null); },
    save(v) { const text = JSON.stringify(v); if (app()) app().sakla(text); try { localStorage.setItem(KEY, text); return true; } catch (e) { return false; } },
    clear() { if (app()) app().sakla(''); try { localStorage.removeItem(KEY); } catch (e) { /* kayıt alanı yok */ } },
  };
  const save = () => { const ok = store.save(s); if (G.state.onSave) G.state.onSave(); return ok; }; // onSave, onReset: bulut kaydı (cloud.js)

  // Yarım kalmış ya da elle bozulmuş kayıt oyunu durdurmasın: karşılığı olmayan eşya ve karakterler ayıklanır
  function tidy(v) {
    v.items = v.items.filter((i) => D.items[i.base] && D.rarities[i.rarity]); const own = new Set(v.items.map((i) => i.uid));
    v.order = v.order.filter((id) => v.chars[id]); for (const id in v.team) if (!v.chars[id]) delete v.team[id];
    for (const c of Object.values(v.chars)) for (const k in c.equip) if (!own.has(c.equip[k])) delete c.equip[k];
    return v;
  }
  function init() {
    const loaded = store.load();
    s = loaded && loaded.version === 1 ? tidy({ ...fresh(), ...loaded }) : fresh();
    if (loaded && loaded.gems == null) s.gems = D.stages.slice(0, s.cleared).reduce((a, st) => a + (D.gems[st.kind] || 0), 0); // elmastan önceki kayıtlar geçtikleri bölümlerin payını alır
    if (s.chars.hero) D.stages.slice(0, s.cleared).forEach((st) => { if (st.recruit) recruit(st.recruit); }); // sonradan eklenen karakterler eski kayda da katılır
    G.bench.lift(s);
    if (G.tower) { const t = G.tower.clean(s.tower, s.chars); if (t) s.tower = t; else delete s.tower; G.tower.leave(); } // eski biçimli kule kaydı oyunu durdurmasın; kulede kapanan oyun hikâye ekibiyle açılır
    if (loaded && app()) store.save(s); // kopya ile asıl kayıt baştan aynı olsun
  }
  // Yedekten gelen (js/core/backup.js'in süzdüğü) kaydı yerine koyar
  function restore(v) { store.save(v); init(); save(); }
  function reset() {
    const { settings, bought, gems } = s; store.clear(); s = fresh(); s.settings = settings;
    if (bought) { s.bought = bought; s.gems = Math.min(gems, bought.reduce((a, b) => a + b.n, 0)); store.save(s); } // parayla alınıp harcanmamış elmas yeni oyuna geçer
    if (G.state.onReset) G.state.onReset();
  }

  // --- Karakterler ---
  const isClassAllowed = (race, cls) => !!D.races[race] && D.races[race].classes.includes(cls);

  function addChar(id, def) {
    if (s.chars[id]) return s.chars[id];
    if (!isClassAllowed(def.race, def.cls)) throw new Error('Bu ırk bu sınıfı seçemez');
    s.chars[id] = { id, name: def.name, race: def.race, cls: def.cls, level: def.level || 1, xp: 0, stars: 1, shards: 0, equip: {} };
    s.order.push(id);
    autoPlace(id, true); G.bench.lift(s);
    return s.chars[id];
  }
  function createHero(name, race, cls) {
    const clean = String(name || '').trim().slice(0, 14) || T`Yolcu`;
    addChar('hero', { name: clean, race, cls });
    recruit('bram');
    save();
  }
  function recruit(id) {
    if (s.chars[id]) return;
    // Sahadakilerin biraz gerisinden başlar: ekip bir anda güçlenmesin, ama yeni gelen de işe yarasın
    const avg = G.bench.preview({ ...D.recruits[id], id, level: 1, stars: D.progress.maxStars }).level;
    const c = addChar(id, { ...D.recruits[id], level: avg }); c.stars = Math.max(c.stars, D.progress.starCap.findIndex((cap) => avg < cap) + 1 || D.progress.maxStars); // seviyesine yeten yıldızla katılır
  }

  function charStats(c) {
    const cls = D.classes[c.cls], mult = D.races[c.race].mult;
    const star = 1 + D.progress.starBonus * (c.stars - 1);
    const out = { crit: cls.crit, interval: cls.interval };
    for (const k of ['hp', 'atk', 'def']) out[k] = (cls.base[k] + cls.grow[k] * (c.level - 1)) * mult[k] * star;
    for (const uid of Object.values(c.equip)) {
      const st = itemStats(getItem(uid));
      for (const k in st) out[k] += st[k];
    }
    for (const k of ['hp', 'atk', 'def']) out[k] = Math.round(out[k]);
    return out;
  }
  const power = (c, edge = 1) => { const t = charStats(c); return Math.round(t.hp * 0.35 + (t.atk * edge * (1 + t.crit) * 3.2) / t.interval + t.def * 2.2); };
  // Irk geçimi takım gücüne işler; theme verilirse karakterlerin o bölgedeki yatkınlığı da
  const teamPower = (theme) => Math.round(Object.keys(s.team).reduce((a, id) => a + power(s.chars[id], theme ? G.bonds.edge(s.chars[id], theme) : 1), 0) * G.bonds.mood().mult);
  const skillsOf = (c) => D.classes[c.cls].skills.map((id) => ({ id, ...D.skills[id], known: c.level >= D.skills[id].unlock }));
  const ultOf = (c) => ({ id: D.classes[c.cls].ult, ...D.ults[D.classes[c.cls].ult], ult: true, unlock: D.ultRules.unlock, known: c.level >= D.ultRules.unlock });
  const learns = (c) => [...skillsOf(c), ultOf(c)].sort((a, b) => a.unlock - b.unlock); // karakterin üç yeteneği, açılma sırasıyla

  // Yıldız sayısı seviyeye tavan koyar. Tavandaki karakter tecrübe almaz: yıldızı yükselt ya da yedekten birini oynat
  const levelCap = (c) => D.progress.starCap[c.stars - 1];
  function addXp(c, amount) {
    const P = D.progress, from = c.level;
    c.xp += amount;
    while (c.level < levelCap(c) && c.xp >= P.xpNeed(c.level)) { c.xp -= P.xpNeed(c.level); c.level++; }
    if (c.level >= levelCap(c)) c.xp = 0;
    return c.level - from;
  }
  // Karakterin seviyesi, savaşın seviyesine göre ne kadar ilerideyse o kadar az tecrübe alır
  function xpFor(c, amount, level) {
    if (c.level >= levelCap(c)) return 0;
    const P = D.progress, over = c.level - level - P.xpGrace[0] - level * P.xpGrace[1], under = level - c.level;
    return Math.round(amount * (over > 0 ? Math.max(P.xpFloor, 1 - over * P.xpSlow) : under > 0 ? Math.min(P.xpTop, 1 + under * P.xpBoost) : 1));
  }
  const trainCost = (c, n = 1) => { let sum = 0; for (let k = 0; k < n; k++) sum += D.progress.trainCost(c.level + k); return sum; };
  function train(id, n = 1) {
    const c = s.chars[id], cost = trainCost(c, n);
    if (c.level + n > levelCap(c) || s.gold < cost) return false;
    s.gold -= cost; c.level += n; G.quests.bump('level', n); if (c.level >= levelCap(c)) c.xp = 0; save(); return true; // birikmiş tecrübe durur; gereken puan seviyeyle arttığı için yeni eşiği aşmaz
  }
  function starUp(id) {
    const c = s.chars[id]; if (c.stars >= D.progress.maxStars) return false;
    const cost = D.progress.starCost(c.stars);
    if (c.shards < cost.shards || s.gold < cost.gold) return false;
    c.shards -= cost.shards; s.gold -= cost.gold; c.stars++; G.bench.lift(s); save(); return true;
  }

  // Bütün yıldızlar için gereken parçadan kaç tane eksik
  function shardRoom(c) { let need = -c.shards; for (let k = c.stars; k < D.progress.maxStars; k++) need += D.progress.starCost(k).shards; return Math.max(0, need); }
  // Parça, hâlâ ihtiyacı olan birine gider: önce sahadakiler, sonra yedekler. Şans, geride kalan yarının içinden seçer. Kimseye gerekmiyorsa altına döner.
  function giveShards(n, rng, res) {
    const want = (ids) => ids.filter((id) => shardRoom(s.chars[id])), team = want(Object.keys(s.team)), list = (team.length ? team : want(s.order)).sort((a, b) => shardRoom(s.chars[b]) - shardRoom(s.chars[a])), id = list[Math.floor(rng() * Math.ceil(list.length / 2))];
    if (id) { s.chars[id].shards += n; res.shards.push({ id, n }); } else { const g = n * D.progress.shardGold; s.gold += g; res.gold += g; }
  }

  // --- Takım dizilimi ---
  const at = (depth, lane) => Object.keys(s.team).find((id) => s.team[id].depth === depth && s.team[id].lane === lane) || null;
  function place(id, depth, lane, fresh) { // fresh: hikâyede yeni katılan, eşyasını oyuncu takar
    if (!s.chars[id] || depth < 0 || depth >= D.board.sideDepth || lane < 0 || lane >= D.board.lanes) return false;
    const other = at(depth, lane), old = s.team[id];
    if (other === id) return true;
    if (!old && !other && Object.keys(s.team).length >= D.board.maxTeam) return false;
    if (other) { if (old) s.team[other] = old; else { delete s.team[other]; G.bench.handOver(s.chars[id], s.chars[other]); } }
    if (!old) G.bench.enter(s.chars[id], s);
    s.team[id] = { depth, lane }; if (!old && !fresh) { G.bench.lift(s); equipBest(id); } // yedekten giren, çantadaki uygun eşyaları da takar
    save(); return true;
  }
  // Yedekteki incoming, sahadaki outgoing'in yerine geçer
  const swap = (incoming, outgoing) => { const t = s.team[outgoing]; return !!t && !s.team[incoming] && place(incoming, t.depth, t.lane); };
  const reserves = () => s.order.filter((id) => !s.team[id]);
  function unplace(id) { delete s.team[id]; save(); }
  function autoPlace(id, fresh) {
    const pref = D.classes[s.chars[id].cls].prefRow;
    for (const depth of [pref, 1, 0, 2]) for (const lane of [1, 2, 0, 3]) if (!at(depth, lane)) return place(id, depth, lane, fresh);
    return false;
  }

  // --- Ekipman ---
  const getItem = (uid) => s.items.find((i) => i.uid === uid);
  function itemStats(item) {
    const m = D.rarities[item.rarity].mult, grow = 1 + D.itemLevelGrowth * ((item.lvl || 1) - 1), out = {}, base = D.items[item.base].stats;
    for (const k in base) out[k] = k === 'crit' ? Math.round(base[k] * m * 100) / 100 : Math.round(base[k] * m * grow * D.itemPower);
    return out;
  }
  function addItem(base, rarity, lvl = 1) { const it = { uid: s.nextUid++, base, rarity, lvl }; s.items.push(it); return it; }
  const wearerOf = (uid) => s.order.map((k) => s.chars[k]).find((c) => Object.values(c.equip).includes(uid)) || null;
  function canEquip(c, item) {
    const b = D.items[item.base], cls = D.classes[c.cls];
    if (b.type && !cls.weapons.includes(b.type)) return { ok: false };
    if (b.weight && D.weights[b.weight].rank > D.weights[cls.maxWeight[b.slot]].rank) return { ok: false };
    return { ok: true };
  }
  function equip(id, uid) {
    const c = s.chars[id], item = getItem(uid);
    if (!c || !item || !canEquip(c, item).ok) return false;
    const slot = D.items[item.base].slot, prev = wearerOf(uid);
    if (prev) delete prev.equip[slot];
    c.equip[slot] = uid; save(); return true;
  }
  // Eşyanın o karaktere kattığı güç, power() ile aynı ölçü: sıralama ve otomatik takma için. Yavaş vuran sınıfta saldırı, hızlı vurandakinden az eder
  function worthFor(c) {
    const t = charStats({ ...c, equip: {} }), hit = 3.2 / t.interval, w = { hp: 0.35, atk: hit * (1 + t.crit), def: 2.2, crit: hit * t.atk };
    return (it) => Object.entries(itemStats(it)).reduce((a, [k, v]) => a + v * w[k], 0);
  }
  // Her yuva için çantadaki (kimsenin takmadığı) en iyi eşya; sahadaki, yedektekinin üstündekini de alabilir; yalnızca takılıdan iyiyse
  function betterItems(id) {
    const c = s.chars[id], worth = worthFor(c), worn = new Set(s.order.filter((k) => !s.team[id] || s.team[k]).flatMap((k) => Object.values(s.chars[k].equip)));
    return Object.keys(D.slots).map((slot) => {
      const now = c.equip[slot] ? worth(getItem(c.equip[slot])) : 0;
      return s.items.filter((i) => D.items[i.base].slot === slot && !worn.has(i.uid) && canEquip(c, i).ok && worth(i) > now + 0.01).sort((a, b) => worth(b) - worth(a))[0];
    }).filter(Boolean);
  }
  function equipBest(id) { const list = betterItems(id); list.forEach((i) => equip(id, i.uid)); return list.length; }
  function sell(uid) {
    const item = getItem(uid);
    if (!item || wearerOf(uid)) return false;
    s.items.splice(s.items.indexOf(item), 1); s.gold += D.sellPrice(item); save(); return true;
  }
  function unequip(id, slot) { delete s.chars[id].equip[slot]; save(); }

  // Bekleyen iyileştirmeler, ekip ekranındaki sekmelere göre (uyarı noktaları): takılıdan iyi eşya, yükseltilebilir yıldız
  function upgrades(id) {
    const c = s.chars[id], star = D.progress.starCost(c.stars);
    return { gear: betterItems(id).length > 0, growth: c.stars < D.progress.maxStars && c.shards >= star.shards && s.gold >= star.gold };
  }
  const hasUpgrade = (id) => { const u = upgrades(id); return u.gear || u.growth; };

  // --- Ayarlar --- (kayıtta yoksa varsayılan geçerli, eski kayıtlar bozulmaz)
  const DEFAULTS = { speed: 1, shake: true, numbers: true, particles: true, autoUlt: false, music: 60, sfx: 70 };
  const opt = (k) => s.settings[k] ?? DEFAULTS[k];
  // Büyük yetenekleri otomatik kullanma: kahraman yeterince seviye atlayınca açılır
  const autoOpen = () => !!s.chars.hero && s.cleared >= D.ultRules.autoStage, autoUlt = () => autoOpen() && opt('autoUlt');
  function setOpt(k, v) { s.settings[k] = v; save(); if (G.audio) G.audio.volume(); }

  // --- Aşama sonucu ---
  function finishStage(index, win, rng = Math.random) {
    const st = D.stages[index], first = win && index === s.cleared, R = D.repeatDrop;
    const res = { win, first, gold: 0, gems: 0, xp: Math.round(st.xp * (win ? 1 : 0.3)), items: [], shards: [], chars: [], outro: null, recruit: null, biome: null };
    const team = Object.keys(s.team), wasOpen = autoOpen(), help = G.setback.note(s, index, win); res.hint = !!help.hint; if (help.double) { res.double = true; res.xp *= D.setback.xp; }
    if (win) {
      G.quests.bump('win'); if (D.gems[st.kind]) G.quests.bump('big');
      res.gold = Math.round(st.gold * (first ? 1 : R.goldMult)); s.gold += res.gold;
      if (first) {
        if (st.first.item) res.items.push(addItem(...st.first.item, st.level));
        if (st.first.shards) giveShards(st.first.shards, rng, res);
        res.gems = D.gems[st.kind] || 0; s.gems += res.gems;
      } else {
        if (rng() < R.itemChance) { const keys = Object.keys(D.items); res.items.push(addItem(keys[Math.floor(rng() * keys.length)], rng() < 0.25 ? 'fine' : 'common', st.level)); }
        if (rng() < R.shardChance) giveShards(R.shards(st.biome), rng, res);
      }
    }
    G.bench.lift(s);
    // Sonuç ekranı tecrübe çubuğunu eskisinden yenisine doldursun diye iki durum da döner
    for (const id of team) {
      const c = s.chars[id], from = { level: c.level, xp: c.xp, ...charStats(c) };
      const xp = xpFor(c, res.xp, st.level); addXp(c, xp); res.chars.push({ id, xp, from, to: { level: c.level, xp: c.xp, ...charStats(c) } });
    }
    if (first) {
      s.cleared = index + 1; res.autoOpened = !wasOpen && autoOpen();
      if (s.cleared % D.perBiome === 0 && s.cleared < D.stages.length) res.biome = s.cleared / D.perBiome; // yeni açılan bölge
      const fresh = st.recruit && !s.chars[st.recruit];
      if (st.outro && (fresh || !st.recruit)) res.outro = st.outro;
      if (fresh) { recruit(st.recruit); res.recruit = st.recruit; }
    }
    save();
    return res;
  }

  const lookOf = (c) => ({ race: c.race, cls: c.cls, alt: c.id === 'hero', id: c.id }); // id: kişisel görünüm (js/art/persons.js), alt: oyuncunun renkleri
  // Aşama girişleri yalnızca bir kez gösterilir
  function firstView(id) { s.seen = s.seen || []; if (s.seen.includes(id)) return false; s.seen.push(id); save(); return true; }

  G.state = {
    lookOf, firstView,
    init, reset, restore, save, get: () => s, hasGame: () => !!(s && s.chars.hero),
    isClassAllowed, createHero, recruit, charStats, power, teamPower, skillsOf, ultOf, learns, train, starUp,
    at, place, unplace, autoPlace, swap, reserves, trainCost, levelCap, worthFor, betterItems, equipBest, getItem, addItem, itemStats, wearerOf, canEquip, equip, unequip, sell, addXp, finishStage, giveShards, shardRoom, upgrades, hasUpgrade, opt, setOpt, xpFor, autoOpen, autoUlt,
  };
})();
