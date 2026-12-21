// Kahramanın haritada bir düğümden diğerine yürüyüşü: yolu izleyen kesintisiz ve sabit hızlı hareket.
(function () {
  const G = globalThis.G, SPEED = 46, RAMP = 0.16; // harita pikseli/sn; başta ve sonda hızlanma payı

  // Başta hızlanır, ortada sabit gider, sonda yavaşlar (0-1)
  const ease = (q) => { const v = 1 / (1 - RAMP); return q < RAMP ? (v * q * q) / (2 * RAMP) : q > 1 - RAMP ? 1 - (v * (1 - q) ** 2) / (2 * RAMP) : v * (q - RAMP / 2); };

  // from/to: duruş yerleri, points: yolun noktaları (soldan sağa). at(sn) → { x, y, done }
  G.mapWalk = function (from, to, points) {
    const p = [...points].sort((a, b) => a.x - b.x), lift = 14; let n = 0;
    const road = (x) => { while (n < p.length - 2 && p[n + 1].x < x) n++; while (n > 0 && p[n].x > x) n--; const a = p[n], b = p[n + 1] || a, t = b.x > a.x ? Math.max(0, Math.min(1, (x - a.x) / (b.x - a.x))) : 0; return a.y + (b.y - a.y) * t + 2; };
    const smooth = (x) => (road(x - 6) + road(x - 3) + road(x) + road(x + 3) + road(x + 6)) / 5; // köşeler yumuşar
    // Adımlar x'e değil gidilen yola göre: dik yerde hızlanmaz
    const line = [], width = to.x - from.x; let len = 0;
    for (let i = 0; i <= 80; i++) {
      const x = from.x + (width * i) / 80, near = Math.min(1, (x - from.x) / lift), far = Math.min(1, (to.x - x) / lift), y0 = smooth(x), y1 = from.y + (y0 - from.y) * near, y = to.y + (y1 - to.y) * far, last = line[i - 1];
      if (last) len += Math.hypot(x - last.x, y - last.y); line.push({ x, y, at: len });
    }
    const time = Math.max(1, len / SPEED / (1 - RAMP));
    return { time, at(sec) {
      const d = ease(Math.min(1, sec / time)) * len; let i = 1; while (i < line.length - 1 && line[i].at < d) i++;
      const a = line[i - 1], b = line[i], t = b.at > a.at ? Math.min(1, (d - a.at) / (b.at - a.at)) : 1;
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, done: sec >= time };
    } };
  };
})();
