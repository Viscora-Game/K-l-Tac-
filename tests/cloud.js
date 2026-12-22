// run.js tarafından çağrılır: bulut kaydında hangi tarafın geçerli olduğu. Sunucu ve Google girişi yerine bellekte sahtesi durur.
module.exports = ({ state: S, cloud: C, backup }, assert) => {
  let doc = null, n = 0, me = null, online = true, sends = 0;
  const say = (job, ok, data = '', version = '') => globalThis.bulutCevap(job, ok, data, version);
  // Cevaplar eşzamanlı gelir; test sırası mikro görevlerle yürür
  globalThis.KulApp = {
    hesapVar: () => true, hesap: () => (me ? JSON.stringify(me) : ''), sakla() {}, saklanan: () => '',
    girisYap() { me = { id: 'a', mail: 'a@ornek.test' }; say('girisYap', true); }, cikisYap() { me = null; say('cikisYap', true); }, hesapSil() { if (!online) return say('hesapSil', false, 'ag'); doc = me = null; say('hesapSil', true); },
    bulutOku() { if (!online) say('bulutOku', false, 'ag'); else if (doc) say('bulutOku', true, doc.text, doc.v); else say('bulutOku', false, 'yok'); },
    bulutYaz(text, v) { if (!online) return say('bulutYaz', false, 'ag'); if ((doc ? doc.v : '') !== v) return say('bulutYaz', false, 'cakisma'); doc = { text, v: 'v' + ++n }; sends++; say('bulutYaz', true, '', doc.v); },
    bulutSil(v) { if (!online) return say('bulutSil', false, 'ag'); if (doc && doc.v !== v) return say('bulutSil', false, 'cakisma'); doc = null; say('bulutSil', true); },
  };
  // Başka cihazın yaptığı ilerleme
  const elsewhere = (gold) => { const f = JSON.parse(doc ? doc.text : backup.text()); f.save.gold = gold; doc = { text: JSON.stringify(f), v: 'x' + ++n }; };
  const cloudGold = () => JSON.parse(doc.text).save.gold, play = (gold) => { S.get().gold = gold; S.save(); };

  return (async () => {
    S.reset(); S.createHero('Test', 'human', 'mage'); play(500);
    await C.sync(); assert(!doc, 'girişsiz hiçbir şey yüklenmez');
    await C.signIn(); assert.equal(cloudGold(), 500, 'ilk girişte kayıt yüklenir'); const once = sends; await C.sync(); assert.equal(sends, once, 'değişmeyen kayıt yeniden yüklenmez');
    play(600); await C.flush(); assert.equal(cloudGold(), 600);
    elsewhere(900); await C.sync(); assert(S.get().gold === 900 && !C.clash(), 'burada oynanmadıysa diğer cihazın kaydı sorulmadan gelir');

    // İki tarafta da ilerleme: sorulur; sorulana kadar bulut değişmez
    play(1000); elsewhere(2000); await C.flush(); await new Promise((ok) => setTimeout(ok, 0)); assert(C.clash() && C.clash().save.gold === 2000 && S.get().gold === 1000 && cloudGold() === 2000);
    play(1001); await C.flush(); assert.equal(cloudGold(), 2000); await C.choose('cihaz'); assert(cloudGold() === 1001 && !C.clash());
    play(1002); elsewhere(3000); await C.sync(); await C.choose('bulut'); assert(S.get().gold === 3000 && cloudGold() === 3000 && !C.clash());

    // Savaş sürerken kayıt değişmez, sonra gelir
    elsewhere(3500); C.canSwap = () => false; await C.sync(); assert.equal(S.get().gold, 3000); C.canSwap = null; C.settle(); await new Promise((ok) => setTimeout(ok, 0)); assert.equal(S.get().gold, 3500);

    // İnternetsiz ilerleme durur, bağlanınca gider; bozuk ya da daha yeni sürüm kaydının üstüne yazılmaz
    online = false; play(4000); await C.flush(); assert.equal(cloudGold(), 3500); online = true; await C.sync(); assert.equal(cloudGold(), 4000);
    const good = doc; doc = { text: '{"game":"kul-taci","save":{"version":2}}', v: 'yeni' }; play(4100); await C.sync(); await C.flush(); assert.equal(doc.v, 'yeni'); doc = good; await C.sync(); assert.equal(cloudGold(), 4100);

    // İlerleme silinince buluttaki de silinir, internet yoksa bağlanınca; eski kayıt geri dönmez
    online = false; S.reset(); await C.sync(); online = true; await C.sync(); assert(!doc && !S.hasGame()); S.createHero('Yeni', 'elf', 'archer'); play(50); await C.sync(); assert.equal(cloudGold(), 50);
    // Yeni kurulumda hesaptaki kayıt gelir; başka hesaba geçince önce sorulur
    await C.signOut(); S.reset(); assert(doc, 'çıkıştan sonra silmek hesaba dokunmaz'); await C.signIn(); assert.equal(S.get().gold, 50);
    play(60); await C.signOut(); assert.equal(cloudGold(), 60); play(70); await C.signIn(); assert(C.clash(), 'çıkışta oynananla hesaptaki ayrı'); await C.choose('cihaz'); assert.equal(cloudGold(), 70);
    { const real = KulApp.hesapSil; let go; KulApp.hesapSil = () => { doc = null; go = () => say('hesapSil', false, 'iptal'); }; const p = C.remove(); await null; play(71); await C.flush(); await C.sync(); assert(!doc, 'silme sürerken kayıt yazılmaz'); go(); await p; await C.sync(); assert.equal(cloudGold(), 71, 'silmekten vazgeçilince kayıt geri yüklenir'); KulApp.hesapSil = real; }
    online = false; assert(!(await C.remove()).ok && C.who()); online = true; assert((await C.remove()).ok && !doc && !C.who() && S.hasGame(), 'hesap silinince cihazdaki ilerleme kalır');
    delete globalThis.KulApp; S.reset(); S.save();
  })();
};
