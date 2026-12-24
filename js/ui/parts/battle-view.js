// Savaşın görüntüsü: simülasyondaki birimleri akıcı hareket, poz, can çubuğu ve düşme animasyonuyla çizer.
// Görünen can burada ayrı tutulur; vuruş ekranda ulaştığında battle-events.js günceller.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, F = G.field, B = G.battle, { calm } = G.ui, FALL = 0.8;

  G.battleView = function (b, theme, canvas) {
    const still = calm(), actors = new Map();
    let L = null, g = null, clock = 0, quake = 0, dim = 0, dust = 0, cheer = false;
    const warm = G.sprites.warmer(b.units.map((u) => u.look)), fx = G.fx.create(() => (L ? L.p : 1));

    // Ölen dostlar sonraki dalgalarda da birim listesinde kalır: yeniden ayağa kalkmış gibi çizilmezler
    function actor(u) {
      let a = actors.get(u.id);
      if (!a) warm.add(u.look), actors.set(u.id, a = { u, ...F.stand(L, L.foot(u.x, u.lane), u.look, L.size * u.big), hp: u.hp, lag: u.hp, shield: 0, face: u.side === 'enemy' ? -1 : 1, aim: null, from: null, pose: null, poseT: 0, poseLen: SWING, hurt: 0, fall: u.dead ? FALL : -1, born: b.time > 0.05 ? 0 : 1, stun: 0 });
      return a;
    }
    function fit(w, h, bar) {
      if (!w || !h) return; const first = !L; L = F.layout(w, h, bar); g = F.canvas(w, h, canvas, L.p);
      for (const u of b.units) { const a = actor(u); if (!first) Object.assign(a, spotOf(u)); }
      if (!first) fx.clear();
    }
    const big = (a) => L.size * a.u.big, spot = (a, name) => G.sprites.point(G.art.anchors(a.u.look)[name], a.x, a.y, big(a), a.face);
    const chest = (a) => spot(a, 'chest'), muzzle = (a) => spot(a, 'muzzle'), half = (a) => G.art.anchors(a.u.look).half * big(a);
    const SWING = 0.34, act = (a, pose, t = SWING) => { a.pose = pose; a.poseT = a.poseLen = t; };
    // Birimin yüzünü bir noktaya çevirir; tam üstünde ya da altındaysa son yönünü korur
    const turn = (a, x) => { if (Math.abs(x - a.x) > L.tw * 0.2) a.face = x < a.x ? -1 : 1; };
    // Birimin ekrandaki yeri. Rakibiyle aynı sütunda dövüşüyorsa kendi tarafına kayar: ikisi yüz yüze durur, vuruş dosta gitmiş gibi görünmez
    function spotOf(u) {
      const p = L.foot(u.x, u.lane), t = u.style === 'melee' && u.targetId != null && b.units.find((o) => o.id === u.targetId && !o.dead), side = u.side === 'ally' ? -1 : 1;
      if (t && t.x === u.x && B.dist(u, t) <= u.range) p.x += side * L.tw * 0.3; else if (b.units.some((o) => !o.dead && o.side !== u.side && o.style === 'melee' && o.targetId === u.id && o.x === u.x && B.dist(u, o) <= 1)) p.x += side * L.tw * 0.24;
      // Dev boss dövüştüğü kahramanın üstüne binmez: gövdesinin genişliği kadar geri durur
      if (u.big > 1.5) {
        const foe = (o) => !o.dead && o.side !== u.side && B.dist(u, o) <= Math.max(1, u.range), o = b.units.find((v) => v.id === u.targetId && foe(v)) || b.units.find((v) => v.targetId === u.id && foe(v)), half = G.art.anchors(u.look).half * L.size * u.big;
        if (o) { const q = L.foot(o.x, o.lane).x, d = p.x >= q ? 1 : -1, gap = half * 0.8 + L.tw * 0.3; if (Math.abs(p.x - q) < gap) p.x = q + d * gap; }
        p.x = Math.max(half * 0.7, Math.min(L.width - half * 0.7, p.x));
      }
      else if (u.big > 1.1) { const half = L.size * u.big * 0.48; p.x = Math.max(half, Math.min(L.width - half, p.x)); } // iri düşman kenardan taşmaz
      return F.stand(L, p, u.look, L.size * u.big);
    }
    // Saldırı yönü: gövdeden gövdeye birim vektör
    function aimAt(a, t) { turn(a, t.x); const p = chest(a), q = chest(t), d = Math.hypot(q.x - p.x, q.y - p.y) || 1; return a.aim = { x: (q.x - p.x) / d, y: (q.y - p.y) / d, angle: Math.atan2(q.y - p.y, q.x - p.x) }; }
    // Sıçrama: birim ekranda yürümeden yeni karosunda belirir
    function blink(a) { const to = L.foot(a.u.x, a.u.lane); if (Math.hypot(to.x - a.x, to.y - a.y) < L.tw * 0.5) return; const puff = () => { const c = chest(a); if (!still) fx.burst(c.x, c.y, { n: 16, colors: ['#5b4a78', '#8d7bb0', '#2b2140'], speed: 50, grav: -20, life: 0.5, spread: big(a) * 0.2 }); }; puff(); a.x = to.x; a.y = to.y; puff(); }
    const shake = (n) => { if (!still && S.opt('shake')) quake = Math.max(quake, n); };

    function poseOf(a, moving) {
      const u = a.u; if (u.charge > 0) return 'windup'; if (a.hurt > 0 && a.poseT <= 0) return 'hurt'; if (a.poseT > 0) return a.pose === 'attack' && a.poseT < SWING * 0.42 ? 'recover' : a.pose; if (moving) return 'walk';
      const t = !b.over && !u.stun && u.attackLeft < 0.2 && b.units.find((o) => o.id === u.targetId && !o.dead);
      return t && B.dist(u, t) <= u.range ? 'windup' : 'idle';
    }
    function bar(a, z) {
      const u = a.u, p = L.p, w = Math.round(Math.min(big(a) * 0.62, L.tw * 1.2) / p) * p, hh = (u.big > 1 ? 4 : 3) * p, x = a.x - w / 2, y = Math.max(p * 2, a.y - z * (23 / 24 - G.sprites.headroom(u.look)) - 6 * p);
      const fill = (k, c, dy = 0, dh = hh) => { g.fillStyle = c; g.fillRect(x, y + dy, w * Math.max(0, Math.min(1, k)), dh); };
      g.fillStyle = '#17121f'; g.fillRect(x - p, y - p, w + 2 * p, hh + 2 * p); fill(1, '#3a3048'); fill(a.lag / u.maxHp, '#f4ead6'); fill(a.hp / u.maxHp, u.side === 'ally' ? '#4fc7a9' : '#e0525c'); fill(a.hp / u.maxHp, u.side === 'ally' ? '#9af0d4' : '#ff9a98', 0, p);
      if (a.shield > 0) fill(a.shield / u.maxHp, '#bfe0ff', 0, p * 1.5);
    }
    // Boss güç topluyor: titreme, dibinde kızıl halka, içine çekilen kıvılcımlar
    function charge(a, z, o) {
      const q = 1 - a.u.charge / D.ultRules.wrath.time, c = chest(a), n = 22; if (!still) { o.tilt = Math.sin(clock * 60) * 0.02 * q; o.white = (Math.sin(clock * (10 + q * 16)) * 0.5 + 0.5) * 0.35 * (0.4 + q); }
      for (let i = 0; i < n; i++) if (i / n < q) { const t = (i / n) * 6.28 - 1.57; g.fillStyle = i % 2 ? '#ff5a3c' : '#ffd24a'; g.fillRect(a.x + Math.cos(t) * z * 0.62 - L.p, a.y + Math.sin(t) * z * 0.25 - L.p, L.p * 3, L.p * 3); }
      if (!still && (dust += 1) % 4 === 0) { const t = Math.random() * 6.28, r = z * 0.75; fx.shot(c.x + Math.cos(t) * r, c.y + Math.sin(t) * r * 0.7, c.x, c.y, { life: 0.3, r: 0, color: '#ff7a4a' }); }
    }
    function drawActor(a, dt) {
      const u = a.u, to = spotOf(u), dx = to.x - a.x, dy = to.y - a.y, d = Math.hypot(dx, dy), far = d > L.tw * 1.7, z = big(a);
      const v = Math.min(d, (far ? 9 : 2.9) * L.tw * dt), moving = d > 1 && a.fall < 0;
      if (moving) { a.x += (dx / d) * v; a.y += (dy / d) * v; if (far && !still) fx.dust(a.x, a.y, 1); }
      a.poseT = Math.max(0, a.poseT - dt); a.hurt = Math.max(0, a.hurt - dt); a.born = Math.min(1, a.born + dt * 3.5);
      a.lag += (a.hp - a.lag) * Math.min(1, dt * 5); if (a.lag < a.hp) a.lag = a.hp;
      if (moving && a.poseT <= 0) turn(a, to.x);
      const pose = poseOf(a, moving), foe = !moving && a.poseT <= 0 && u.targetId != null && actors.get(u.targetId); if (foe && foe.fall < 0) turn(a, foe.x); // dururken hedefine bakar
      const dir = a.face, flip = dir < 0, k = a.poseT / SWING, p = L.p, aim = a.aim || { x: dir, y: 0 };
      const o = { flip, pose, frame: Math.floor(clock * (moving ? 11 : 1.9) + u.id * 0.37), at: pose !== 'windup' ? 1 - a.poseT / a.poseLen : u.charge > 0 ? (D.ultRules.wrath.time - u.charge) / 0.3 : 1 - u.attackLeft / 0.2 }; const breath = Math.sin(clock * 3.4 + u.id); let x = a.x, y = a.y;
      if (!still) {
        if (pose === 'windup') x -= dir * 3 * p * Math.min(1, o.at);
        else if (pose === 'attack' || pose === 'recover') { const push = Math.sin(Math.min(1, k) ** 1.7 * Math.PI) * p * (u.style === 'melee' ? 10 : -3); x += aim.x * push; y += aim.y * push; } // yakın dövüşçü hedefine atılır, okçu geri teper
        else if (pose === 'cast') { y -= Math.sin(Math.min(1, a.poseT / 0.35) * Math.PI) * 4 * p; }
        else if (moving && pose === 'walk') { y -= Math.abs(Math.sin(clock * 11)) * 2 * p; o.tilt = dir * 0.04; }
        else if (pose === 'idle') { o.sy = 1 + breath * 0.012; o.sx = 1 - breath * 0.008; }
        if (a.hurt > 0) { const from = a.from || { x: -dir, y: 0 }; x += from.x * 4 * p * (a.hurt / 0.16); y += from.y * 2 * p * (a.hurt / 0.16); o.white = (a.hurt / 0.16) * 0.85; }
        if (cheer && u.side === 'ally') y -= Math.abs(Math.sin(clock * 6 + u.id)) * 7 * p;
      }
      if (a.fall >= 0) {
        a.fall += dt; const q = Math.min(1, a.fall / FALL); o.pose = 'death'; o.at = q * 1.35; o.alpha = 1 - Math.max(0, q - 0.75) / 0.25; o.white = Math.max(0, 0.7 - q * 4);
      } else if (a.born < 1) { o.alpha = a.born; o.white = 1 - a.born; }
      F.shadow(g, a.x, a.y, z, a.fall >= 0 ? 1 - Math.min(1, a.fall / FALL) : 1); if (a.fall < 0) F.team(g, a.x, a.y, z, u.side);
      if (u.taunt > 0 && a.fall < 0) { g.globalAlpha = 0.35; F.shadow(g, a.x, a.y, z, 1.35); g.globalAlpha = 1; }
      if (u.mirror && a.fall < 0 && b.time < u.mirror.till) o.white = Math.max(o.white || 0, still ? 0.25 : 0.22 + Math.sin(clock * 14) * 0.16); // aynası parlıyor
      if (u.charge > 0 && a.fall < 0) charge(a, z, o);
      G.sprites.draw(g, u.look, x, y, z, o);
      if (a.fall < 0 && u.stun > 0) for (let i = 0; i < 3; i++) { const t = (still ? 0 : clock * 5) + i * 2.1; g.fillStyle = '#ffe08c'; g.fillRect(a.x + Math.cos(t) * z * 0.2, a.y - z * 0.86 + Math.sin(t) * p * 2, p * 2, p * 2); }
      if (a.fall < 0) bar(a, z);
    }
    // Boss'un işaretlediği karolar: patlama yaklaştıkça dolar ve hızlı yanıp söner
    function zone() {
      const z = b.zone; if (!z) return; const q = 1 - z.left / z.time, blink = still ? 0.3 : 0.2 + (Math.sin(clock * (6 + q * 18)) * 0.5 + 0.5) * 0.25;
      for (const c of z.cells) { F.mark(g, L, c.x, c.lane, z.color, blink); const r = L.cell(c.x, c.lane); g.globalAlpha = 0.4; g.fillStyle = '#ff3c3c'; g.fillRect(r.x + 2 * L.p, r.y + r.h - 2 * L.p - (r.h - 4 * L.p) * q, r.w - 4 * L.p, (r.h - 4 * L.p) * q); g.globalAlpha = 1; }
    }
    function draw(dt) {
      if (!g) return; warm.step(2); clock += dt; quake = Math.max(0, quake - dt * 22); dim = Math.max(0, dim - dt * 1.3);
      for (const u of b.units) actor(u);
      const list = [...actors.values()].filter((a) => a.fall < FALL).sort((a, c) => a.y - c.y);
      g.save(); if (quake) g.translate(Math.round(Math.sin(clock * 80) * quake), Math.round(Math.cos(clock * 67) * quake * 0.6));
      F.board(g, L, theme, still ? 0 : clock); if (dim) { g.fillStyle = `rgba(14,8,24,${Math.min(0.62, dim)})`; g.fillRect(-20, -20, L.width + 40, L.height + 40); } zone(); list.forEach((a) => drawActor(a, dt)); fx.draw(g, dt, L.width); g.restore();
    }
    const total = (side) => { let hp = 0, max = 0; for (const a of actors.values()) if (a.u.side === side) { hp += a.hp; max += a.u.maxHp; } return max ? hp / max : 0; };
    return { fit, draw, fx, actors, chest, muzzle, half, aimAt, blink, act, shake, dim: (n = 1) => { dim = n; }, total, size: big, tile: () => L.tw, width: () => L.width, cell: (x, lane) => L.cell(x, lane), forget() { for (const [id, a] of actors) if (a.fall >= FALL) actors.delete(id); }, unit: () => L.p, still,
      fall(a) { a.fall = 0; }, cheer() { cheer = true; } };
  };
})();
