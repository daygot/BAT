/* War of Ages — data layer (plain JS, attaches to window.WOA) */
(function () {
  // ── Regions (8) ─────────────────────────────────────────────
  const REGIONS = {
    EASIA: { key: 'EASIA', name: 'East Asia',        short: 'East Asia',   ink: '#3f7d5a', mono: 'EA', glyph: '龍' },
    MEDIT: { key: 'MEDIT', name: 'Mediterranean',    short: 'Mediterr.',   ink: '#9a6a1f', mono: 'ME', glyph: 'Ω' },
    MIDE:  { key: 'MIDE',  name: 'Middle East',       short: 'Middle East', ink: '#2f6f86', mono: 'MD', glyph: '☾' },
    AFRIC: { key: 'AFRIC', name: 'Sub-Saharan Africa',short: 'Africa',     ink: '#b5642a', mono: 'AF', glyph: '⌘' },
    AMER:  { key: 'AMER',  name: 'The Americas',       short: 'Americas',   ink: '#2d8079', mono: 'AM', glyph: '☉' },
    WEUR:  { key: 'WEUR',  name: 'Western Europe',     short: 'W. Europe',  ink: '#3a5a8c', mono: 'WE', glyph: '✠' },
    EEUR:  { key: 'EEUR',  name: 'Eastern Europe',     short: 'E. Europe',  ink: '#8a3b5a', mono: 'EE', glyph: '☦' },
    SASIA: { key: 'SASIA', name: 'South & SE Asia',    short: 'S. Asia',    ink: '#a8602c', mono: 'SA', glyph: 'ॐ' },
  };

  // ── Eras (5) ────────────────────────────────────────────────
  const ERAS = {
    ANCIENT: { key: 'ANCIENT', name: 'Ancient',      span: '3000–500 BCE',  short: 'Ancient' },
    CLASSIC: { key: 'CLASSIC', name: 'Classical',    span: '500 BCE–500 CE',short: 'Classical' },
    MEDIEV:  { key: 'MEDIEV',  name: 'Medieval',      span: '500–1400 CE',   short: 'Medieval' },
    EARLYM:  { key: 'EARLYM',  name: 'Early Modern',  span: '1400–1800 CE',  short: 'Early Modern' },
    MODERN:  { key: 'MODERN',  name: 'Modern',        span: '1800–1950 CE',  short: 'Modern' },
  };

  // ── Positions (6) ───────────────────────────────────────────
  const POSITIONS = [
    { key: 'commander',  name: 'Commander',  abbr: 'CMD', weight: 0.25, blurb: 'Base attack & army morale', tags: ['Emperor','Conqueror','Warlord'] },
    { key: 'strategist', name: 'Strategist', abbr: 'STR', weight: 0.20, blurb: 'Synergy activation & hidden combos', tags: ['Philosopher','Scholar','Tactician','Advisor'] },
    { key: 'general',    name: 'General',    abbr: 'GEN', weight: 0.20, blurb: 'Battlefield effectiveness', tags: ['General','Admiral','Revolutionary'] },
    { key: 'troops',     name: 'Troops',     abbr: 'TRP', weight: 0.15, blurb: 'Raw fighting force & endurance', tags: ['Warrior Culture','Berserker','Empire Builder'] },
    { key: 'allies',     name: 'Allies',     abbr: 'ALY', weight: 0.10, blurb: 'Diplomatic & cross-region buffs', tags: ['Diplomat','Coalition Builder','Merchant'] },
    { key: 'ideology',   name: 'Ideology',   abbr: 'IDE', weight: 0.10, blurb: 'Morale, loyalty & clash events', tags: ['Prophet','Reformer','Radical','Philosopher'] },
  ];

  // ── Roster ─────────────────────────────────────────────────
  // [name, region, era, [tags], pr, civ]
  const R = (name, region, era, tags, pr, civ) => ({ name, region, era, tags, pr, civ: civ || '' });
  const ROSTER_RAW = [
    // Commanders
    R('Genghis Khan','EASIA','MEDIEV',['Conqueror','Warlord','Coalition Builder'],96,'Mongol'),
    R('Julius Caesar','MEDIT','CLASSIC',['Emperor','General','Tactician'],95,'Rome'),
    R('Alexander the Great','MEDIT','CLASSIC',['Conqueror','General','Scholar'],95,'Greece'),
    R('Napoleon Bonaparte','WEUR','MODERN',['Emperor','General','Tactician'],93,'France'),
    R('Qin Shi Huang','EASIA','CLASSIC',['Emperor','Conqueror'],88,'China'),
    R('Cyrus the Great','MIDE','CLASSIC',['Emperor','Diplomat'],86,'Persia'),
    R('Attila the Hun','EEUR','CLASSIC',['Warlord','Berserker'],84,'Huns'),
    R('Shaka Zulu','AFRIC','MODERN',['Conqueror','Warlord'],82,'Zulu'),
    R('Chandragupta Maurya','SASIA','CLASSIC',['Emperor','General'],80,'India'),
    R('Mansa Musa','AFRIC','MEDIEV',['Emperor','Diplomat'],78,'Mali'),
    R('Montezuma II','AMER','EARLYM',['Emperor','Warlord'],70,'Aztec'),
    R('Harald Hardrada','WEUR','MEDIEV',['Warlord','Berserker'],74,'Norse'),
    R('Timur','MIDE','MEDIEV',['Conqueror','Warlord'],85,'Timurid'),
    R('Pachacuti','AMER','MEDIEV',['Emperor','Empire Builder'],76,'Inca'),
    // Strategists
    R('Sun Tzu','EASIA','CLASSIC',['Tactician','Scholar'],92,'China'),
    R('Zhuge Liang','EASIA','CLASSIC',['Advisor','Scholar','Tactician'],88,'China'),
    R('Aristotle','MEDIT','CLASSIC',['Philosopher','Scholar'],90,'Greece'),
    R('Chanakya','SASIA','CLASSIC',['Advisor','Scholar','Tactician'],84,'India'),
    R('Machiavelli','MEDIT','EARLYM',['Advisor','Scholar'],82,'Italy'),
    R('Sun Bin','EASIA','CLASSIC',['Tactician','Scholar'],76,'China'),
    R('Belisarius','EEUR','MEDIEV',['Tactician','General'],80,'Byzantine'),
    R('Sima Yi','EASIA','CLASSIC',['Advisor','Tactician'],78,'China'),
    R('Ibn Khaldun','MIDE','MEDIEV',['Scholar','Philosopher'],79,'Arabia'),
    R('Frederick the Great','EEUR','EARLYM',['Tactician','Emperor'],83,'Prussia'),
    R('Cao Cao','EASIA','CLASSIC',['Tactician','General','Warlord'],81,'China'),
    R('Thucydides','MEDIT','CLASSIC',['Scholar','Advisor'],72,'Greece'),
    // Generals
    R('Hannibal Barca','MEDIT','CLASSIC',['General','Tactician'],90,'Carthage'),
    R('Yi Sun-sin','EASIA','EARLYM',['Admiral','General'],86,'Korea'),
    R('Khalid ibn al-Walid','MIDE','MEDIEV',['General','Conqueror'],85,'Arabia'),
    R('Subotai','EASIA','MEDIEV',['General','Tactician'],84,'Mongol'),
    R('Duke of Wellington','WEUR','MODERN',['General'],80,'Britain'),
    R('Georgy Zhukov','EEUR','MODERN',['General','Tactician'],83,'Rus'),
    R('Vo Nguyen Giap','SASIA','MODERN',['General','Revolutionary'],78,'Vietnam'),
    R('Scipio Africanus','MEDIT','CLASSIC',['General','Tactician'],82,'Rome'),
    R('Erwin Rommel','WEUR','MODERN',['General','Tactician'],79,'Germany'),
    R('Saladin','MIDE','MEDIEV',['General','Emperor','Diplomat'],86,'Arabia'),
    R('Toyotomi Hideyoshi','EASIA','EARLYM',['Conqueror','General'],79,'Japan'),
    R('Ulysses S. Grant','AMER','MODERN',['General','Emperor'],76,'USA'),
    // Troops
    R('Spartan Warriors','MEDIT','CLASSIC',['Berserker','Warrior Culture'],84,'Greece'),
    R('Mongol Horsemen','EASIA','MEDIEV',['Berserker','Warrior Culture'],88,'Mongol'),
    R('Roman Legions','MEDIT','CLASSIC',['Warrior Culture','Empire Builder'],90,'Rome'),
    R('Viking Raiders','WEUR','MEDIEV',['Berserker','Warrior Culture'],82,'Norse'),
    R('Janissaries','MIDE','EARLYM',['Warrior Culture','Empire Builder'],80,'Ottoman'),
    R('Samurai','EASIA','MEDIEV',['Warrior Culture','Berserker'],83,'Japan'),
    R('Zulu Impis','AFRIC','MODERN',['Warrior Culture','Berserker'],78,'Zulu'),
    R('Jaguar Warriors','AMER','EARLYM',['Warrior Culture','Berserker'],75,'Aztec'),
    R('Swiss Pikemen','WEUR','EARLYM',['Warrior Culture','Mercenary'],74,'Swiss'),
    R('Gurkhas','SASIA','MODERN',['Warrior Culture','Berserker'],76,'Nepal'),
    R('Mamluk Cavalry','MIDE','MEDIEV',['Warrior Culture','Empire Builder'],79,'Egypt'),
    R('Persian Immortals','MIDE','ANCIENT',['Warrior Culture','Empire Builder'],81,'Persia'),
    // Allies
    R('Cleopatra VII','MEDIT','CLASSIC',['Diplomat','Coalition Builder'],84,'Egypt'),
    R('Kublai Khan','EASIA','MEDIEV',['Coalition Builder','Emperor'],86,'Mongol'),
    R('Henry the Navigator','WEUR','EARLYM',['Coalition Builder','Merchant'],72,'Iberia'),
    R('Otto von Bismarck','WEUR','MODERN',['Diplomat','Coalition Builder'],82,'Germany'),
    R('Zheng He','EASIA','EARLYM',['Diplomat','Merchant','Admiral'],80,'China'),
    R('Marco Polo','MEDIT','MEDIEV',['Merchant','Diplomat'],70,'Venice'),
    R('Mehmed II','MIDE','EARLYM',['Coalition Builder','Conqueror'],84,'Ottoman'),
    R("Lorenzo de' Medici",'MEDIT','EARLYM',['Merchant','Diplomat'],71,'Italy'),
    R('Nzinga of Ndongo','AFRIC','EARLYM',['Diplomat','Coalition Builder'],76,'Ndongo'),
    R('Tokugawa Ieyasu','EASIA','EARLYM',['Coalition Builder','General'],81,'Japan'),
    // Ideology
    R('Confucius','EASIA','CLASSIC',['Philosopher','Reformer'],88,'China'),
    R('Karl Marx','WEUR','MODERN',['Philosopher','Radical'],85,'Germany'),
    R('Mahatma Gandhi','SASIA','MODERN',['Reformer','Philosopher'],86,'India'),
    R('Plato','MEDIT','CLASSIC',['Philosopher','Scholar'],87,'Greece'),
    R('Thomas Jefferson','AMER','EARLYM',['Reformer','Philosopher'],78,'USA'),
    R('Mao Zedong','EASIA','MODERN',['Radical','Warlord'],80,'China'),
    R('Vladimir Lenin','EEUR','MODERN',['Radical','Reformer'],81,'Rus'),
    R('Joan of Arc','WEUR','MEDIEV',['Prophet','General'],79,'France'),
    R('Robespierre','WEUR','EARLYM',['Radical','Reformer'],70,'France'),
    R('Buddha','SASIA','CLASSIC',['Philosopher','Prophet'],84,'India'),
    R('Rousseau','WEUR','EARLYM',['Philosopher','Reformer'],74,'France'),
    R('Che Guevara','AMER','MODERN',['Radical','Revolutionary'],75,'Cuba'),
  ];

  // ── helpers: deterministic hash for stable jitter ───────────
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0);
  }
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  function initials(name) {
    const stop = { of: 1, the: 1, ibn: 1, al: 1, de: 1, "de'": 1 };
    const parts = name.split(/[\s-]+/).filter(w => !stop[w.toLowerCase()]);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  const TAG_STATS = {
    'Conqueror':        { PWR: 10, CMD: 6,  VAL: 5 },
    'Warlord':          { PWR: 12, VAL: 8,  DIP: -4 },
    'Emperor':          { CMD: 12, DIP: 6,  GUI: 3 },
    'Berserker':        { PWR: 8,  VAL: 12, GUI: -6 },
    'Warrior Culture':  { VAL: 11, PWR: 6 },
    'Empire Builder':   { CMD: 8,  DIP: 5 },
    'General':          { PWR: 6,  CMD: 8,  GUI: 5 },
    'Admiral':          { GUI: 6,  CMD: 5,  VAL: 4 },
    'Tactician':        { GUI: 13, PWR: 2 },
    'Scholar':          { GUI: 10, DIP: 4 },
    'Philosopher':      { GUI: 8,  DIP: 10, PWR: -6 },
    'Advisor':          { GUI: 11, DIP: 5 },
    'Diplomat':         { DIP: 14, GUI: 4,  PWR: -4 },
    'Coalition Builder':{ DIP: 12, CMD: 4 },
    'Merchant':         { DIP: 10, GUI: 5 },
    'Prophet':          { DIP: 12, CMD: 6 },
    'Reformer':         { DIP: 9,  GUI: 6 },
    'Radical':          { DIP: 8,  PWR: 4,  CMD: -4 },
    'Revolutionary':    { PWR: 6,  VAL: 7,  DIP: 4 },
    'Mercenary':        { PWR: 5,  VAL: 5,  DIP: -6 },
  };
  const STAT_KEYS = ['PWR', 'CMD', 'GUI', 'VAL', 'DIP'];
  const STAT_LABELS = { PWR: 'Power', CMD: 'Command', GUI: 'Guile', VAL: 'Valor', DIP: 'Diplomacy' };

  function computeStats(fig) {
    const out = {};
    STAT_KEYS.forEach((k, i) => {
      let v = fig.pr * 0.66 + 16;
      fig.tags.forEach(t => { const b = TAG_STATS[t]; if (b && b[k]) v += b[k]; });
      const j = (hash(fig.name + k) % 9) - 4; // -4..4
      out[k] = clamp(Math.round(v + j), 34, 99);
    });
    return out;
  }

  function eligiblePositions(fig) {
    return POSITIONS.filter(p => p.tags.some(t => fig.tags.includes(t))).map(p => p.key);
  }

  // build enriched roster
  const ROSTER = ROSTER_RAW.map(f => {
    const stats = computeStats(f);
    return {
      ...f,
      id: f.name,
      init: initials(f.name),
      stats,
      eligible: eligiblePositions(f),
      regionInk: REGIONS[f.region].ink,
      regionName: REGIONS[f.region].name,
      eraName: ERAS[f.era].name,
      tier: f.pr >= 88 ? 'Legendary' : f.pr >= 78 ? 'Elite' : f.pr >= 62 ? 'Notable' : 'Historic',
    };
  });

  function poolFor(positionKey) {
    return ROSTER.filter(f => f.eligible.includes(positionKey));
  }

  // weighted power of a figure for a given position (favors relevant stats)
  const POS_STAT = {
    commander: ['PWR', 'CMD'], strategist: ['GUI', 'DIP'], general: ['PWR', 'CMD', 'GUI'],
    troops: ['VAL', 'PWR'], allies: ['DIP', 'GUI'], ideology: ['DIP', 'CMD'],
  };
  function figurePower(fig, positionKey) {
    const keys = POS_STAT[positionKey] || STAT_KEYS;
    const avg = keys.reduce((s, k) => s + fig.stats[k], 0) / keys.length;
    return fig.pr * 0.5 + avg * 0.5;
  }

  // ── Battlegrounds ──────────────────────────────────────────
  const BATTLEGROUNDS = [
    { key: 'steppe', name: 'Steppe Plains', terrain: 'Endless grass; cavalry rules.',
      buff: 'Cavalry cultures +20%', debuff: 'Heavy infantry −10%',
      mult: (sq) => bgMult(sq, ['Mongol','Persia','Egypt','Huns'], ['Greece','Rome','Swiss']) },
    { key: 'jungle', name: 'Dense Jungle', terrain: 'Choked canopy; ambush country.',
      buff: 'Aztec / Zulu / SE-Asian +15%', debuff: 'European armies −10%',
      mult: (sq) => bgMult(sq, ['Aztec','Zulu','Vietnam','Nepal','Inca'], ['Rome','France','Britain','Germany','Norse']) },
    { key: 'mountain', name: 'Mountain Pass', terrain: 'Narrow defiles favour the dug-in.',
      buff: 'All defenders +15%', debuff: 'Conquerors −5%',
      mult: (sq) => bgMultTag(sq, [], ['Conqueror'], 0.15) },
    { key: 'coast', name: 'Coastal Siege', terrain: 'Salt wind and siege towers.',
      buff: 'Admirals on team +20%', debuff: 'Landlocked civ −10%',
      mult: (sq) => bgMultTag(sq, ['Admiral'], [], 0.20) },
    { key: 'desert', name: 'Desert Campaign', terrain: 'Sun-scorched dunes, no water.',
      buff: 'Arab / Persian / Egyptian +15%', debuff: 'Norse / Russian −12%',
      mult: (sq) => bgMult(sq, ['Arabia','Persia','Egypt','Ottoman'], ['Norse','Rus']) },
    { key: 'walls', name: 'City Walls', terrain: 'Stone ramparts and boiling oil.',
      buff: 'Siege empires +15%', debuff: 'Nomadic cultures −10%',
      mult: (sq) => bgMult(sq, ['Rome','Ottoman','Byzantine','China'], ['Mongol','Huns']) },
  ];
  function squadList(sq) { return Object.values(sq).filter(Boolean); }
  function bgMult(sq, buffCivs, debuffCivs) {
    let m = 1;
    squadList(sq).forEach(f => {
      if (buffCivs.includes(f.civ)) m += 0.04;
      if (debuffCivs.includes(f.civ)) m -= 0.025;
    });
    return clamp(m, 0.82, 1.22);
  }
  function bgMultTag(sq, buffTags, debuffTags, amt) {
    let m = 1;
    squadList(sq).forEach(f => {
      if (buffTags.some(t => f.tags.includes(t))) m += amt * 0.5;
      if (debuffTags.some(t => f.tags.includes(t))) m -= 0.02;
    });
    return clamp(m, 0.85, 1.25);
  }

  // ── Synergies ──────────────────────────────────────────────
  // each: detect(squad) -> bool ; returns {name, pct, kind, note}
  const has = (sq, name) => squadList(sq).some(f => f.name === name);
  const countRegion = (sq, r) => squadList(sq).filter(f => f.region === r).length;
  const countCiv = (sq, c) => squadList(sq).filter(f => f.civ === c).length;
  const countTag = (sq, t) => squadList(sq).filter(f => f.tags.includes(t)).length;
  const erasOf = (sq) => new Set(squadList(sq).map(f => f.era)).size;

  const SYNERGY_DEFS = [
    { name: 'Dragon Court',     kind: 'buff',    pct: 12, note: 'Two or more East Asian figures', test: sq => countRegion(sq, 'EASIA') >= 2 },
    { name: 'Sons of Rome',     kind: 'buff',    pct: 20, note: 'Caesar marches with the Legions', test: sq => has(sq, 'Julius Caesar') && has(sq, 'Roman Legions') },
    { name: 'Steppe Riders',    kind: 'buff',    pct: 30, note: 'Genghis rides with Mongol Horsemen', test: sq => has(sq, 'Genghis Khan') && has(sq, 'Mongol Horsemen') },
    { name: 'Viking Brotherhood',kind: 'buff',   pct: 15, note: 'Two or more Norse figures', test: sq => countCiv(sq, 'Norse') >= 2 },
    { name: 'Philosopher Kings',kind: 'buff',    pct: 18, note: 'Aristotle and Plato confer', test: sq => has(sq, 'Aristotle') && has(sq, 'Plato') },
    { name: 'Silk Road Pact',   kind: 'buff',    pct: 25, note: 'Zheng He & Marco Polo open the road', test: sq => has(sq, 'Zheng He') && has(sq, 'Marco Polo') },
    { name: "Warlord's Gambit", kind: 'risk',    pct: 10, note: 'Three or more Conqueror tags', test: sq => countTag(sq, 'Conqueror') >= 3 },
    { name: 'East Meets West',  kind: 'buff',    pct: 8,  note: 'Asian Commander + European General', test: sq => sq.commander && ['EASIA','SASIA','MIDE'].includes(sq.commander.region) && sq.general && ['WEUR','EEUR','MEDIT'].includes(sq.general.region) },
    { name: 'Mandate of Heaven',kind: 'buff',    pct: 22, note: 'East-Asian Emperor + Confucian ideology', test: sq => sq.commander && sq.commander.region === 'EASIA' && sq.commander.tags.includes('Emperor') && has(sq, 'Confucius') },
    { name: "People's Revolution",kind: 'buff',  pct: 18, note: 'Radical ideology + Revolutionary general', test: sq => sq.ideology && sq.ideology.tags.includes('Radical') && sq.general && sq.general.tags.includes('Revolutionary') },
    { name: 'Age Gap Clash',    kind: 'penalty', pct: -5, note: 'Four or more eras under one banner', test: sq => erasOf(sq) >= 4 },
    { name: 'Pax Romana',       kind: 'buff',    pct: 10, note: 'Roman Commander + a Diplomat ally', test: sq => sq.commander && sq.commander.civ === 'Rome' && sq.allies && sq.allies.tags.includes('Diplomat') },
  ];

  function detectSynergies(squad) {
    return SYNERGY_DEFS.filter(s => { try { return s.test(squad); } catch (e) { return false; } });
  }

  // ── Scoring ─────────────────────────────────────────────────
  function scoreSquad(squad, battleground, rngSeed) {
    let base = 0;
    POSITIONS.forEach(p => {
      const f = squad[p.key];
      if (f) base += figurePower(f, p.key) * p.weight;
    });
    // base ~ 34..99 → scale toward an NBA-like 50..120 score
    const syn = detectSynergies(squad);
    const synTotal = syn.reduce((s, x) => s + x.pct, 0) / 100;
    const bg = battleground ? battleground.mult(squad) : 1;
    const noise = rngSeed != null ? ((hash('' + rngSeed) % 700) / 100 - 3.5) : 0; // -3.5..3.5
    const final = base * (1 + synTotal) * bg + noise;
    return { base, syn, synTotal, bg, final: Math.max(0, final) };
  }

  // ── Enemy generation ───────────────────────────────────────
  function pick(arr, rng) { return arr[Math.floor(rng() * arr.length)]; }
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  function generateEnemy(seed, avoidNames) {
    const rng = mulberry32(seed || 1234);
    const avoid = new Set(avoidNames || []);
    const squad = {};
    POSITIONS.forEach(p => {
      let pool = poolFor(p.key).filter(f => !avoid.has(f.name) && !squadList(squad).some(s => s.name === f.name));
      // random draw — a fair, varied foe (keeps outcomes close & debate-baity)
      squad[p.key] = pool[Math.floor(rng() * pool.length)];
    });
    return squad;
  }

  // grade from final score
  function gradeFor(score) {
    if (score >= 96) return { letter: 'S', label: 'Immortal', color: '#8f2d22' };
    if (score >= 86) return { letter: 'A', label: 'Conqueror', color: '#b08a2e' };
    if (score >= 74) return { letter: 'B', label: 'Contender', color: '#3a5a8c' };
    if (score >= 60) return { letter: 'C', label: 'Skirmisher', color: '#3f7d5a' };
    return { letter: 'D', label: 'Footnote', color: '#6b5d48' };
  }

  window.WOA = {
    REGIONS, ERAS, POSITIONS, ROSTER, BATTLEGROUNDS,
    STAT_KEYS, STAT_LABELS, SYNERGY_DEFS,
    poolFor, figurePower, detectSynergies, scoreSquad, generateEnemy, gradeFor,
    squadList, initials, hash, mulberry32,
  };
})();
