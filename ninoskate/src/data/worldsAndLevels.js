/**
 * Nino Skate — Cap sur le Large (V2 — Refonte Vitesse, Longueur, Pression & Variété)
 * 10 mondes narratifs × 10 niveaux = 100 niveaux uniques, longs (45–65 s),
 * variés (séquences chorégraphiées) et mathématiquement vérifiés.
 * Module ES pur (0 dépendance externe), testable directement sous Node.
 */

import {
  EXTRA_OBSTACLE_CATALOG,
  EXTRA_JUMP_TYPES,
  EXTRA_CHARGED_TYPES,
  EXTRA_SLIDE_TYPES,
  getDecorForLevel,
} from './ninoV2Catalog.js';

export const PHYSICS_REF = Object.freeze({
  gravity: 2350,
  shortJumpVy: 760,
  chargedJumpVy: 1085,
  shortJumpMaxHeight: (760 * 760) / (2 * 2350), // ~122.9 px
  chargedJumpMaxHeight: (1085 * 1085) / (2 * 2350), // ~250.5 px (>= 230 px net !)
  shortJumpAirTime: (2 * 760) / 2350, // ~0.647 s
  chargedJumpAirTime: (2 * 1085) / 2350, // ~0.923 s
  chargeTimeSec: 0.30,
  slideDurationSec: 0.44,
  slideRecoverySec: 0.16,
  minReactionSec: 0.30,
  playerStandHeight: 90,
  playerSlideHeight: 40,
  playerHalfWidth: 16,
  safeStartPx: 760,
  safeFinishPx: 640,
  rampFlightSec: Object.freeze({
    low: 0.78,
    medium: 0.91,
    high: 1.02,
    spring: 1.08,
  }),
  rampApexHeight: Object.freeze({
    low: 180,
    medium: 245,
    high: 305,
    spring: 345,
  }),
});

export const OBSTACLE_CATALOG = Object.freeze({
  trashcan: {
    type: 'trashcan',
    width: 44,
    height: 52,
    clearanceY: 0,
    edgeMargin: 8,
    topMargin: 8,
    actionRequired: 'jump',
    friendly: false,
    category: 'urban',
  },
  barrier: {
    type: 'barrier',
    width: 76,
    height: 56,
    clearanceY: 0,
    edgeMargin: 10,
    topMargin: 8,
    actionRequired: 'jump',
    friendly: false,
    category: 'road',
  },
  bench: {
    type: 'bench',
    width: 98,
    height: 50,
    clearanceY: 0,
    edgeMargin: 12,
    topMargin: 8,
    actionRequired: 'jump',
    friendly: false,
    category: 'urban',
  },
  car_parked: {
    type: 'car_parked',
    width: 118,
    height: 66,
    clearanceY: 0,
    edgeMargin: 14,
    topMargin: 14,
    actionRequired: 'charged_jump',
    friendly: false,
    warningSign: true,
    category: 'urban',
  },
  sign_low: {
    type: 'sign_low',
    width: 104,
    height: 76,
    clearanceY: 54,
    edgeMargin: 10,
    topMargin: 0,
    actionRequired: 'slide',
    friendly: false,
    category: 'overhead',
  },
  branch_low: {
    type: 'branch_low',
    width: 116,
    height: 74,
    clearanceY: 52,
    edgeMargin: 12,
    topMargin: 0,
    actionRequired: 'slide',
    friendly: false,
    category: 'nature',
  },
  arch_low: {
    type: 'arch_low',
    width: 122,
    height: 82,
    clearanceY: 52,
    edgeMargin: 12,
    topMargin: 0,
    actionRequired: 'slide',
    friendly: false,
    category: 'overhead',
  },
  dog_friendly: {
    type: 'dog_friendly',
    width: 66,
    height: 46,
    clearanceY: 0,
    edgeMargin: 10,
    topMargin: 8,
    actionRequired: 'jump',
    friendly: true,
    category: 'animal',
  },
  cat_friendly: {
    type: 'cat_friendly',
    width: 50,
    height: 40,
    clearanceY: 0,
    edgeMargin: 8,
    topMargin: 8,
    actionRequired: 'jump',
    friendly: true,
    category: 'animal',
  },
  root: {
    type: 'root',
    width: 84,
    height: 44,
    clearanceY: 0,
    edgeMargin: 12,
    topMargin: 8,
    actionRequired: 'jump',
    friendly: false,
    category: 'nature',
  },
  log: {
    type: 'log',
    width: 108,
    height: 74,
    clearanceY: 0,
    edgeMargin: 14,
    topMargin: 12,
    actionRequired: 'charged_jump',
    friendly: false,
    category: 'nature',
  },
  stump: {
    type: 'stump',
    width: 62,
    height: 52,
    clearanceY: 0,
    edgeMargin: 10,
    topMargin: 8,
    actionRequired: 'jump',
    friendly: false,
    category: 'nature',
  },
  rope: {
    type: 'rope',
    width: 72,
    height: 40,
    clearanceY: 0,
    edgeMargin: 10,
    topMargin: 8,
    actionRequired: 'jump',
    friendly: false,
    category: 'maritime',
  },
  crate: {
    type: 'crate',
    width: 84,
    height: 76,
    clearanceY: 0,
    edgeMargin: 12,
    topMargin: 12,
    actionRequired: 'charged_jump',
    friendly: false,
    category: 'maritime',
  },
  luggage_cart: {
    type: 'luggage_cart',
    width: 112,
    height: 78,
    clearanceY: 0,
    edgeMargin: 14,
    topMargin: 12,
    actionRequired: 'charged_jump',
    friendly: false,
    category: 'ship',
  },
  ...EXTRA_OBSTACLE_CATALOG,
});

export const RAMP_CATALOG = Object.freeze({
  low: {
    type: 'low',
    width: 118,
    height: 44,
    launchBoost: 1.0,
    trickWindowSec: 0.72,
  },
  medium: {
    type: 'medium',
    width: 144,
    height: 66,
    launchBoost: 1.24,
    trickWindowSec: 0.88,
  },
  high: {
    type: 'high',
    width: 170,
    height: 88,
    launchBoost: 1.48,
    trickWindowSec: 1.0,
  },
  spring: {
    type: 'spring',
    width: 138,
    height: 62,
    launchBoost: 1.65,
    trickWindowSec: 1.08,
  },
});

export const WORLDS = Object.freeze([
  {
    id: 1,
    slug: 'quartier-de-nino',
    nameKey: 'world.1.name',
    introKey: 'world.1.intro',
    outroKey: 'world.1.outro',
    bgKey: 'world_01_quartier',
    surface: 'asphalt',
    levelRange: [1, 10],
    baseSpeed: 475, // +50.8% vs V1 (315)
    musicMood: 'sunny_groove',
    palette: {
      skyTop: '#56B4F5',
      skyBottom: '#FDE8C8',
      horizon: '#F4C58C',
      groundTop: '#5E6874',
      groundBottom: '#39404A',
      accent: '#FF8A3D',
      ambientLight: '#FFF2D6',
      shadowTint: '#253142',
      particles: 'sun_motes',
    },
    obstaclesJump: ['trashcan', 'barrier', 'bench'],
    obstaclesCharged: ['car_parked'],
    obstaclesSlide: ['sign_low'],
    obstaclesFriendly: ['dog_friendly', 'cat_friendly'],
    rampTypes: ['low', 'medium', 'spring'],
    ambientProps: ['pigeons', 'balcony_flowers', 'street_lamps', 'laundry_lines'],
  },
  {
    id: 2,
    slug: 'place-et-marche',
    nameKey: 'world.2.name',
    introKey: 'world.2.intro',
    outroKey: 'world.2.outro',
    bgKey: 'world_02_marche',
    surface: 'cobble',
    levelRange: [11, 20],
    baseSpeed: 505, // +50.7% vs V1 (335)
    musicMood: 'market_bounce',
    palette: {
      skyTop: '#4CA6EC',
      skyBottom: '#FFE0B5',
      horizon: '#F3B474',
      groundTop: '#B09B84',
      groundBottom: '#786654',
      accent: '#E94F37',
      ambientLight: '#FFE9C2',
      shadowTint: '#442D20',
      particles: 'petals_warm',
    },
    obstaclesJump: ['bench', 'barrier', 'trashcan'],
    obstaclesCharged: ['crate', 'car_parked'],
    obstaclesSlide: ['sign_low', 'arch_low'],
    obstaclesFriendly: ['cat_friendly', 'dog_friendly'],
    rampTypes: ['low', 'medium', 'spring'],
    ambientProps: ['market_awnings', 'bunting_flags', 'fountain_spray', 'swallows'],
  },
  {
    id: 3,
    slug: 'grand-parc',
    nameKey: 'world.3.name',
    introKey: 'world.3.intro',
    outroKey: 'world.3.outro',
    bgKey: 'world_03_parc',
    surface: 'park',
    levelRange: [21, 30],
    baseSpeed: 535, // +50.7% vs V1 (355)
    musicMood: 'park_breeze',
    palette: {
      skyTop: '#4FB8F0',
      skyBottom: '#DDF5D6',
      horizon: '#99D68A',
      groundTop: '#CFAF82',
      groundBottom: '#8C6F47',
      accent: '#34B36B',
      ambientLight: '#EEFFD9',
      shadowTint: '#24422C',
      particles: 'leaves_green',
    },
    obstaclesJump: ['dog_friendly', 'cat_friendly', 'bench', 'root'],
    obstaclesCharged: ['log', 'crate'],
    obstaclesSlide: ['branch_low', 'arch_low'],
    obstaclesFriendly: ['dog_friendly', 'cat_friendly'],
    rampTypes: ['low', 'medium', 'spring'],
    ambientProps: ['butterflies', 'kites', 'park_trees', 'ducks'],
  },
  {
    id: 4,
    slug: 'promenade-du-canal',
    nameKey: 'world.4.name',
    introKey: 'world.4.intro',
    outroKey: 'world.4.outro',
    bgKey: 'world_04_canal',
    surface: 'quay',
    levelRange: [31, 40],
    baseSpeed: 565, // +50.7% vs V1 (375)
    musicMood: 'canal_flow',
    palette: {
      skyTop: '#3C9FE8',
      skyBottom: '#CFEFFF',
      horizon: '#79C7E8',
      groundTop: '#8C96A0',
      groundBottom: '#57626E',
      accent: '#00A8C6',
      ambientLight: '#E5F7FF',
      shadowTint: '#1E3A4C',
      particles: 'water_sparkles',
    },
    obstaclesJump: ['barrier', 'bench', 'rope', 'dog_friendly'],
    obstaclesCharged: ['crate', 'car_parked'],
    obstaclesSlide: ['sign_low', 'arch_low'],
    obstaclesFriendly: ['dog_friendly', 'cat_friendly'],
    rampTypes: ['low', 'medium', 'high', 'spring'],
    ambientProps: ['canal_boats', 'stone_bridges', 'willows', 'water_birds'],
  },
  {
    id: 5,
    slug: 'foret-des-sentiers',
    nameKey: 'world.5.name',
    introKey: 'world.5.intro',
    outroKey: 'world.5.outro',
    bgKey: 'world_05_foret',
    surface: 'forest',
    levelRange: [41, 50],
    baseSpeed: 592, // +51.0% vs V1 (392)
    musicMood: 'forest_adventure',
    palette: {
      skyTop: '#2E7E73',
      skyBottom: '#D6F0B8',
      horizon: '#8EC682',
      groundTop: '#8B6242',
      groundBottom: '#4F3623',
      accent: '#E6A832',
      ambientLight: '#FFF5C4',
      shadowTint: '#1E3323',
      particles: 'sunbeams_spores',
    },
    obstaclesJump: ['root', 'stump', 'cat_friendly'],
    obstaclesCharged: ['log'],
    obstaclesSlide: ['branch_low', 'arch_low'],
    obstaclesFriendly: ['cat_friendly', 'dog_friendly'],
    rampTypes: ['medium', 'high', 'spring'],
    ambientProps: ['fireflies', 'moss_stream', 'pine_canopy', 'forest_birds'],
  },
  {
    id: 6,
    slug: 'village-de-montagne',
    nameKey: 'world.6.name',
    introKey: 'world.6.intro',
    outroKey: 'world.6.outro',
    bgKey: 'world_06_montagne',
    surface: 'stone',
    levelRange: [51, 60],
    baseSpeed: 620, // +51.2% vs V1 (410)
    musicMood: 'alpine_rush',
    palette: {
      skyTop: '#3278C8',
      skyBottom: '#DCEEFF',
      horizon: '#B7D5F2',
      groundTop: '#8A847D',
      groundBottom: '#57524C',
      accent: '#D95D39',
      ambientLight: '#F2F7FF',
      shadowTint: '#263447',
      particles: 'mountain_wind',
    },
    obstaclesJump: ['bench', 'barrier', 'stump', 'dog_friendly'],
    obstaclesCharged: ['log', 'crate', 'car_parked'],
    obstaclesSlide: ['sign_low', 'arch_low'],
    obstaclesFriendly: ['dog_friendly', 'cat_friendly'],
    rampTypes: ['medium', 'high', 'spring'],
    ambientProps: ['chalets', 'snow_peaks', 'eagles', 'wooden_railings'],
  },
  {
    id: 7,
    slug: 'route-du-littoral',
    nameKey: 'world.7.name',
    introKey: 'world.7.intro',
    outroKey: 'world.7.outro',
    bgKey: 'world_07_littoral',
    surface: 'coast',
    levelRange: [61, 70],
    baseSpeed: 648, // +50.7% vs V1 (430)
    musicMood: 'coastal_cruise',
    palette: {
      skyTop: '#2395E8',
      skyBottom: '#FFE4B8',
      horizon: '#55CBE6',
      groundTop: '#D4B68A',
      groundBottom: '#937855',
      accent: '#FF6B4A',
      ambientLight: '#FFF0CE',
      shadowTint: '#24445B',
      particles: 'sea_spray',
    },
    obstaclesJump: ['barrier', 'trashcan', 'bench', 'rope'],
    obstaclesCharged: ['car_parked', 'crate'],
    obstaclesSlide: ['sign_low', 'branch_low'],
    obstaclesFriendly: ['dog_friendly', 'cat_friendly'],
    rampTypes: ['medium', 'high', 'spring'],
    ambientProps: ['palms', 'seagulls', 'sailboats', 'lighthouse'],
  },
  {
    id: 8,
    slug: 'port-et-embarquement',
    nameKey: 'world.8.name',
    introKey: 'world.8.intro',
    outroKey: 'world.8.outro',
    bgKey: 'world_08_port',
    surface: 'port',
    levelRange: [71, 80],
    baseSpeed: 676, // +50.2% vs V1 (450)
    musicMood: 'harbor_drive',
    palette: {
      skyTop: '#2B6FB8',
      skyBottom: '#FFC98B',
      horizon: '#F29D63',
      groundTop: '#7B848E',
      groundBottom: '#47505A',
      accent: '#F59E0B',
      ambientLight: '#FFE2B3',
      shadowTint: '#222F40',
      particles: 'harbor_gold',
    },
    obstaclesJump: ['rope', 'barrier', 'trashcan'],
    obstaclesCharged: ['crate', 'luggage_cart'],
    obstaclesSlide: ['sign_low', 'arch_low'],
    obstaclesFriendly: ['cat_friendly', 'dog_friendly'],
    rampTypes: ['medium', 'high', 'spring'],
    ambientProps: ['cranes', 'bollards', 'ferry_horns', 'seagulls'],
  },
  {
    id: 9,
    slug: 'ponts-du-paquebot',
    nameKey: 'world.9.name',
    introKey: 'world.9.intro',
    outroKey: 'world.9.outro',
    bgKey: 'world_09_paquebot',
    surface: 'deck',
    levelRange: [81, 90],
    baseSpeed: 704, // +49.2% vs V1 (472)
    musicMood: 'ocean_deck',
    palette: {
      skyTop: '#1D5E9E',
      skyBottom: '#FFD29D',
      horizon: '#3AA6D8',
      groundTop: '#C48A52',
      groundBottom: '#7E5128',
      accent: '#14B8A6',
      ambientLight: '#FFE6C4',
      shadowTint: '#1F334A',
      particles: 'ocean_mist',
    },
    obstaclesJump: ['rope', 'bench', 'barrier'],
    obstaclesCharged: ['luggage_cart', 'crate'],
    obstaclesSlide: ['arch_low', 'sign_low'],
    obstaclesFriendly: ['dog_friendly', 'cat_friendly'],
    rampTypes: ['medium', 'high', 'spring'],
    ambientProps: ['lifeboats', 'deck_lights', 'ocean_waves', 'ship_funnel'],
  },
  {
    id: 10,
    slug: 'grand-festival-a-bord',
    nameKey: 'world.10.name',
    introKey: 'world.10.intro',
    outroKey: 'world.10.outro',
    bgKey: 'world_10_festival',
    surface: 'festival',
    levelRange: [91, 100],
    baseSpeed: 732, // +48.2% vs V1 (494)
    musicMood: 'festival_finale',
    palette: {
      skyTop: '#2C2A6E',
      skyBottom: '#FF8A5B',
      horizon: '#FFC857',
      groundTop: '#B57B48',
      groundBottom: '#6E4524',
      accent: '#FF3D7F',
      ambientLight: '#FFE39E',
      shadowTint: '#241840',
      particles: 'festival_confetti',
    },
    obstaclesJump: ['barrier', 'rope', 'bench', 'dog_friendly'],
    obstaclesCharged: ['luggage_cart', 'crate'],
    obstaclesSlide: ['arch_low', 'sign_low'],
    obstaclesFriendly: ['dog_friendly', 'cat_friendly'],
    rampTypes: ['medium', 'high', 'spring'],
    ambientProps: ['spotlights', 'festival_banners', 'fireworks', 'cheering_crowd'],
  },
]);

/**
 * 10 archétypes architecturaux distincts par monde — chacun définit une chorégraphie
 * propre (séquences favorites, profil de pente, rythme, durée cible 50–64 s).
 */
const LEVEL_ARCHETYPES = Object.freeze([
  {
    code: 'sprint_chain',
    label: 'Sauts rapides enchaînés',
    terrainStyle: 'gentle_roll',
    durationSec: 50,
    setpieces: ['rapid_hops', 'slalom_mix', 'car_vault_run', 'ramp_trick_slide', 'rapid_hops', 'friendly_meadow', 'finale_gauntlet'],
  },
  {
    code: 'low_tunnels',
    label: 'Tunnels de glissades',
    terrainStyle: 'flat_fast',
    durationSec: 52,
    setpieces: ['double_slide_tunnel', 'rapid_hops', 'ramp_trick_slide', 'double_slide_tunnel', 'car_vault_run', 'slalom_mix', 'finale_gauntlet'],
  },
  {
    code: 'ramp_flow',
    label: 'Envolées & figures',
    terrainStyle: 'terraces',
    durationSec: 54,
    setpieces: ['spring_high_low', 'ramp_trick_slide', 'friendly_meadow', 'spring_high_low', 'slalom_mix', 'ramp_trick_slide', 'finale_gauntlet'],
  },
  {
    code: 'charged_vaults',
    label: 'Grands sauts chargés',
    terrainStyle: 'stepped_climb',
    durationSec: 55,
    setpieces: ['car_vault_run', 'rapid_hops', 'car_vault_run', 'double_slide_tunnel', 'spring_high_low', 'car_vault_run', 'finale_gauntlet'],
  },
  {
    code: 'alternating_tempo',
    label: 'Saut-glisse cadencé',
    terrainStyle: 'waves',
    durationSec: 56,
    setpieces: ['slalom_mix', 'double_slide_tunnel', 'rapid_hops', 'ramp_trick_slide', 'slalom_mix', 'car_vault_run', 'finale_gauntlet'],
  },
  {
    code: 'downhill_rush',
    label: 'Descente panoramique',
    terrainStyle: 'scenic_downhill',
    durationSec: 58,
    setpieces: ['rapid_hops', 'spring_high_low', 'car_vault_run', 'slalom_mix', 'ramp_trick_slide', 'double_slide_tunnel', 'rapid_hops', 'finale_gauntlet'],
  },
  {
    code: 'bridge_hop',
    label: 'Passerelles & ponts',
    terrainStyle: 'bridges',
    durationSec: 58,
    setpieces: ['ramp_trick_slide', 'friendly_meadow', 'car_vault_run', 'spring_high_low', 'rapid_hops', 'double_slide_tunnel', 'slalom_mix', 'finale_gauntlet'],
  },
  {
    code: 'precision_mix',
    label: 'Parcours technique',
    terrainStyle: 'valley_ridge',
    durationSec: 60,
    setpieces: ['slalom_mix', 'car_vault_run', 'double_slide_tunnel', 'rapid_hops', 'ramp_trick_slide', 'car_vault_run', 'slalom_mix', 'finale_gauntlet'],
  },
  {
    code: 'air_carnival',
    label: 'Série aérienne',
    terrainStyle: 'high_deck',
    durationSec: 61,
    setpieces: ['spring_high_low', 'ramp_trick_slide', 'rapid_hops', 'spring_high_low', 'car_vault_run', 'friendly_meadow', 'ramp_trick_slide', 'finale_gauntlet'],
  },
  {
    code: 'chapter_finale',
    label: 'Finale de chapitre',
    terrainStyle: 'grand_finale',
    durationSec: 64,
    setpieces: ['rapid_hops', 'car_vault_run', 'ramp_trick_slide', 'double_slide_tunnel', 'spring_high_low', 'slalom_mix', 'car_vault_run', 'friendly_meadow', 'finale_gauntlet'],
  },
]);

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

/**
 * Calcule le facteur de pression arcade [0 .. 1] :
 * - Niveaux 1–3 : 0.0 (confortable pour apprendre)
 * - Niveau 4 -> 100 : crescendo net qui resserre les espacements tout en restant 100 % franchissable !
 */
export function getPressureFactor(levelId) {
  const n = Number(levelId);
  if (!Number.isFinite(n) || n <= 3) return 0;
  if (n >= 999) return 0.72; // Défi du jour
  return Math.min(1, Number(((n - 3) / 97).toFixed(4)));
}

/**
 * Calcule la distance minimale mathématiquement sûre entre la fin d'un événement A
 * et le début d'un événement B, à une vitesse donnée `speed` et pression `pressure` [0..1].
 * Toujours 100 % franchissable : garantit le temps de vol/glissade + charge/réaction humaine.
 */
export function computeMinSafeGapPx(prevEvent, nextEvent, speed, pressure = 0) {
  const P = PHYSICS_REF;
  const p = Math.max(0, Math.min(1, Number(pressure) || 0));
  // Plus le niveau avance, plus les temps morts de récupération se resserrent sans jamais devenir impossibles
  const reactTighten = 1 - p * 0.28; // 1.00 (N1-3) -> 0.72 (N100)

  let recoverySec = 0.16;
  if (prevEvent.kind === 'ramp') {
    const flightSec = P.rampFlightSec[prevEvent.type] || 0.88;
    // Zone de réception 100 % dégagée après la rampe (vol + réception courte)
    recoverySec = flightSec * 1.06 + (0.28 - p * 0.08);
  } else if (prevEvent.actionRequired === 'charged_jump') {
    // Le saut démarre avant l'obstacle et finit peu après : la moitié de l'airTime est déjà écoulée au-dessus de l'obstacle
    recoverySec = P.chargedJumpAirTime * 0.56 + 0.12 * reactTighten;
  } else if (prevEvent.actionRequired === 'jump') {
    recoverySec = P.shortJumpAirTime * 0.52 + 0.10 * reactTighten;
  } else if (prevEvent.actionRequired === 'slide') {
    recoverySec = P.slideRecoverySec + 0.08 * reactTighten;
  }

  let prepSec = P.minReactionSec * reactTighten;
  if (nextEvent.kind === 'ramp') {
    prepSec = 0.20 * reactTighten;
  } else if (nextEvent.actionRequired === 'charged_jump') {
    // Charge (0.30s) + appel juste avant l'obstacle
    prepSec = P.chargeTimeSec + 0.24 * reactTighten;
  } else if (nextEvent.actionRequired === 'slide') {
    // Un peu plus de marge si on sort d'un saut, très fluide si on enchaîne 2 glissades
    const afterJump = prevEvent.kind === 'obstacle' && prevEvent.actionRequired !== 'slide';
    prepSec = (afterJump ? 0.34 : 0.22) * reactTighten;
  } else {
    prepSec = 0.22 * reactTighten;
  }

  // Bonus de marge de confort spécifique aux 3 niveaux tutoriels (p === 0)
  const safetyPadPx = p === 0 ? 96 : Math.round(52 - p * 18);
  return Math.ceil(speed * (recoverySec + prepSec) + safetyPadPx);
}

/**
 * Construit un profil de terrain continu riche (pentes, plateformes, ponts, dénivelés)
 * adapté à des niveaux longs (12 à 18 segments distincts par niveau).
 */
function buildTerrainProfile(lengthPx, terrainStyle, worldId, indexInWorld, rng) {
  const segments = [];
  const segmentCount = 12 + ((worldId * 3 + indexInWorld * 2) % 7);
  const segLen = Math.floor(lengthPx / segmentCount);
  let cursorX = 0;
  let currentElev = 0;

  for (let i = 0; i < segmentCount; i++) {
    const isFirst = i === 0;
    const isLast = i === segmentCount - 1;
    const endX = isLast ? lengthPx : cursorX + segLen;
    let targetElev = 0;
    let kind = 'flat';

    if (isFirst || isLast) {
      targetElev = 0;
      kind = isLast && worldId === 10 && indexInWorld === 10 ? 'stage' : 'flat';
    } else {
      const waveOffset = (worldId * 0.7 + indexInWorld * 0.45);
      switch (terrainStyle) {
        case 'gentle_roll':
          targetElev = Math.round(Math.sin(i * 1.15 + waveOffset) * 36);
          kind = targetElev > currentElev ? 'downhill' : targetElev < currentElev ? 'uphill' : 'flat';
          break;
        case 'flat_fast':
          targetElev = i % 3 === 0 ? 0 : i % 3 === 1 ? -18 : 14;
          kind = 'flat';
          break;
        case 'terraces':
          targetElev = i % 2 === 1 ? -42 : -8;
          kind = 'platform';
          break;
        case 'stepped_climb':
          targetElev = -Math.min(72, ((i % 5) + 1) * 14);
          kind = 'uphill';
          break;
        case 'waves':
          targetElev = i % 2 === 0 ? 34 : -38;
          kind = targetElev < currentElev ? 'uphill' : 'downhill';
          break;
        case 'scenic_downhill':
          targetElev = Math.round(-36 + ((i % 6) / 5) * 96);
          kind = targetElev > currentElev ? 'downhill' : 'uphill';
          break;
        case 'bridges':
          targetElev = i % 2 === 1 ? -52 : 6;
          kind = i % 2 === 1 ? 'bridge' : 'flat';
          break;
        case 'valley_ridge':
          targetElev = i % 4 === 2 ? 48 : -32;
          kind = targetElev > currentElev ? 'downhill' : 'uphill';
          break;
        case 'high_deck':
          targetElev = -34 - Math.round(rng() * 30);
          kind = 'boardwalk';
          break;
        case 'grand_finale':
        default:
          targetElev = i % 3 === 1 ? -52 : i % 3 === 2 ? 28 : -16;
          kind = i % 3 === 1 ? 'bridge' : 'platform';
          break;
      }
    }

    const span = Math.max(1, endX - cursorX);
    const slope = Number(((targetElev - currentElev) / span).toFixed(4));
    segments.push({
      startX: cursorX,
      endX,
      startY: currentElev,
      endY: targetElev,
      slope,
      kind,
    });
    cursorX = endX;
    currentElev = targetElev;
  }

  return segments;
}

export function getTerrainElevationAt(terrainProfile, x) {
  for (let i = 0; i < terrainProfile.length; i++) {
    const seg = terrainProfile[i];
    if (x >= seg.startX && x <= seg.endX) {
      const t = (x - seg.startX) / Math.max(1, seg.endX - seg.startX);
      return seg.startY + (seg.endY - seg.startY) * t;
    }
  }
  return 0;
}

/**
 * Construit une séquence chorégraphiée d'événements pour briser toute répétition entre niveaux.
 * Chaque item porte un multiplicateur `tightness` (0.04 = très serré / pression, 0.35 = respiré).
 */
function expandSetpiece(setpieceName, world, rng, isFinal, levelId = 4) {
  const mkObs = (type, tightness, tag = setpieceName) => {
    const def = OBSTACLE_CATALOG[type];
    return { kind: 'obstacle', type, width: def.width, actionRequired: def.actionRequired, tightness, setpiece: tag };
  };
  const mkRamp = (type, tightness, tag = setpieceName) => {
    const def = RAMP_CATALOG[type];
    return { kind: 'ramp', type, width: def.width, tightness, setpiece: tag };
  };
  const pickDifferent = (arr, exclude) => {
    if (arr.length <= 1) return arr[0];
    const filtered = arr.filter((x) => x !== exclude);
    return filtered.length ? pick(rng, filtered) : arr[0];
  };

  // Sélection riche combinant les obstacles natifs du monde + nos +105 obstacles Pixar 3D supplémentaires !
  const nIdx = Math.max(0, (Number(levelId) || 1) - 1);
  const jumpExtraSlice = [];
  for (let i = 0; i < 6; i++) {
    jumpExtraSlice.push(EXTRA_JUMP_TYPES[(nIdx * 3 + i * 7) % EXTRA_JUMP_TYPES.length]);
  }
  const chargedExtraSlice = [];
  for (let i = 0; i < 4; i++) {
    chargedExtraSlice.push(EXTRA_CHARGED_TYPES[(nIdx * 2 + i * 5) % EXTRA_CHARGED_TYPES.length]);
  }
  const slideExtraSlice = [];
  for (let i = 0; i < 4; i++) {
    slideExtraSlice.push(EXTRA_SLIDE_TYPES[(nIdx * 2 + i * 3) % EXTRA_SLIDE_TYPES.length]);
  }

  const jumpPool = [...jumpExtraSlice, ...world.obstaclesJump];
  const chargedPool = [...chargedExtraSlice, ...world.obstaclesCharged];
  const slidePool = [...slideExtraSlice, ...world.obstaclesSlide];

  switch (setpieceName) {
    case 'rapid_hops': {
      const a = pick(rng, jumpPool);
      const b = pickDifferent(jumpPool, a);
      const c = pickDifferent(jumpPool, b);
      const items = [
        mkObs(a, 0.16),
        mkObs(b, 0.06),
        mkObs(c, 0.05),
      ];
      if (rng() < 0.65) {
        items.push(mkObs(pickDifferent(jumpPool, c), 0.06));
      }
      return items;
    }
    case 'car_vault_run': {
      const big1 = rng() < 0.42 ? pick(rng, world.obstaclesCharged) : pick(rng, chargedPool);
      const small = pick(rng, jumpPool);
      const big2 = pickDifferent(chargedPool, big1);
      return [
        mkObs(big1, 0.22),
        mkObs(small, 0.12),
        mkObs(big2, 0.16),
      ];
    }
    case 'double_slide_tunnel': {
      const s1 = pick(rng, slidePool);
      const s2 = pickDifferent(slidePool, s1);
      const items = [
        mkObs(s1, 0.18),
        mkObs(s2, 0.06),
      ];
      if (rng() < 0.6) {
        items.push(mkObs(pickDifferent(slidePool, s2), 0.07));
      } else {
        items.push(mkObs(pick(rng, jumpPool), 0.10));
      }
      return items;
    }
    case 'ramp_trick_slide': {
      const rType = pick(rng, world.rampTypes);
      const sType = pick(rng, slidePool);
      const jType = pick(rng, jumpPool);
      return [
        mkRamp(rType, 0.16),
        mkObs(sType, 0.08),
        mkObs(jType, 0.08),
      ];
    }
    case 'spring_high_low': {
      const hasSpring = world.rampTypes.includes('spring');
      const rType = hasSpring ? 'spring' : pick(rng, world.rampTypes);
      const big = pick(rng, chargedPool);
      const small = pick(rng, jumpPool);
      return [
        mkRamp(rType, 0.18, 'high_route'),
        mkObs(small, 0.09, 'low_route'),
        mkObs(big, 0.14, 'high_route'),
      ];
    }
    case 'slalom_mix': {
      const j1 = pick(rng, jumpPool);
      const sl = pick(rng, slidePool);
      const ch = pick(rng, chargedPool);
      const j2 = pickDifferent(jumpPool, j1);
      return [
        mkObs(j1, 0.14),
        mkObs(sl, 0.09),
        mkObs(ch, 0.14),
        mkObs(j2, 0.07),
      ];
    }
    case 'friendly_meadow': {
      const pets = world.obstaclesFriendly || ['dog_friendly', 'cat_friendly'];
      const p1 = pick(rng, pets);
      const p2 = pickDifferent(pets, p1);
      const ramp = pick(rng, world.rampTypes);
      return [
        mkObs(p1, 0.16),
        mkObs(p2, 0.09),
        mkRamp(ramp, 0.14),
      ];
    }
    case 'finale_gauntlet':
    default: {
      const j1 = pick(rng, jumpPool);
      const sl = pick(rng, slidePool);
      const ch = pick(rng, chargedPool);
      const endRamp = isFinal || world.rampTypes.includes('spring') ? 'spring' : pick(rng, world.rampTypes);
      return [
        mkObs(j1, 0.12),
        mkObs(sl, 0.07),
        mkObs(ch, 0.12),
        mkRamp(endRamp, 0.10),
      ];
    }
  }
}

/**
 * Construit les 3 niveaux tutoriels progressifs longs et dynamiques (~46–54 s, ~22 000–26 000 px) :
 * début pédagogique clair puis vrai parcours riche et rythmé.
 */
function buildTutorialLevel(levelId) {
  const world = WORLDS[0];
  const speed = 465 + (levelId - 1) * 10; // 465 / 475 / 485 px/s (+52% à +55% vs V1)
  const pressure = 0;
  const rng = mulberry32(levelId * 4219 + 911);

  let scripted;
  let tutorialHints;
  let terrainStyle;
  let archetypeCode;

  if (levelId === 1) {
    // Niveau 1 : Apprentissage saut court & saut chargé sur voitures, puis parcours varié de ~47 s
    terrainStyle = 'gentle_roll';
    archetypeCode = 'tutorial_jump';
    scripted = [
      // Intro pédagogique (mix de nouveaux obstacles Pixar 3D + voiture)
      { kind: 'obstacle', type: 'xobs_001', tightness: 0.42 },
      { kind: 'obstacle', type: 'xobs_003', tightness: 0.40 },
      { kind: 'obstacle', type: 'car_parked', tightness: 0.48 },
      { kind: 'obstacle', type: 'xobs_002', tightness: 0.36 },
      { kind: 'obstacle', type: 'xobs_004', tightness: 0.44 },
      // Montée en rythme variée
      { kind: 'obstacle', type: 'xobs_010', tightness: 0.28 },
      { kind: 'obstacle', type: 'dog_friendly', tightness: 0.26 },
      { kind: 'obstacle', type: 'xobs_011', tightness: 0.22 },
      { kind: 'obstacle', type: 'xobs_005', tightness: 0.34 },
      { kind: 'ramp', type: 'low', tightness: 0.28 },
      { kind: 'obstacle', type: 'xobs_013', tightness: 0.22 },
      { kind: 'obstacle', type: 'xobs_016', tightness: 0.20 },
      { kind: 'obstacle', type: 'xobs_007', tightness: 0.32 },
      { kind: 'obstacle', type: 'cat_friendly', tightness: 0.24 },
      { kind: 'obstacle', type: 'xobs_014', tightness: 0.20 },
      { kind: 'ramp', type: 'medium', tightness: 0.26 },
      { kind: 'obstacle', type: 'xobs_006', tightness: 0.22 },
      { kind: 'obstacle', type: 'car_parked', tightness: 0.30 },
      { kind: 'obstacle', type: 'xobs_008', tightness: 0.22 },
      { kind: 'obstacle', type: 'xobs_009', tightness: 0.18 },
      { kind: 'obstacle', type: 'xobs_012', tightness: 0.28 },
      { kind: 'ramp', type: 'spring', tightness: 0.22 },
      // Finale longue et variée Niveau 1 (~50 s)
      { kind: 'obstacle', type: 'xobs_015', tightness: 0.18 },
      { kind: 'obstacle', type: 'xobs_046', tightness: 0.18 },
      { kind: 'obstacle', type: 'dog_friendly', tightness: 0.20 },
      { kind: 'obstacle', type: 'xobs_033', tightness: 0.26 },
      { kind: 'ramp', type: 'medium', tightness: 0.22 },
      { kind: 'obstacle', type: 'xobs_045', tightness: 0.18 },
      { kind: 'obstacle', type: 'car_parked', tightness: 0.26 },
      { kind: 'ramp', type: 'spring', tightness: 0.20 },
    ];
    tutorialHints = [
      { x: 460, key: 'tuto.step1Title', bodyKey: 'tuto.step1Body', icon: 'jump_short' },
      { x: 2100, key: 'tuto.holdPrompt', bodyKey: 'tuto.releasePrompt', icon: 'jump_charged' },
    ];
  } else if (levelId === 2) {
    // Niveau 2 : Glissade sous les auvents + alternance saut/glissade + voitures (~50 s)
    terrainStyle = 'flat_fast';
    archetypeCode = 'tutorial_slide';
    scripted = [
      { kind: 'obstacle', type: 'xobs_049', tightness: 0.40 },
      { kind: 'obstacle', type: 'xobs_017', tightness: 0.36 },
      { kind: 'obstacle', type: 'xobs_050', tightness: 0.34 },
      { kind: 'obstacle', type: 'xobs_021', tightness: 0.30 },
      { kind: 'obstacle', type: 'sign_low', tightness: 0.28 },
      { kind: 'obstacle', type: 'car_parked', tightness: 0.36 },
      { kind: 'obstacle', type: 'xobs_053', tightness: 0.26 },
      { kind: 'obstacle', type: 'xobs_055', tightness: 0.20 },
      { kind: 'obstacle', type: 'xobs_025', tightness: 0.24 },
      { kind: 'obstacle', type: 'dog_friendly', tightness: 0.24 },
      { kind: 'ramp', type: 'low', tightness: 0.26 },
      { kind: 'obstacle', type: 'xobs_059', tightness: 0.24 },
      { kind: 'obstacle', type: 'xobs_022', tightness: 0.32 },
      { kind: 'obstacle', type: 'xobs_026', tightness: 0.20 },
      { kind: 'obstacle', type: 'xobs_027', tightness: 0.18 },
      { kind: 'obstacle', type: 'xobs_062', tightness: 0.22 },
      { kind: 'obstacle', type: 'xobs_063', tightness: 0.18 },
      { kind: 'obstacle', type: 'car_parked', tightness: 0.30 },
      { kind: 'ramp', type: 'medium', tightness: 0.24 },
      { kind: 'obstacle', type: 'xobs_024', tightness: 0.22 },
      { kind: 'obstacle', type: 'xobs_054', tightness: 0.20 },
      { kind: 'obstacle', type: 'xobs_028', tightness: 0.28 },
      { kind: 'obstacle', type: 'xobs_023', tightness: 0.18 },
      { kind: 'ramp', type: 'medium', tightness: 0.22 },
      // Finale longue Niveau 2 (~52 s)
      { kind: 'obstacle', type: 'xobs_060', tightness: 0.18 },
      { kind: 'obstacle', type: 'xobs_064', tightness: 0.16 },
      { kind: 'obstacle', type: 'xobs_029', tightness: 0.26 },
      { kind: 'obstacle', type: 'xobs_030', tightness: 0.18 },
      { kind: 'obstacle', type: 'xobs_049', tightness: 0.18 },
      { kind: 'ramp', type: 'spring', tightness: 0.20 },
    ];
    tutorialHints = [
      { x: 460, key: 'tuto.step2Title', bodyKey: 'tuto.step2Body', icon: 'slide' },
      { x: 2450, key: 'tuto.slidePrompt', bodyKey: 'tuto.step2Body', icon: 'slide' },
    ];
  } else {
    // Niveau 3 : Rampes, figures aériennes, ressorts & parcours complet (~53 s)
    terrainStyle = 'terraces';
    archetypeCode = 'tutorial_ramp';
    scripted = [
      { kind: 'ramp', type: 'low', tightness: 0.36 },
      { kind: 'obstacle', type: 'xobs_036', tightness: 0.30 },
      { kind: 'obstacle', type: 'xobs_051', tightness: 0.28 },
      { kind: 'ramp', type: 'medium', tightness: 0.30 },
      { kind: 'obstacle', type: 'xobs_031', tightness: 0.34 },
      { kind: 'ramp', type: 'spring', tightness: 0.28 },
      { kind: 'obstacle', type: 'xobs_037', tightness: 0.22 },
      { kind: 'obstacle', type: 'xobs_038', tightness: 0.18 },
      { kind: 'obstacle', type: 'xobs_052', tightness: 0.22 },
      { kind: 'obstacle', type: 'car_parked', tightness: 0.30 },
      { kind: 'ramp', type: 'medium', tightness: 0.24 },
      { kind: 'obstacle', type: 'dog_friendly', tightness: 0.22 },
      { kind: 'obstacle', type: 'cat_friendly', tightness: 0.20 },
      { kind: 'obstacle', type: 'xobs_056', tightness: 0.22 },
      { kind: 'obstacle', type: 'xobs_058', tightness: 0.18 },
      { kind: 'ramp', type: 'spring', tightness: 0.26 },
      { kind: 'obstacle', type: 'xobs_041', tightness: 0.28 },
      { kind: 'obstacle', type: 'xobs_039', tightness: 0.20 },
      { kind: 'obstacle', type: 'xobs_040', tightness: 0.18 },
      { kind: 'obstacle', type: 'xobs_061', tightness: 0.20 },
      { kind: 'obstacle', type: 'car_parked', tightness: 0.26 },
      { kind: 'ramp', type: 'spring', tightness: 0.22 },
      // Finale longue Niveau 3 (~54 s)
      { kind: 'obstacle', type: 'xobs_042', tightness: 0.18 },
      { kind: 'obstacle', type: 'xobs_057', tightness: 0.16 },
      { kind: 'ramp', type: 'medium', tightness: 0.20 },
      { kind: 'obstacle', type: 'xobs_004', tightness: 0.24 },
      { kind: 'obstacle', type: 'xobs_043', tightness: 0.16 },
      { kind: 'ramp', type: 'spring', tightness: 0.20 },
    ];
    tutorialHints = [
      { x: 460, key: 'tuto.step3Title', bodyKey: 'tuto.step3Body', icon: 'ramp_trick' },
      { x: 3500, key: 'tuto.rampPrompt', bodyKey: 'tuto.badgePrompt', icon: 'badge' },
    ];
  }

  const rawEvents = [];
  let cursorX = PHYSICS_REF.safeStartPx + 140;
  let prevEvent = null;

  for (let i = 0; i < scripted.length; i++) {
    const item = scripted[i];
    const def = item.kind === 'ramp' ? RAMP_CATALOG[item.type] : OBSTACLE_CATALOG[item.type];
    const candidate = item.kind === 'ramp'
      ? { kind: 'ramp', type: item.type, width: def.width }
      : { kind: 'obstacle', type: item.type, width: def.width, actionRequired: def.actionRequired };

    if (prevEvent) {
      const minGap = computeMinSafeGapPx(prevEvent, candidate, speed, pressure);
      const extra = Math.round(item.tightness * speed);
      cursorX = prevEvent.x + prevEvent.width + minGap + extra;
    }
    const placed = { ...candidate, x: cursorX };
    rawEvents.push(placed);
    prevEvent = placed;
  }

  const lastEv = rawEvents[rawEvents.length - 1];
  const lastClearance = lastEv.kind === 'ramp'
    ? Math.ceil(speed * (PHYSICS_REF.rampFlightSec[lastEv.type] * 1.15 + 0.55))
    : Math.ceil(speed * 0.85);
  const lengthPx = Math.round(lastEv.x + lastEv.width + lastClearance + PHYSICS_REF.safeFinishPx);
  const terrainProfile = buildTerrainProfile(lengthPx, terrainStyle, 1, levelId, rng);

  return assembleLevel(levelId, world, levelId, speed, lengthPx, terrainProfile, rawEvents, tutorialHints, archetypeCode, pressure);
}

/**
 * Construit les pièces (incluant trajectoires haute/basse), les 3 badges spéciaux,
 * les défis secondaires et l'empreinte unique.
 */
function assembleLevel(levelId, world, indexInWorld, speed, lengthPx, terrainProfile, rawEvents, tutorialHints, archetypeCode, pressure = 0) {
  const obstacles = [];
  const ramps = [];
  const coins = [];
  const badges = [];

  let obsIdx = 0;
  let rampIdx = 0;
  let coinIdx = 0;

  const normalizedEvents = [];
  for (let i = 0; i < rawEvents.length; i++) {
    const ev = rawEvents[i];
    if (ev.kind === 'ramp') {
      const def = RAMP_CATALOG[ev.type];
      const flightSec = PHYSICS_REF.rampFlightSec[ev.type];
      const landingClearancePx = Math.ceil(speed * (flightSec * 1.06 + (0.28 - pressure * 0.08)));
      const rampObj = {
        id: `L${levelId}_R${++rampIdx}`,
        kind: 'ramp',
        type: def.type,
        x: Math.round(ev.x),
        width: def.width,
        height: def.height,
        launchBoost: def.launchBoost,
        trickWindowSec: def.trickWindowSec,
        landingClearancePx,
        groundY: Math.round(getTerrainElevationAt(terrainProfile, ev.x)),
      };
      ramps.push(rampObj);
      normalizedEvents.push(rampObj);

      // Arc de pièces en vol haute trajectoire au-dessus de la réception
      const apex = PHYSICS_REF.rampApexHeight[ev.type];
      const flightDist = Math.round(speed * flightSec * 0.90);
      for (let k = 0; k < 5; k++) {
        const u = (k + 1) / 6;
        const arcY = Math.round(Math.sin(u * Math.PI) * apex * 0.86);
        coins.push({
          id: `L${levelId}_C${++coinIdx}`,
          x: Math.round(rampObj.x + rampObj.width + flightDist * u),
          yOffset: Math.max(44, arcY),
          arcType: 'ramp_flight',
          value: 1,
        });
      }
      // Option trajectoire basse sur les rampes spring pour le choix haut/bas
      if (ev.type === 'spring') {
        for (let k = 0; k < 3; k++) {
          coins.push({
            id: `L${levelId}_C${++coinIdx}`,
            x: Math.round(rampObj.x + rampObj.width + flightDist * (0.28 + k * 0.22)),
            yOffset: 28,
            arcType: 'low_route',
            value: 1,
          });
        }
      }
    } else {
      const def = OBSTACLE_CATALOG[ev.type];
      const obsObj = {
        id: `L${levelId}_O${++obsIdx}`,
        kind: 'obstacle',
        type: def.type,
        x: Math.round(ev.x),
        width: def.width,
        height: def.height,
        clearanceY: def.clearanceY,
        edgeMargin: def.edgeMargin || 10,
        topMargin: def.topMargin || 8,
        actionRequired: def.actionRequired,
        friendly: Boolean(def.friendly),
        warningSign: Boolean(def.warningSign),
        spriteKey: def.spriteKey || null,
        drawH: def.drawH || null,
        flipX: Boolean(def.flipX),
        hueShift: def.hueShift || 0,
        groundY: Math.round(getTerrainElevationAt(terrainProfile, ev.x)),
      };
      obstacles.push(obsObj);
      normalizedEvents.push(obsObj);

      // Pièces de guidage visuel sur la trajectoire optimale
      if (obsObj.actionRequired === 'slide') {
        for (let k = 0; k < 3; k++) {
          coins.push({
            id: `L${levelId}_C${++coinIdx}`,
            x: Math.round(obsObj.x + 12 + k * (obsObj.width / 3)),
            yOffset: 24,
            arcType: 'slide_tunnel',
            value: 1,
          });
        }
      } else if (obsObj.actionRequired === 'charged_jump') {
        for (let k = 0; k < 3; k++) {
          const u = (k + 1) / 4;
          coins.push({
            id: `L${levelId}_C${++coinIdx}`,
            x: Math.round(obsObj.x - 36 + (obsObj.width + 72) * u),
            yOffset: Math.round(obsObj.height + 72 + Math.sin(u * Math.PI) * 64),
            arcType: 'charged_arc',
            value: 1,
          });
        }
      } else {
        coins.push({
          id: `L${levelId}_C${++coinIdx}`,
          x: Math.round(obsObj.x + obsObj.width * 0.5),
          yOffset: Math.round(obsObj.height + 48),
          arcType: 'jump_arc',
          value: 1,
        });
      }
    }
  }

  // Placement exact des 3 badges spéciaux répartis dans les tiers début / milieu / fin
  const thirdPositions = [0.24, 0.54, 0.82];
  for (let b = 0; b < 3; b++) {
    const targetX = PHYSICS_REF.safeStartPx + (lengthPx - PHYSICS_REF.safeStartPx - PHYSICS_REF.safeFinishPx) * thirdPositions[b];
    let bestEv = normalizedEvents[0];
    let bestDist = Infinity;
    for (let i = 0; i < normalizedEvents.length; i++) {
      const d = Math.abs(normalizedEvents[i].x - targetX);
      if (d < bestDist && !badges.some((prev) => prev.anchorId === normalizedEvents[i].id)) {
        bestDist = d;
        bestEv = normalizedEvents[i];
      }
    }
    if (bestEv.kind === 'ramp') {
      const flightDist = Math.round(speed * PHYSICS_REF.rampFlightSec[bestEv.type] * 0.50);
      badges.push({
        id: `L${levelId}_B${b + 1}`,
        index: b,
        anchorId: bestEv.id,
        x: Math.round(bestEv.x + bestEv.width + flightDist),
        yOffset: Math.min(280, Math.round(PHYSICS_REF.rampApexHeight[bestEv.type] * 0.86)),
        placement: 'ramp_trick',
      });
    } else if (bestEv.actionRequired === 'slide') {
      badges.push({
        id: `L${levelId}_B${b + 1}`,
        index: b,
        anchorId: bestEv.id,
        x: Math.round(bestEv.x + bestEv.width * 0.5),
        yOffset: 26,
        placement: 'slide_reward',
      });
    } else if (bestEv.actionRequired === 'charged_jump') {
      badges.push({
        id: `L${levelId}_B${b + 1}`,
        index: b,
        anchorId: bestEv.id,
        x: Math.round(bestEv.x + bestEv.width * 0.5),
        yOffset: Math.min(210, Math.round(bestEv.height + 108)),
        placement: 'charged_peak',
      });
    } else {
      badges.push({
        id: `L${levelId}_B${b + 1}`,
        index: b,
        anchorId: bestEv.id,
        x: Math.round(bestEv.x + bestEv.width * 0.5),
        yOffset: Math.min(148, Math.round(bestEv.height + 58)),
        placement: 'high_arc',
      });
    }
  }

  // Placement de 1 cœur rubis (niveaux 1–10) ou 2 cœurs rubis (niveaux 11–100 & défi du jour, ~35 % et ~72 %)
  // Hauteur accessible par un bon saut (yOffset ~126–134 px), sans jamais toucher ni ralentir la vitesse/difficulté !
  const hearts = [];
  const heartRatios = levelId <= 10 ? [0.52] : [0.35, 0.72];
  const usableSpan = lengthPx - PHYSICS_REF.safeStartPx - PHYSICS_REF.safeFinishPx;

  for (let hIdx = 0; hIdx < heartRatios.length; hIdx++) {
    const desiredX = Math.round(PHYSICS_REF.safeStartPx + usableSpan * heartRatios[hIdx]);
    // Choisir le créneau ouvert le plus proche entre deux événements (loin des obstacles bas à glisser et des badges)
    let chosenX = desiredX;
    let bestScore = Infinity;

    for (let i = 0; i < normalizedEvents.length - 1; i++) {
      const a = normalizedEvents[i];
      const b = normalizedEvents[i + 1];
      const gapStart = a.x + a.width;
      const gapEnd = b.x;
      const gapW = gapEnd - gapStart;
      if (gapW < 180) continue;
      const midX = Math.round((gapStart + gapEnd) * 0.5);
      // Éviter la proximité immédiate des badges ou d'un autre cœur déjà posé
      if (badges.some((bd) => Math.abs(bd.x - midX) < 130)) continue;
      if (hearts.some((prev) => Math.abs(prev.x - midX) < 400)) continue;
      // Éviter juste après une rampe (où le joueur est très haut) ou collé à un auvent
      const penalty = (a.kind === 'ramp' ? 450 : 0) + (b.actionRequired === 'slide' ? 220 : 0);
      const score = Math.abs(midX - desiredX) + penalty;
      if (score < bestScore) {
        bestScore = score;
        chosenX = midX;
      }
    }

    hearts.push({
      id: `L${levelId}_H${hIdx + 1}`,
      index: hIdx,
      x: chosenX,
      yOffset: 128 + (hIdx % 2) * 8, // 128–136 px : demande un vrai saut propre, 100 % atteignable en saut court ou chargé
      ratio: Number(((chosenX - PHYSICS_REF.safeStartPx) / Math.max(1, usableSpan)).toFixed(2)),
    });
  }

  // Défis secondaires cohérents avec le contenu réel du niveau
  const countCharged = obstacles.filter((o) => o.actionRequired === 'charged_jump').length;
  const countSlides = obstacles.filter((o) => o.actionRequired === 'slide').length;
  const countFriendly = obstacles.filter((o) => o.friendly).length;
  const countRamps = ramps.length;
  const parTimeSec = Number((lengthPx / speed).toFixed(1));

  const secondaryChallenges = [
    { id: 'badges_3', type: 'collect_badges', target: 3, labelKey: 'challenge.badges' },
  ];
  if (countRamps >= 2) {
    secondaryChallenges.push({
      id: 'tricks',
      type: 'air_tricks',
      target: Math.min(countRamps + 1, 3 + (levelId % 3)),
      labelKey: 'challenge.airTricks',
    });
  } else if (countCharged >= 2) {
    secondaryChallenges.push({
      id: 'charged',
      type: 'charged_jumps',
      target: Math.min(countCharged, 3 + (levelId % 2)),
      labelKey: 'challenge.chargedJumps',
    });
  } else {
    secondaryChallenges.push({
      id: 'coins',
      type: 'collect_coins',
      target: Math.max(12, Math.floor(coins.length * 0.55)),
      labelKey: 'challenge.coins',
    });
  }

  if (countFriendly >= 2 && levelId % 2 === 1) {
    secondaryChallenges.push({
      id: 'friendly',
      type: 'jump_friendly_animals',
      target: Math.min(countFriendly, 2),
      labelKey: 'challenge.friendlyAnimals',
    });
  } else if (countSlides >= 2) {
    secondaryChallenges.push({
      id: 'slides',
      type: 'clean_slides',
      target: Math.min(countSlides, 3 + (indexInWorld % 2)),
      labelKey: 'challenge.cleanSlides',
    });
  } else {
    secondaryChallenges.push({
      id: 'clean_run',
      type: 'no_stumble',
      target: 1,
      labelKey: 'challenge.noStumble',
    });
  }

  // Empreinte structurelle unique (séquences + types + positions + relief)
  const signaturePayload = [
    `W${world.id}`,
    `L${levelId}`,
    archetypeCode,
    speed,
    lengthPx,
    terrainProfile.map((s) => `${s.kind}:${s.endY}`).join(','),
    normalizedEvents.map((e) => `${e.kind[0]}:${e.type}@${e.x}`).join('|'),
  ].join('#');
  const fingerprint = hashString(signaturePayload);

  const decor = getDecorForLevel(levelId === 999 ? ((world.id * 9) % 100) + 1 : levelId);

  return {
    id: levelId,
    worldId: world.id,
    worldSlug: world.slug,
    indexInWorld,
    bgKey: decor.bgKey,
    decorId: decor.decorId,
    decorMood: decor,
    surface: world.surface,
    palette: world.palette,
    archetype: archetypeCode,
    pressureFactor: pressure,
    isTutorial: levelId <= 3,
    isChapterFinale: indexInWorld === 10,
    isFestivalFinale: levelId === 100,
    baseSpeed: speed,
    maxSpeed: Math.round(speed * 1.18),
    lengthPx,
    parTimeSec,
    terrainProfile,
    obstacles,
    ramps,
    coins,
    badges,
    hearts,
    tutorialHints,
    mainObjective: {
      type: 'finish',
      targetPx: lengthPx,
      parTimeSec,
    },
    secondaryChallenges,
    fingerprint,
  };
}

/**
 * Génère un niveau unique 4..100 long (~50–64 s, 24 000–46 000 px),
 * assemblé par séquences chorégraphiées distinctes, avec pression crescendo.
 */
function buildProceduralLevel(levelId) {
  const worldIndex = Math.floor((levelId - 1) / 10);
  const indexInWorld = ((levelId - 1) % 10) + 1;
  const world = WORLDS[worldIndex];
  const arch = LEVEL_ARCHETYPES[indexInWorld - 1];
  const rng = mulberry32(levelId * 7919 + world.id * 104729 + indexInWorld * 313);

  const pressure = getPressureFactor(levelId);
  // Progression de vitesse franche au sein de chaque monde
  const speed = Math.round(world.baseSpeed + (indexInWorld - 1) * 3.2 + (levelId === 100 ? 18 : 0));

  // Longueur cible : 48 à 64 secondes de vraie glisse intense (24 000 px à 46 000 px)
  const targetDurationSec = arch.durationSec + (worldIndex * 0.45) + (rng() * 3.5 - 1.2);
  const targetLengthPx = Math.round(speed * targetDurationSec);

  // Construire la liste de séquences uniques pour CE niveau (permutation déterministe propre au monde + niveau)
  const allSetpiecePool = [
    'rapid_hops',
    'car_vault_run',
    'double_slide_tunnel',
    'ramp_trick_slide',
    'spring_high_low',
    'slalom_mix',
    'friendly_meadow',
  ];

  // Démarre avec la chorégraphie signature de l'archétype, permutée par monde pour éviter toute redite entre mondes
  const middlePieces = arch.setpieces.slice(0, -1);
  const shift = (worldIndex * 2 + levelId) % middlePieces.length;
  const rotatedPlan = middlePieces.map((_, idx) => middlePieces[(idx + shift) % middlePieces.length]);

  const rawEvents = [];
  let cursorX = PHYSICS_REF.safeStartPx + Math.round(80 + rng() * 140);
  let prevEvent = null;
  let planIdx = 0;
  let lastPieceName = '';

  const placeItem = (item, isSetpieceBoundary) => {
    // Éviter 2 rampes collées à la suite
    if (prevEvent && prevEvent.kind === 'ramp' && item.kind === 'ramp') {
      const fallbackType = pick(rng, world.obstaclesJump);
      const def = OBSTACLE_CATALOG[fallbackType];
      item = { kind: 'obstacle', type: fallbackType, width: def.width, actionRequired: def.actionRequired, tightness: 0.10 };
    }

    if (prevEvent) {
      const minGap = computeMinSafeGapPx(prevEvent, item, speed, pressure);
      // En début de nouvelle séquence : petite respiration de lecture ; au cœur d'une séquence : pression serrée !
      const baseExtra = isSetpieceBoundary
        ? (0.28 - pressure * 0.14) + rng() * 0.14
        : Math.max(0.03, (item.tightness || 0.12) * (1 - pressure * 0.58) + rng() * (0.09 - pressure * 0.04));
      cursorX = prevEvent.x + prevEvent.width + minGap + Math.round(baseExtra * speed);
    }

    const placed = {
      kind: item.kind,
      type: item.type,
      width: item.width,
      ...(item.actionRequired ? { actionRequired: item.actionRequired } : {}),
      x: cursorX,
    };
    rawEvents.push(placed);
    prevEvent = placed;
  };

  // Remplir le niveau de séquences variées jusqu'à atteindre la longueur cible (~48–64 s)
  const stopBeforeFinalePx = targetLengthPx - Math.round(speed * 6.5);
  let safetyGuard = 0;
  while (cursorX < stopBeforeFinalePx && safetyGuard < 30) {
    safetyGuard += 1;
    let pieceName = planIdx < rotatedPlan.length
      ? rotatedPlan[planIdx]
      : pick(rng, allSetpiecePool);
    planIdx += 1;

    // Jamais deux fois la même séquence de suite
    if (pieceName === lastPieceName) {
      const others = allSetpiecePool.filter((n) => n !== lastPieceName);
      pieceName = pick(rng, others);
    }
    lastPieceName = pieceName;

    const seq = expandSetpiece(pieceName, world, rng, false, levelId);
    for (let k = 0; k < seq.length; k++) {
      placeItem(seq[k], k === 0);
      if (cursorX >= stopBeforeFinalePx) break;
    }
  }

  // Toujours clore par le sprint final sous pression !
  const finaleSeq = expandSetpiece('finale_gauntlet', world, rng, levelId === 100 || indexInWorld === 10, levelId);
  for (let k = 0; k < finaleSeq.length; k++) {
    placeItem(finaleSeq[k], k === 0);
  }

  const lastEv = rawEvents[rawEvents.length - 1];
  const lastClearance = lastEv.kind === 'ramp'
    ? Math.ceil(speed * (PHYSICS_REF.rampFlightSec[lastEv.type] * 1.12 + 0.52))
    : Math.ceil(speed * 0.82);
  const lengthPx = Math.round(lastEv.x + lastEv.width + lastClearance + PHYSICS_REF.safeFinishPx);

  const terrainProfile = buildTerrainProfile(lengthPx, arch.terrainStyle, world.id, indexInWorld, rng);

  const tutorialHints = [];
  if (levelId === 21) {
    tutorialHints.push({ x: 460, key: 'hud.friendlyJump', bodyKey: 'world.3.intro', icon: 'friendly' });
  } else if (levelId === 100) {
    tutorialHints.push({ x: 460, key: 'world.10.name', bodyKey: 'world.10.intro', icon: 'festival' });
  }

  return assembleLevel(levelId, world, indexInWorld, speed, lengthPx, terrainProfile, rawEvents, tutorialHints, arch.code, pressure);
}

// Cache immuable des 100 niveaux
const LEVEL_CACHE = new Map();

export function getWorld(worldId) {
  const idx = Number(worldId) - 1;
  if (idx < 0 || idx >= WORLDS.length) return null;
  return WORLDS[idx];
}

export function getWorldForLevel(levelId) {
  const id = Math.max(1, Math.min(100, Math.floor(Number(levelId) || 1)));
  return WORLDS[Math.floor((id - 1) / 10)];
}

export function getLevel(id) {
  const levelId = Math.floor(Number(id));
  if (!Number.isFinite(levelId) || levelId < 1 || levelId > 100) {
    throw new RangeError(`Level id must be between 1 and 100 (got ${id})`);
  }
  if (!LEVEL_CACHE.has(levelId)) {
    const level = levelId <= 3 ? buildTutorialLevel(levelId) : buildProceduralLevel(levelId);
    LEVEL_CACHE.set(levelId, level);
  }
  return LEVEL_CACHE.get(levelId);
}

export function getAllLevels() {
  const all = [];
  for (let i = 1; i <= 100; i++) {
    all.push(getLevel(i));
  }
  return all;
}

/**
 * Génère le Défi du Jour déterministe à partir d'une date `YYYY-MM-DD` (~55 s).
 */
export function getDailyChallengeLevel(dateStr) {
  const safeDate =
    typeof dateStr === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)
      ? dateStr
      : new Date().toISOString().slice(0, 10);

  const seed = parseInt(hashString(`NINO_DAILY_${safeDate}`), 16);
  const rng = mulberry32(seed);
  const world = WORLDS[Math.floor(rng() * WORLDS.length)];
  const arch = LEVEL_ARCHETYPES[Math.floor(rng() * LEVEL_ARCHETYPES.length)];
  const pressure = 0.72;
  const speed = Math.round(world.baseSpeed + 24 + rng() * 28);
  const targetLengthPx = Math.round(speed * 56);

  const pool = ['rapid_hops', 'car_vault_run', 'double_slide_tunnel', 'ramp_trick_slide', 'spring_high_low', 'slalom_mix', 'friendly_meadow'];
  const rawEvents = [];
  let cursorX = PHYSICS_REF.safeStartPx + 120;
  let prevEvent = null;
  let lastPiece = '';

  const placeItem = (item, boundary) => {
    if (prevEvent && prevEvent.kind === 'ramp' && item.kind === 'ramp') {
      const fb = pick(rng, world.obstaclesJump);
      const def = OBSTACLE_CATALOG[fb];
      item = { kind: 'obstacle', type: fb, width: def.width, actionRequired: def.actionRequired, tightness: 0.08 };
    }
    if (prevEvent) {
      const minGap = computeMinSafeGapPx(prevEvent, item, speed, pressure);
      const extra = boundary ? 0.20 + rng() * 0.12 : 0.04 + rng() * 0.08;
      cursorX = prevEvent.x + prevEvent.width + minGap + Math.round(extra * speed);
    }
    const placed = {
      kind: item.kind,
      type: item.type,
      width: item.width,
      ...(item.actionRequired ? { actionRequired: item.actionRequired } : {}),
      x: cursorX,
    };
    rawEvents.push(placed);
    prevEvent = placed;
  };

  let guard = 0;
  while (cursorX < targetLengthPx - speed * 6 && guard < 30) {
    guard += 1;
    let piece = pick(rng, pool);
    if (piece === lastPiece) piece = pick(rng, pool.filter((p) => p !== lastPiece));
    lastPiece = piece;
    const seq = expandSetpiece(piece, world, rng, false, (seed % 90) + 5);
    for (let k = 0; k < seq.length; k++) {
      placeItem(seq[k], k === 0);
      if (cursorX >= targetLengthPx - speed * 6) break;
    }
  }
  const fin = expandSetpiece('finale_gauntlet', world, rng, true, (seed % 90) + 5);
  for (let k = 0; k < fin.length; k++) placeItem(fin[k], k === 0);

  const lastEv = rawEvents[rawEvents.length - 1];
  const lastClearance = lastEv.kind === 'ramp'
    ? Math.ceil(speed * (PHYSICS_REF.rampFlightSec[lastEv.type] * 1.12 + 0.52))
    : Math.ceil(speed * 0.82);
  const lengthPx = Math.round(lastEv.x + lastEv.width + lastClearance + PHYSICS_REF.safeFinishPx);
  const terrainProfile = buildTerrainProfile(lengthPx, arch.terrainStyle, world.id, 10, rng);

  const level = assembleLevel(999, world, 0, speed, lengthPx, terrainProfile, rawEvents, [], `daily_${arch.code}`, pressure);
  return {
    ...level,
    id: `daily_${safeDate}`,
    isDaily: true,
    dailyDate: safeDate,
    isTutorial: false,
    isChapterFinale: false,
    isFestivalFinale: false,
    rewardCoins: 40,
  };
}

/**
 * Vérification mathématique rigoureuse d'un niveau individuel :
 * - bornes de départ et d'arrivée sûres
 * - franchissabilité physique réelle (hauteur ET portée horizontale de parabole !) de chaque obstacle
 * - espacement minimal vitesse + charge + récupération respecté partout
 * - zone de réception 100 % dégagée après chaque rampe
 * - exactement 3 badges spéciaux atteignables
 */
export function verifyLevel(level) {
  const errors = [];
  const P = PHYSICS_REF;
  const pressure = Number(level?.pressureFactor) || 0;

  if (!level || !Number.isFinite(level.lengthPx) || level.lengthPx < 15000) {
    errors.push(`Niveau ${level?.id}: longueur trop courte ou invalide (${level?.lengthPx})`);
    return { ok: false, errors };
  }

  const combined = [
    ...level.obstacles.map((o) => ({ ...o, kind: 'obstacle' })),
    ...level.ramps.map((r) => ({ ...r, kind: 'ramp' })),
  ].sort((a, b) => a.x - b.x);

  if (combined.length < 15) {
    errors.push(`Niveau ${level.id}: trop peu d'événements (${combined.length})`);
  }

  for (let i = 0; i < combined.length; i++) {
    const cur = combined[i];

    if (cur.x < P.safeStartPx) {
      errors.push(`Niveau ${level.id}: événement ${cur.id} trop proche du départ (${cur.x} < ${P.safeStartPx})`);
    }
    if (cur.x + cur.width > level.lengthPx - P.safeFinishPx) {
      errors.push(`Niveau ${level.id}: événement ${cur.id} trop proche de l'arrivée`);
    }

    if (cur.kind === 'obstacle') {
      const edgeM = cur.edgeMargin ?? 10;
      const topM = cur.topMargin ?? 8;
      const effW = Math.max(10, cur.width - edgeM * 2) + P.playerHalfWidth * 2;
      const effH = Math.max(8, cur.height - topM);

      if (cur.actionRequired === 'slide' && cur.clearanceY < P.playerSlideHeight + 8) {
        errors.push(`Niveau ${level.id}: obstacle bas ${cur.id} trop bas pour glisser (${cur.clearanceY}px)`);
      }
      if (cur.actionRequired === 'jump') {
        if (effH > P.shortJumpMaxHeight - 24) {
          errors.push(`Niveau ${level.id}: obstacle saut court ${cur.id} trop haut (${effH}px vs ${P.shortJumpMaxHeight.toFixed(1)}px)`);
        } else {
          // Vérification portée horizontale réelle au-dessus de effH
          const timeAbove = 2 * Math.sqrt((2 * (P.shortJumpMaxHeight - effH)) / P.gravity);
          const spanAbove = level.baseSpeed * timeAbove;
          if (spanAbove < effW + 60) {
            errors.push(`Niveau ${level.id}: portée saut court insuffisante sur ${cur.id} (${spanAbove.toFixed(1)}px < ${effW + 60}px)`);
          }
        }
      }
      if (cur.actionRequired === 'charged_jump') {
        if (effH > P.chargedJumpMaxHeight - 80) {
          errors.push(`Niveau ${level.id}: obstacle saut chargé ${cur.id} trop haut (${effH}px vs ${P.chargedJumpMaxHeight.toFixed(1)}px)`);
        } else {
          const timeAbove = 2 * Math.sqrt((2 * (P.chargedJumpMaxHeight - effH)) / P.gravity);
          const spanAbove = level.baseSpeed * timeAbove;
          if (spanAbove < effW + 120) {
            errors.push(`Niveau ${level.id}: portée saut chargé insuffisante sur ${cur.id} (${spanAbove.toFixed(1)}px < ${effW + 120}px)`);
          }
        }
      }
    }

    if (i > 0) {
      const prev = combined[i - 1];
      const gap = cur.x - (prev.x + prev.width);
      const minGap = computeMinSafeGapPx(prev, cur, level.baseSpeed, pressure);
      if (gap < minGap) {
        errors.push(
          `Niveau ${level.id}: écart trop serré entre ${prev.id} et ${cur.id} (${gap}px < ${minGap}px à ${level.baseSpeed}px/s)`
        );
      }
      if (prev.kind === 'ramp' && gap < prev.landingClearancePx) {
        errors.push(
          `Niveau ${level.id}: réception de rampe ${prev.id} encombrée par ${cur.id} (${gap}px < ${prev.landingClearancePx}px)`
        );
      }
    }
  }

  if (!Array.isArray(level.badges) || level.badges.length !== 3) {
    errors.push(`Niveau ${level.id}: doit contenir exactement 3 badges (trouvé ${level.badges?.length})`);
  } else {
    for (const badge of level.badges) {
      if (badge.x <= 0 || badge.x >= level.lengthPx) {
        errors.push(`Niveau ${level.id}: badge ${badge.id} hors limites`);
      }
      if (badge.yOffset < 18 || badge.yOffset > 300) {
        errors.push(`Niveau ${level.id}: badge ${badge.id} hauteur inatteignable (${badge.yOffset}px)`);
      }
    }
  }

  const expectedHearts = typeof level.id === 'number' && level.id <= 10 ? 1 : 2;
  if (!Array.isArray(level.hearts) || level.hearts.length !== expectedHearts) {
    errors.push(`Niveau ${level.id}: doit contenir ${expectedHearts} cœur(s) rubis (trouvé ${level.hearts?.length})`);
  } else {
    for (const heart of level.hearts) {
      if (heart.x <= P.safeStartPx || heart.x >= level.lengthPx - P.safeFinishPx) {
        errors.push(`Niveau ${level.id}: cœur ${heart.id} hors limites (${heart.x})`);
      }
      if (heart.yOffset < 80 || heart.yOffset > 220) {
        errors.push(`Niveau ${level.id}: cœur ${heart.id} hauteur inatteignable (${heart.yOffset}px)`);
      }
    }
  }

  if (!Array.isArray(level.terrainProfile) || level.terrainProfile.length === 0) {
    errors.push(`Niveau ${level.id}: terrainProfile manquant`);
  }

  return { ok: errors.length === 0, errors };
}

/**
 * Vérifie mathématiquement les 100 niveaux + l'unicité stricte des 100 empreintes + le Défi du Jour.
 */
export function verifyAll100Levels() {
  const levels = getAllLevels();
  const fingerprints = new Set();
  const errors = [];
  let passed = 0;

  const summaryByWorld = WORLDS.map((w) => ({
    worldId: w.id,
    slug: w.slug,
    surface: w.surface,
    baseSpeed: w.baseSpeed,
    passed: 0,
    minLength: Infinity,
    maxLength: 0,
    minParSec: Infinity,
    maxParSec: 0,
    avgGapPx: 0,
    _gapSum: 0,
    _gapCount: 0,
  }));

  for (const level of levels) {
    const res = verifyLevel(level);
    if (res.ok) {
      passed += 1;
      const ws = summaryByWorld[level.worldId - 1];
      ws.passed += 1;
      ws.minLength = Math.min(ws.minLength, level.lengthPx);
      ws.maxLength = Math.max(ws.maxLength, level.lengthPx);
      ws.minParSec = Math.min(ws.minParSec, level.parTimeSec);
      ws.maxParSec = Math.max(ws.maxParSec, level.parTimeSec);

      const combined = [...level.obstacles, ...level.ramps].sort((a, b) => a.x - b.x);
      for (let i = 1; i < combined.length; i++) {
        ws._gapSum += combined[i].x - (combined[i - 1].x + combined[i - 1].width);
        ws._gapCount += 1;
      }
    } else {
      errors.push(...res.errors);
    }

    if (fingerprints.has(level.fingerprint)) {
      errors.push(`Empreinte dupliquée détectée sur le niveau ${level.id} (${level.fingerprint})`);
    }
    fingerprints.add(level.fingerprint);
  }

  for (const ws of summaryByWorld) {
    ws.avgGapPx = ws._gapCount > 0 ? Math.round(ws._gapSum / ws._gapCount) : 0;
    delete ws._gapSum;
    delete ws._gapCount;
  }

  // Vérification également du Défi du Jour sur 3 dates témoins
  for (const d of ['2026-12-06', '2026-12-25', '2027-01-01']) {
    const daily = getDailyChallengeLevel(d);
    const dres = verifyLevel(daily);
    if (!dres.ok) {
      errors.push(...dres.errors);
    }
  }

  return {
    ok: passed === 100 && fingerprints.size === 100 && errors.length === 0,
    total: levels.length,
    passed,
    uniqueCount: fingerprints.size,
    errors,
    summaryByWorld,
  };
}
