// Hikâye bütünlüğü: her sahne bir bölüme bağlı, adımlardaki kişiler sahnede ve yol arkadaşları o ana kadar ekibe katılmış.
const assert = require('assert');
module.exports = (D) => {
  const ACTS = ['say', 'enter', 'exit', 'walk', 'emote', 'pose', 'strike', 'fall', 'rise', 'name', 'crown', 'crack', 'dark', 'shake', 'flash', 'join', 'title'], order = ['prologue'], joined = new Set(['hero', 'bram']);
  const check = (id, at) => {
    const s = D.scenes[id]; assert(s, id); assert(!order.includes(id) || id === 'prologue', id + ' iki kez bağlı'); order.push(id); if (s.reel) assert(D.reels[s.reel], id);
    for (const t of s.steps) { assert(ACTS.includes(t.do), id + ': ' + t.do); for (const k of [t.who, t.with, t.do === 'strike' && t.to]) if (k) assert(s.actors[k], `${id}: ${k} sahnede yok`); if (t.do === 'title') assert.equal(D.biomes[t.biome].theme, s.theme, id); }
    const news = s.steps.filter((t) => t.do === 'join').map((t) => t.who);
    for (const k in s.actors) { assert(k === 'hero' || D.recruits[k] || D.cast[k] || D.enemies[k], id + ': ' + k); if (D.recruits[k]) assert(joined.has(k) || news.includes(k), `${id} (bölüm ${at + 1}): ${k} henüz katılmadı`); }
    news.forEach((k) => { if (at >= 0) assert.equal(D.stages[at].recruit, k, id); joined.add(k); });
  };
  check('prologue', -1);
  D.stages.forEach((st, i) => { if (st.intro) check(st.intro, i); if (st.outro) check(st.outro, i); });
  for (const id in D.scenes) assert(order.includes(id), id + ' hiçbir bölüme bağlı değil');
  for (const k in D.recruits) assert(joined.has(k), k + ' hiç katılmıyor');
  D.biomes.forEach((b, i) => { const last = D.stages[i * D.perBiome + 9]; assert(last.intro && last.outro, b.name + ': boss girişi ya da sonu eksik'); });
};
