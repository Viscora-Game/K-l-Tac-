// Kule düşmanlarının yetenek türleri: battle.js tanımadığı türü buraya sorar. Ekibin dizilişini, öfkesini ve savunmasını bozarlar.
// hook: en arkadakini yanına çeker. drain: en dolu öfkeyi yutar. ward: takımına kalkan. foul: yavaşlatır. gnaw: savunmayı düşürür. mirror: hasarı geri yollar
// toll: herkesi sersemletir. finish: yaralıya dalar. gust: hattı geri savurur. sap: vurduğu kadar iyileşir. trait: blast (yenilince patlar), rise (bir kez kalkar)
(function () {
  const G = globalThis.G, D = G.data, THORN = '#d8e8ff';
  const most = (list, f) => list.reduce((a, u) => (f(u) > f(a) ? u : a)), R = () => G.battle.rules;
  const stun = (b, f, t) => { if (t && !f.dead && !f.noStun) { f.stun = Math.max(f.stun, t); R().emit(b, 'stun', { id: f.id }); } };

  // Yeteneği kullanır; koşul uygun değilse false döner ve bekler
  function cast(b, u, k, target) {
    const r = R(), foes = r.foes(b, u); if (!foes.length || !target) return false;
    const inRange = r.dist(u, target) <= u.range, atk = r.atkOf(u) * (k.mult || 0);
    const say = (t) => { r.emit(b, 'skill', { id: u.id, skill: k.id, name: k.name, kind: k.kind, target: t ? t.id : null }); r.say(b, `${u.name}: ${k.name}`, u.side); };
    const swing = (t, ranged = u.style === 'ranged') => r.emit(b, 'attack', { id: u.id, target: t.id, ranged, skill: k.id });
    switch (k.kind) {
      case 'hook': {
        const t = most(foes, (f) => r.dist(u, f) + f.depth * 0.1 + (f.style === 'ranged' ? 0.5 : 0)); if (r.dist(u, t) < 2) return false;
        const c = r.freeNear(b, u); if (!c) return false; say(t); swing(t, true); t.x = c.x; t.lane = c.lane; t.moveLeft = 0.8; r.hurt(b, u, t, atk); stun(b, t, k.stun); return true;
      }
      case 'drain': {
        const t = most(foes, (f) => (f.ult ? f.energy : -1)); if (!t.ult || t.energy < k.drain) return false;
        say(t); swing(t, true); t.energy -= k.drain; t.order = false; t.full = 0; r.hurt(b, u, t, atk); return true;
      }
      case 'ward': say(); for (const m of r.mates(b, u)) { m.shield = Math.max(m.shield, Math.round(m.maxHp * k.shield)); r.emit(b, 'shield', { id: m.id, shield: m.shield }); } return true;
      case 'foul': if (!inRange) return false; say(target); swing(target); for (const f of foes) if (r.dist(f, target) <= k.splash) { r.hurt(b, u, f, atk); if (!f.dead) f.buffs.push({ stat: 'pace', mult: k.slow, left: k.dur }); } return true;
      case 'gnaw': if (!inRange) return false; say(target); swing(target); r.hurt(b, u, target, atk); target.bare = Math.max(0.35, (target.bare || 1) * k.cut); return true;
      case 'mirror': say(); u.mirror = { share: k.share, till: b.time + k.dur }; return true;
      case 'toll': say(); for (const f of foes) { r.hurt(b, u, f, atk); stun(b, f, k.stun); } return true;
      case 'finish': {
        const t = most(foes, (f) => -f.hp / f.maxHp), lack = 1 - t.hp / t.maxHp; if (lack < 0.3) return false;
        if (r.dist(u, t) > u.range) { const c = r.freeNear(b, t); if (!c) return false; u.x = c.x; u.lane = c.lane; } u.targetId = t.id; say(t); swing(t, false); r.hurt(b, u, t, atk * (1 + lack * k.bonus)); return true;
      }
      case 'gust': {
        if (!inRange) return false; say(target); swing(target, true); const back = target.side === 'ally' ? -1 : 1, list = foes.filter((f) => f.lane === target.lane).sort((p, q) => (p.x - q.x) * back * -1); // en arkadaki önce kayar ki öndekine yer açılsın
        for (const f of list) { r.hurt(b, u, f, atk); if (f.dead || f.noStun) continue; for (let i = 0; i < k.push; i++) { const x = f.x + back; if (x < 0 || x >= D.board.cols || b.units.some((o) => !o.dead && o.x === x && o.lane === f.lane)) break; f.x = x; } f.moveLeft = 0.6; stun(b, f, k.stun); } return true;
      }
      case 'sap': { if (!inRange) return false; say(target); swing(target); const was = u.dealt; r.hurt(b, u, target, atk); r.mend(b, u, u, (u.dealt - was) * k.share); return true; }
    }
    return false;
  }

  // Aynası parlayan düşmana vuran kendi hasarının payını yer; bu pay kimseyi öldürmez
  function struck(b, src, t, n) {
    if (!t.mirror || b.time > t.mirror.till || src.dead || src === t) return; const m = Math.round(n * t.mirror.share), soak = Math.min(src.shield, m), loss = Math.min(src.hp - 1, m - soak); if (soak + loss <= 0) return;
    src.shield -= soak; src.hp -= loss; R().emit(b, 'hit', { id: src.id, src: null, n: soak + loss, crit: false, dot: true, color: THORN, hp: src.hp, shield: src.shield });
  }
  // Canı bitti: kalkacaksa true döner
  function rise(b, src, t) {
    const k = t.trait; if (!k || k.kind !== 'rise' || t.risen) return false; t.risen = true; t.hp = Math.round(t.maxHp * k.part); t.dots = []; t.stun = 0;
    R().emit(b, 'rise', { id: t.id, src: src.id, name: k.name, hp: t.hp }); R().say(b, `${t.name} yeniden ayağa kalktı.`, t.side); return true;
  }
  function fell(b, t) {
    const k = t.trait; if (!k || k.kind !== 'blast') return; const r = R(), cells = []; for (let x = t.x - 1; x <= t.x + 1; x++) for (let lane = t.lane - 1; lane <= t.lane + 1; lane++) if (x >= 0 && x < D.board.cols && lane >= 0 && lane < D.board.lanes) cells.push({ x, lane });
    r.emit(b, 'burst', { id: t.id, cells, color: k.color }); for (const f of r.foes(b, t)) if (r.dist(f, t) <= 1) r.hurt(b, t, f, t.atk * k.mult);
  }
  G.foeSkills = { cast, struck, rise, fell };
})();
