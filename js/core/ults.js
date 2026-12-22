// Büyük yetenek kuralları: öfke birikimi, oyuncu emri, otomatik kullanım ve boss'un kırılabilen hazırlığı.
// battle.js her birimin sırasında act() çağırır; ortak hasar/şifa işlevleri G.battle.rules üzerinden gelir.
(function () {
  const G = globalThis.G, D = G.data, E = D.ultRules, FULL = 100;
  const ready = (u) => !!u.ult && !u.dead && u.energy >= FULL;
  const gain = (u, n) => { if (u.ult && !u.dead) u.energy = Math.min(FULL, u.energy + n * u.flow); };

  // Oyuncunun emri. Sersemse çözülünce uygulanır.
  function order(b, id) { const u = b.units.find((o) => o.id === id); if (b.over || !u || !ready(u) || u.order) return false; u.order = true; return true; }

  // Otomatik mod: savunma yeteneklerini gerekmeden harcamaz
  function worth(b, u) {
    const R = G.battle.rules, list = R.mates(b, u), k = list.map((m) => m.hp / m.maxHp), avg = k.reduce((x, y) => x + y, 0) / k.length;
    if (D.ults[u.ult].kind === 'dawn') return avg < 0.75 || Math.min(...k) < 0.4;
    if (D.ults[u.ult].kind === 'bastion') return avg < 0.9 || R.foes(b, u).some((f) => f.charge > 0);
    return true;
  }

  function cast(b, u) {
    const R = G.battle.rules, k = D.ults[u.ult], foes = R.foes(b, u), mates = R.mates(b, u); if (!foes.length) return false;
    const near = (t) => foes.filter((f) => R.dist(f, t) <= k.splash), leap = (t) => { if (R.dist(u, t) > 1) { const c = R.freeNear(b, t); if (c) { u.x = c.x; u.lane = c.lane; } } u.targetId = t.id; };
    const crowd = (t) => near(t).length + (t.charge > 0 ? 10 : 0), best = (score) => foes.reduce((a, f) => (score(f) > score(a) ? f : a));
    let target = null, list = [];
    if (k.kind === 'whirl') { target = best((f) => crowd(f) * 10 - R.dist(u, f)); leap(target); list = near(target); }
    else if (k.kind === 'comet') { target = best(crowd); list = near(target); }
    else if (k.kind === 'execute') { target = best((f) => (f.charge > 0 ? 1e9 : 0) - f.hp); leap(target); list = [target]; }
    else if (k.kind === 'dive') { const lane = (t) => foes.filter((f) => f.lane === t.lane); target = best((f) => lane(f).length * 10 + (f.charge > 0 ? 100 : 0) - R.dist(u, f)); leap(target); list = lane(target); }
    else if (k.kind === 'rain' || k.kind === 'pack') list = foes;
    u.energy = 0; u.order = false; u.full = 0;
    R.emit(b, 'ult', { id: u.id, ult: u.ult, name: k.name, kind: k.kind, target: target && target.id, targets: (k.hits ? list : mates).map((o) => o.id) }); R.say(b, `${u.name}: ${k.name}`, u.side);

    for (const f of list) {
      const charging = f.charge > 0; R.hurt(b, u, f, R.atkOf(u) * k.mult); if (f.dead) continue;
      if (charging) { f.charge = 0; f.stun = E.breakStun; f.wrath.left = E.wrath.every; R.emit(b, 'break', { id: f.id, src: u.id }); R.say(b, `${f.wrath.name} bozuldu!`, u.side); }
      else if (k.stun && !f.noStun) { f.stun = Math.max(f.stun, k.stun); R.emit(b, 'stun', { id: f.id }); }
    }
    if (k.refund && target.dead) u.energy = k.refund;
    if (k.kind === 'bastion') { const n = Math.round(u.maxHp * k.shield); u.taunt = k.dur; for (const m of mates) { m.shield = Math.max(m.shield, n); R.emit(b, 'shield', { id: m.id, shield: m.shield }); } }
    if (k.kind === 'encore') for (const m of mates) { m.buffs.push({ stat: 'atk', mult: k.buff, left: k.dur }); if (m.ult !== u.ult) gain(m, k.energy); } // iki ozan birbirini sonsuza dek doldurmasın
    if (k.kind === 'pack') for (const m of mates) R.mend(b, u, m, R.atkOf(u) * k.heal);
    if (k.kind === 'dawn') for (const m of mates) { m.dots = []; m.stun = 0; R.mend(b, u, m, R.atkOf(u) * k.mult); }
    return true;
  }

  // Boss hazırlanır (bu sırada savunmasızdır), süre dolunca bütün rakiplerine vurur
  function wrath(b, u, dt) {
    const R = G.battle.rules, w = u.wrath;
    if (u.charge > 0) {
      u.charge = Math.max(0, u.charge - dt); if (u.charge > 0) return true;
      w.left = E.wrath.every; const list = R.foes(b, u); R.emit(b, 'wrath', { id: u.id, name: w.name, targets: list.map((f) => f.id) }); R.say(b, `${u.name}: ${w.name}`, u.side);
      list.forEach((f) => R.hurt(b, u, f, R.atkOf(u) * E.wrath.mult)); return true;
    }
    w.left -= dt * u.flow; if (w.left > 0 || b.zone) return false; // işaretli alan patlamadan hazırlığa başlamaz
    u.charge = E.wrath.time; R.emit(b, 'charge', { id: u.id, name: w.name, time: E.wrath.time }); return true;
  }

  // Birimin sırası: büyük bir hamle yaptıysa true döner ve o adımda başka şey yapmaz
  function act(b, u, dt) {
    if (u.wrath) return wrath(b, u, dt);
    if (!u.ult) return false;
    gain(u, E.perSec * dt); if (!ready(u)) return false;
    u.full += dt;
    if (!u.order && !(b.auto && u.full >= E.autoDelay && worth(b, u))) return false;
    return cast(b, u);
  }
  // Ekranın dolum göstergesi ve hedef uyarısı için: hazırlanan boss
  const charging = (b) => b.units.find((u) => !u.dead && u.charge > 0) || null;
  G.ults = { ready, gain, order, act, charging, onHurt: (t, n) => gain(t, (n / t.maxHp) * E.perHurt), onHit: (u) => gain(u, E.perHit) };
})();
