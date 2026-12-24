// Hareket kareleri: hangi an hangi iki pozun arası gösterilir. Kurallar ve süreler savaş kodundadır, burası yalnız görüntü.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { record, mix, raster } = G.tween, HEAVY = ['sword', 'axe', 'mace', 'hammer'];
  // [bittiği an (0-1), poz, poz, oran, ek]. Oran 1'i aşınca kol hedefi geçip geri gelir
  const LINES = {
    windup: [[0.25, 'idle0', 'windup', 0.35], [0.5, 'idle0', 'windup', 0.75], [0.8, 'idle0', 'windup', 1.12], [1, 'idle0', 'windup', 1]],
    attack: [[0.09, 'windup', 'attack', 0.45, 'swing'], [0.19, 'windup', 'attack', 0.85, 'swing'], [0.36, 'windup', 'attack', 1.1, 'swing'], [0.56, 'windup', 'attack', 1], [0.7, 'attack', 'recover', 0.5], [0.86, 'attack', 'recover', 1], [1, 'recover', 'idle0', 0.55]],
    cast: [[0.12, 'idle0', 'cast', 0.45], [0.26, 'idle0', 'cast', 0.9, 'glow0'], [0.44, 'idle0', 'cast', 1.12, 'glow1'], [0.6, 'idle0', 'cast', 1.04, 'glow2'], [0.76, 'idle0', 'cast', 1, 'glow3'], [0.88, 'idle0', 'cast', 0.7], [1, 'idle0', 'cast', 0.3]],
  };
  const NAMES = [...Object.entries(LINES).flatMap(([k, l]) => l.map((_, i) => k + i)), ...Array.from({ length: G.death.COUNT }, (_, i) => 'death' + i)];
  const keyOf = (look) => look.kind || (look.id && look.id !== 'hero' ? look.id : look.race + '/' + look.cls + (look.alt ? '*' : ''));
  // Poz ve ilerleyişten (0-1) kare adı; karesi olmayan pozlarda null
  function frame(pose, at) {
    if (at == null) return null; const t = Math.max(0, Math.min(1, at)); if (pose === 'death') return 'death' + Math.min(G.death.COUNT - 1, Math.floor(t * G.death.COUNT));
    const line = LINES[pose === 'recover' ? 'attack' : pose]; return line ? (pose === 'recover' ? 'attack' : pose) + line.findIndex((k) => t <= k[0]) : null;
  }

  // Silahın geçtiği yay: hazırlıktan bu kareye kadar olan yolun son kısmı
  function swing(gun, from, k) {
    if (!gun || !HEAVY.includes(gun.type)) return []; const [hx, hy, deg] = gun.a, r = { sword: 20, axe: 17, mace: 18, hammer: 15 }[gun.type] * (gun.o.long || 1), tail = k > 1 ? 58 : Math.min(76, deg - from.a[2]), out = [];
    for (let i = 0; i <= tail; i += 1.5) { const q = 1 - i / tail, a = (deg - i) * Math.PI / 180; for (let d = r - 5.5 * q; d <= r + 1; d += 0.7) out.push([hx + Math.cos(a) * d, hy + Math.sin(a) * d, d > r - 1 ? '#ffffff' : '#d6e4f2']); }
    return out;
  }
  // Büyü ışıltısı: asa ucunda ya da kalkan elin üstünde açılıp dağılan yıldız
  function glow(gun, step) {
    if (!gun) return []; const a = gun.a[2] * Math.PI / 180, l = { staff: 18, bow: 0, dagger: 12, mace: 15 }[gun.type] ?? 16, x = gun.a[0] + Math.cos(a) * l, y = gun.a[1] + Math.sin(a) * l, c = gun.type === 'staff' ? gun.o.orb || '#f0843a' : '#ffe08c', out = [], r = [5, 8, 9, 10][step];
    for (let i = 0; i < 8; i++) { const t = i * 0.7854 + (step === 2 ? 0.39 : 0), len = (i % 2 ? 0.7 : 1) * r; for (let d = step < 2 ? 3 : len - 3 + step * 0.5; d <= len; d += 0.6) out.push([x + Math.cos(t) * d, y + Math.sin(t) * d, d > len - 1.6 ? c : '#fff6d8']); }
    return out;
  }
  function render(look, name) {
    const u = G.art.unit(look); G.tween.scale(u / 48, G.towerFoes && G.towerFoes[look.kind] ? (u > 100 ? 26 : 20) : 0);
    const kind = name.slice(0, -1), i = +name.slice(-1), ops = {}, at = (pose) => ops[pose] || (ops[pose] = record(look, pose));
    if (kind === 'death') return G.death.play(at('hurt'), look.kind ? G.art.BODY[look.kind] : look.race, i);
    const [, a, b, k, extra] = LINES[kind][i], list = k === 1 ? at(b) : mix(at(a), at(b), k), gun = list.find((op) => op.t === 'weapon');
    return raster(list, { under: !extra ? [] : extra === 'swing' ? swing(gun, at(a).find((op) => op.t === 'weapon'), k) : glow(gun, +extra.slice(-1)) });
  }
  G.motion = { frame, render, keyOf, NAMES };
})();
