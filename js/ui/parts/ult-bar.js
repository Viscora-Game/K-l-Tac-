// Savaşın altındaki büyük yetenek çubuğu: portre öfkeyle dolar, dolunca dokunarak kullanılır. 1-6 tuşları da çalışır, A otomatiği açar (açıldıysa). always: sonsuz nöbet, Oto açıldıktan sonra hep açıktır ve düğme yalnız durumu gösterir.
(function () {
  const G = globalThis.G, D = G.data, S = G.state, { h } = G.ui;

  G.ultBar = function (b, onUse, always = false) {
    const order = S.get().order, units = b.units.filter((u) => u.charId).sort((x, y) => order.indexOf(x.charId) - order.indexOf(y.charId));
    const slots = units.map((u, i) => {
      const k = S.ultOf(S.get().chars[u.charId]), fill = h('i.rage'), note = h('small', null, k.name), el = h('button.ult', { 'data-sfx': 'none', title: `${k.name}: ${k.desc}`, onclick: () => use(i) }, fill, !u.ult && G.sprites.ui('lock', 24), G.sprites.portrait(u.look, 48), h('span', null, h('b', null, u.name), note));
      return { u, k, el, fill, note, state: '', label: '' };
    });
    const auto = h('button.auto', { role: 'switch', onclick: toggle }, h('b', null, T`Oto`), h('small'));
    const el = h('footer.ults', { 'aria-label': T`Büyük yetenekler` }, h('div.ult-row', null, slots.map((s) => s.el)), auto);

    function use(i) { const s = slots[i]; if (!s || !G.ults.order(b, s.u.id)) return false; S.firstView('ult'); onUse(s.u); update(); return true; }
    function toggle() { if (!S.autoOpen() || always) return; S.setOpt('autoUlt', !S.opt('autoUlt')); paintAuto(); }
    function paintAuto() { const open = S.autoOpen(), need = D.ultRules.autoStage; b.auto = always ? open : S.autoUlt(); auto.disabled = !open || always; auto.classList.toggle('locked', !open); auto.setAttribute('aria-checked', String(b.auto)); auto.setAttribute('aria-label', open ? T`Büyük yetenekleri otomatik kullan` : T`Otomatik kullanım ${need}. bölümü geçince açılır`); auto.lastChild.textContent = !open ? T`Bölüm ${need}` : b.auto ? T`Açık` : T`Kapalı`; }
    function update() {
      const boss = G.ults.charging(b), fresh = !b.auto && !(S.get().seen || []).includes('ult'); // ilk kullanıma kadar ne yapacağını söyler
      for (const s of slots) {
        const { u } = s, shut = !u.ult, ready = G.ults.ready(u), state = u.dead ? 'dead' : ready ? (u.order ? 'queued' : boss && s.k.hits ? 'ready break' : 'ready') : shut ? 'shut' : '', label = u.dead ? T`Düştü` : state === 'ready break' ? T`Şimdi kır!` : state === 'ready' && fresh ? T`Dokun!` : shut ? (b.event && b.event.silent ? T`Bu katta kapalı` : T`Sv ${s.k.unlock}`) : s.k.name;
        s.fill.style.transform = `scaleY(${u.dead || shut ? 0 : u.energy / 100})`;
        if (state !== s.state || !s.el.dataset.on) { s.el.dataset.on = 1; if (ready && !s.state) G.sfx('ready'); s.state = state; s.el.className = 'ult ' + state; s.el.disabled = !ready || u.order; s.el.setAttribute('aria-label', `${u.name}, ${s.k.name}${ready ? T`, hazır` : shut ? ', ' + T`${s.k.unlock}. seviyede açılır` : ''}`); }
        if (label !== s.label) s.note.textContent = s.label = label;
      }
    }
    paintAuto(); update();
    return { el, update, keys: (e) => { if (e.key === 'a' || e.key === 'A') { toggle(); return true; } return e.key >= '1' && e.key <= '6' && use(e.key - 1); } };
  };
})();
