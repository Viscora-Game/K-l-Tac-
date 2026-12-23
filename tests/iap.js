// run.js tarafından çağrılır: satın alma. Google Play'in yerine bellekte sahtesi durur.
module.exports = async ({ data: D, state: S, iap, ads, shop, backup }, assert) => {
  S.reset(); delete S.get().bought; S.get().gems = 0; S.createHero('Test', 'human', 'mage'); assert(!iap.on() && (await iap.settle()) === null && (await iap.buy('elmas_100')) === 'iptal', 'tarayıcıda satın alma yok');
  let list = [], n = 0, next = 'tamam', online = true, cut = false, ended = 0; const say = (job, ok, data) => setTimeout(() => globalThis.bulutCevap(job, ok, data, ''), 0), tok = () => 'uzun-uzun-jeton-' + String(++n).padStart(24, '0');
  globalThis.KulApp = {
    sakla() {}, saklanan: () => '', reklamHazir: () => false, reklamBasla() { throw new Error('reklamsızda reklam yüklenmez'); }, alimUrunler: (j) => say('alimUrunler', true, JSON.stringify(Object.fromEntries(JSON.parse(j).map((k) => [k, '₺1'])))),
    alimListe: () => say('alimListe', online, JSON.stringify(list)),
    alimYap(sku) { if (next !== 'iptal') list.push({ sku, jeton: tok(), tamam: next !== 'bekliyor', islendi: false }); say('alimYap', next === 'tamam', next); },
    alimBitir(jeton, tuket) { if (cut) return say('alimBitir', false, 'ag'); ended++; const p = list.find((x) => x.jeton === jeton); if (tuket) list = list.filter((x) => x !== p); else p.islendi = true; say('alimBitir', true, ''); },
  };
  const gems = () => S.get().gems, skus = D.shop.filter((o) => o.cost.real).map((o) => o.cost.real); assert.equal(new Set(skus).size, 4); assert(D.shop.filter((o) => o.cost.real).every((o) => !shop.quote(o.id).ok && !shop.buy(o.id)), 'gerçek paralı ürün mağaza kuralıyla alınamaz');
  assert(skus.every(iap.sold)); const all = KulApp.alimUrunler; KulApp.alimUrunler = () => say('alimUrunler', true, '{"reklamsiz":"R$1"}'); await iap.load(); assert.equal(skus.filter(iap.sold).join(), 'reklamsiz', 'o ülkede satılmayan paket gizlenir'); KulApp.alimUrunler = all;
  await iap.load(); assert(skus.every((k) => iap.price(k) === '₺1'));
  assert.equal(await iap.buy('elmas_100'), 'tamam'); assert(gems() === 100 && !list.length && ended === 1); await iap.settle(); assert.equal(gems(), 100);
  next = 'iptal'; assert.equal(await iap.buy('elmas_100'), 'iptal'); assert.equal(gems(), 100);
  // Teslim haberi gitmediyse: elmas bir kez verilir, haber sonra yeniden gönderilir
  next = 'tamam'; cut = true; assert.equal(await iap.buy('elmas_280'), 'tamam'); assert(gems() === 380 && list.length === 1); await iap.settle(); assert.equal(gems(), 380); cut = false; await iap.settle(); assert(gems() === 380 && !list.length, 'iki kez verilmez');
  // Bekleyen ödeme onaylanınca gelir
  next = 'bekliyor'; assert.equal(await iap.buy('elmas_100'), 'bekliyor'); assert.equal(gems(), 380); list[0].tamam = true; assert.equal((await iap.settle()).gems, 100); assert.equal(gems(), 480);
  // Kayıt yazılamazsa teslim edildi denmez
  next = 'tamam'; const put = localStorage.setItem; localStorage.setItem = () => { throw new Error('dolu'); }; assert.equal(await iap.buy('elmas_100'), 'hata'); assert(gems() === 480 && list.length === 1); localStorage.setItem = put; await iap.settle(); assert(gems() === 580 && !list.length);
  // İki iş üst üste: dönüşte kendiliğinden sorulurken alınan ürün de sayılır
  const same = iap.settle(); assert.equal(await iap.buy('elmas_100'), 'tamam'); await same; assert.equal(gems(), 680); assert.equal(await Promise.all([iap.buy('elmas_100'), iap.buy('elmas_100')]).then(String), 'tamam,iptal'); assert.equal(gems(), 780);

  // Reklamsız: geçiş reklamı yok, ödüller izlemeden; internetsizken sürer, iade edilince kapanır
  assert(!ads.ready()); assert.equal(await iap.buy('reklamsiz'), 'tamam'); assert(iap.has('reklamsiz') && list[0].islendi && ads.ready() && (await ads.reward())); ads.poll(); S.get().adGames = 9; await ads.between(); assert.equal(S.get().adGames, 9);
  online = false; assert.equal(await iap.settle(), null); assert(iap.has('reklamsiz')); online = true; list = []; await iap.settle(); assert(!iap.has('reklamsiz') && !ads.ready());

  // Yedek ve kayıtlar arası geçiş
  const copy = backup.parse(backup.text()); assert.deepEqual(copy.bought, S.get().bought); assert.deepEqual(backup.parse(JSON.stringify({ game: 'kul-taci', save: { ...S.get(), bought: [null, 3, { id: 5, n: 1 }, { id: 'a', n: -4 }] } })).bought, []);
  const old = { ...copy, bought: copy.bought.slice(0, 1), gems: 7 }; assert(iap.carry(S.get(), old) && old.gems === 7 + 780 - 100 && old.bought.length === copy.bought.length && !iap.carry(S.get(), old), 'seçilmeyen kayıttaki satın alınmış elmas kaybolmaz');
  // Yeni oyun: harcanmamış satın alınmış elmas kalır; hero yokken gelen ödeme bekler
  S.get().gems = 90; S.reset(); assert(!S.hasGame() && gems() === 90); S.init(); assert(!S.hasGame() && gems() === 90, 'kapatılıp açılınca da durur'); list.push({ sku: 'elmas_100', jeton: tok(), tamam: true, islendi: false }); assert((await iap.settle()).wait && gems() === 90); S.createHero('Test', 'elf', 'archer'); await iap.settle(); assert.equal(gems(), 190);
  delete S.get().bought; delete globalThis.KulApp; S.reset(); assert.equal(gems(), 0);
};
