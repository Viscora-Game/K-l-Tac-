// İnsansı karakterler: ırk gövdesi, sınıf giysisi ve pozlar.
(function () {
  const G = globalThis.G = globalThis.G || {};
  const { INK, rgb, mix, blend, pad, GOLD, LEATHER, BONE, weapon, limbs } = G.pix;
  const SKIN = { human: '#eab58a', elf: '#f4d0a8', dwarf: '#dd9c74', orc: '#7ba04e', undead: '#a9bfa8', goblin: '#8dba48', bone: BONE };
  const HAIR = { human: '#6b4029', elf: '#ecd478', dwarf: '#c9582b', orc: '#2c2530', undead: '#5e6f7e' };
  const OUTFIT = { // [ana, ikinci, süs]
    warrior: ['#8997aa', '#a63f3c', '#dda63c'], guardian: ['#6886b4', '#39527c', '#dda63c'], archer: ['#4b8f58', '#80532f', '#e2c069'],
    mage: ['#5b55bd', '#35327c', '#e6b84e'], cleric: ['#efe7d4', '#b5452f', '#dda63c'], rogue: ['#544b69', '#322c42', '#b03b5b'],
    cult: ['#87304a', '#4d1b30', '#e0803a'], king: ['#574774', '#352a4c', '#e6b84e'], rags: ['#93673f', '#5f4229', '#c9a262'], bare: [BONE, '#6c5a4a', '#8a7a5e'],
  };
  // Oyuncunun kendi karakteri: kızıl ve altın
  const ALT = { warrior: ['#d2a548', '#b5382f', '#f7dd8a'], guardian: ['#b23e39', '#6d2430', '#f0c04c'], archer: ['#b8443c', '#5d3527', '#f0c04c'], mage: ['#b23a45', '#66203a', '#f0c04c'], cleric: ['#bf4640', '#f2e6d0', '#f0c04c'], rogue: ['#8f2f3b', '#3a2130', '#f0c04c'] };
  // u: üst gövdenin aşağı kayması, w: yarı gövde genişliği, arm: kol kalınlığı
  const BUILD = { human: { u: 0, w: 7, arm: 4 }, elf: { u: -1, w: 6.2, arm: 3.4 }, dwarf: { u: 4, w: 8.6, arm: 5 }, orc: { u: -1, w: 8.8, arm: 5.4 }, undead: { u: 0, w: 6.2, arm: 3.4 }, goblin: { u: 5, w: 5.6, arm: 3.4 }, bone: { u: 0, w: 6, arm: 2.2 } };
  const ARM = { warrior: 'axe', guardian: 'sword', archer: 'bow', mage: 'staff', cleric: 'mace', rogue: 'dagger' };

  // poz: G.art.POSES. o: renkler (pal, skin, hair, orb, steel), hat: false başlıksız, back/body/head/front: ek parçalar (persons.js)
  function humanoid(race, cls, arm, pose, o = {}) {
    const S = pad(48), B = BUILD[race], skin = o.skin || SKIN[race], hair = o.hair || HAIR[race], [A, C, T] = o.pal || (o.alt && ALT[cls]) || OUTFIT[cls];
    const atk = pose === 'attack', walk = pose.startsWith('walk'), second = pose.endsWith('1'), wind = pose === 'windup', cast = pose === 'cast', rec = pose === 'recover', hat = o.hat !== false, hurt = pose === 'hurt', bob = second ? 1 : 0;
    const u = B.u + (pose === 'pass' ? -1 : bob), X = 21 + (wind ? -2 : hurt ? -3 : cast || rec ? 1 : 0) + (atk ? ({ bow: -1, axe: -3, mace: -5, hammer: -6, sword: -3, spear: -3 }[arm] ?? 0) : 0), w = B.w, bones = race === 'bone', robe = ['mage', 'cleric', 'cult'].includes(cls), plated = ['warrior', 'guardian', 'king'].includes(cls);
    const hip = 34 + Math.min(4, Math.max(0, B.u) * 0.7), sh = 27 + u, hy = 17 + u, H = X + 1; // H, hy: baş merkezi; sh: omuz
    const step = walk ? (second ? -4 : 4) : atk ? 3 : wind ? -1 : hurt ? 2 : rec ? 2 : 0;
    const sleeve = bones ? BONE : cls === 'rags' || cls === 'warrior' ? skin : o.foe ? blend(A, '#ffffff', 0.14) : A; // düşmanın kolu gövdesinden bir ton açık

    const m = { S, X, H, hy, sh, hip, w, bob, atk, R: race === 'goblin' ? 8 : bones ? 7.4 : 7.6, ex: Math.round(H), ey: Math.round(hy), sway: bob + (walk ? 2 : atk ? 3 : rec ? 1 : 0) };

    // arkadakiler: pelerin, sadak
    if (o.back) o.back(m);
    if (cls === 'king') S.put(S.poly([[X - 5, sh - 3], [X + 6, sh - 3], [X + 5, 45], [X - 15 - bob - (walk ? 2 : 0), 45], [X - 10, sh + 6]]), '#8e2c40');
    if (cls === 'rogue') S.put(S.poly([[X - 5, sh - 2], [X + 3, sh - 2], [X - 1, 41], [X - 6, 39], [X - 8, 42], [X - 12 - m.sway, 39]]), C);
    if (cls === 'archer') { for (const i of [0, 2.6]) S.put(S.seg(X - 14 + i, sh - 10 + i * 0.3, X - 11 + i, sh - 4, 1.8), i ? '#e9e2cd' : T); S.put(S.seg(X - 11, sh - 4, X - 5, sh + 8, 5), C); }

    // bacaklar
    limbs.legs(S, X, hip, pose, { w: bones ? 2.4 : race === 'orc' || race === 'dwarf' ? 5.2 : 4.4, cloth: robe ? null : bones ? BONE : cls === 'warrior' ? '#5a4a52' : C, boot: bones && cls !== 'king' ? null : plated && cls !== 'warrior' ? A : cls === 'rags' ? skin : LEATHER });

    // gövde
    if (bones && cls === 'bare') {
      S.put(S.poly([[X - w + 2, sh - 3], [X + w - 2, sh - 3], [X + w - 3, sh + 7], [X - w + 4, sh + 7]]), '#3a3040', { flat: true }); S.put(S.seg(X, sh - 3, X, hip, 2.6), BONE); // göğüs boşluğu koyu: kaburga ve kol ayrı okunur
      for (let i = 0; i < 3; i++) S.put(S.seg(X - w + 1 + i, sh - 1 + i * 3, X + w - 1 - i, sh - 1 + i * 3, 1.9), BONE);
      S.put(S.poly([[X - 5, hip - 2], [X + 5, hip - 2], [X + 5, hip + 4], [X + 1, hip + 2], [X - 2, hip + 6], [X - 5, hip + 2]]), C); // yırtık kuşak
    } else if (robe) {
      S.put(S.poly([[X - w + 1, sh - 3], [X + w - 1, sh - 3], [X + w + 0.4, sh + 5], [X + w + 3 + step * 0.4, 44], [X - w - 3 - step * 0.4, 44], [X - w - 0.4, sh + 5]]), A);
      S.put(S.poly([[X - w - 2.4, 42], [X + w + 2.4, 42], [X + w + 3, 45], [X - w - 3, 45]]), cls === 'cleric' ? T : C, { line: false });
      S.put(S.poly([[X + 0.5, sh + 7], [X + 4.5, sh + 7], [X + 5, 43], [X + 1, 43]]), cls === 'mage' ? T : C, { line: false });
      // kumaş kıvrımları, etek işlemesi, omuz atkısı
      const fold = '#' + mix(rgb(A), INK, 0.34).map((v) => v.toString(16).padStart(2, '0')).join('');
      for (const [a, b] of [[-4, -6.5], [-1.5, -2.5], [6.4, 8]]) { S.put(S.seg(X + a, sh + 9, X + b + bob * 0.5, 41, 0.9), fold, { flat: true, line: false }); }
      for (let i = -8; i <= 8; i += 4) S.dot(X + i, 43, cls === 'cleric' ? '#b5452f' : T, 2, 1);
      if (cls === 'mage' && hat) { S.put(S.poly([[X - 9, sh + 2], [X - 6, sh - 4], [X + 6, sh - 4], [X + 9, sh + 1], [X + 2, sh + 4], [X - 3, sh + 3]]), C); S.dot(X + 1, sh + 1, T, 2, 2); for (const [a, b] of [[-5, 13], [6, 12], [-7, 17]]) { S.dot(X + a, sh + b, T); S.dot(X + a - 1, sh + b + 1, T, 3, 1); S.dot(X + a, sh + b + 2, T); } }
      if (cls === 'cult') { S.put(S.poly([[X - 4, sh + 1], [X + 4, sh + 1], [X, sh + 6]]), T); S.dot(X, sh + 2, '#ffe9ae', 1, 2); for (const [a, b] of [[-6, 12], [-3, 14], [6, 12]]) S.dot(X + a, sh + b, T, 1, 3); }
      if (cls === 'cleric') { S.dot(X + 2, sh + 9, T, 2, 6); S.dot(X, sh + 11, T, 6, 2); }
    } else {
      S.put(S.poly([[X - w + 1, sh - 3], [X + w - 1, sh - 3], [X + w, sh + 2], [X + w - 0.6, hip + 1], [X - w + 0.6, hip + 1], [X - w, sh + 2]]), A);
      if (cls === 'warrior') { S.put(S.seg(X + 1, sh - 1, X + 1, hip - 3, 1), '#6d7a8c', { flat: true, line: false }); for (const [a, b] of [[4, 1], [4, 4], [-2, 1]]) S.dot(X + a, sh + b, '#eef4fa'); S.put(S.seg(X - w + 1.6, hip - 3.4, X + w - 1.6, hip - 3.4, 1), '#5f6b7e', { flat: true, line: false }); S.put(S.seg(X - w + 1, sh - 3, X + w - 1, sh - 3, 4), C); S.put(S.poly([[X - 6, sh - 3], [X - 2, sh - 2], [X - 7, sh + 9 + bob], [X - 10, sh + 7 + bob]]), C); }
      if (cls === 'archer') { S.put(S.poly([[X - 4, sh - 3], [X + 4, sh - 3], [X + 2, sh + 1]]), C); S.put(S.seg(X - w + 1, sh - 1, X + w - 2, hip - 2, 2), C); S.put(S.poly([[X - w, hip], [X + w, hip], [X + w + 0.6, hip + 3.4], [X, hip + 2.6], [X - w - 0.6, hip + 3.4]]), A); }
      if (cls === 'guardian' || cls === 'king') { S.put(S.poly([[X - 3, sh - 2], [X + w - 1, sh - 2], [X + w - 1, sh + 5], [X + 2, sh + 7], [X - 3, sh + 5]]), T); S.put(S.poly([[X - 2, sh - 2], [X + w - 1, sh - 2], [X + w - 1, sh + 4], [X + 2, sh + 5.4], [X - 2, sh + 4]]), A, { line: false }); S.put(S.poly([[X - w, hip], [X + w, hip], [X + w + 1, hip + 4], [X - w - 1, hip + 4]]), C); }
      if (cls === 'rogue') { S.put(S.seg(X - w + 1, sh, X + w - 1, hip - 3, 1.8), C); S.put(S.seg(X + w - 2, sh, X - w + 1, hip - 3, 1.8), C); }
      if (cls === 'rags') { S.put(S.seg(X - w + 1, sh - 1, X + w - 2, hip - 1, 2.2), C); S.put(S.or(S.el(X - w + 1, sh - 1.4, 4, 3), S.el(X - w + 3, sh - 2.6, 3, 2)), C); S.dot(X - w, sh - 2, T, 2, 2); S.put(S.poly([[X - w, hip], [X + w, hip], [X + w - 1, hip + 5], [X + 2, hip + 3], [X - 1, hip + 6], [X - w + 1, hip + 3]]), C); S.dot(X - 3, hip - 5, T, 2, 2); }
    }
    if (!(bones && cls === 'bare')) { const by = robe ? sh + 6 : hip - 1; S.put(S.seg(X - w + 1, by, X + w - 1, by, 2.2), cls === 'king' || cls === 'guardian' ? T : LEATHER); S.dot(X + 1, by - 1, cls === 'king' ? '#ff6a3d' : T, 2, 2); }

    if (o.body) o.body(m);

    // yakın kol (yayda kirişi çeker)
    const cuff = bones || sleeve === skin ? null : cls === 'cleric' ? T : C, limb = { w: B.arm, sleeve, cuff, skin: bones && cls !== 'king' ? BONE : cls === 'king' ? T : skin, hand: bones ? 1.6 : B.arm > 4.5 ? 2.7 : 2.3 };
    const near = arm === 'bow' ? [wind || cast ? X + 1 : atk ? X - 2 : X + 6, sh + (wind || cast || atk ? 2 : 4)] : atk ? [X - w - 3.5, sh + 7] : wind ? [X - w + 3, sh + 8] : [X - w + 1 + (walk ? step * -0.8 : 0), sh + 9.6];
    function nearArm() {
      const elbow = arm === 'bow' ? [X - w - 1 + (near[0] - X) * 0.2, sh + 5] : atk ? [X - w - 3, sh + 2.6] : [X - w - 1.6 + (walk ? step * -0.3 : 0), sh + 5];
      limbs.arm(S, [X - w + (bones ? -0.4 : 1.2), sh + 0.4], elbow, near, limb);
      if (o.foe && !plated && cls !== 'rags') S.put(S.el(X - w + (bones ? 0 : 1), sh - 0.4, bones ? 2.2 : 3, bones ? 2 : 2.7), bones ? BONE : sleeve); // omuz
      if (plated) S.put(S.el(X - w + 0.5, sh - 0.5, 4, 3.4), cls === 'warrior' ? A : T);
    }

    // baş
    const { R, ex, ey } = m;
    if (cls !== 'cult') {
      if (race === 'goblin') { S.put(S.poly([[H - 6, hy - 1], [H - 18, hy - 5], [H - 13, hy + 2], [H - 6, hy + 5]]), skin); S.put(S.poly([[H - 8, hy], [H - 14, hy - 2.4], [H - 11, hy + 1.6], [H - 8, hy + 3]]), '#c98a5a', { line: false }); }
      if (bones) S.put(S.or(S.el(H - 0.5, hy - 1, R + 0.4, R), S.box(H - 2, hy + 4, 8, 4.4)), BONE);
      else S.put(S.or(S.el(H, hy, R, R), S.poly([[H - 4, hy + 2], [H + R, hy + 1], [H + R - 1.6, hy + (race === 'orc' ? 8 : 7)], [H, hy + 8]])), skin);
    }
    if (bones) {
      const glow = cls === 'king' ? '#ff6a3d' : '#7fe0d0';
      S.dot(ex - 1, ey - 1, '#2a2030', 4, 4); S.dot(ex + 5, ey - 1, '#2a2030', 2, 4); S.dot(ex + 1, ey, glow, 2, 2); S.dot(ex + 5, ey, glow, 1, 2);
      S.dot(ex + 3, ey + 3, '#4b3e46', 1, 2); for (const i of [0, 2, 4]) S.dot(ex - 1 + i, ey + 6, '#6d6250', 1, 2);
    } else if (cls !== 'cult') {
      const hex = '#' + mix(rgb(skin), INK, 0.45).map((v) => v.toString(16).padStart(2, '0')).join('');
      const eye = race === 'goblin' ? '#ffd34d' : race === 'undead' ? '#74e6d6' : null;
      const brow = '#' + mix(rgb(hair || skin), INK, 0.5).map((v) => v.toString(16).padStart(2, '0')).join('');
      if (hurt) for (const x of [ex - 1, ex + 4]) { S.dot(x, ey + 1, '#2a1c28', 3, 1); S.dot(x + (x < ex ? 0 : 2), ey, '#2a1c28'); S.dot(x + (x < ex ? 0 : 2), ey + 2, '#2a1c28'); }
      else for (const x of [ex - 1, ex + 4]) { // iki göz de yüzün içinde: ak, bebek, kaş
        S.dot(x, ey, '#2a1c28', 2, 3);
        if (eye) { S.dot(x, ey, eye, 2, 2); S.dot(x + 1, ey + 1, '#2a1c28'); } else S.dot(x, ey, '#ffffff');
        if (race !== 'goblin') S.dot(x, ey - 2 + (atk || wind ? 1 : 0), brow, 2, 1);
      }
      if (race === 'goblin') { S.put(S.poly([[H + 5, hy + 2.6], [H + 11.5, hy + 5], [H + 5, hy + 6]]), skin); S.dot(ex, ey + 6, '#3a2a1c', 5, 1); S.dot(ex + 1, ey + 5, '#ffffff'); }
      else { S.dot(ex + 2, ey + 3, hex, 2, 1); if (race !== 'dwarf') { S.dot(ex + 1, ey + 5, atk ? '#5a2430' : hex, 3, atk ? 2 : 1); } S.dot(ex - 3, ey + 3, '#' + mix(rgb(skin), [226, 110, 96], 0.3).map((v) => v.toString(16).padStart(2, '0')).join(''), 2, 1); }
      if (race === 'orc') { S.dot(ex - 2, ey - 2, hex, 9, 1); S.dot(ex, ey + 4, '#fff6dc', 1, 2); S.dot(ex + 4, ey + 4, '#fff6dc', 1, 2); }
      if (race === 'undead') { S.dot(ex - 2, ey + 4, hex, 1, 3); S.dot(ex - 3, ey + 5, hex, 3, 1); }
      if (cls === 'rogue') S.put(S.poly([[H - 5, hy + 3], [H + 8, hy + 3], [H + 6, hy + 8], [H - 3, hy + 9]]), T);
    }
    // saç, sakal
    if (hair && (!hat || ['warrior', 'mage'].includes(cls))) {
      const cap = S.cut(S.el(H - 0.6, hy - 1.4, R + 1, R), S.poly([[H - 3, hy - 2.6], [H + 12, hy - 3.6], [H + 12, hy + 12], [H - 4, hy + 12]]));
      S.put(race === 'elf' ? S.or(cap, S.seg(H - 6, hy, H - 7, hy + 10, 4)) : race === 'orc' ? S.or(S.seg(H - 4, hy - 7, H - 9, hy - 9, 4), S.cut(cap, S.box(H - 12, hy, 9, 12))) : cap, hair);
      if (race === 'human') S.put(S.poly([[H - 1, hy - 8], [H + 7, hy - 7], [H + 6, hy - 2.6], [H + 3, hy - 4], [H, hy - 2]]), hair, { line: false });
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
    if (race === 'elf') S.put(S.poly([[H - 2, hy + 1], [H - 12, hy - 4], [H - 5, hy + 5]]), skin);
    if (race === 'orc' && cls !== 'guardian') S.put(S.poly([[H - 3, hy], [H - 10, hy - 2], [H - 4, hy + 4]]), skin);
    if (cls === 'mage' && hat) {
      S.put(S.poly([[H - 6, hy - 6], [H - 4, hy - 12], [H - 11, hy - 16], [H - 1, hy - 16], [H + 5, hy - 11], [H + 7, hy - 5]]), A);
      S.put(S.el(H, hy - 4.6, 12.5, 2.6), A); S.put(S.seg(H - 6.4, hy - 7, H + 6.4, hy - 7, 2.2), T);
    }
    if (cls === 'cult') {
      S.put(S.or(S.el(H - 1, hy, R + 2.4, R + 2.2), S.poly([[H, hy - 10], [H - 11, hy - 12], [H - 10, hy + 4]]), S.poly([[H - 10, hy + 2], [H - 12, hy + 12], [H + 6, hy + 12], [H + 8, hy + 2]])), A);
      S.put(S.el(H + 3, hy + 1, 5.4, 6), '#1c1322', { flat: true }); for (const x of [ex + 1, ex + 5]) { S.dot(x, ey, T, 2, 2); S.dot(x + 1, ey, '#ffe9ae'); }
    }
    if (cls === 'king') {
      S.put(S.poly([[H - 8.5, hy - 4], [H - 9.5, hy - 14], [H - 5, hy - 9], [H - 0.5, hy - 16], [H + 4, hy - 9], [H + 8.5, hy - 14], [H + 7.6, hy - 4]]), T);
      S.dot(ex - 1, ey - 8, '#ff6a3d', 2, 2); S.dot(ex - 6, ey - 7, '#4fb3a0', 2, 2); S.dot(ex + 4, ey - 7, '#4fb3a0', 2, 2);
      S.put(S.or(S.el(X - 5, sh - 3, 5, 3), S.el(X + 4, sh - 2.4, 4, 2.4)), '#d8cdbb');
    }
    if (o.kind === 'skeleton') S.put(S.cut(S.el(H - 0.5, hy - 2.6, R + 1.2, R), S.or(S.box(0, hy - 3, 48, 30), S.poly([[H + 2, hy - 12], [H + 9, hy - 10], [H + 5, hy - 6]]))), '#7d7466'); // kırık miğfer
    if (o.kind === 'skelArcher') S.put(S.cut(S.or(S.el(H - 1.4, hy - 1, R + 1.6, R + 1.6), S.poly([[H - 9, hy], [H - 11, hy + 9], [H - 5, hy + 7]])), S.poly([[H - 2.6, hy - 4], [H + 14, hy - 5], [H + 14, hy + 14], [H - 2.6, hy + 14]])), '#5d5470');

    if (o.head) o.head(m);

    // silah kolu ve silah
    const far = [X + w - 1.4, sh + 0.8]; nearArm();
    if (arm === 'bow') {
      const bh = [X + w + 6 + (atk || wind ? 1 : 0), sh + (atk || wind || cast ? 1 : 3)];
      weapon(S, 'bow', bh[0], bh[1], 0, { pull: wind || cast ? 6 : 0, wood: bones ? '#6e5a4c' : null, size: race === 'goblin' ? 0.72 : 1 });
      limbs.arm(S, far, [(far[0] + bh[0]) / 2, (far[1] + bh[1]) / 2 + (atk || wind ? 0 : 1.4)], bh, limb); if (atk || wind || cast) S.put(S.el(...near, limb.hand), limb.skin);
    } else {
      const [dx, dy, deg] = limbs.hold(pose, arm), hand = [X + w + dx + (walk && arm !== 'axe' ? step * 0.3 : 0) + (o.foe && wind && (dy < 0 || arm === 'staff') ? 3 : 0), sh + dy], up = dy < 0;
      weapon(S, arm, hand[0], hand[1], deg, { steel: o.kind === 'skeleton' ? '#a59a8c' : o.kind === 'smith' ? '#d2703a' : cls === 'king' ? '#c9b7dd' : o.steel, long: cls === 'king' ? 1.12 : 1, orb: o.orb ? o.orb : cls === 'cult' ? '#c25be0' : null });
      limbs.arm(S, far, up ? [X + w + 3.4, sh - 0.6] : [(far[0] + hand[0]) / 2 + (atk ? 0 : 0.8), (far[1] + hand[1]) / 2 + (atk ? 0.6 : 1.8)], hand, limb);
      if (plated) S.put(S.el(far[0] - 0.4, sh - 0.6, 3.2, 3), cls === 'warrior' ? A : T);
      if (cls === 'guardian') { // kalkan: yakın elde, gövdenin yanında; bacaklar görünür kalır
        const kx = X - 5 + (atk ? -2 : wind ? 2 : walk ? step * -0.25 : 0), ky = sh, shd = (d) => S.poly([[kx - 7 + d, ky + d], [kx + 6 - d, ky + d], [kx + 6 - d, ky + 8], [kx - 0.5, ky + 14.6 - d * 1.4], [kx - 7 + d, ky + 8]]);
        S.put(shd(0), T); S.put(shd(2), o.alt ? '#8c2c34' : C); S.put(S.poly([[kx - 0.5, ky + 3], [kx + 2, ky + 6.4], [kx - 0.5, ky + 10.4], [kx - 3, ky + 6.4]]), T);
      }
    }
    if (o.front) o.front(m);
    return S.finish();
  }
  G.pix.humanoid = humanoid; G.pix.ARM = ARM;
})();
