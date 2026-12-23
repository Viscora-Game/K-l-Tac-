// İnsansı karakterler: ırk gövdesi, sınıf giysisi ve pozlar.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { INK, rgb, mix, blend, pad, GOLD, LEATHER, BONE, weapon, limbs, RACES } = G.pix;
  const INK_HEX = '#161120';
  const SKIN = { human: '#eab58a', elf: '#f4d0a8', dwarf: '#dd9c74', orc: '#7ba04e', undead: '#a9bfa8', goblin: '#8dba48', bone: BONE, wolfkin: '#9c8270', drake: '#b8553c', fae: '#f6d2b4' };
  const HAIR = { human: '#6b4029', elf: '#ecd478', dwarf: '#c9582b', orc: '#2c2530', undead: '#5e6f7e', fae: '#e08a5c' }; // tüylü ve pullu ırkların saçı yok
  const OUTFIT = { // [ana, ikinci, süs]
    warrior: ['#8997aa', '#a63f3c', '#dda63c'], guardian: ['#6886b4', '#39527c', '#dda63c'], archer: ['#4b8f58', '#80532f', '#e2c069'],
    mage: ['#5b55bd', '#35327c', '#e6b84e'], cleric: ['#efe7d4', '#b5452f', '#dda63c'], rogue: ['#544b69', '#322c42', '#b03b5b'],
    lancer: ['#4f8a94', '#34506a', '#e0b458'], bard: ['#b9583c', '#5a3a66', '#f0c86a'], shaman: ['#64806a', '#3d4f4a', '#8ff0d0'],
    cult: ['#87304a', '#4d1b30', '#e0803a'], king: ['#574774', '#352a4c', '#e6b84e'], rags: ['#93673f', '#5f4229', '#c9a262'], bare: [BONE, '#6c5a4a', '#8a7a5e'],
  };
  // Oyuncunun kendi karakteri: kızıl ve altın
  const ALT = { warrior: ['#d2a548', '#b5382f', '#f7dd8a'], guardian: ['#b23e39', '#6d2430', '#f0c04c'], archer: ['#b8443c', '#5d3527', '#f0c04c'], mage: ['#b23a45', '#66203a', '#f0c04c'], cleric: ['#bf4640', '#f2e6d0', '#f0c04c'], rogue: ['#8f2f3b', '#3a2130', '#f0c04c'], lancer: ['#b23e39', '#5f2434', '#f0c04c'], bard: ['#b8443c', '#5a2a4a', '#f7dd8a'], shaman: ['#9a3a3c', '#4a2430', '#f0c04c'] };
  // u: üst gövdenin aşağı kayması, w: yarı gövde genişliği, arm: kol kalınlığı
  const BUILD = { human: { u: 0, w: 7, arm: 4 }, elf: { u: -1, w: 6.2, arm: 3.4 }, dwarf: { u: 4, w: 8.6, arm: 5 }, orc: { u: -1, w: 8.8, arm: 5.4 }, undead: { u: 0, w: 6.2, arm: 3.4 }, goblin: { u: 5, w: 5.6, arm: 3.4 }, bone: { u: 0, w: 6, arm: 2.2 }, wolfkin: { u: -1, w: 7.6, arm: 4.6 }, drake: { u: 0, w: 8.4, arm: 5 }, fae: { u: -1, w: 5, arm: 2.8, hip: -2 } };
  const ARM = { warrior: 'axe', guardian: 'sword', archer: 'bow', mage: 'staff', cleric: 'mace', rogue: 'dagger', lancer: 'spear', bard: 'lute', shaman: 'staff' };

  const MOOD = { warrior: 'fierce', guardian: 'fierce', archer: 'smirk', rogue: 'smirk', cleric: 'calm', shaman: 'calm', bard: 'cheer' }; // yüz ifadesi: fierce, calm, cheer, smirk, sad

  // poz: G.art.POSES. o: renkler (pal, skin, hair, orb, steel), hat: false başlıksız, back/body/head/front: ek parçalar, build: kişiye özel beden, mood: yüz ifadesi (persons.js)
  function humanoid(race, cls, arm, pose, o = {}) {
    const S = pad(48), B = { ...BUILD[race], ...o.build }, skin = o.skin || SKIN[race], hair = o.hair || HAIR[race], [A, C, T] = o.pal || (o.alt && ALT[cls]) || OUTFIT[cls];
    const atk = pose === 'attack', walk = pose.startsWith('walk'), second = pose.endsWith('1'), wind = pose === 'windup', cast = pose === 'cast', rec = pose === 'recover', hat = o.hat !== false, hurt = pose === 'hurt', bob = second ? 1 : 0;
    const u = B.u + (pose.startsWith('pass') ? -1 : bob), X = 21 + (wind ? -2 : hurt ? -3 : cast || rec ? 1 : 0) + (atk ? ({ bow: -1, axe: -3, mace: -5, hammer: -6, sword: -3, spear: -3 }[arm] ?? 0) : 0), w = B.w, bones = race === 'bone', robe = ['mage', 'cleric', 'cult', 'shaman'].includes(cls), kin = RACES[race], plated = ['warrior', 'guardian', 'king'].includes(cls);
    const hip = 34 + (B.hip || 0) + Math.min(4, Math.max(0, B.u) * 0.7), sh = 27 + u, hy = 17 + u, H = X + 1; // H, hy: baş merkezi; sh: omuz
    const hem = 45 - ((kin && kin.hover) || 0), soft = { skin: true }; // hem: eteğin bittiği satır
    const step = walk ? (second ? -4 : 4) : atk ? 3 : wind ? -1 : hurt ? 2 : rec ? 2 : 0;
    const sleeve = bones ? BONE : cls === 'rags' || cls === 'warrior' ? skin : o.foe ? blend(A, '#ffffff', 0.14) : A; // düşmanın kolu gövdesinden bir ton açık

    const m = { S, X, H, hy, sh, hip, w, bob, atk, hurt, o, R: race === 'goblin' ? 8 : bones ? 7.4 : 7.6, ex: Math.round(H), ey: Math.round(hy), sway: bob + (walk ? 2 : atk ? 3 : rec ? 1 : 0) };

    // arkadakiler: pelerin, sadak
    if (o.back) o.back(m); if (kin) kin.back(m, skin);
    if (cls === 'king') S.put(S.poly([[X - 5, sh - 3], [X + 6, sh - 3], [X + 5, 45], [X - 15 - bob - (walk ? 2 : 0), 45], [X - 10, sh + 6]]), '#8e2c40');
    if (cls === 'rogue') S.put(S.poly([[X - 5, sh - 2], [X + 3, sh - 2], [X - 1, 41], [X - 6, 39], [X - 8, 42], [X - 12 - m.sway, 39]]), C);
    if (cls === 'archer' && race !== 'fae') { for (const i of [0, 2.6]) S.put(S.seg(X - 14 + i, sh - 10 + i * 0.3, X - 11 + i, sh - 4, 1.8), i ? '#e9e2cd' : T); S.put(S.seg(X - 11, sh - 4, X - 5, sh + 8, 5), C); }

    if (cls === 'bard' && race !== 'fae') S.put(S.poly([[X - 5, sh - 2], [X + 2, sh - 2], [X - 2, 38], [X - 11 - m.sway, 39], [X - 9, sh + 4]]), C);
    if (cls === 'lancer') S.put(S.or(S.seg(X - 4, sh - 2, X - 12 - m.sway, sh + 1, 3.6), S.seg(X - 12 - m.sway, sh + 1, X - 15 - m.sway * 1.4, sh + 7, 2.6)), T); // mızrakçının atkısı

    // bacaklar
    if (kin && kin.legs) kin.legs(m, pose, skin, C); else limbs.legs(S, X, hip, pose, { w: bones ? 2.4 : race === 'orc' || race === 'dwarf' ? 5.2 : 4.4, cloth: robe ? null : bones ? BONE : cls === 'warrior' ? '#5a4a52' : C, boot: bones && cls !== 'king' ? null : plated && cls !== 'warrior' ? A : cls === 'rags' ? skin : LEATHER });

    // kollar: uzak kol gövdenin arkasında kalır, yalnız eli silahın üstünde; yakın kol gövdenin önünde
    const cuff = bones || sleeve === skin ? null : cls === 'cleric' ? T : C, limb = { w: B.arm, sleeve, cuff, skin: bones && cls !== 'king' ? BONE : cls === 'king' ? T : skin, hand: bones ? 1.6 : B.arm > 4.5 ? 2.6 : race === 'fae' ? 1.9 : 2.2 };
    const far = [X + w - 2, sh + 0.6], drawn = wind || cast || atk, bow = arm === 'bow', two = arm === 'lute' || arm === 'spear', [dx, dy, deg] = bow ? [6 + (atk || wind ? 1 : 0), drawn ? 1 : 3, 0] : limbs.hold(pose, arm === 'none' ? 'dagger' : arm);
    const hand = bow ? [X + w + dx, sh + dy] : [X + w + dx + (walk && arm !== 'axe' ? step * -0.3 : 0) + (o.foe && wind && (dy < 0 || arm === 'staff') ? 3 : 0), sh + dy];
    const arming = () => weapon(S, arm, hand[0], hand[1], deg, { steel: o.kind === 'skeleton' ? '#a59a8c' : o.kind === 'smith' ? '#d2703a' : cls === 'king' ? '#c9b7dd' : o.steel, long: cls === 'king' ? 1.12 : 1, orb: o.orb ? o.orb : cls === 'cult' ? '#c25be0' : null });
    if (!bow && !two) arming(); // silah uzak elde: sapı kolun, ucu başın arkasında kalır
    limbs.arm(S, far, bow ? [(far[0] + hand[0]) / 2, (far[1] + hand[1]) / 2 + (atk || wind ? 0 : 1.4)] : dy < 0 ? [X + w + 3.4, sh - 0.6] : [(far[0] + hand[0]) / 2 + (atk ? 0 : 0.8), (far[1] + hand[1]) / 2 + (atk ? 0.6 : 1.8)], hand, limb);
    if (plated) S.put(S.el(X + w - 1.6, sh - 1, 3, 2.6), cls === 'warrior' ? A : T);
    const bowSize = race === 'goblin' ? 0.72 : 1, near = arm === 'lute' ? [X + w - 4.6 + (atk || cast ? 1.4 : bob * 0.8), sh + 8.6 + (atk ? 1.6 : -bob)] : arm === 'spear' && (atk || wind) ? [hand[0] - (atk ? 12 : 9), hand[1] + (atk ? 0.6 : 1.4)] : bow ? [wind || cast ? hand[0] - 3.2 - 7 * bowSize : atk ? X - 2 : X + 6, sh + (drawn ? 1.2 : 4)] : cls === 'guardian' ? [X - 5 + (atk ? -2 : wind ? 2 : walk ? step * 0.25 : 0), sh + 7] : atk ? [X - w - 2.5, sh + 7] : wind ? [X - w + 3, sh + 8] : [X - w + 1.6 + (walk ? step * 0.8 : 0), sh + 9.6];
    function nearArm() {
      const elbow = bow && drawn ? [X - w - 1, sh + 3.4] : bow || two && (arm === 'lute' || atk || wind) ? [X - w + (near[0] - X) * 0.2, sh + (arm === 'spear' ? 6.6 : 5.4)] : atk ? [X - w - 2, sh + 2.6] : [X - w - 0.6 + (walk ? step * 0.3 : 0), sh + 5];
      limbs.arm(S, [X - w + (bones ? 0.6 : 2.2), sh + 0.6], elbow, near, limb);
      if (plated) { S.put(S.cut(S.el(X - w + 1.8, sh + 0.8, 4, 4.2), S.box(0, sh + 1.4, 48, 20)), cls === 'warrior' ? A : T); S.dot(X - w + 1, sh, blend(cls === 'warrior' ? A : T, INK_HEX, 0.35), 3, 1); } // omuzluk: kolun başını örten yarım kubbe
    }

    // gövde
    if (bones && cls === 'bare') {
      S.put(S.poly([[X - w + 2, sh - 3], [X + w - 2, sh - 3], [X + w - 3, sh + 7], [X - w + 4, sh + 7]]), '#3a3040', { flat: true }); S.put(S.seg(X, sh - 3, X, hip, 2.6), BONE); // göğüs boşluğu koyu: kaburga ve kol ayrı okunur
      for (let i = 0; i < 3; i++) S.put(S.seg(X - w + 1 + i, sh - 1 + i * 3, X + w - 1 - i, sh - 1 + i * 3, 1.9), BONE);
      S.put(S.poly([[X - 5, hip - 2], [X + 5, hip - 2], [X + 5, hip + 4], [X + 1, hip + 2], [X - 2, hip + 6], [X - 5, hip + 2]]), C); // yırtık kuşak
    } else if (robe) {
      S.put(S.poly([[X - w + 1, sh - 3], [X + w - 1, sh - 3], [X + w + 0.4, sh + 5], [X + w + 3 + step * 0.4, hem - 1], [X - w - 3 - step * 0.4, hem - 1], [X - w - 0.4, sh + 5]]), A);
      if (kin && kin.skirt) kin.skirt(m, hem - 2, w + 0.6, A, cls === 'cleric' ? T : C); else S.put(S.poly([[X - w - 2.4, 42], [X + w + 2.4, 42], [X + w + 3, 45], [X - w - 3, 45]]), cls === 'cleric' ? T : C, { line: false });
      S.put(S.poly([[X + 0.5, sh + 7], [X + 4.5, sh + 7], [X + 5, hem - 2], [X + 1, hem - 2]]), cls === 'mage' ? T : C, { line: false });
      // kumaş kıvrımları, etek işlemesi, omuz atkısı
      const fold = '#' + mix(rgb(A), INK, 0.34).map((v) => v.toString(16).padStart(2, '0')).join('');
      for (const [a, b] of [[-4, -6.5], [-1.5, -2.5], [6.4, 8]]) { S.put(S.seg(X + a, sh + 9, X + b + bob * 0.5, hem - 4, 0.9), fold, { flat: true, line: false }); }
      if (hem === 45) for (let i = -8; i <= 8; i += 4) S.dot(X + i, 43, cls === 'cleric' ? '#b5452f' : T, 2, 1);
      if (cls === 'mage' && hat) { S.put(S.poly([[X - 9, sh + 2], [X - 6, sh - 4], [X + 6, sh - 4], [X + 9, sh + 1], [X + 2, sh + 4], [X - 3, sh + 3]]), C); S.dot(X + 1, sh + 1, T, 2, 2); for (const [a, b] of [[-5, 13], [6, 12], [-7, 17]]) if (sh + b < hem - 3) { S.dot(X + a, sh + b, T); S.dot(X + a - 1, sh + b + 1, T, 3, 1); S.dot(X + a, sh + b + 2, T); } }
      if (cls === 'cult') { S.put(S.poly([[X - 4, sh + 1], [X + 4, sh + 1], [X, sh + 6]]), T); S.dot(X, sh + 2, '#ffe9ae', 1, 2); for (const [a, b] of [[-6, 12], [-3, 14], [6, 12]]) S.dot(X + a, sh + b, T, 1, 3); }
      if (cls === 'cleric') { S.dot(X + 2, sh + 9, T, 2, 6); S.dot(X, sh + 11, T, 6, 2); }
      if (cls === 'shaman') { S.put(S.or(...[-7, -3.6, 0, 3.6, 7].map((x, i) => S.el(X + x, sh - 1.6 + (i % 2), 2.8, 2.6))), '#cbb692'); for (const [a, c] of [[-4, BONE], [0, T], [4, BONE]]) S.put(S.poly([[X + a - 1.2, sh + 2], [X + a + 1.4, sh + 2], [X + a, sh + 5.4]]), c, { line: false }); for (const [a, b] of [[-6, 12], [-3, 15], [7, 13]]) S.dot(X + a, sh + b, T, 2, 1); }
    } else {
      S.put(S.poly([[X - w + 1, sh - 3], [X + w - 1, sh - 3], [X + w, sh + 2], [X + w - 0.6, hip + 1], [X - w + 0.6, hip + 1], [X - w, sh + 2]]), A);
      if (cls === 'warrior') { S.put(S.seg(X + 1, sh - 1, X + 1, hip - 3, 1), '#6d7a8c', { flat: true, line: false }); for (const [a, b] of [[4, 1], [4, 4], [-2, 1]]) S.dot(X + a, sh + b, '#eef4fa'); S.put(S.seg(X - w + 1.6, hip - 3.4, X + w - 1.6, hip - 3.4, 1), '#5f6b7e', { flat: true, line: false }); S.put(S.seg(X - w + 1, sh - 3, X + w - 1, sh - 3, 4), C); S.put(S.poly([[X - 6, sh - 3], [X - 2, sh - 2], [X - 7, sh + 9 + bob], [X - 10, sh + 7 + bob]]), C); }
      if (kin && kin.skirt) kin.skirt(m, hip + 1, w, A, C);
      if (cls === 'archer') { S.put(S.poly([[X - 4, sh - 3], [X + 4, sh - 3], [X + 2, sh + 1]]), C); S.put(S.seg(X - w + 1, sh - 1, X + w - 2, hip - 2, 2), C); if (race !== 'fae') S.put(S.poly([[X - w, hip], [X + w, hip], [X + w + 0.6, hip + 3.4], [X, hip + 2.6], [X - w - 0.6, hip + 3.4]]), A); }
      if (cls === 'guardian' || cls === 'king') { S.put(S.poly([[X - 3, sh - 2], [X + w - 1, sh - 2], [X + w - 1, sh + 5], [X + 2, sh + 7], [X - 3, sh + 5]]), T); S.put(S.poly([[X - 2, sh - 2], [X + w - 1, sh - 2], [X + w - 1, sh + 4], [X + 2, sh + 5.4], [X - 2, sh + 4]]), A, { line: false }); S.put(S.poly([[X - w, hip], [X + w, hip], [X + w + 1, hip + 4], [X - w - 1, hip + 4]]), C); }
      if (cls === 'lancer') { S.put(S.poly([[X - w + 1, sh - 2], [X + w - 1, sh - 2], [X + w - 1.4, sh + 5], [X, sh + 7], [X - w + 1.4, sh + 5]]), '#aab6c6'); S.put(S.seg(X, sh - 1, X, sh + 5, 1), '#6d7a8c', { flat: true, line: false }); for (const a of [-5, 0, 5]) S.put(S.poly([[X + a - 2.8, hip], [X + a + 2.8, hip], [X + a + 2.4, hip + 5], [X + a, hip + 6.4], [X + a - 2.4, hip + 5]]), a ? C : A); }
      if (cls === 'bard') { S.put(S.poly([[X - 1, sh - 3], [X + w - 1, sh - 3], [X + w - 0.6, hip + 1], [X + 2, hip + 1]]), C); for (const y of [1, 4]) S.dot(X + 1, sh + y, T, 1, 1); S.put(S.poly([[X - 5, sh - 4], [X + 5, sh - 4], [X + 6, sh - 1], [X, sh + 1], [X - 6, sh - 1]]), '#f4ead6'); if (race !== 'fae') S.put(S.poly([[X - w, hip], [X + w, hip], [X + w + 1, hip + 4], [X - w - 1, hip + 4]]), A); }
      if (cls === 'rogue') { S.put(S.seg(X - w + 1, sh, X + w - 1, hip - 3, 1.8), C); S.put(S.seg(X + w - 2, sh, X - w + 1, hip - 3, 1.8), C); }
      if (cls === 'rags') { S.put(S.seg(X - w + 1, sh - 1, X + w - 2, hip - 1, 2.2), C); S.put(S.or(S.el(X - w + 1, sh - 1.4, 4, 3), S.el(X - w + 3, sh - 2.6, 3, 2)), C); S.dot(X - w, sh - 2, T, 2, 2); S.put(S.poly([[X - w, hip], [X + w, hip], [X + w - 1, hip + 5], [X + 2, hip + 3], [X - 1, hip + 6], [X - w + 1, hip + 3]]), C); S.dot(X - 3, hip - 5, T, 2, 2); }
    }
    if (!(bones && cls === 'bare')) { const by = robe ? sh + 6 : hip - 1; S.put(S.seg(X - w + 1, by, X + w - 1, by, 2.2), cls === 'king' || cls === 'guardian' ? T : LEATHER); S.dot(X + 1, by - 1, cls === 'king' ? '#ff6a3d' : T, 2, 2); }

    if (o.body) o.body(m);

    // baş
    const mood = o.mood || (o.foe ? 'fierce' : MOOD[cls]);
    const { R, ex, ey } = m;
    if (cls !== 'cult') {
      if (race === 'goblin') { S.put(S.poly([[H - 6, hy - 1], [H - 18, hy - 5], [H - 13, hy + 2], [H - 6, hy + 5]]), skin); S.put(S.poly([[H - 8, hy], [H - 14, hy - 2.4], [H - 11, hy + 1.6], [H - 8, hy + 3]]), '#c98a5a', { line: false }); }
      if (bones) S.put(S.or(S.el(H - 0.5, hy - 1, R + 0.4, R), S.box(H - 2, hy + 4, 8, 4.4)), BONE);
      else S.put(S.or(S.el(H, hy, R, R), S.poly([[H - 4, hy + 2], [H + R, hy + 1], [H + R - 1.6, hy + (race === 'orc' ? 8 : 7)], [H, hy + 8]])), skin, soft);
    }
    if (bones) {
      const glow = cls === 'king' ? '#ff6a3d' : '#7fe0d0';
      S.dot(ex - 1, ey - 1, '#2a2030', 4, 4); S.dot(ex + 5, ey - 1, '#2a2030', 2, 4); S.dot(ex + 1, ey, glow, 2, 2); S.dot(ex + 5, ey, glow, 1, 2);
      S.dot(ex + 3, ey + 3, '#4b3e46', 1, 2); for (const i of [0, 2, 4]) S.dot(ex - 1 + i, ey + 6, '#6d6250', 1, 2);
    } else if (cls !== 'cult') {
      const warm = skin[1] > '9' && race !== 'orc' && race !== 'undead' && race !== 'goblin', hex = '#' + mix(rgb(skin), warm ? [122, 40, 44] : INK, 0.45).map((v) => v.toString(16).padStart(2, '0')).join('');
      const eye = race === 'goblin' || race === 'drake' ? '#ffd34d' : race === 'wolfkin' ? '#ffb84a' : race === 'undead' ? '#74e6d6' : null;
      const brow = '#' + mix(rgb(hair || skin), INK, 0.5).map((v) => v.toString(16).padStart(2, '0')).join('');
      if (hurt) for (const x of [ex - 1, ex + 4]) { S.dot(x, ey + 1, '#2a1c28', 3, 1); S.dot(x + (x < ex ? 0 : 2), ey, '#2a1c28'); S.dot(x + (x < ex ? 0 : 2), ey + 2, '#2a1c28'); }
      else for (const x of [ex - 1, ex + 4]) { // iki göz de yüzün içinde: ak, bebek, kaş
        S.dot(x, ey, '#2a1c28', 2, 3);
        if (eye) { S.dot(x, ey, eye, 2, 2); S.dot(x + 1, ey + 1, '#2a1c28'); } else S.dot(x, ey, '#ffffff');
        const inner = x < ex ? 1 : 0; // kaşın burna bakan ucu
        if (mood === 'calm' && !atk && !wind) S.dot(x, ey, hex, 2, 1);
        if (race === 'goblin') continue;
        if (atk || wind || mood === 'fierce') { S.dot(x + inner, ey - 1, brow); S.dot(x + (inner ? -1 : 1), ey - 2, brow, 2, 1); }
        else if (mood === 'sad') { S.dot(x + inner, ey - 3, brow); S.dot(x + (inner ? -1 : 1), ey - 2, brow, 2, 1); }
        else S.dot(x, ey - (mood === 'cheer' ? 3 : 2), brow, 2, 1);
      }
      if (kin) kin.face(m, skin);
      if (race === 'wolfkin' || race === 'drake') ; // ağız ve burun ırkın kendi çiziminde
      else if (race === 'goblin') { S.put(S.poly([[H + 5, hy + 2.6], [H + 11.5, hy + 5], [H + 5, hy + 6]]), skin); S.dot(ex, ey + 6, '#3a2a1c', 5, 1); S.dot(ex + 1, ey + 5, '#ffffff'); }
      else { S.dot(ex + 3, ey + 3, blend(skin, hex, 0.55)); if (race !== 'dwarf') { if (mood === 'cheer' && !hurt) { S.dot(ex + 1, ey + 4, hex); S.dot(ex + 4, ey + 4, hex); S.dot(ex + 2, ey + 5, '#8a3038', 2, 1); } else { S.dot(ex + 2, ey + 5, atk ? '#5a2430' : hex, 2, atk ? 2 : 1); if (mood === 'smirk') S.dot(ex + 4, ey + 4, hex); } } S.dot(ex - 3, ey + 3, '#' + mix(rgb(skin), [226, 110, 96], 0.3).map((v) => v.toString(16).padStart(2, '0')).join(''), 2, 1); }
      if (race === 'orc') { S.dot(ex - 2, ey - 2, hex, 9, 1); S.dot(ex, ey + 4, '#fff6dc', 1, 2); S.dot(ex + 4, ey + 4, '#fff6dc', 1, 2); }
      if (race === 'undead') { S.dot(ex - 2, ey + 4, hex, 1, 3); S.dot(ex - 3, ey + 5, hex, 3, 1); }
      if (cls === 'rogue') S.put(S.poly([[H - 5, hy + 3], [H + 8, hy + 3], [H + 6, hy + 8], [H - 3, hy + 9]]), T);
    }
    // saç, sakal
    if (hair && (!hat || ['warrior', 'mage', 'bard', 'lancer', 'shaman'].includes(cls))) {
      const cap = S.cut(S.el(H - 0.6, hy - 1.4, R + 1, R), S.poly([[H - 3, hy - 2.6], [H + 12, hy - 3.6], [H + 12, hy + 12], [H - 4, hy + 12]]));
      S.put(race === 'elf' ? S.or(cap, S.seg(H - 6, hy, H - 7, hy + 10, 4)) : race === 'orc' ? S.or(S.seg(H - 4, hy - 7, H - 9, hy - 9, 4), S.cut(cap, S.box(H - 12, hy, 9, 12))) : race === 'fae' ? S.or(cap, S.el(H - 6.4, hy + 3.6, 3.6, 4.6)) : cap, hair);
      if (race === 'human' || race === 'fae') S.put(S.poly([[H - 1, hy - 8], [H + 7, hy - 7], [H + 6, hy - 2.6], [H + 3, hy - 4], [H, hy - 2]]), hair, { line: false });
    }
    if (race === 'dwarf' && o.beard !== false) { S.put(S.poly([[H - 5, hy + 3], [H + 1, hy + 4], [H + 9, hy + 3], [H + 8, hy + 10], [H + 3, hy + 15], [H - 3, hy + 11]]), hair); S.put(S.seg(H + 1, hy + 4.6, H + 8, hy + 4.6, 2.4), hair); S.dot(ex + 2, ey + 11, GOLD, 3, 1); }
    // başlıklar
    if (cls === 'warrior' && hat) { S.put(S.poly([[H - 8, hy - 5], [H + 7.6, hy - 5], [H + 7.6, hy - 2.4], [H - 8, hy - 2]]), C); S.put(S.poly([[H - 7, hy - 4], [H - 14, hy - 5 + bob], [H - 13, hy - 1 + bob], [H - 7, hy - 2]]), C); }
    if (cls === 'guardian' && hat) {
      S.put(S.poly([[H - 1, hy - 9], [H - 12, hy - 12], [H - 12, hy - 5], [H - 6, hy - 5]]), o.alt ? T : '#b8433f');
      S.put(S.cut(S.or(S.el(H - 0.4, hy - 1, R + 1.6, R + 1.4), S.box(H - 8.6, hy, 6, 7)), S.poly([[H - 2.6, hy - 2.2], [H + 12, hy - 2.2], [H + 12, hy + 12], [H - 2.6, hy + 12]])), A);
      S.put(S.seg(H - 7, hy - 3, H + 8, hy - 3, 2), T); S.dot(ex + 2, ey - 2, T, 1, 4);
    }
    if (hat && (cls === 'archer' || cls === 'rogue' || cls === 'cleric')) {
      const tail = cls === 'archer' ? [[H - 2, hy - 9], [H - 15, hy - 9], [H - 9, hy + 1]] : cls === 'rogue' ? [[H, hy - 9.6], [H - 11, hy - 7], [H - 9, hy + 2]] : [[H - 9, hy], [H - 11, hy + 10], [H - 3, hy + 11]];
      S.put(S.cut(S.or(S.el(H - 1, hy - 0.4, R + 2, R + 1.8), S.poly(tail)), S.poly([[H - 3.4, hy - 3], [H + 1, hy - 5], [H + 14, hy - 4], [H + 14, hy + 12], [H - 3.4, hy + 12]])), A);
      if (cls === 'cleric') { S.put(S.seg(H - 2, hy - 4.4, H + 8, hy - 4.4, 2), T); S.dot(ex + 4, ey - 6, '#d6483f', 2, 2); }
      if (cls === 'archer') S.put(S.poly([[H - 5, hy - 7], [H - 9, hy - 16], [H - 6, hy - 16], [H - 2, hy - 8]]), T);
      if (race === 'elf') S.put(S.seg(H - 3, hy - 4, H - 2, hy + 1, 2), hair);
    }
    if (race === 'elf') S.put(S.poly([[H - 2, hy + 1], [H - 12, hy - 4], [H - 5, hy + 5]]), skin, soft);
    if (race === 'orc' && cls !== 'guardian') S.put(S.poly([[H - 3, hy], [H - 10, hy - 2], [H - 4, hy + 4]]), skin, soft);
    if (cls === 'mage' && hat) {
      S.put(S.poly([[H - 6, hy - 6], [H - 4, hy - 12], [H - 11, hy - 16], [H - 1, hy - 16], [H + 5, hy - 11], [H + 7, hy - 5]]), A);
      S.put(S.el(H, hy - 4.6, 12.5, 2.6), A); S.put(S.seg(H - 6.4, hy - 7, H + 6.4, hy - 7, 2.2), T);
    }
    if (cls === 'lancer' && hat) { S.put(S.cut(S.el(H - 0.4, hy - 1.4, R + 1.4, R + 1), S.poly([[H - 4, hy - 2.6], [H + 12, hy - 3.4], [H + 12, hy + 12], [H - 4, hy + 12]])), '#aab6c6'); S.put(S.seg(H - 7, hy - 3, H + 8, hy - 3.6, 2), T); if (race !== 'drake' && race !== 'wolfkin') S.put(S.or(S.seg(H + 2, hy - 10.4, H - 5, hy - 12, 3.4), S.seg(H - 5, hy - 12, H - 11, hy - 8 + bob * 0.6, 4), S.seg(H - 11, hy - 8 + bob * 0.6, H - 13, hy - 1 + bob, 2.4)), o.foe ? T : '#c0453a'); } // sorguç
    if (cls === 'bard' && hat) { S.put(S.or(S.el(H - 1.4, hy - 6.4, 9, 4.4), S.el(H - 6, hy - 4.6, 5, 4)), A); S.put(S.seg(H - 9, hy - 3.6, H + 8, hy - 4.8, 2), C); const q = [[H - 4, hy - 6], [H - 7.4, hy - 13], [H - 15.6, hy - 17 + bob], [H - 14.4, hy - 12 + bob], [H - 8, hy - 5.4]]; S.put(S.poly(q), T, soft); S.put(S.seg(H - 5.4, hy - 6.4, H - 12.6, hy - 13.6 + bob, 0.8), blend(T, INK_HEX, 0.4), { flat: true, line: false }); } // tüy: yassı, ortası damarlı
    if (cls === 'shaman' && hat) { S.put(S.seg(H - 7, hy - 4, H + 8, hy - 4.8, 2.6), C); S.dot(H + 3, hy - 6, T, 2, 2); if (!kin) for (const d of [-1, 1]) S.put(S.or(S.seg(H + d * 4, hy - 6, H + d * 7, hy - 13, 2), S.seg(H + d * 6, hy - 10, H + d * 10, hy - 12, 1.6)), '#cbb692'); S.put(S.poly([[H - 7, hy - 5], [H - 13, hy - 9], [H - 12, hy - 4], [H - 7, hy - 2]]), '#e8e2d0'); }
    if (kin && cls !== 'cult') kin.top(m, skin);
    if (cls === 'cult') {
      S.put(S.or(S.el(H - 1, hy, R + 2.4, R + 2.2), S.poly([[H, hy - 10], [H - 11, hy - 12], [H - 10, hy + 4]]), S.poly([[H - 10, hy + 2], [H - 12, hy + 12], [H + 6, hy + 12], [H + 8, hy + 2]])), A);
      S.put(S.el(H + 3, hy + 1, 5.4, 6), '#1c1322', { flat: true }); for (const x of [ex + 1, ex + 5]) { S.dot(x, ey, T, 2, 2); S.dot(x + 1, ey, '#ffe9ae'); }
    }
    if (cls === 'king' && hat) {
      S.put(S.poly([[H - 8.5, hy - 4], [H - 9.5, hy - 14], [H - 5, hy - 9], [H - 0.5, hy - 16], [H + 4, hy - 9], [H + 8.5, hy - 14], [H + 7.6, hy - 4]]), T);
      S.dot(ex - 1, ey - 8, '#ff6a3d', 2, 2); S.dot(ex - 6, ey - 7, '#4fb3a0', 2, 2); S.dot(ex + 4, ey - 7, '#4fb3a0', 2, 2);
      S.put(S.or(S.el(X - 5, sh - 3, 5, 3), S.el(X + 4, sh - 2.4, 4, 2.4)), '#d8cdbb');
    }
    if (o.kind === 'skeleton') S.put(S.cut(S.el(H - 0.5, hy - 2.6, R + 1.2, R), S.or(S.box(0, hy - 3, 48, 30), S.poly([[H + 2, hy - 12], [H + 9, hy - 10], [H + 5, hy - 6]]))), '#7d7466'); // kırık miğfer
    if (o.kind === 'skelArcher') S.put(S.cut(S.or(S.el(H - 1.4, hy - 1, R + 1.6, R + 1.6), S.poly([[H - 9, hy], [H - 11, hy + 9], [H - 5, hy + 7]])), S.poly([[H - 2.6, hy - 4], [H + 14, hy - 5], [H + 14, hy + 14], [H - 2.6, hy + 14]])), '#5d5470');

    if (o.head) o.head(m);

    // silah ve onu kavrayan eller
    if (!two) nearArm();
    if (bow) weapon(S, 'bow', hand[0], hand[1], 0, { pull: wind || cast ? 6 : 0, wood: bones ? '#6e5a4c' : null, size: bowSize });
    if (two) { arming(); nearArm(); }
    S.put(S.el(...hand, limb.hand), limb.skin, soft); if (bow && drawn) S.put(S.el(...near, limb.hand), limb.skin, soft);
    if (cls === 'guardian') { // kalkan: yakın elde, gövdenin yanında; bacaklar görünür kalır
      const kx = X - 5 + (atk ? -2 : wind ? 2 : walk ? step * 0.25 : 0), ky = sh, shd = (d) => S.poly([[kx - 7 + d, ky + d], [kx + 6 - d, ky + d], [kx + 6 - d, ky + 8], [kx - 0.5, ky + 14.6 - d * 1.4], [kx - 7 + d, ky + 8]]);
      S.put(shd(0), T); S.put(shd(2), o.alt ? '#8c2c34' : C); S.put(S.poly([[kx - 0.5, ky + 3], [kx + 2, ky + 6.4], [kx - 0.5, ky + 10.4], [kx - 3, ky + 6.4]]), T);
    }
    if (o.front) o.front(m);
    return S.finish();
  }
  G.pix.humanoid = humanoid; G.pix.ARM = ARM;
})();
