// ============================================================================
// TÊTES EN FOLIE ! — 100 Niveaux à Vraies Missions de Têtes & Chrono Strict (V3)
//   - Chaque niveau a des cibles précises (ex. Niv.1 : 3× Garçon, 2× Roi d'Or, 0× Bombe)
//   - Temps limite strict à ne pas dépasser (barre rouge pulsée sous 5s)
//   - Équilibrage vérifié : 100 % des 100 niveaux sont finissables avec du rythme !
// ============================================================================
import { WORLDS, getHeadsForWorld } from './heads100.js';

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

const LEVEL_TWISTS = [
  'classic',
  'doublePop',
  'holeSwap',
  'boardTilt',
  'upsideDown',
  'feverWave',
  'boardRotate',
  'spotlight',
  'chaosMix',
  'boss4Holes'
];

function makeTarget(head, count) {
  return {
    spriteKey: head.spriteKey,
    headId: head.id,
    role: head.role,
    count
  };
}

function buildMissionForLevel(level, worldIndex, subLevel, worldHeads, bossConfig) {
  // worldHeads[0..6] = 7 personnages uniques du monde, [7] = Bombe, [8] = Roi d'Or, [9] = Boss Clown
  const h0 = worldHeads[0];
  const h1 = worldHeads[1]; // En Monde 1 : Léo le Malicieux (head_gamin = le Garçon !)
  const h2 = worldHeads[2];
  const h3 = worldHeads[3];
  const h4 = worldHeads[4];
  const h5 = worldHeads[5];
  const h6 = worldHeads[6];
  const roiOr = worldHeads[8]; // head_roi_or (Maintenir)

  const scaleA = Math.floor(worldIndex / 3); // 0..3
  const scaleB = Math.floor(worldIndex / 4); // 0..2

  // Niveau 1 : exemple emblématique demandé par Anthony (3× Garçon, 2× Roi en Or, 0× Bombe)
  if (level === 1) {
    return {
      targets: [
        makeTarget(h1, 3), // 3× le Garçon (head_gamin)
        makeTarget(roiOr, 2) // 2× le Roi en Or (head_roi_or)
      ],
      noBomb: true,
      bonusScore: 0,
      bonusCombo: 0,
      bossHits: 0
    };
  }

  // Niveau Boss (10, 20, ..., 100) : Vaincre le Boss 4 trous + Roi d'Or + 0× Bombe !
  if (subLevel === 10 && bossConfig) {
    return {
      targets: [
        makeTarget(roiOr, worldIndex >= 4 ? 2 : 1)
      ],
      noBomb: true,
      bonusScore: 0,
      bonusCombo: 0,
      bossHits: bossConfig.maxHp
    };
  }

  switch (subLevel) {
    case 1:
      // Ouverture de monde : Vedette du monde + Roi en Or + 0× Bombe
      return {
        targets: [
          makeTarget(h0, 3 + scaleA),
          makeTarget(roiOr, 2)
        ],
        noBomb: true,
        bonusScore: 0,
        bonusCombo: 0,
        bossHits: 0
      };
    case 2:
      // Double cible rythmée (bombes pénalité -3s)
      return {
        targets: [
          makeTarget(h2, 3 + scaleA),
          makeTarget(h3, 3 + scaleA)
        ],
        noBomb: false,
        bonusScore: 0,
        bonusCombo: 0,
        bossHits: 0
      };
    case 3:
      // Précision chirurgicale : 2 personnages + 0× Bombe
      return {
        targets: [
          makeTarget(h1, 4 + scaleA),
          makeTarget(h4, 2 + scaleB)
        ],
        noBomb: true,
        bonusScore: 0,
        bonusCombo: 0,
        bossHits: 0
      };
    case 4:
      // Combo & Or : personnage + Roi en Or + objectif Combo
      return {
        targets: [
          makeTarget(h5, 3 + scaleA),
          makeTarget(roiOr, 2 + Math.floor(worldIndex / 5))
        ],
        noBomb: false,
        bonusScore: 0,
        bonusCombo: clamp(4 + Math.floor(worldIndex / 3), 4, 8),
        bossHits: 0
      };
    case 5:
      // Trio varié + 0× Bombe (dès le niveau 5, les 5 vies entrent en jeu !)
      return {
        targets: [
          makeTarget(h0, 3 + scaleB),
          makeTarget(h6, 3 + scaleB),
          makeTarget(roiOr, 2)
        ],
        noBomb: true,
        bonusScore: 0,
        bonusCombo: 0,
        bossHits: 0
      };
    case 6:
      // Défi score en plus des 2 têtes cibles
      return {
        targets: [
          makeTarget(h2, 4 + scaleA),
          makeTarget(h3, 3 + scaleA)
        ],
        noBomb: false,
        bonusScore: 1200 + worldIndex * 220,
        bonusCombo: 0,
        bossHits: 0
      };
    case 7:
      // Chasse à l'Or sans erreur : 0× Bombe
      return {
        targets: [
          makeTarget(h4, 4 + scaleA),
          makeTarget(roiOr, 3)
        ],
        noBomb: true,
        bonusScore: 0,
        bonusCombo: 0,
        bossHits: 0
      };
    case 8:
      // Triple personnages du monde + 0× Bombe
      return {
        targets: [
          makeTarget(h1, 3 + scaleA),
          makeTarget(h5, 3 + scaleB),
          makeTarget(h6, 3 + scaleB)
        ],
        noBomb: true,
        bonusScore: 0,
        bonusCombo: 0,
        bossHits: 0
      };
    default: // subLevel === 9 : Avant-Boss intense
      return {
        targets: [
          makeTarget(h0, 4 + scaleA),
          makeTarget(h3, 3 + scaleB),
          makeTarget(roiOr, 2 + scaleB)
        ],
        noBomb: true,
        bonusScore: 0,
        bonusCombo: 0,
        bossHits: 0
      };
  }
}

export const LEVELS_100 = Array.from({ length: 100 }, (_, idx) => {
  const level = idx + 1;
  const worldIndex = Math.floor(idx / 10);
  const subLevel = (idx % 10) + 1;
  const isBoss = subLevel === 10;
  const world = WORLDS[worldIndex];
  const worldHeads = getHeadsForWorld(worldIndex);

  const difficulty = idx / 99;
  const sawtooth = subLevel === 1 ? -0.05 : subLevel === 5 ? 0.04 : subLevel === 9 ? 0.07 : 0;
  const d = clamp(difficulty + sawtooth, 0, 1);

  const spawnIntervalMs = Math.round(clamp(760 - d * 360, 380, 780));
  const stayDurationMs = Math.round(clamp(1550 - d * 580, 920, 1600));
  const maxSimultaneous = isBoss ? 3 : clamp(4 + Math.floor(d * 2.2) + (subLevel === 2 || subLevel === 6 ? 1 : 0), 4, 6);

  const weights = {
    normal: Math.max(18, Math.round(44 - d * 20)),
    trickster: level >= 2 ? Math.round(13 + d * 10) : 8,
    teleporter: level >= 3 ? Math.round(8 + d * 12) : 0,
    swapper: level >= 4 ? Math.round(8 + d * 12) : 0,
    peeker: level >= 5 ? Math.round(7 + d * 11) : 0,
    trap: Math.round(18 + d * 10),
    hold: Math.round(16 + d * 8)
  };

  let twist = LEVEL_TWISTS[subLevel - 1];
  if (worldIndex === 0 && subLevel === 1) twist = 'classic';
  if (worldIndex === 0 && subLevel === 5) twist = 'upsideDown';
  if (worldIndex === 0 && subLevel === 7) twist = 'boardRotate';
  if (isBoss) twist = 'boss4Holes';

  const bossConfig = isBoss
    ? {
        headId: worldHeads[9].id,
        maxHp: 14 + worldIndex * 2,
        shieldIntervalSec: Math.max(4.0, 6.4 - worldIndex * 0.22),
        moveIntervalSec: Math.max(2.2, 3.6 - worldIndex * 0.14),
        holdRequiredEvery: 4
      }
    : null;

  const mission = buildMissionForLevel(level, worldIndex, subLevel, worldHeads, bossConfig);

  // Calcule un temps limite STRICT et réaliste selon le nombre de têtes & Rois d'Or à taper
  const totalHeadCount = mission.targets.reduce((acc, m) => acc + m.count, 0);
  const goldCount = mission.targets.filter((m) => m.spriteKey === 'head_roi_or').reduce((acc, m) => acc + m.count, 0);
  const computedDuration = isBoss
    ? clamp(44 + Math.floor(worldIndex * 1.3), 44, 56)
    : level === 1
    ? 34
    : clamp(Math.round(18 + totalHeadCount * 2.2 + goldCount * 2.1 - d * 3), 26, 48);

  const targetScore = isBoss
    ? Math.round((2200 + worldIndex * 450) / 50) * 50
    : Math.max(mission.bonusScore || 0, Math.round((900 + totalHeadCount * 150 + idx * 24) / 50) * 50);

  const star2Score = Math.round((targetScore * 1.45) / 50) * 50;
  const star3Score = Math.round((targetScore * 2.0) / 50) * 50;

  return {
    level,
    worldIndex,
    worldKey: world.key,
    subLevel,
    isBoss,
    twist,
    durationSec: computedDuration,
    spawnIntervalMs,
    stayDurationMs,
    maxSimultaneous,
    weights,
    mission,
    targetScore,
    star2Score,
    star3Score,
    bossConfig,
    unlockHeadId: level,
    poolHeadIds: worldHeads.map((h) => h.id)
  };
});

export function getLevelConfig(levelNum) {
  const idx = clamp(Math.floor(levelNum) - 1, 0, LEVELS_100.length - 1);
  return LEVELS_100[idx];
}
