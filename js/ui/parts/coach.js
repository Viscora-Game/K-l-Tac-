// Öğretici: bir öğeyi aydınlatır, yanına kısa bir balon koyar. Adımlar js/data/guide.js'te.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui, key = (g) => 'g-' + g.id;
  let now = null, screen = null, beat = 0;
  const seen = (g) => { const l = S.get().seen || []; return l.includes('g-off') || l.includes(key(g)); };
  const root = () => document.getElementById('app');

  function close() { if (!now) return; clearInterval(now.timer); document.removeEventListener('click', now.tap, true); now.el.remove(); now = null; }
  function start(guide) {
    close(); const holes = [0, 1, 2, 3].map(() => h('i', { onclick: () => { if (!now.step.tap) next(); } })), ring = h('b.ring'), text = h('p'), btn = h('button.primary', { onclick: () => next() }, T`Anladım`), skip = h('button.mute', { onclick: () => { S.firstView('g-off'); G.track('tutorial_off', { guide: guide.id }); close(); } }, T`Öğreticiyi kapat`);
    const bubble = h('div.tip.panel', { role: 'dialog', 'aria-label': T`Öğretici` }, text, h('div.row', null, btn, skip)), el = h('div.coach' + (guide.slim ? '.slim' : ''), null, holes, ring, bubble);
    now = { guide, n: -1, el, holes, ring, bubble, text, btn, step: null, tap: (e) => { if (now && now.step.tap && now.target && now.target.contains(e.target)) next(); } };
    document.addEventListener('click', now.tap, true); root().append(el); now.timer = setInterval(place, 120); next();
  }
  function next() {
    if (!now) return; const g = now.guide; now.n++; if (now.n >= g.steps.length) { S.firstView(key(g)); close(); return; }
    now.step = g.steps[now.n]; now.text.textContent = now.step.text; now.btn.hidden = !!now.step.tap; now.miss = 0; place(); const at = now && (now.btn.hidden ? now.target : now.btn); if (at) at.focus({ preventScroll: true });
  }
  // slim rehber: ince şerit, step.dock ile ekranın üstüne ya da altına yaslanır, arkası az kararır; step.at'e uyan bütün öğeler birlikte aydınlanır
  // Aydınlık alanı ve balonu öğenin şimdiki yerine taşır; öğe yoksa adım atlanır
  function place() {
    if (!now) return; const all = [...document.querySelectorAll(now.step.at)].filter((n) => n.offsetWidth && !n.closest('.coach')), t = all[0], A = root().getBoundingClientRect(); now.target = t;
    if (!t || (now.step.tap && t.disabled)) { if (++now.miss > 8) { if (now.step.tap) close(); else next(); } return; }
    const rs = (now.guide.slim ? all : [t]).map((n) => n.getBoundingClientRect()), left = Math.min(...rs.map((n) => n.left)), top = Math.min(...rs.map((n) => n.top)), r = { left, top, width: Math.max(...rs.map((n) => n.right)) - left, height: Math.max(...rs.map((n) => n.bottom)) - top }, pad = 4, x = Math.max(0, r.left - A.left - pad), y = Math.max(0, r.top - A.top - pad), w = Math.min(A.width - x, r.width + pad * 2), hh = Math.min(A.height - y, r.height + pad * 2), W = A.width, H = A.height;
    const set = (n, l, tp, ww, h2) => Object.assign(n.style, { left: l + 'px', top: tp + 'px', width: Math.max(0, ww) + 'px', height: Math.max(0, h2) + 'px' });
    set(now.holes[0], 0, 0, W, y); set(now.holes[1], 0, y + hh, W, H - y - hh); set(now.holes[2], 0, y, x, hh); set(now.holes[3], x + w, y, W - x - w, hh); set(now.ring, x, y, w, hh);
    const b = now.bubble, bw = b.offsetWidth, bh = b.offsetHeight, g = 14, clamp = (v, m) => Math.max(8, Math.min(m - 8, v)); let bx, by;
    if (now.step.dock) { bx = W / 2 - bw / 2; by = now.step.dock === 'top' ? 0 : H; } else if (y + hh + g + bh < H) { bx = x + w / 2 - bw / 2; by = y + hh + g; } else if (y - g - bh > 0) { bx = x + w / 2 - bw / 2; by = y - g - bh; } else if (x + w + g + bw < W) { bx = x + w + g; by = y + hh / 2 - bh / 2; } else if (x - g - bw > 0) { bx = x - g - bw; by = y + hh / 2 - bh / 2; } else { // hiçbir yana sığmıyorsa öğeyi en az örten kenar
      const over = ([l, t2]) => { const p = clamp(l, W - bw), q = clamp(t2, H - bh); return Math.max(0, Math.min(p + bw, x + w) - Math.max(p, x)) * Math.max(0, Math.min(q + bh, y + hh) - Math.max(q, y)); };
      [bx, by] = [[0, H / 2 - bh / 2], [W, H / 2 - bh / 2], [W / 2 - bw / 2, H], [W / 2 - bw / 2, 0]].reduce((a, c) => (over(c) < over(a) ? c : a));
    }
    b.style.left = clamp(bx, W - bw) + 'px'; b.style.top = clamp(by, H - bh) + 'px'; now.el.classList.add('on');
  }
  const find = (name, cued) => D.guides.find((g) => g.screen === name && !!g.cue === cued && !seen(g) && g.when(S.get()) && (!cued || document.querySelector(g.cue + ':not([hidden])')));

  G.coach = {
    busy: () => !!now, close,
    back() { if (now) { if (now.step.tap) close(); else next(); } }, // geri tuşu ve Esc: okunan adımı geçer, dokunma isteyen rehberi sonraya bırakır
    // Dokunma isteyen adımda klavye de geçerli: boşluk ve Enter öğeye basar, savaşta karakterin kendi numarası da olur
    key(e) {
      if (now && e.key === 'Escape') return G.coach.back();
      if (!now || !now.step.tap || !now.target || now.target.disabled || now.el.contains(document.activeElement)) return;
      const ult = [...document.querySelectorAll('.ults .ult')].indexOf(now.target); if (!e.repeat && (e.key === ' ' || e.key === 'Enter' || (ult >= 0 && +e.key === ult + 1))) { e.preventDefault(); now.target.click(); }
    },
    enter(name) { close(); screen = name; if (!S.hasGame() || document.querySelector('.cloud-ask')) return; const g = find(name, false); if (g) start(g); else { beat = 7; G.coach.cue(name); } },
    // Savaş içinde sık çağrılır: beklenen öğe belirdiyse rehber açılır
    cue(name) { if (now || !screen || (beat = (beat + 1) % 8)) return; const g = find(name, true); if (g) start(g); },
    reset() { const s = S.get(); s.seen = (s.seen || []).filter((k) => !k.startsWith('g-')); s.guideAgain = true; S.save(); },
  };
})();
