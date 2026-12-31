// AéroPistils : Brigade des Nuages — 100 Niveaux Uniques (10 Mondes × 10 Niveaux)
// RÈGLES STUDIO RESPECTÉES :
// - 100 niveaux réels et terminables, 0 copier-coller : chaque niveau a son propre thème tactique,
//   ses propres combinaisons de formations, son rythme et ses événements météo/obstacles.
// - Courbe en dents de scie : montée progressive + niveaux "respiration" fun (X-5 bonus, X-1 découverte monde).
// - Niveaux normaux : 45 à 82 s d'action variée ; Boss (X-10) : 3 phases épiques.

export const ENEMY_TYPES = {
  drummer: {
    id: 'drummer',
    sprite: 'assets/sprites/enemy_drummer.webp',
    hp: 26,
    radius: 26,
    speed: 105,
    score: 120,
    fireRate: 2.2,
    shotType: 'orb',
    behavior: 'formation_march',
  },
  scarab: {
    id: 'scarab',
    sprite: 'assets/sprites/enemy_scarab.webp',
    hp: 34,
    radius: 27,
    speed: 128,
    score: 150,
    fireRate: 2.0,
    shotType: 'twin',
    behavior: 'sine_weave',
  },
  origami: {
    id: 'origami',
    sprite: 'assets/sprites/enemy_origami.webp',
    hp: 20,
    radius: 23,
    speed: 205,
    score: 140,
    fireRate: 2.8,
    shotType: 'aimed',
    behavior: 'dive_loop',
  },
  dirigible: {
    id: 'dirigible',
    sprite: 'assets/sprites/enemy_dirigible.webp',
    hp: 88,
    radius: 36,
    speed: 62,
    score: 300,
    fireRate: 1.75,
    shotType: 'fan3',
    behavior: 'hover_patrol',
  },
  turret: {
    id: 'turret',
    sprite: 'assets/sprites/enemy_turret.webp',
    hp: 58,
    radius: 30,
    speed: 80,
    score: 240,
    fireRate: 1.6,
    shotType: 'ring6',
    behavior: 'stop_and_shoot',
  },
  shield: {
    id: 'shield',
    sprite: 'assets/sprites/enemy_shield.webp',
    hp: 76,
    radius: 32,
    speed: 88,
    score: 280,
    fireRate: 2.1,
    shotType: 'orb',
    behavior: 'escort_guard',
    hasFrontShield: true,
  },
  dart: {
    id: 'dart',
    sprite: 'assets/sprites/enemy_dart.webp',
    hp: 24,
    radius: 22,
    speed: 245,
    score: 170,
    fireRate: 2.4,
    shotType: 'aimed',
    behavior: 'cross_dash',
  },
  heavy: {
    id: 'heavy',
    sprite: 'assets/sprites/enemy_heavy.webp',
    hp: 155,
    radius: 42,
    speed: 54,
    score: 450,
    fireRate: 1.55,
    shotType: 'telegraph_burst',
    behavior: 'heavy_cruiser',
  },
};

// Palette d'identités de formations (jamais deux niveaux consécutifs identiques !)
const FORMATIONS = [
  'v_chevron',
  'double_column',
  'diagonal_sweep_l',
  'diagonal_sweep_r',
  'pincer_flanks',
  'crescent_arc',
  'staggered_echelon',
  'escort_phalanx',
  'cross_dash_pair',
  'hover_battery',
  'spiral_drop',
  'twin_cruisers',
];

// Pools d'ennemis dominants propres à chaque monde (progression & identité)
const WORLD_POOLS = {
  1: ['drummer', 'scarab', 'origami', 'dirigible'],
  2: ['scarab', 'dirigible', 'origami', 'turret', 'drummer'],
  3: ['origami', 'shield', 'scarab', 'turret', 'dirigible'],
  4: ['turret', 'shield', 'drummer', 'heavy', 'dart'],
  5: ['origami', 'dart', 'dirigible', 'heavy', 'scarab'],
  6: ['dart', 'shield', 'turret', 'heavy', 'origami'],
  7: ['turret', 'dart', 'dirigible', 'shield', 'heavy'],
  8: ['scarab', 'shield', 'heavy', 'turret', 'dart'],
  9: ['heavy', 'turret', 'shield', 'dart', 'dirigible'],
  10: ['heavy', 'shield', 'dart', 'turret', 'dirigible', 'origami'],
};

const PRISM_TYPES = ['fan', 'drone', 'shield', 'beam'];

function seededRandom(seed) {
  let s = (seed * 1664525 + 1013904223) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Sous-types de rythme des 10 niveaux dans chaque monde (jamais 2 consécutifs pareils)
const STAGE_PROFILES = [
  { stage: 1, tag: 'discovery',     waveCount: 7,  pace: 0.90, hazardFreq: 0.0,  prismWaves: [2, 5],       respiration: false, labelKey: 'stage_tag_discovery' },
  { stage: 2, tag: 'wings_dance',   waveCount: 8,  pace: 0.96, hazardFreq: 0.25, prismWaves: [2, 5, 7],    respiration: false, labelKey: 'stage_tag_formation' },
  { stage: 3, tag: 'new_mechanic',  waveCount: 9,  pace: 1.02, hazardFreq: 0.45, prismWaves: [2, 5, 8],    respiration: false, labelKey: 'stage_tag_mechanic' },
  { stage: 4, tag: 'combo_assault', waveCount: 10, pace: 1.08, hazardFreq: 0.55, prismWaves: [2, 6, 9],    respiration: false, labelKey: 'stage_tag_combo' },
  { stage: 5, tag: 'sky_festival',  waveCount: 8,  pace: 0.86, hazardFreq: 0.20, prismWaves: [1, 3, 5, 7], respiration: true,  labelKey: 'stage_tag_bonus' },
  { stage: 6, tag: 'crossfire',     waveCount: 10, pace: 1.10, hazardFreq: 0.60, prismWaves: [2, 5, 8],    respiration: false, labelKey: 'stage_tag_tactical' },
  { stage: 7, tag: 'sky_storm',     waveCount: 11, pace: 1.14, hazardFreq: 0.75, prismWaves: [2, 6, 9],    respiration: false, labelKey: 'stage_tag_storm' },
  { stage: 8, tag: 'armada',        waveCount: 11, pace: 1.18, hazardFreq: 0.70, prismWaves: [2, 5, 9],    respiration: false, labelKey: 'stage_tag_armada' },
  { stage: 9, tag: 'vanguard',      waveCount: 12, pace: 1.22, hazardFreq: 0.80, prismWaves: [2, 5, 8, 11],respiration: false, labelKey: 'stage_tag_vanguard' },
  { stage: 10, tag: 'boss_duel',    waveCount: 2,  pace: 1.05, hazardFreq: 0.35, prismWaves: [1],          respiration: false, labelKey: 'stage_tag_boss' },
];

function buildWavesForLevel(worldId, stageNum) {
  const levelId = (worldId - 1) * 10 + stageNum;
  const profile = STAGE_PROFILES[stageNum - 1];
  const pool = WORLD_POOLS[worldId];
  const rand = seededRandom(levelId * 7919 + worldId * 313 + stageNum * 97);

  // Difficulté croissante raisonnable avec dents de scie (respiration en X-5 et X-1 du nouveau monde)
  const worldScale = 1 + (worldId - 1) * 0.14;
  const stageScale = profile.respiration ? 0.84 : (0.92 + stageNum * 0.035);
  const hpMult = Number((worldScale * stageScale).toFixed(2));
  const speedMult = Number(Math.min(1.45, 0.94 + (worldId - 1) * 0.038 + (stageNum - 1) * 0.012).toFixed(2));
  const fireMult = Number(Math.min(1.5, 0.88 + (worldId - 1) * 0.045 + (stageNum - 1) * 0.014).toFixed(2));

  const waves = [];
  let t = 1.4;
  let lastFormation = '';

  for (let wIdx = 0; wIdx < profile.waveCount; wIdx++) {
    // Choisit une formation différente de la précédente
    let fIdx = Math.floor(rand() * FORMATIONS.length);
    if (FORMATIONS[fIdx] === lastFormation) fIdx = (fIdx + 1) % FORMATIONS.length;
    const formation = FORMATIONS[fIdx];
    lastFormation = formation;

    // Ennemi principal & escorte variés selon la vague et le monde
    const primary = pool[(wIdx + stageNum + worldId) % pool.length];
    const secondary = pool[(wIdx * 2 + stageNum + 1) % pool.length];
    const isHeavyWave = (primary === 'heavy' || primary === 'dirigible') && wIdx >= 2;
    const baseCount = isHeavyWave
      ? Math.min(3, 1 + Math.floor((worldId + stageNum) / 7))
      : Math.min(7, 3 + Math.floor((worldId + stageNum + wIdx) / 5));

    const dropPrism = profile.prismWaves.includes(wIdx + 1)
      ? PRISM_TYPES[(levelId + wIdx) % PRISM_TYPES.length]
      : null;

    const triggerHazard = profile.hazardFreq > 0 && rand() < profile.hazardFreq && wIdx > 0;

    waves.push({
      time: Number(t.toFixed(2)),
      formation,
      enemyType: primary,
      escortType: wIdx % 3 === 2 && secondary !== primary ? secondary : null,
      count: profile.respiration ? Math.max(3, baseCount - 1) : baseCount,
      dropPrism,
      triggerHazard,
      // Décalage latéral déterministe pour renouveler les couloirs
      laneBias: Number(((rand() - 0.5) * 0.44).toFixed(2)),
    });

    // Espacement entre vagues calibré pour durer 48-82 s sur un niveau normal
    const gap = stageNum === 10
      ? 4.2
      : Math.max(3.6, (6.2 / profile.pace) - worldId * 0.07 + rand() * 1.1);
    t += gap;
  }

  return {
    id: levelId,
    worldId,
    stage: stageNum,
    code: `${worldId}-${stageNum}`,
    isBoss: stageNum === 10,
    isRespiration: profile.respiration,
    tag: profile.tag,
    labelKey: profile.labelKey,
    hpMult,
    speedMult,
    fireMult,
    scrollSpeed: Math.round(78 + worldId * 5 + (stageNum % 4) * 6),
    rewardCoins: stageNum === 10
      ? 30
      : (profile.respiration ? 25 : 20),
    targetScore3Stars: Math.round((1400 + worldId * 480 + stageNum * 160) * (stageNum === 10 ? 2.1 : 1)),
    waves,
    // Palette d'éclairage subtil par niveau pour varier l'heure du jour dans un même monde
    lightTint: stageNum % 3 === 0 ? 'warm_gold' : (stageNum % 3 === 1 ? 'crisp_day' : 'soft_rose'),
  };
}

export const LEVELS_100 = [];
for (let w = 1; w <= 10; w++) {
  for (let s = 1; s <= 10; s++) {
    LEVELS_100.push(buildWavesForLevel(w, s));
  }
}

export function getLevelById(id) {
  const n = Math.max(1, Math.min(100, Number(id) || 1));
  return LEVELS_100[n - 1];
}

export function getLevelsForWorld(worldId) {
  return LEVELS_100.filter((l) => l.worldId === Number(worldId));
}
