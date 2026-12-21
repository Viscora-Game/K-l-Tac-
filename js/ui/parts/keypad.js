// Oyun klavyesi: dokunmatik cihazda yazı kutusu telefonun klavyesini açmaz, ekranın altında piksel tuşlar çıkar.
// Fare ve gerçek klavyeli cihazda kutu her zamanki gibi çalışır.
(function () {
  const G = globalThis.G, { h } = G.ui, touch = matchMedia('(pointer: coarse)');
  const ROWS = { tr: ['1234567890', 'QWERTYUIOPĞÜ', 'ASDFGHJKLŞİ', 'ZXCVBNMÖÇ'], en: ['1234567890', 'QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'] };
  let open = null; // { input, el, shift }

  function close() { if (!open) return; open.el.remove(); open.input.classList.remove('typing'); open = null; }
  function put(text) {
    const { input } = open, max = +input.getAttribute('maxlength') || 99;
    input.value = text.slice(0, max); input.dispatchEvent(new Event('input', { bubbles: true })); paint();
  }
  function press(k) {
    const v = open.input.value;
    if (k === 'del') put(v.slice(0, -1));
    else if (k === 'shift') { open.shift = !open.shift; paint(); }
    else if (k === ' ') { if (v && !v.endsWith(' ')) put(v + ' '); }
    else { const c = open.shift || !v || v.endsWith(' ') ? k : G.lang.low(k); open.shift = false; put(v + c); }
  }
  // Tuşlar bir kez kurulur; yazdıkça yalnız yazı ve harflerin büyüklüğü değişir
  function build(input) {
    const key = (k, label, cls = '') => h('button' + cls, { onclick: () => press(k) }, label), rows = ROWS[G.lang.now === 'tr' ? 'tr' : 'en'];
    const text = h('span'), hint = h('span.dim', null, input.placeholder), shiftKey = key('shift', '⇧', '.wide'), letters = [];
    const letter = (c) => { const b = key(c, c); letters.push([b, c]); return b; };
    const el = h('div.keypad', { onclick: (e) => { if (e.target === el) close(); } }, h('div.keypad-box.panel', null,
      h('p.keypad-text', null, text, h('i'), hint),
      rows.map((r, n) => h('div.keypad-row', null, [...r].map(letter), n === rows.length - 1 && key('del', '⌫', '.wide'))),
      h('div.keypad-row', null, shiftKey, key(' ', T`Boşluk`, '.space'), h('button.primary.wide', { onclick: close }, T`Tamam`))));
    return { el, text, hint, shiftKey, letters };
  }
  function paint() {
    const { input, shift, ui } = open, v = input.value, big = shift || !v || v.endsWith(' ');
    ui.text.textContent = v; ui.hint.hidden = !!v; ui.shiftKey.classList.toggle('on', shift);
    for (const [b, c] of ui.letters) b.textContent = big ? c : G.lang.low(c);
  }
  function show(input) {
    if (open && open.input === input) return;
    close();
    const ui = build(input); open = { input, el: ui.el, ui, shift: false }; input.classList.add('typing'); document.body.append(ui.el); paint();
  }
  // Kutuyu oyun klavyesine bağlar; dokunmatik değilse dokunmaz
  function attach(input) {
    if (!touch.matches) return input;
    input.readOnly = true; input.setAttribute('inputmode', 'none');
    input.addEventListener('click', () => show(input));
    return input;
  }
  G.keypad = { attach, close, isOpen: () => !!open };
})();
