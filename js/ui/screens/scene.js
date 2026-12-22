// Hikâye sahnesi: adımları sırayla oynatır, konuşma baloncuğu, bölge kartı, katılma pankartı ve hızlı geçiş.
// Adım sözlüğü js/data/story-kit.js başında; oyuncuların canlandırması js/ui/parts/stage-play.js içinde.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h, calm, loop } = G.ui, { screens, go } = G.app;
  const TYPE = 0.026; // harf başına saniye

  screens.scene = ({ id, next }) => {
    const sc = D.scenes[id], still = calm(), hero = S.get().chars.hero;
    const info = (k) => (k === 'hero' ? { name: hero.name, look: S.lookOf(hero), big: 1 } : D.recruits[k] ? { name: D.recruits[k].name, look: S.lookOf({ ...D.recruits[k], id: k }), big: 1 }
      : D.cast[k] ? { big: 1, ...D.cast[k] } : { name: D.enemies[k].name, look: D.enemies[k].look, big: D.enemies[k].big || 1, foe: true });
    const actors = Object.entries(sc.actors).map(([k, a]) => ({ k, ...info(k), tx: a.x, x: a.on ? a.x : 1.2, on: !!a.on, flip: !!a.flip }));
    G.bestiary.meet(Object.keys(sc.actors).filter((k) => D.enemies[k] && !D.cast[k] && !D.recruits[k]));
    const play = G.stagePlay({ theme: sc.theme, actors, still, fire: sc.fire });
    const canvas = h('canvas', { 'aria-hidden': 'true' }), who = h('b'), text = h('p'), bubble = h('div.bubble', { hidden: true }, who, text), banner = h('div.banner.panel', { hidden: true, role: 'status' }), card = h('div.region-card', { hidden: true, role: 'status' });
    const skip = h('button.skip', { onclick: (e) => { e.stopPropagation(); finish(); } }, T`Sahneyi geç`);
    const el = h('section.scene', { onclick: tap }, canvas, h('div.bars', { 'aria-hidden': 'true' }), bubble, card, banner, h('p.tapnote', null, T`Hızlı geçmek için dokun`), skip);
    let i = -1, t = 0, dur = 0, line = null, W = 0, H = 0, stop = null, over = false;

    function finish() { if (over) return; over = true; if (sc.reel) go('cinema', { reel: sc.reel, next }); else next(); }
    function advance() {
      i++; t = 0; line = null; bubble.hidden = banner.hidden = card.hidden = true; play.talk(null);
      const s = sc.steps[i]; if (!s) return finish();
      const a = play.find(s.who);
      if (s.do === 'say') {
        line = { full: s.text.replaceAll('{hero}', hero.name), a }; dur = 1.3 + line.full.length * 0.062;
        if (a) { play.look(a); play.face(a); play.talk(a, true); }
        who.textContent = a ? a.name : ''; who.hidden = !a; bubble.hidden = false; bubble.classList.toggle('narrator', !a); bubble.classList.toggle('spirit', !!(a && a.ghost)); place(); text.textContent = '';
      } else if (s.do === 'title') {
        const n = s.biome, b = D.biomes[n]; card.replaceChildren(h('small', null, T`${n + 1}. bölge`), h('b', null, b.name), h('i', null, b.desc)); card.hidden = false; dur = 2.6; G.sfx('stamp');
      } else if (s.do === 'join') {
        const d = D.recruits[s.who];
        banner.replaceChildren(G.sprites.portrait(S.lookOf({ ...d, id: s.who }), 96), h('span', null, h('b', null, T`${d.name} ekibe katıldı`), h('small', null, `${D.races[d.race].name} ${D.classes[d.cls].name}`)));
        banner.hidden = false; dur = 2.8; G.sfx('join'); if (a) play.join(a);
      } else dur = play.act(s.do, a, s);
    }
    // İlk dokunuş yazıyı tamamlar, ikincisi sonraki adıma geçer
    function tap() {
      if (over) return;
      if (line && text.textContent.length < line.full.length) { t = line.full.length * TYPE; text.textContent = line.full; play.talk(null); return; }
      play.settle(); advance();
    }
    const keys = (e) => { if (e.key === 'Escape') finish(); else if ((e.key === ' ' || e.key === 'Enter') && e.target !== skip) tap(); else return false; return true; };
    // Baloncuğu tam metne göre ölçer, konuşanın üstüne koyar, ekrandan taşırmaz
    function place() {
      text.style.width = text.style.height = ''; text.textContent = line.full; bubble.style.left = '0px';
      const r = text.getBoundingClientRect(), k = el.getBoundingClientRect().width / W || 1; text.style.width = Math.ceil(r.width / k) + 1 + 'px'; text.style.height = Math.ceil(r.height / k) + 'px';
      const bw = bubble.offsetWidth, bh = bubble.offsetHeight, at = line.a ? play.spot(line.a) : { x: W / 2, head: H * 0.42 }, left = Math.max(10, Math.min(W - bw - 10, at.x - bw / 2));
      bubble.style.left = left + 'px'; bubble.style.bottom = Math.min(H * 0.92 - bh - 8, at.head) + 'px';
      bubble.style.setProperty('--tail', Math.max(12, Math.min(bw - 28, at.x - left - 8)) + 'px');
    }
    function frame(dt) {
      if (!W) return; t += dt;
      if (line) { const n = Math.min(line.full.length, Math.floor(t / TYPE)); if (text.textContent.length < n) { text.textContent = line.full.slice(0, n); if (line.a && n % 3 === 0) G.sfx('talk'); if (n === line.full.length) play.talk(null); } }
      play.draw(dt); if (t >= dur && !G.screenLock.blocked()) advance();
    }
    function fit() {
      W = el.clientWidth; H = el.clientHeight; if (!W) return; play.fit(canvas, W, H);
      if (line) { const cur = text.textContent; place(); text.textContent = cur; }
    }
    return { bare: true, music: [sc.music || sc.theme], el, keys, resize: fit,
      mount() { fit(); advance(); stop = loop(frame); },
      destroy() { over = true; if (stop) stop(); } };
  };
})();
