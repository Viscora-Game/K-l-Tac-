// Kül Kulesi'nin kendi düşmanları: altı bölüm, her birinde dört düşman ve bir boss. Yalnız kulede çıkarlar.
// note: düşmanın ne yaptığı; kule panelinde ve dizilimde yazar ki oyuncu ekibini ona göre seçsin. Yeni yetenek türleri ve trait: core/foe-skills.js
(function () {
  const D = globalThis.G.data, { melee, ranged, boss } = D.enemyKit, big = 1.5;
  const near = (note, name, kind, hp, atk, def, interval, o) => ({ ...melee(name, kind, hp, atk, def, interval, { big, ...o }), note }), far = (note, name, kind, hp, atk, def, interval, o) => ({ ...ranged(name, kind, hp, atk, def, interval, { big, ...o }), note });
  const chief = (note, name, kind, hp, atk, def, interval, o) => ({ ...melee(name, kind, hp, atk, def, interval, boss(o)), note });
  Object.assign(D.enemies, {
    // Zindan
    jailer:     near('En arkadaki yoldaşını kancayla yanına çeker.', 'Kancalı Gardiyan', 'jailer', 170, 14, 10, 1.6, { skills: ['chainhook'] }),
    cellRat:    near('Ön sırayı aşar, arkadakilere sıçrar.', 'Hücre Faresi', 'cellRat', 105, 13, 5, 1, { targeting: 'back', crit: 0.14, skills: ['ratleap'] }),
    ironMaiden: near('Önündekini içine kapatır: sersemletir ve kanatır.', 'Demir Bakire', 'ironMaiden', 215, 13, 17, 1.9, { skills: ['embrace'] }),
    cageBones:  far('Yan yana duranların üstüne kemik yağdırır.', 'Askılı Kafes', 'cageBones', 120, 12, 9, 1.7, { range: 4, targeting: 'cluster', skills: ['bonerain'] }),
    // Kitaplık
    tome:       near('Öfkesi en dolu yoldaşının öfkesini yutar.', 'Dişli Kitap', 'tome', 150, 14, 9, 1.4, { skills: ['devour'] }),
    bookworm:   near('Zırhı kemirir: ısırdığının savunması düşer.', 'Kitap Kurdu', 'bookworm', 185, 13, 8, 1.5, { skills: ['gnaw'] }),
    candelabra: far('Bütün düşmanlara kalkan verir. Önce onu söndür.', 'Gezen Şamdan', 'candelabra', 115, 11, 7, 1.7, { range: 4, targeting: 'cluster', skills: ['waxward'] }),
    inkwell:    far('Mürekkebi yan yana duranları yavaşlatır.', 'Mürekkep Hokkası', 'inkwell', 125, 12, 8, 1.6, { range: 4, targeting: 'cluster', skills: ['inkblot'] }),
    // Heykel Salonu
    gargoyle:    near('Taşa dönüp kalkan kuşanır, vuruşları üstüne çeker.', 'Oluk Canavarı', 'gargoyle', 200, 13, 15, 1.7, { skills: ['stoneform'] }),
    mirrorShard: far('Aynası parlarken yediği hasarın yarısını geri yollar.', 'Ayna Kırığı', 'mirrorShard', 130, 13, 8, 1.6, { range: 4, targeting: 'weakest', skills: ['reflect'] }),
    chessKnight: near('Arka sıraya sıçrar, indiği yoldaşı sersemletir.', 'Satranç Atı', 'chessKnight', 165, 14, 12, 1.4, { targeting: 'back', skills: ['checkmate'] }),
    stoneHand:   near('Yumruğu yan yana duranların hepsini ezer.', 'Taş El', 'stoneHand', 195, 15, 14, 1.9, { skills: ['stonefist'] }),
    // Kazan Dairesi
    boiler:    near('Yenilince patlar, yanındakileri haşlar.', 'Canlı Kazan', 'boiler', 205, 14, 13, 1.8, { trait: { kind: 'blast', name: 'Patlama', mult: 2, color: '#ff8a4a' }, skills: ['steamslam'] }),
    pipeSnake: far('Buharı bir hattın tamamını yakar.', 'Boru Yılanı', 'pipeSnake', 145, 13, 9, 1.6, { range: 4, targeting: 'front', skills: ['steamline'] }),
    stoker:    far('Kor fırlatır, yan yana duranları tutuşturur.', 'Ateşçi', 'stoker', 135, 13, 8, 1.6, { range: 4, targeting: 'cluster', skills: ['shovelfire'] }),
    sawGear:   near('Kestiği yer uzun süre kanar.', 'Testere Çark', 'sawGear', 140, 15, 10, 1.1, { crit: 0.14, skills: ['sawcut'] }),
    // Çan Katı
    bellGhoul:   near('Çanı çalınca bütün ekibin sersemler.', 'Çan Hortlağı', 'bellGhoul', 190, 13, 11, 1.8, { skills: ['bigbell'] }),
    nightOwl:    near('Canı en az kalana dalar, yaralıya ağır vurur.', 'Gece Baykuşu', 'nightOwl', 130, 15, 6, 1.2, { targeting: 'weakest', crit: 0.12, skills: ['swoop'] }),
    orrery:      far('Bütün düşmanları hızlandırır. Önce onu durdur.', 'Yıldız Çarkı', 'orrery', 125, 13, 8, 1.7, { range: 5, targeting: 'cluster', skills: ['starspin'] }),
    weathercock: near('Rüzgârı bir hattı geriye savurur.', 'Rüzgâr Horozu', 'weathercock', 160, 14, 9, 1.3, { skills: ['gust'] }),
    // Taç Katı
    emberGuard:   near('Bir kez küllerinden kalkar.', 'Kor Muhafız', 'emberGuard', 160, 15, 12, 1.5, { trait: { kind: 'rise', name: 'Küllerinden', part: 0.4 }, skills: ['embercut'] }),
    shade:        near('Vurdukça iyileşir. Onu uzatmadan bitir.', 'Taçlı Gölge', 'shade', 155, 15, 8, 1.3, { skills: ['lifesip'] }),
    livingThrone: near('Buyruğuyla bütün düşmanlar daha sert vurur.', 'Aç Taht', 'livingThrone', 240, 14, 16, 2, { skills: ['decree'] }),
    jester:       far('Bıçaklarını arkadakilere fırlatır, sık kritik vurur.', 'Kül Soytarısı', 'jester', 125, 14, 6, 1.2, { range: 5, targeting: 'back', crit: 0.25, skills: ['knives'] }),
    // Boss'lar
    towerWarden:  chief('Arkadakini kancayla çeker, hücrelerin kapısını açar.', 'Zindancı Başı', 'towerWarden', 560, 20, 15, 1.7, { skills: ['chainhook', 'opencells', 'slam'] }),
    towerScribe:  chief('Öfkeni yutar, mürekkebiyle ekibini yavaşlatır.', 'Başkâtip', 'towerScribe', 520, 19, 12, 1.5, { skills: ['devour', 'inkblot', 'callbooks'] }),
    towerMedusa:  chief('Bakışı bir hattı taşa çevirir, zırhı kemirir.', 'Mermer Yılan', 'towerMedusa', 560, 20, 15, 1.5, { skills: ['stonegaze', 'gnaw', 'fang'] }),
    towerFoundry: chief('Bir hattı yakar, erimiş zırhıyla kalkan kuşanır.', 'Dökümhane', 'towerFoundry', 640, 21, 18, 1.8, { skills: ['firebreath', 'waxward'] }),
    towerClock:   chief('Çanı herkesi sersemletir, zamanı düşmana hızlandırır.', 'Gece Yarısı', 'towerClock', 560, 23, 14, 1.4, { skills: ['bigbell', 'starspin', 'swoop'] }),
    towerKing:    chief('Vurdukça iyileşir, son anında muhafızlarını çağırır.', 'Taçsız Kral', 'towerKing', 640, 22, 16, 1.4, { skills: ['lifesip', 'firewave', 'decree'] }),
  });
  const skill = (name, cd, first, kind, o) => ({ name, unlock: 1, cd, first, kind, ...o });
  Object.assign(D.skills, {
    chainhook:  skill('Zincirli Kanca', 11, 4, 'hook', { mult: 0.8, stun: 1.2 }),
    ratleap:    skill('Lağım Sıçrayışı', 8, 1.5, 'leap', { mult: 1.3 }),
    embrace:    skill('Demir Kucak', 10, 3, 'strike', { mult: 0.9, stun: 1.6, dot: 0.3, dotDur: 4 }),
    bonerain:   skill('Kemik Yağmuru', 9, 4, 'strike', { mult: 1, splash: 1 }),
    devour:     skill('Sayfa Yutma', 11, 6, 'drain', { mult: 0.7, drain: 45 }),
    gnaw:       skill('Zırh Kemirme', 7, 3, 'gnaw', { mult: 1, cut: 0.7 }),
    waxward:    skill('Mum Zırhı', 12, 3, 'ward', { shield: 0.16 }),
    inkblot:    skill('Mürekkep Lekesi', 10, 4, 'foul', { mult: 0.8, splash: 1, slow: 0.6, dur: 4 }),
    stoneform:  skill('Taş Kesilme', 13, 3, 'taunt', { dur: 4, shield: 0.25 }),
    reflect:    skill('Ayna Parıltısı', 11, 3, 'mirror', { dur: 3.5, share: 0.5 }),
    checkmate:  skill('Şah Mat', 10, 2, 'leap', { mult: 1.2, stun: 1 }),
    stonefist:  skill('Taş Yumruk', 9, 4, 'strike', { mult: 1.2, splash: 1 }),
    steamslam:  skill('Kızgın Kapak', 9, 4, 'strike', { mult: 1.1, splash: 1, dot: 0.2, dotDur: 3 }),
    steamline:  skill('Kaynar Buhar', 9, 4, 'lane', { mult: 1.1, dot: 0.2, dotDur: 3 }),
    shovelfire: skill('Bir Kürek Kor', 9, 4, 'strike', { mult: 0.8, splash: 1, dot: 0.25, dotDur: 4 }),
    sawcut:     skill('Testere Dişi', 7, 3, 'strike', { mult: 1, dot: 0.4, dotDur: 5 }),
    bigbell:    skill('Büyük Çan', 13, 6, 'toll', { mult: 0.35, stun: 1 }),
    swoop:      skill('Sessiz Dalış', 9, 5, 'finish', { mult: 1, bonus: 1.4 }),
    starspin:   skill('Gök Dönüşü', 12, 4, 'buff', { stat: 'pace', mult: 1.35, dur: 5 }),
    gust:       skill('Poyraz', 10, 4, 'gust', { mult: 0.8, push: 2, stun: 0.5 }),
    embercut:   skill('Kor Kılıç', 8, 4, 'strike', { mult: 1.2, dot: 0.25, dotDur: 3 }),
    lifesip:    skill('Can Yudumu', 7, 3, 'sap', { mult: 1.4, share: 1 }),
    decree:     skill('Tahtın Buyruğu', 13, 4, 'buff', { stat: 'atk', mult: 1.3, dur: 5 }),
    knives:     skill('Bıçak Yağmuru', 8, 3, 'strike', { mult: 1.4 }),
    opencells:  skill('Hücre Kapıları', 15, 7, 'summon', { enemy: 'cellRat', count: 1 }),
    callbooks:  skill('Raflar Dökülür', 15, 8, 'summon', { enemy: 'tome', count: 1 }),
    stonegaze:  skill('Taş Bakış', 10, 4, 'lane', { mult: 1, stun: 1.3 }),
  });
  Object.assign(D.wraths, { towerWarden: 'Müebbet', towerScribe: 'Son Sayfa', towerMedusa: 'Mermer Sessizlik', towerFoundry: 'Eriyen Kat', towerClock: 'On İkinci Vuruş', towerKing: 'Adsız Taç' });
  Object.assign(D.bosses, {
    towerWarden:  { zone: { name: 'Zincir Süpürmesi', shape: 'row', mult: 1.4, stun: 0.6, color: '#d8a04c' }, zone2: { name: 'Hücre Duvarı', shape: 'ring', mult: 1.5, color: '#ff8a4a' }, phase: { name: 'Anahtarları fırlattı', haste: 0.88, summon: ['cellRat', 2] } },
    towerScribe:  { zone: { name: 'Kara Satır', shape: 'row', mult: 1.4, color: '#8a9aff' }, zone2: { name: 'Çift Sütun', shape: 'twin', mult: 1.4, color: '#c08cff' }, phase: { name: 'Defteri kapattı', shield: 0.14, power: 1.12 } },
    towerMedusa:  { zone: { name: 'Mermer Göz', shape: 'blast', mult: 1.5, stun: 1, color: '#6af0c0' }, zone2: { name: 'Yılan Çemberi', shape: 'ring', mult: 1.5, stun: 0.8, color: '#9af07a' }, phase: { name: 'Mermeri çatladı', haste: 0.82, heal: 0.08 } },
    towerFoundry: { zone: { name: 'Erimiş Oluk', shape: 'col', mult: 1.5, color: '#ff8a4a' }, zone2: { name: 'Döküm Kalıbı', shape: 'cross', mult: 1.6, color: '#ff5a3c' }, phase: { name: 'Kapakları açtı', shield: 0.15, power: 1.12, summon: ['stoker', 1] } },
    towerClock:   { zone: { name: 'Sarkaç', shape: 'row', mult: 1.5, stun: 0.6, color: '#ffe08c' }, zone2: { name: 'Akrep ile Yelkovan', shape: 'cross', mult: 1.5, stun: 0.6, color: '#c8a8ff' }, phase: { name: 'Yayını kurdu', haste: 0.78 } },
    towerKing:    { zone: { name: 'Taç Kırığı', shape: 'twin', mult: 1.5, color: '#ff8a4a' }, zone2: { name: 'Tacın Gölgesi', shape: 'cross', mult: 1.6, stun: 0.6, color: '#ff5a3c' }, phase: { name: 'Kılıcını iki eliyle tuttu', shield: 0.1, haste: 0.86, power: 1.1 }, last: { name: 'Muhafızlarını çağırdı', haste: 0.88, summon: ['emberGuard', 1] } },
  });
  // Kulenin bölümleri, alttan üste beşer kat. theme: js/art/tower/halls.js görünümü, music: çalan şarkı
  D.towerWings = [
    { name: 'Zindan', theme: 'cells', music: 'crypt', foes: ['jailer', 'cellRat', 'ironMaiden', 'cageBones'], boss: 'towerWarden' },
    { name: 'Kitaplık', theme: 'library', music: 'mirror', foes: ['tome', 'bookworm', 'candelabra', 'inkwell'], boss: 'towerScribe' },
    { name: 'Heykel Salonu', theme: 'statues', music: 'garden', foes: ['gargoyle', 'mirrorShard', 'chessKnight', 'stoneHand'], boss: 'towerMedusa' },
    { name: 'Kazan Dairesi', theme: 'boilers', music: 'forge', foes: ['boiler', 'pipeSnake', 'stoker', 'sawGear'], boss: 'towerFoundry' },
    { name: 'Çan Katı', theme: 'belfry', music: 'clock', foes: ['bellGhoul', 'nightOwl', 'orrery', 'weathercock'], boss: 'towerClock' },
    { name: 'Taç Katı', theme: 'crownhall', music: 'throne', foes: ['emberGuard', 'shade', 'livingThrone', 'jester'], boss: 'towerKing' },
  ];
})();
