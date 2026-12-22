// Pasif özellikler: ırkların birbiriyle geçimi ve karakterin kökenine göre bölge yatkınlığı. Kurallar: core/bonds.js, görünümü: ui/parts/passives.js
(function () {
  const D = globalThis.G.data;
  D.bondRules = { feud: 0.02, friend: 0.02, strong: 0.06, weak: 0.06 }; // feud/friend: sahadaki her ırk çifti için bütün takımın canı, saldırısı ve savunması. strong/weak: karakterin saldırısı
  D.feuds = [
    { pair: ['elf', 'orc'], why: 'Yakılan ormanların hesabı kapanmadı.' },
    { pair: ['fae', 'drake'], why: 'Ejder ateşi peri korularını çok yaktı.' },
    { pair: ['wolfkin', 'undead'], why: 'Kurt burnu mezar kokusunu bir türlü affetmiyor.' },
  ];
  D.friends = [
    { pair: ['human', 'dwarf'], why: 'Surları birlikte ördüler.' },
    { pair: ['elf', 'fae'], why: 'Aynı ormanın çocukları.' },
    { pair: ['orc', 'wolfkin'], why: 'Aynı ateşin başında avlanırlar.' },
    { pair: ['undead', 'drake'], why: 'İkisi de unutulmuş çağlardan kaldı.' },
  ];
  // strong / weak: bölge temaları (biomes.js). Irkın kökeni aşağıda; bazı yoldaşlarınki ayrıdır
  D.origins = {
    road:  { name: 'Yolcu', desc: 'Hiçbir bölge yabancı değil, hiçbiri de yuva değil.', strong: [], weak: [] },
    frost: { name: 'Buz',    desc: 'Karda doğdu, sıcakta gücü erir.',            strong: ['ice'],                          weak: ['volcano', 'forge'] },
    ember: { name: 'Kor',    desc: 'Ateşin içinde rahattır, soğukta ağırlaşır.', strong: ['volcano', 'forge', 'throne'],   weak: ['ice', 'sunken'] },
    wild:  { name: 'Orman',  desc: 'Yeşilin olduğu yerde güçlenir.',            strong: ['forest', 'garden', 'fungal'],   weak: ['desert', 'volcano'] },
    stone: { name: 'Dağ',    desc: 'Taş tavan altında rahat eder, açık denizi sevmez.', strong: ['crypt', 'clock', 'vault'], weak: ['coast', 'storm'] },
    steppe: { name: 'Bozkır', desc: 'Güneşe ve toza alışkındır, ıslaklık onu yorar.', strong: ['ash', 'desert', 'sun'],     weak: ['swamp', 'ice'] },
    dusk:  { name: 'Gece',   desc: 'Karanlıkta görür, parlak ışıkta sendeler.',  strong: ['crypt', 'void', 'blood'],       weak: ['sun', 'mirror'] },
  };
  const OF = { human: 'road', elf: 'wild', dwarf: 'stone', orc: 'steppe', undead: 'dusk', wolfkin: 'frost', drake: 'ember', fae: 'wild' };
  for (const r in OF) D.races[r].origin = OF[r];
  const OWN = { sigrun: 'frost', zahir: 'steppe', cemre: 'steppe', azra: 'dusk' };
  for (const id in OWN) D.recruits[id].origin = OWN[id];
})();
