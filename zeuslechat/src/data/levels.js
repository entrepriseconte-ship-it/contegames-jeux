// Zeus le Chat — Le Dragon des Royaumes : Générateur déterministe des 100 Niveaux, 112 Ennemis Volants & 8 Boss Uniques
import { WORLDS, BOSSES, COLLECTION_CREATURES, getWorldForLevel } from './worlds.js';
import { getEnemiesForWorld } from './enemies112.js';

export const MISSION_TYPES = [
  'collect_stars',
  'collect_gems',
  'cloud_rings',
  'rescue_fairies',
  'storm_dodge',
  'route_choice',
  'follow_guide',
  'precision_no_dash',
  'speed_run',
  'boss',
];

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Séquence d'objectifs soigneusement orchestrée pour une vraie variété sur les 100 niveaux
const MISSION_SEQUENCE = [
  'collect_stars',     // 1 (Ref 02 : Vallée des Lucioles — étoiles dorées + nuage vent)
  'cloud_rings',       // 2
  'rescue_fairies',    // 3
  'route_choice',      // 4
  'storm_dodge',       // 5 (Début système 5 vies)
  'collect_gems',      // 6
  'follow_guide',      // 7
  'cloud_rings',       // 8
  'precision_no_dash', // 9
  'rescue_fairies',    // 10
  'speed_run',         // 11
];

function pickMissionType(levelId, world) {
  if (levelId === world.bossLevel) return 'boss';
  if (levelId === 1) return 'collect_stars';
  if (levelId === 28) return 'collect_gems'; // Ref 03 : Gorge de Cristal (Vitesse x2, gemmes + libellule cristal)
  if (levelId === 63) return 'cloud_rings';  // Ref 04 : Royaume Céleste (Vitesse x3, anneaux de nuages + créatures)
  const localIndex = levelId - world.levelStart;
  const shift = (world.id - 1) * 3;
  return MISSION_SEQUENCE[(localIndex + shift) % MISSION_SEQUENCE.length];
}

function computeSpeedTier(levelId, world, missionType) {
  if (levelId === 28) return 2;
  if (levelId === 63) return 3;
  if (missionType === 'speed_run') return world.id >= 5 ? 3 : 2;
  if (missionType === 'boss') return 1;
  if (world.id >= 6) return 3;
  if (world.id >= 3) return 2;
  return 1;
}

function buildLevelTimeline(levelId, world, missionType, speedTier, targetCount) {
  const rng = mulberry32(levelId * 7919 + world.id * 104729 + 31337);
  const events = [];
  const durationSec = missionType === 'boss'
    ? 45
    : Math.round(28 + Math.min(18, world.id * 1.8) + (levelId % 5) * 1.4);

  if (missionType === 'boss') {
    // Pré-approche rapide (3.5 s) puis arène Boss avec étoiles de recharge Élan périodiques
    for (let i = 0; i < 6; i++) {
      events.push({
        t: 0.7 + i * 0.45,
        kind: 'star',
        y: 0.28 + Math.sin(i * 0.9) * 0.18,
      });
    }
    return { durationSec, events };
  }

  // Toujours placer plus d'items requis que l'objectif (+45% à +70%) pour que 100/100 niveaux soient confortablement finissables !
  const totalCollect = Math.ceil(targetCount * 1.65) + 3;
  const usableStart = 0.35;
  const usableEnd = durationSec - 2.4;
  const span = Math.max(10, usableEnd - usableStart);

  if (missionType === 'collect_stars' || missionType === 'collect_gems' || missionType === 'speed_run') {
    const itemKind = missionType === 'collect_gems' ? 'gem' : 'star';
    const clusterCount = Math.max(4, Math.ceil(totalCollect / 3));
    let placed = 0;
    for (let c = 0; c < clusterCount && placed < totalCollect; c++) {
      const baseT = usableStart + (span * (c + 0.35)) / clusterCount;
      const baseY = 0.22 + rng() * 0.44;
      const arc = (rng() - 0.5) * 0.16;
      const inCluster = Math.min(3, totalCollect - placed);
      for (let j = 0; j < inCluster; j++) {
        events.push({
          t: +(baseT + j * 0.34).toFixed(2),
          kind: itemKind,
          y: Math.max(0.18, Math.min(0.70, baseY + arc * (j - 1))),
        });
        placed++;
      }
    }
  } else if (missionType === 'cloud_rings') {
    const ringCount = Math.max(targetCount + 3, 7);
    for (let i = 0; i < ringCount; i++) {
      const t = usableStart + (span * (i + 0.3)) / ringCount;
      const y = 0.22 + ((Math.sin(i * 1.35 + levelId) * 0.5 + 0.5) * 0.46);
      events.push({ t: +t.toFixed(2), kind: 'ring', order: i + 1, y: +y.toFixed(3) });
      events.push({ t: +(t + 0.25).toFixed(2), kind: 'star', y: +y.toFixed(3) });
    }
  } else if (missionType === 'rescue_fairies') {
    const fairyCount = targetCount + 2;
    const worldCreatures = COLLECTION_CREATURES.filter((c) => c.worldId === world.id);
    for (let i = 0; i < fairyCount; i++) {
      const t = usableStart + (span * (i + 0.35)) / fairyCount;
      const y = 0.22 + rng() * 0.44;
      const creature = worldCreatures[i % worldCreatures.length] || COLLECTION_CREATURES[levelId % COLLECTION_CREATURES.length];
      events.push({ t: +t.toFixed(2), kind: 'fairy_cage', creatureId: creature.id, y: +y.toFixed(3) });
      // Étoiles guides menant à la cage
      events.push({ t: +(t - 0.6).toFixed(2), kind: 'star', y: +y.toFixed(3) });
    }
  } else if (missionType === 'route_choice') {
    const forkCount = Math.max(4, Math.ceil(targetCount / 2) + 1);
    for (let i = 0; i < forkCount; i++) {
      const t = usableStart + (span * (i + 0.3)) / forkCount;
      // Route haute : gemmes + nuage souffleur de vent
      events.push({ t: +t.toFixed(2), kind: 'gem', y: 0.22 });
      events.push({ t: +(t + 0.35).toFixed(2), kind: 'gem', y: 0.20 });
      const worldPool = getEnemiesForWorld(world.id);
      const routeEn = worldPool[(levelId + i) % worldPool.length];
      events.push({ t: +(t + 0.18).toFixed(2), kind: 'enemy', enemyId: routeEn.id, y: 0.34, amp: 0.05, phase: i });
      // Route basse : calme + étoiles dorées + anneau
      events.push({ t: +t.toFixed(2), kind: 'star', y: 0.66 });
      events.push({ t: +(t + 0.35).toFixed(2), kind: 'star', y: 0.68 });
      events.push({ t: +(t + 0.2).toFixed(2), kind: 'ring', order: i + 1, y: 0.67 });
    }
  } else if (missionType === 'follow_guide') {
    const steps = targetCount + 4;
    for (let i = 0; i < steps; i++) {
      const t = usableStart + (span * i) / steps;
      const y = 0.46 + Math.sin(i * 0.85 + levelId * 0.4) * 0.25;
      events.push({ t: +t.toFixed(2), kind: 'guide_orb', y: +Math.max(0.18, Math.min(0.74, y)).toFixed(3) });
    }
  } else {
    // storm_dodge & precision_no_dash : parcours d'étoiles et d'anneaux au milieu des dangers
    const bonusStars = 12 + world.id;
    for (let i = 0; i < bonusStars; i++) {
      const t = usableStart + (span * (i + 0.2)) / bonusStars;
      const y = 0.22 + rng() * 0.50;
      events.push({ t: +t.toFixed(2), kind: i % 3 === 0 ? 'gem' : 'star', y: +y.toFixed(3) });
    }
  }

  // Placement équilibré des 112 vrais ennemis uniques (bestiaire dédié par monde + variété constante sur les 100 niveaux !)
  const hazardDensity = Math.min(26, 7 + Math.floor(levelId * 0.18) + (missionType === 'storm_dodge' ? 5 : 0));
  const worldEnemies = getEnemiesForWorld(world.id);
  // Choisit un sous-groupe varié de 5 à 8 ennemis distincts dans ce niveau, en balayant 100 % du bestiaire du monde !
  const localIdx = Math.max(0, levelId - world.levelStart);
  const offset = (localIdx * 2) % worldEnemies.length;
  const levelEnemyCast = [];
  const castSize = Math.min(worldEnemies.length, 6 + (localIdx % 3));
  for (let k = 0; k < castSize; k++) {
    levelEnemyCast.push(worldEnemies[(offset + k) % worldEnemies.length]);
  }
  // Niveau 1 commence toujours par le Nuage Grincheux iconique (Réf 02)
  if (levelId === 1) {
    levelEnemyCast[0] = worldEnemies[0];
  }

  for (let h = 0; h < hazardDensity; h++) {
    const t = usableStart + 0.9 + (span * (h + 0.4)) / hazardDensity;
    const enDef = levelEnemyCast[h % levelEnemyCast.length];
    const y = 0.19 + rng() * 0.49;
    events.push({
      t: +t.toFixed(2),
      kind: 'enemy',
      enemyId: enDef.id,
      y: +y.toFixed(3),
      amp: +(0.045 + rng() * 0.085).toFixed(3),
      phase: +(rng() * 6.28).toFixed(2),
    });
  }

  // Bouclier Céleste rare sur les niveaux intenses (absorbe 1 impact en vol)
  if (levelId >= 2 && levelId % 4 === 2) {
    events.push({
      t: +(durationSec * 0.36).toFixed(2),
      kind: 'shield_pickup',
      y: +(0.26 + rng() * 0.36).toFixed(3),
    });
  }

  // Un cœur de soin mi-parcours sur les niveaux exigeants (hors niv. 1)
  if (levelId >= 5 && levelId % 3 === 0) {
    events.push({ t: +(durationSec * 0.52).toFixed(2), kind: 'heart_pickup', y: 0.44 });
  }

  events.sort((a, b) => a.t - b.t);
  return { durationSec, events };
}

function buildLevel(id) {
  const world = getWorldForLevel(id);
  const missionType = pickMissionType(id, world);
  const speedTier = computeSpeedTier(id, world, missionType);
  const isBoss = missionType === 'boss';
  const boss = isBoss ? BOSSES[world.bossId] : null;

  let targetCount = 10;
  let minHearts = 1;
  let allowDash = true;

  if (missionType === 'collect_stars') targetCount = Math.min(22, 8 + Math.floor(id * 0.15));
  else if (missionType === 'collect_gems') targetCount = Math.min(20, 7 + Math.floor(id * 0.14));
  else if (missionType === 'cloud_rings') targetCount = Math.min(10, 4 + Math.floor(world.id * 0.7));
  else if (missionType === 'rescue_fairies') targetCount = Math.min(6, 3 + Math.floor(world.id / 3));
  else if (missionType === 'route_choice') targetCount = Math.min(12, 6 + Math.floor(world.id * 0.6));
  else if (missionType === 'follow_guide') targetCount = Math.min(16, 8 + Math.floor(world.id * 0.9));
  else if (missionType === 'storm_dodge') { targetCount = 0; minHearts = id >= 40 ? 2 : 1; }
  else if (missionType === 'precision_no_dash') { targetCount = Math.min(10, 6 + Math.floor(world.id * 0.5)); allowDash = false; }
  else if (missionType === 'speed_run') targetCount = Math.min(18, 9 + world.id);
  else if (missionType === 'boss') targetCount = boss.maxHp;

  const { durationSec, events } = buildLevelTimeline(id, world, missionType, speedTier, targetCount);

  // Économie serrée Conte Games Studio : 20 à 30 pièces par victoire (0 sur échec)
  const rewardCoins = isBoss ? 30 : (20 + (id % 11));
  const startHearts = id >= 60 ? 4 : 3;

  // Décor d'arrière-plan qui CHANGE À CHAQUE NIVEAU (32 peintures HD uniques + ambiances lumineuses distinctes par niveau !)
  const worldBgs = [
    `bg_world_${world.id}`,
    `bg_w${world.id}_b`,
    `bg_w${world.id}_c`,
    `bg_w${world.id}_d`,
  ];
  const neighborWorld = world.id < 8 ? world.id + 1 : 1;
  const extraBgs = [
    `bg_w${neighborWorld}_b`,
    `bg_w${neighborWorld}_d`,
  ];
  const bgPool = [...worldBgs, ...extraBgs];
  const localIdx = Math.max(0, id - world.levelStart);
  // Jamais le même fond sur deux niveaux consécutifs ! (Niv 1 garde bg_world_1, Niv 28 bg_world_3, Niv 63 bg_world_6, Niv 100 bg_w8_c citadelle lune)
  let bgAsset = bgPool[localIdx % bgPool.length];
  if (id === 1) bgAsset = 'bg_world_1';
  else if (id === 28) bgAsset = 'bg_world_3';
  else if (id === 63) bgAsset = 'bg_world_6';
  else if (id === 100) bgAsset = 'bg_w8_c';

  // Ambiance de lumière unique par niveau (0 = pure, 1..5 = nuances aube/doré/rose/crépuscule/azur)
  const bgMoodIndex = localIdx % 6;

  return {
    id,
    worldId: world.id,
    worldKey: world.key,
    bgAsset,
    bgMoodIndex,
    missionType,
    speedTier,
    scrollSpeed: 185 + (speedTier - 1) * 58 + world.id * 6,
    durationSec,
    targetCount,
    minHearts,
    allowDash,
    startHearts,
    isBoss,
    bossId: isBoss ? boss.id : null,
    boss,
    rewardCoins,
    weather: world.weather,
    events,
    signature: `W${world.id}-L${id}-${missionType}-S${speedTier}-T${targetCount}-D${durationSec}-E${events.length}`,
  };
}

export const LEVELS_100 = Array.from({ length: 100 }, (_, i) => buildLevel(i + 1));
// Garantie absolue : ZÉRO niveau consécutif avec le même décor d'arrière-plan !
for (let i = 1; i < LEVELS_100.length; i++) {
  if (LEVELS_100[i].bgAsset === LEVELS_100[i - 1].bgAsset) {
    const w = LEVELS_100[i].worldId;
    const alts = [`bg_w${w}_b`, `bg_w${w}_c`, `bg_w${w}_d`, `bg_world_${w}`];
    LEVELS_100[i].bgAsset = alts.find((a) => a !== LEVELS_100[i - 1].bgAsset && a !== LEVELS_100[i + 1]?.bgAsset) || alts[0];
  }
}

export function getLevelById(id) {
  const n = Math.max(1, Math.min(100, Number(id) || 1));
  return LEVELS_100[n - 1];
}

export function getLevelsForWorld(worldId) {
  return LEVELS_100.filter((l) => l.worldId === Number(worldId));
}
