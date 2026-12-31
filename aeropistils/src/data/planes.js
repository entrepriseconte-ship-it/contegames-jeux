// AéroPistils : Brigade des Nuages — Escadrille des 5 Avions Équilibrés & Skins Cosmétiques
// RÈGLE : Tous les avions sont équilibrés (aucun ne rend les autres inutiles) et 100 % déblocables en jouant !

export const PLANES = [
  {
    id: 'corolle01',
    nameKey: 'plane_corolle01_name',
    descKey: 'plane_corolle01_desc',
    sprite: 'assets/sprites/plane_corolle01.webp',
    unlockCost: 0,
    unlockWorld: 1,
    stats: {
      speed: 1.0,       // multiplicateur vitesse (équilibré)
      fireRate: 1.0,    // cadence de tir
      power: 1.0,       // puissance par projectile
      maxHp: 3,         // cœurs de base
      specialCharge: 1.0,
    },
    shotColor: '#56e8ff',
    shotAccent: '#ffffff',
    trailColor: '#ff7e79',
    shotPattern: 'balanced_twin',
    skins: [
      { id: 'classic', nameKey: 'skin_classic', hue: 0, sat: 1, cost: 0 },
      { id: 'sunrise', nameKey: 'skin_sunrise', hue: 24, sat: 1.15, cost: 180 },
      { id: 'royal', nameKey: 'skin_royal', hue: -32, sat: 1.12, cost: 340 },
    ],
  },
  {
    id: 'zephyr02',
    nameKey: 'plane_zephyr02_name',
    descKey: 'plane_zephyr02_desc',
    sprite: 'assets/sprites/plane_zephyr02.webp',
    unlockCost: 260,
    unlockWorld: 2,
    stats: {
      speed: 1.16,
      fireRate: 1.12,
      power: 0.9,
      maxHp: 3,
      specialCharge: 1.08,
    },
    shotColor: '#ffe066',
    shotAccent: '#fffbe0',
    trailColor: '#ffd43b',
    shotPattern: 'rapid_needle',
    skins: [
      { id: 'classic', nameKey: 'skin_classic', hue: 0, sat: 1, cost: 0 },
      { id: 'emerald', nameKey: 'skin_emerald', hue: 55, sat: 1.15, cost: 220 },
      { id: 'ivory', nameKey: 'skin_ivory', hue: -18, sat: 0.85, cost: 360 },
    ],
  },
  {
    id: 'corail03',
    nameKey: 'plane_corail03_name',
    descKey: 'plane_corail03_desc',
    sprite: 'assets/sprites/plane_corail03.webp',
    unlockCost: 520,
    unlockWorld: 4,
    stats: {
      speed: 1.04,
      fireRate: 0.96,
      power: 1.06,
      maxHp: 3,
      specialCharge: 1.15,
    },
    shotColor: '#4df2d6',
    shotAccent: '#e6fffb',
    trailColor: '#38d9a9',
    shotPattern: 'wave_arc',
    skins: [
      { id: 'classic', nameKey: 'skin_classic', hue: 0, sat: 1, cost: 0 },
      { id: 'lagoon', nameKey: 'skin_lagoon', hue: 28, sat: 1.15, cost: 260 },
      { id: 'aurora', nameKey: 'skin_aurora', hue: 95, sat: 1.15, cost: 420 },
    ],
  },
  {
    id: 'chrono04',
    nameKey: 'plane_chrono04_name',
    descKey: 'plane_chrono04_desc',
    sprite: 'assets/sprites/plane_chrono04.webp',
    unlockCost: 850,
    unlockWorld: 6,
    stats: {
      speed: 0.92,
      fireRate: 0.9,
      power: 1.22,
      maxHp: 4,
      specialCharge: 0.95,
    },
    shotColor: '#ffb84d',
    shotAccent: '#fff3d6',
    trailColor: '#f59f00',
    shotPattern: 'heavy_brass',
    skins: [
      { id: 'classic', nameKey: 'skin_classic', hue: 0, sat: 1, cost: 0 },
      { id: 'bronze', nameKey: 'skin_bronze', hue: -14, sat: 1.1, cost: 300 },
      { id: 'cobalt', nameKey: 'skin_cobalt', hue: 165, sat: 1.05, cost: 480 },
    ],
  },
  {
    id: 'zenith05',
    nameKey: 'plane_zenith05_name',
    descKey: 'plane_zenith05_desc',
    sprite: 'assets/sprites/plane_zenith05.webp',
    unlockCost: 1300,
    unlockWorld: 8,
    stats: {
      speed: 1.08,
      fireRate: 1.04,
      power: 1.08,
      maxHp: 3,
      specialCharge: 1.22,
    },
    shotColor: '#ff7eb6',
    shotAccent: '#fff0f7',
    trailColor: '#ff6b9d',
    shotPattern: 'solar_tri',
    skins: [
      { id: 'classic', nameKey: 'skin_classic', hue: 0, sat: 1, cost: 0 },
      { id: 'eclipse', nameKey: 'skin_eclipse', hue: 195, sat: 1.12, cost: 360 },
      { id: 'celestial', nameKey: 'skin_celestial', hue: 40, sat: 1.15, cost: 540 },
    ],
  },
];

export const UPGRADE_COSTS = [120, 240, 420, 680]; // 4 paliers doux et équilibrés

export function getPlaneById(id) {
  return PLANES.find((p) => p.id === id) || PLANES[0];
}

export function getEffectivePlaneStats(planeId, upgrades = {}) {
  const base = getPlaneById(planeId);
  const up = upgrades[planeId] || { fire: 0, engine: 0, prism: 0 };
  return {
    speed: base.stats.speed * (1 + (up.engine || 0) * 0.045),
    fireRate: base.stats.fireRate * (1 + (up.fire || 0) * 0.06),
    power: base.stats.power * (1 + (up.fire || 0) * 0.08),
    maxHp: base.stats.maxHp,
    specialCharge: base.stats.specialCharge * (1 + (up.prism || 0) * 0.08),
    prismDurationBonus: (up.prism || 0) * 1.25, // secondes de bonus prisme
  };
}
