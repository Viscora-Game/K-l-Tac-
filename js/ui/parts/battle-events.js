// Simülasyon olaylarını efektlere çevirir. Mermili vuruşun hasarı, mermi hedefe ulaşınca görünür.
(function () {
  const G = globalThis.G, D = G.data, S = G.state;
  const ARROW = new Set(['gobArcher', 'skelArcher', 'sandArcher', 'clockArcher', 'mirrorArcher']);
  const SPELL = { frostbreath: '#9fe4ff', firebreath: '#ff9a4a', firewave: '#ff9a4a', sandwave: '#ffe08c', bonewave: '#ded6ba', firebolt: '#ff9a4a', icebolt: '#9fe4ff', darkbolt: '#c08cff', fang: '#b6e05a', spark: '#fff27a', chainbolt: '#fff27a', petals: '#ff9ac0', lull: '#a8c8f0', lullaby: '#c8a8ff', roots: '#a8e05a', dust: '#ffe08c', tidewave: '#7fd8ff', venomwave: '#a8e05a', soulfire: '#8ff0d0', tongue: '#f08a9c',
    chainhook: '#d8c8a0', bonerain: '#ded6ba', devour: '#8a9aff', inkblot: '#5a6ad8', steamline: '#e8f0f4', shovelfire: '#ff8a4a', gust: '#cfeaf4', lifesip: '#c08cff', knives: '#e8e0f0', stonegaze: '#6af0c0', gnaw: '#b6e05a' };
  const COLOR = { lancer: '#ffe0a0', wraith: '#8fe0d0', bard: '#ffd27a', shaman: '#8ff0d0', wildFae: '#ffe08c', sandShaman: '#5fe0d0', capShaman: '#9af0d8', rosePiper: '#ffb0c8', springMage: '#7fe8ff', mirrorArcher: '#e6f0ff', sunSinger: '#ffe066', usurer: '#ffe066', mage: '#ff9a4a', cleric: '#ffe9a0', archer: '#c8443c', imp: '#ff9a4a', frostMage: '#9fe4ff', cultist: '#ff8a4a', sporeling: '#b6e05a', gobArcher: '#8fbf4f', skelArcher: '#8f86a8', sandArcher: '#d8a84a', clockArcher: '#e0b050',
    tideSpirit: '#7fd8ff', siren: '#a8c8f0', petalMage: '#ff9ac0', stormHawk: '#fff27a', stormSpirit: '#fff27a', stormLord: '#fff27a', bogWitch: '#8fd06a', mirrorMage: '#e6d0ff', mirrorQueen: '#e6d0ff', bloodBat: '#ff5a6a', bloodMage: '#ff5a6a', sunPriest: '#ffe066', ashSeer: '#ff8a4a', ashBat: '#ffb04a', iceSpirit: '#9fe4ff', fireSpirit: '#ff9a4a', toad: '#b6e05a', skull: '#8ff0d0', jelly: '#ffe9a0' };
  const tint = (u, skill) => SPELL[skill] || COLOR[u.look.cls || u.look.kind] || '#c08cff';

  G.battleEvents = function (view, { onUlt }) {
    const queue = [], numbers = S.opt('numbers'), { fx } = view, get = (id) => view.actors.get(id);
    let clock = 0;
    const later = (delay, fn) => queue.push({ at: clock + delay, fn });

    function attack(e) {
      const a = get(e.id), t = get(e.target); if (!a || !t) return 0;
      const aim = view.aimAt(a, t), from = view.muzzle(a), to = view.chest(t), color = tint(a.u, e.skill), skill = e.skill && D.skills[e.skill];
      view.act(a, 'attack'); G.sfx(!e.ranged ? 'swing' : a.u.look.cls === 'archer' || ARROW.has(a.u.look.kind) ? 'shoot' : 'magic');
      if (skill && skill.kind === 'lane') { const near = [...view.actors.values()].filter((o) => o.u.side === t.u.side && o.u.lane === t.u.lane && o.fall < 0).reduce((x, o) => (a.face < 0 ? Math.max(x, o.x) : Math.min(x, o.x)), t.x); // iz ilk düşmanın dibinden başlar, dostların üstünden geçmez
        fx.shot(from.x, from.y, near, to.y, { life: 0.12, color, r: 2 }); later(0.12, () => fx.lane(near - a.face * view.tile() * 0.4, a.face < 0 ? 0 : view.width(), t.y, color)); return 0.2; }
      if (e.ranged) {
        const life = 0.12 + Math.hypot(to.x - from.x, to.y - from.y) / (view.tile() * 15), arrow = a.u.look.cls === 'archer' || ARROW.has(a.u.look.kind);
        fx.shot(from.x, from.y, to.x, to.y, { life, aim: () => view.chest(t), arrow, color, r: skill ? 4 : 2, arc: arrow ? view.tile() * 0.35 : 0 }); return life;
      }
      later(0.07, () => { const c = view.chest(t), r = view.size(a) * 0.36; fx.slash(c.x - aim.x * r * 0.55, c.y - aim.y * r * 0.55, r, aim.angle, a.u.side === 'enemy' ? '#ff8a7a' : skill ? '#ffd98a' : '#bfe8ff', !!skill); }); return 0.1;
    }
    function hit(e) {
      const a = get(e.id); if (!a) return; const c = view.chest(a), p = view.unit();
      a.hp = e.hp; a.shield = e.shield; if (!e.dot) { const src = get(e.src), d = src && Math.hypot(a.x - src.x, a.y - src.y); a.hurt = 0.16; a.from = d ? { x: (a.x - src.x) / d, y: (a.y - src.y) / d } : null; } // darbenin geldiği yönden geri savrulur
      if (!view.still) fx.burst(c.x, c.y, { n: e.crit ? 14 : e.dot ? 3 : 6, colors: e.color ? [e.color, '#ffffff'] : e.dot ? ['#b6e05a', '#7fae3a'] : e.crit ? ['#fff0b8', '#ffb35c', '#e2562a'] : ['#ffffff', '#ffd98a'], speed: e.crit ? 90 : 55, life: 0.4 });
      if (numbers) fx.text(c.x + (Math.random() - 0.5) * 14 * p, c.y - view.size(a) * 0.3, e.crit ? e.n + '!' : String(e.n), e.color || (e.dot ? '#c6ef6a' : '') || (e.crit ? '#ffd24a' : a.u.side === 'ally' ? '#ff9a98' : '#ffffff'), false, e.crit);
      if (e.crit) view.shake(4); if (!e.dot) G.sfx(e.crit ? 'crit' : 'hit');
    }
    function death(e) {
      const a = get(e.id); if (!a) return; const c = view.chest(a); a.hp = 0; view.fall(a); view.shake(a.u.big > 1.5 ? 12 : 3); G.sfx(a.u.big > 1.5 ? 'boom' : 'death');
      if (!view.still) { fx.burst(c.x, c.y, { n: a.u.big > 1.5 ? 46 : 18, colors: ['#8d84a6', '#5a5074', '#f4ead6'], speed: a.u.big > 1.5 ? 120 : 65, life: 0.8, spread: view.size(a) * 0.2, grav: 60 }); fx.dust(a.x, a.y, 8); }
    }
    function skill(e) {
      const a = get(e.id); if (!a) return; if (e.kind === 'leap' || e.kind === 'finish') view.blink(a); G.sfx(e.kind === 'taunt' ? 'shield' : 'skill'); const c = view.chest(a);
      fx.text(a.x, a.y - view.size(a) * 0.8, e.name, a.u.side === 'ally' ? '#9af0d4' : '#ffb0ae', true);
      if (['taunt', 'buff', 'heal', 'healAll', 'summon', 'call', 'ward', 'mirror', 'toll'].includes(e.kind)) {
        view.act(a, 'cast', 0.35); fx.ring(a.x, a.y, view.size(a) * (e.kind === 'heal' ? 0.5 : 0.95), { taunt: '#bfe0ff', buff: '#ffb35c', summon: '#c08cff', call: '#8ff0e8', ward: '#ffe9a0', mirror: '#d8e8ff', toll: '#ffe08c' }[e.kind] || '#9af0a4', 0.5);
        if (!view.still) fx.burst(c.x, c.y, { n: 12, up: true, grav: -30, colors: e.kind.startsWith('heal') ? ['#eaffd8', '#8ee89a'] : ['#ffe9a0', '#ffb35c'], speed: 50, life: 0.7, spread: view.size(a) * 0.25 });
        if (e.kind === 'toll') { view.shake(6); G.sfx('crack'); for (let i = 1; i < 4; i++) later(i * 0.1, () => fx.ring(a.x, a.y - view.size(a) * 0.4, view.tile() * i * 1.5, '#ffe08c', 0.5)); }
      }
    }
    function heal(e) {
      const a = get(e.id); if (!a || a.fall >= 0) return; const c = view.chest(a); a.hp = e.hp; G.sfx('heal');
      if (!view.still) fx.burst(a.x, a.y, { n: 10, up: true, grav: -40, colors: ['#eaffd8', '#8ee89a', '#4fc77a'], speed: 45, life: 0.8, spread: view.size(a) * 0.25 });
      if (numbers) fx.text(c.x, c.y - view.size(a) * 0.3, '+' + e.n, '#8ef0a0');
    }
    // Büyük yetenek: sahne kararır, vuruş kısa bir hazırlıktan sonra iner
    function ult(e) {
      const a = get(e.id); if (!a) return 0; if (['whirl', 'execute', 'dive'].includes(e.kind)) view.blink(a);
      const t = e.target != null && get(e.target), z = view.size(a), p = view.unit(), all = e.targets.map(get).filter(Boolean); if (t) view.aimAt(a, t); view.dim(); onUlt(a.u); G.sfx('ult');
      view.act(a, t && a.u.style === 'melee' ? 'attack' : 'cast', 0.4); fx.ring(a.x, a.y, z, '#ffd98a', 0.45);
      const blast = (c, r, colors, n = 40) => { fx.ring(c.x, c.y + r * 0.4, r * 1.5, colors[0], 0.5); if (!view.still) fx.burst(c.x, c.y, { n, colors, speed: 120, life: 0.7, spread: r * 0.4 }); };
      if (e.kind === 'whirl') { for (let i = 0; i < 4; i++) later(0.08 + i * 0.06, () => { const c = view.chest(a); fx.slash(c.x, c.y, z * 0.75, i * 1.57, '#ff9a4a', true); }); later(0.2, () => { blast(view.chest(a), z * 0.7, ['#ff9a4a', '#ffd98a', '#8a7f86']); view.shake(7); G.sfx('boom'); }); return 0.2; }
      if (e.kind === 'execute' && t) { later(0.12, () => { const c = view.chest(t); fx.slash(c.x, c.y, z * 0.7, 0.7, '#c08cff', true); fx.slash(c.x, c.y, z * 0.7, 2.4, '#ffffff', true); blast(c, z * 0.4, ['#c08cff', '#5b4a78', '#ffffff'], 26); view.shake(6); G.sfx('crit'); }); return 0.18; }
      if (e.kind === 'rain') { all.forEach((o, i) => { for (let k = 0; k < 4; k++) later(0.05 * k + (i % 3) * 0.03, () => { const c = view.chest(o), dx = (Math.random() - 0.5) * z * 0.5; fx.shot(c.x + dx - 70 * p, c.y - 130 * p, c.x + dx, c.y, { life: 0.26, arrow: true, color: '#ffd24a' }); }); }); later(0.32, () => { view.shake(5); G.sfx('crit'); }); return 0.32; }
      if (e.kind === 'comet' && t) { const c = view.chest(t); fx.shot(c.x - 90 * p, c.y - 150 * p, c.x, c.y, { life: 0.42, r: 7, color: '#ff7a3c', aim: () => view.chest(t) }); later(0.42, () => { blast(view.chest(t), view.tile(), ['#ff9a4a', '#fff0b8', '#e2562a'], 60); view.shake(11); G.sfx('boom'); }); return 0.42; }
      if (e.kind === 'dive' && t) { later(0.14, () => { const c = view.chest(t); fx.shot(c.x, c.y - 170 * p, c.x, c.y, { life: 0.16, r: 5, color: '#fff0b8' }); }); later(0.3, () => { for (const o of all) { const c = view.chest(o); fx.slash(c.x, c.y, z * 0.55, 1.57, '#ffe08c', true); blast(c, z * 0.35, ['#ffe08c', '#bfe8ff', '#ffffff'], 16); } fx.lane(a.x, view.width(), t.y, '#ffe08c'); view.shake(9); G.sfx('boom'); }); return 0.3; }
      if (e.kind === 'pack') { for (let i = 0; i < 6; i++) later(i * 0.05, () => { const y = view.cell(0, i % 4).y + view.tile() * 0.7; fx.shot(0, y, view.width(), y - 6 * p, { life: 0.42, r: 5, color: i % 2 ? '#8ff0e8' : '#d8fff8' }); }); later(0.28, () => { for (const o of all) blast(view.chest(o), z * 0.3, ['#8ff0e8', '#4a86a8', '#ffffff'], 12); view.shake(6); G.sfx('boom'); }); return 0.28; }
      if (e.kind === 'encore') { G.sfx('heal'); for (const o of all) for (let i = 0; i < 2; i++) later(0.1 + i * 0.16, () => { fx.ring(o.x, o.y, z * (0.45 + i * 0.25), i ? '#ffd27a' : '#ff9ac0', 0.6); if (!view.still) fx.burst(o.x, o.y, { n: 8, up: true, grav: -30, colors: ['#ffd27a', '#ff9ac0', '#ffffff'], speed: 60, life: 0.8, spread: z * 0.3 }); }); return 0.15; }
      later(0.12, () => G.sfx(e.kind === 'dawn' ? 'heal' : 'shield')); for (const o of all) later(0.12, () => { fx.ring(o.x, o.y, z * 0.6, e.kind === 'dawn' ? '#fff0b8' : '#bfe0ff', 0.6); if (!view.still) fx.burst(o.x, o.y, { n: 14, up: true, grav: -40, colors: e.kind === 'dawn' ? ['#fff6d8', '#ffe08c', '#9af0a4'] : ['#eef6ff', '#bfe0ff'], speed: 60, life: 0.9, spread: z * 0.25 }); });
      return 0.15;
    }
    function broken(e) { const a = get(e.id); if (!a) return; const c = view.chest(a), z = view.size(a); fx.text(a.x, a.y - z * 0.85, T`KIRILDI!`, '#ffd24a', true); fx.ring(a.x, a.y, z, '#ffffff', 0.5); if (!view.still) fx.burst(c.x, c.y, { n: 50, colors: ['#ffffff', '#ffd24a', '#bfe0ff'], speed: 150, life: 0.8, spread: z * 0.3 }); view.shake(12); G.sfx('crack'); }
    function wrath(e) { const a = get(e.id); if (!a) return 0; view.act(a, 'attack', 0.4); view.dim(0.8); view.shake(14); G.sfx('boom'); fx.text(a.x, a.y - view.size(a) * 0.8, e.name, '#ffb0ae', true); for (let i = 0; i < 3; i++) later(i * 0.09, () => fx.ring(a.x, a.y, view.tile() * (1.6 + i * 1.8), i % 2 ? '#ffd24a' : '#ff5a3c', 0.6)); return 0.25; }
    function zoneBurst(e) {
      view.shake(9); G.sfx('boom');
      for (const c of e.cells) { const r = view.cell(c.x, c.lane), x = r.x + r.w / 2, y = r.y + r.h * 0.7; fx.ring(x, y, r.w * 0.6, e.color, 0.45); if (!view.still) fx.burst(x, y, { n: 9, up: true, colors: [e.color, '#ffffff', '#ff7a4a'], speed: 95, life: 0.6, spread: r.w * 0.3 }); }
    }
    function phase(e) { const a = get(e.id); if (!a) return; const z = view.size(a), c = view.chest(a); view.act(a, 'cast', 0.5); view.dim(0.7); view.shake(10); G.sfx('charge'); fx.text(a.x, a.y - z * 0.85, e.name + '!', '#ff9a4a', true); fx.ring(a.x, a.y, z * 1.2, '#ff5a3c', 0.7); if (!view.still) fx.burst(c.x, c.y, { n: 40, up: true, grav: -40, colors: ['#ff5a3c', '#ffd24a', '#ffffff'], speed: 110, life: 0.9, spread: z * 0.3 }); }
    // Bölge olayı: adı ortada yazar, etkilenen herkesin üstünde kendi rengiyle belirir
    function regional(e) {
      const all = e.targets.map(get).filter((a) => a && a.fall < 0), p = view.unit(), mid = view.cell(3, 0); if (e.name) G.sfx({ heal: 'heal', shield: 'shield', gild: 'shield', stun: 'crack', spirit: 'skill', sleep: 'skill' }[e.kind] || 'charge'); if (e.name) fx.text(mid.x + mid.w, mid.y, e.name, e.color, true);
      if (e.kind === 'lane') { const c = view.cell(0, e.lane); fx.lane(0, view.width(), c.y + c.h * 0.8, e.color); }
      for (const a of all) {
        const c = view.chest(a), z = view.size(a); fx.ring(a.x, a.y, z * 0.55, e.color, 0.5); if (view.still) continue;
        if (e.kind === 'strongest' || e.kind === 'back') for (let y = c.y - 170 * p, x = c.x; y < c.y; y += 14 * p) { const nx = c.x + (Math.random() - 0.5) * 16 * p; fx.shot(x, y, nx, y + 14 * p, { life: 0.16, color: e.color, r: 1 }); x = nx; }
        fx.burst(c.x, c.y, { n: 10, up: e.kind !== 'all', grav: e.kind === 'heal' ? -40 : 30, colors: [e.color, '#ffffff'], speed: 60, life: 0.7, spread: z * 0.3 });
      }
      if (e.kind === 'slow' && !view.still) for (let i = 0; i < 14; i++) later(i * 0.05, () => { const y = view.cell(0, 0).y + Math.random() * view.tile() * 4; fx.shot(view.width(), y, 0, y + 10 * p, { life: 0.5, r: 1 + (i % 3), color: i % 2 ? e.color : '#e8b870' }); }); // kum sahayı boydan boya geçer
      if (e.kind === 'strongest') view.shake(5);
    }
    // Aynı adımda gelen vuruşlar, onları başlatan saldırının gecikmesini paylaşır
    function push(events) {
      const delay = new Map();
      for (const e of events) {
        if (e.type === 'attack') delay.set(e.id, Math.max(delay.get(e.id) || 0, attack(e)));
        else if (e.type === 'ult') { const d = ult(e); delay.set(e.id, d); if (e.kind === 'dawn' || e.kind === 'pack') delay.set('heal', d); }
        else if (e.type === 'wrath') delay.set(e.id, wrath(e));
        else if (e.type === 'charge') later(0, () => G.sfx('charge'));
        else if (e.type === 'zone') { const a = get(e.id); if (a) { view.act(a, 'cast', 0.4); fx.text(a.x, a.y - view.size(a) * 0.8, e.name, '#ffb0ae', true); } G.sfx('charge'); }
        else if (e.type === 'burst') zoneBurst(e);
        else if (e.type === 'phase') phase(e);
        else if (e.type === 'rise') later((delay.get(e.src) || 0) + 0.05, () => { const a = get(e.id); if (a) a.hp = e.hp; phase(e); });
        else if (e.type === 'event') regional(e);
        else if (e.type === 'dodge') { const a = get(e.id); if (a) fx.dust(a.x, a.y, 7); }
        else if (e.type === 'break') later(delay.get(e.src) || 0, () => broken(e));
        else if (e.type === 'shield') later(0.15, () => { const a = get(e.id); if (a) a.shield = e.shield; });
        else if (e.type === 'skill') { skill(e); if (e.kind.startsWith('heal')) delay.set('heal', 0.18); }
        else if (e.type === 'hit') later(e.dot ? 0 : delay.get(e.src) || 0, () => hit(e));
        else if (e.type === 'death') later(e.dot ? 0 : delay.get(e.src) || 0, () => death(e));
        else if (e.type === 'heal') later(delay.get('heal') || 0, () => heal(e));
        else if (e.type === 'spawn') later(0, () => { const a = get(e.id); if (a) fx.ring(a.x, a.y, view.size(a) * 0.5, '#c08cff'); });
      }
    }
    function update(dt) {
      clock += dt;
      for (let i = 0; i < queue.length;) if (queue[i].at <= clock) queue.splice(i, 1)[0].fn(); else i++;
    }
    return { push, update, idle: () => !queue.length };
  };
})();
