// Hikâye sahnelerinin ortak parçaları. Sahne: { theme, actors: { kim: { x: 0-1, on: baştan sahnede, flip } }, steps, fire: ateşin yeri, reel: bitince oynayan sinematik }
// Adımlar: say(kim, söz) | enter | exit | walk {x} | emote {is} | pose {is} | strike {to} | fall (küle döner) | rise (külden doğar) | name {as}
//          crown {x, ember} (düşen taç ya da hatıra) | crack (kırılır, külü doğuya akar) | dark {v} | shake | flash | join | title {biome}
// Aktörler: hero = oyuncunun karakteri, diğerleri D.recruits, D.cast ya da D.enemies anahtarı. {hero} isimle değişir.
(function () {
  const D = globalThis.G.data;
  D.title = 'Crown of Ash'; // oyunun adı: logo, sekme başlığı ve menüler buradan okur
  // Savaşa girmeyen kişiler. ghost: külden yapılmış, üstünden kıvılcım kalkar
  const child = { look: { race: 'human', cls: 'cleric', id: 'maren' }, big: 0.8, ghost: true };
  D.cast = { ashGirl: { name: 'Külden Kız', ...child }, maren: { name: 'Maren', ...child }, aldren: { name: 'Aldren', look: { race: 'human', cls: 'king', id: 'aldren' }, big: 1.05, ghost: true } };

  const say = (who, text) => ({ do: 'say', who, text }), act = (kind, who, extra) => ({ do: kind, who, ...extra });
  const FAR = 0.77, on = (x, flip) => ({ x, flip, on: true }), late = (x = FAR) => ({ x, flip: true });
  const duel = (ally, foe) => ({ hero: on(0.16), [ally]: on(0.33), [foe]: late(0.76) });
  const meet = (ally, who) => ({ hero: on(0.18), [ally]: on(0.36), [who]: late(0.78) });
  // Boss devrilir, tacı (ya da rehin tuttuğu hatıra) düşer. before: kırılmadan önceki sözler
  const beaten = (foe, before = [], ember) => [act('fall', foe), act('crown', null, { x: 0.72, ember }), ...before, act('crack')];
  D.storyKit = { say, act, on, late, duel, meet, beaten,
    // Boss girişi: önce yol arkadaşı konuşur, sonra boss gelir
    intro: (theme, ally, foe, before, after, kind = 'shake') => ({ theme, actors: duel(ally, foe), steps: [say(ally, before), act(kind), act('enter', foe), say(...after)] }),
    // Boss sonu: devrilme, hatıra, bir çift söz
    memory: (theme, ally, foe, words, ...after) => ({ theme, actors: { ...duel(ally, foe), [foe]: on(0.76, true) }, steps: [...beaten(foe, [say(null, words)], true), ...after] }),
    // Yeni bölgeye varış: ad kartı ve kısa bir konuşma
    arrive: (biome, allies, ...steps) => ({ theme: D.biomes[biome].theme, actors: { hero: on(0.24), ...Object.fromEntries(allies.map((a, i) => [a, on([0.46, 0.7][i])])) }, steps: [act('title', null, { biome }), ...steps] }) };
  D.scenes = {};
})();
