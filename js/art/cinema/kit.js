// Çekimlerin ortak araçları: oyuncular, kül, ışık, kaleler. k'nın içeriği için shots-old.js'e bak.
(function () {
  const G = globalThis.G, { hash, mix, light, dark, battlement } = G.shapes, P = G.sprites;

  // (Boss çizimleri zaten büyüktür, olduğu gibi kullanılır.) 48'lik çizimi köşeleri yumuşatarak iki katına çıkarır: büyük karakterin pikselleri de sahneyle aynı boyda olur
  function twice({ n, px }) {
    const at = (x, y) => (x < 0 || y < 0 || x >= n || y >= n || !px[y * n + x] ? '' : String(px[y * n + x])), N = n * 2, out = new Array(N * N).fill(null);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const p = px[y * n + x], u = at(x, y - 1), d = at(x, y + 1), l = at(x - 1, y), q = at(x + 1, y), pick = (on, yy, xx) => (on ? px[yy * n + xx] || null : p), odd = u !== d && l !== q, i = y * 2 * N + x * 2;
      out[i] = pick(odd && l === u, y, x - 1); out[i + 1] = pick(odd && u === q, y, x + 1); out[i + N] = pick(odd && l === d, y, x - 1); out[i + N + 1] = pick(odd && d === q, y, x + 1);
    }
    return { n: N, px: out };
  }
  const WALK = ['walk0', 'pass', 'walk1', 'passB'], stand = (g, cv, x, y) => g.drawImage(cv, Math.round(x - cv.width / 2), Math.round(y - cv.height * (23 / 24)));

  const bigArt = (name, draw, pose) => P.memo(`shot:${name}:${pose}`, () => { const a = draw(pose); return P.toCanvas(a.n > 48 ? a : twice(a)); }), farArt = (kind, pose) => P.memo(`shot:far:${kind}:${pose}`, () => P.tone(P.toCanvas(G.art.character({ kind }, pose)), 0.45, 0.42));

  G.shotKit = {
    WALK,
    actor(k, look, x, y, size, o) { G.field.shadow(k.g, x, y, size); P.draw(k.g, look, x, y, size, o); },
    // İki kat büyük oyuncu; draw(poz) → { n, px }
    big(k, name, draw, pose, x, y) { G.field.shadow(k.g, x, y, 110); stand(k.g, bigArt(name, draw, pose), x, y); },
    // Uzaktaki oyuncu: aynı boyda, karanlıkta kalmış
    far(k, kind, pose, x, y) { stand(k.g, farArt(kind, pose), x, y); },
    bigArt, farArt,
    // Yağan kül ya da yükselen kor (fall eksi ise)
    ash(k, n, colors, fall = 9, side = 5) {
      const wrap = (v, m) => ((v % m) + m) % m;
      for (let i = 0; i < n; i++) { const s = 0.6 + hash(i, 3) * 0.9; k.r(wrap(hash(i, 2) * k.W - k.t * side * s + Math.sin(k.t + i) * 3, k.W), wrap(hash(i, 1) * k.H + k.t * fall * s, k.H), s > 1.1 ? 2 : 1, 1, colors[i % colors.length]); }
    },
    glow(k, x, y, rad, color, a) { const g = k.g.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, `rgba(${color},${a})`); g.addColorStop(1, `rgba(${color},0)`); k.g.fillStyle = g; k.g.fillRect(x - rad, y - rad, rad * 2, rad * 2); },
    // top: surların durduğu zemin, foot: duvarın indiği yer (öndeki tepenin arkasında kalmalı ki kale havada durmasın)
    castle(r, x, top, foot, s, c, seed, ruin) {
      const w = Math.round(28 * s), T0 = Math.round(top - (18 + hash(seed, 1) * 7) * s), towers = [[-4, 9, 30 + hash(seed, 2) * 10], [w * 0.36, 10, 44 + hash(seed, 3) * 12], [w - 5, 9, 28 + hash(seed, 4) * 12]];
      // yıkık duvar: her sütun farklı yerden kopmuş, üstünde kül birikmiş
      const broken = (X, T, W, col, sd) => { for (let j = 0; j < W; j++) { const cut = Math.round(hash(sd, 5) * 8 * s * (hash(sd, 6) > 0.5 ? j / W : 1 - j / W) + hash(sd + j, 7) * 3); r(X + j, T + cut, 1, foot - T - cut, j > W * 0.7 ? dark(col, 0.2) : col); r(X + j, T + cut, 1, 1, '#a39da2'); } };
      if (ruin) broken(x, T0, w, c, seed); else { battlement(r, x, T0, w, foot, c); }
      for (const [i, [dx, tw, th]] of towers.entries()) {
        const X = Math.round(x + dx), W = Math.round(tw * s), mid = X + Math.floor(W / 2), sd = seed * 7 + i, col = light(c, 0.05), T = Math.round(top - th * s * (ruin ? 0.55 + hash(sd, 3) * 0.4 : 1));
        if (ruin) { broken(X, T, W, col, sd); if (hash(sd, 8) > 0.35) r(mid - 1, T + Math.round(11 * s), 2, 3, '#26242f'); continue; }
        battlement(r, X, T, W, foot, col); r(X + W - 2, T, 2, foot - T, dark(c, 0.18));
        const roof = Math.round(11 * s); for (let j = 0; j < roof; j++) { const q = Math.round(((j + 1) / roof) * (W / 2 + 1)); r(mid - q, T - 2 - roof + j, q, 1, mix(c, '#a0485a', 0.6)); r(mid, T - 2 - roof + j, q, 1, mix(c, '#7a3440', 0.45)); }
        const pole = Math.round(5 * s); r(mid, T - 2 - roof - pole, 1, pole, c); r(mid + 1, T - 2 - roof - pole, Math.max(2, Math.round(4 * s)), 2, '#c98a34');
        for (let n = 0; n < 3; n++) if (hash(sd, n + 9) > 0.25) r(mid - 1, T + 4 + Math.round(n * 8 * s), 2, 3, '#ffc56a');
      }
    },
  };
})();
