// Les Corsaires de l'Archipel — Définition des 5 Zones Maritimes & Catalogue Missions
// Phase Vertical Slice : 5 Zones + Mission 1 complète détaillée (puis étendue aux 100 missions uniques après audit >= 85/100)

export const ZONES = [
  {
    id: 1,
    key: 'zone_1',
    nameFr: 'Lagon de Corail',
    nameEn: 'Coral Lagoon',
    weatherMode: 'sunny',
    sunElevation: 24,
    sunAzimuth: 158,
    skyTop: '#1666bc',
    skyHorizon: '#9cdcf2',
    sunColor: '#fff0c2',
    fogColor: '#8ecbe4',
    fogDensity: 0.00135,
    shallowColor: '#139db0',
    deepColor: '#052038',
    foamCap: 0.56,
    waveAmp: 0.44,
    waveChop: 0.92,
    windSpeed: 1.0,
    islandModel: 'island_tropical.glb',
    bossNameFr: 'Capitaine Varek le Faucon',
  },
  {
    id: 2,
    key: 'zone_2',
    nameFr: 'Îles de Braise',
    nameEn: 'Ember Isles',
    weatherMode: 'sunset_ash',
    sunElevation: 15,
    sunAzimuth: 162,
    skyTop: '#1c1938',
    skyHorizon: '#e87e42',
    sunColor: '#ffba5c',
    fogColor: '#865c58',
    fogDensity: 0.00175,
    shallowColor: '#166074',
    deepColor: '#091529',
    foamCap: 0.52,
    waveAmp: 0.62,
    waveChop: 1.08,
    windSpeed: 1.2,
    islandModel: 'island_volcano.glb',
    bossNameFr: 'Capitaine Solène la Flamboyante',
  },
  {
    id: 3,
    key: 'zone_3',
    nameFr: 'Passe des Écueils',
    nameEn: 'Shoal Passage',
    weatherMode: 'windy_clouds',
    sunElevation: 26,
    sunAzimuth: 142,
    skyTop: '#1e5276',
    skyHorizon: '#b1d3dc',
    sunColor: '#ffe7b3',
    fogColor: '#91b8c6',
    fogDensity: 0.00195,
    shallowColor: '#17958d',
    deepColor: '#06263d',
    foamCap: 0.58,
    waveAmp: 0.74,
    waveChop: 1.22,
    windSpeed: 1.4,
    islandModel: 'island_reef.glb',
    bossNameFr: 'Amiral Torvald des Récifs',
  },
  {
    id: 4,
    key: 'zone_4',
    nameFr: 'Côte des Brumes',
    nameEn: 'Misty Coast',
    weatherMode: 'fog_rain',
    sunElevation: 20,
    sunAzimuth: 132,
    skyTop: '#24384a',
    skyHorizon: '#7e9aa8',
    sunColor: '#d2e6f0',
    fogColor: '#6d8a9a',
    fogDensity: 0.0033,
    shallowColor: '#1b646e',
    deepColor: '#081b2a',
    foamCap: 0.50,
    waveAmp: 0.86,
    waveChop: 1.24,
    windSpeed: 1.5,
    islandModel: 'island_lighthouse.glb',
    bossNameFr: 'Capitaine Néréa des Brumes',
  },
  {
    id: 5,
    key: 'zone_5',
    nameFr: 'Bastion de l’Orage',
    nameEn: 'Storm Bastion',
    weatherMode: 'storm',
    sunElevation: 16,
    sunAzimuth: 155,
    skyTop: '#0d1a2e',
    skyHorizon: '#3c5672',
    sunColor: '#b0d0f4',
    fogColor: '#2d445d',
    fogDensity: 0.0029,
    shallowColor: '#10495c',
    deepColor: '#051220',
    foamCap: 0.54,
    waveAmp: 1.12,
    waveChop: 1.38,
    windSpeed: 1.8,
    islandModel: 'island_volcano.glb',
    bossNameFr: 'Grand Amiral Malcor de l’Orage',
  },
];

// Îles de la Mission 1 (reproduisant la baie lumineuse avec cascade à gauche & promontoire à fortin au soleil à droite comme ref_2!)
export const VERTICAL_SLICE_MISSIONS = [
  {
    id: 1,
    zoneId: 1,
    indexInZone: 1,
    type: 'duel',
    titleKey: 'm_type_duel',
    nameFr: 'Baptême du Lagon',
    timeLimit: 240,
    weatherProgression: ['sunny', 'sunny_clouds'],
    windAngle: 0.45,
    windStrength: 1.0,
    rewardGold: 120,
    rewardSapphires: 5,
    playerStart: { x: 0, z: 34, heading: -0.14 },
    islands: [
      { kind: 'island_tropical.glb', x: -24, z: -116, scale: 2.35, radius: 22 },
      { kind: 'island_reef.glb', x: -72, z: -30, scale: 1.55, radius: 10 },
      { kind: 'fort_coastal.glb', x: 56, z: -125, scale: 1.85, radius: 14, friendly: true },
      { kind: 'island_tropical.glb', x: 105, z: -65, scale: 1.9, radius: 18 },
      { kind: 'island_reef.glb', x: 92, z: 22, scale: 1.35, radius: 9 },
    ],
    enemies: [
      {
        id: 'enemy_1',
        nameFr: 'Brigantin Écarlate',
        model: 'ship_brig_enemy.glb',
        x: 11,
        z: -18,
        heading: -Math.PI * 0.36,
        hp: 760,
        speed: 10.2,
        turnRate: 0.72,
        cannonDamage: 42,
        reload: 4.2,
        behavior: 'orbit_broadside',
      },
    ],
    convoy: null,
    fortTargets: [],
    isBreath: false,
    isBoss: false,
    tutorTips: true,
  },
];

let ALL_MISSIONS = [...VERTICAL_SLICE_MISSIONS];

export function setCampaignMissions(list) {
  ALL_MISSIONS = list;
}

export function getMissionById(id) {
  const num = Number(id) || 1;
  return ALL_MISSIONS.find((m) => m.id === num) || ALL_MISSIONS[0];
}

export function getAllMissions() {
  return ALL_MISSIONS;
}

export function getZoneById(zoneId) {
  return ZONES.find((z) => z.id === Number(zoneId)) || ZONES[0];
}
