// AéroPistils : Brigade des Nuages — Les 10 Mondes Aériens & Coordonnées Carte Verticale
// Chaque monde a sa propre palette, météo/obstacle unique, vie ambiante 60 FPS et boss unique !

export const WORLDS = [
  {
    id: 1,
    key: 'world_01',
    bg: 'assets/bg/bg_world_01.webp',
    skyTop: '#2ea8ff',
    skyBottom: '#9be7ff',
    cloudTint: 'rgba(255, 245, 250, 0.78)',
    accent: '#ff7aa8',
    ambientType: 'petals',       // pétales de cerisier roses flottants + reflets d'eau
    ambientColors: ['#ffb8d2', '#ffe0ec', '#ffffff'],
    hazardType: 'breeze_gust',   // brises légères (douces en Monde 1)
    mapPos: { x: 0.34, y: 0.895 },
    bossId: 1,
    musicId: '01',
  },
  {
    id: 2,
    key: 'world_02',
    bg: 'assets/bg/bg_world_02.webp',
    skyTop: '#3399ee',
    skyBottom: '#ffd98a',
    cloudTint: 'rgba(255, 246, 222, 0.78)',
    accent: '#ffb92e',
    ambientType: 'golden_pollen', // poussières d'or + pétales tournesol + pales lointaines
    ambientColors: ['#ffe066', '#ffb703', '#fff4cc'],
    hazardType: 'crosswind',      // courants transversaux annoncés par rubans de vent
    mapPos: { x: 0.69, y: 0.815 },
    bossId: 2,
    musicId: '02',
  },
  {
    id: 3,
    key: 'world_03',
    bg: 'assets/bg/bg_world_03.webp',
    skyTop: '#1698d9',
    skyBottom: '#7cf2ea',
    cloudTint: 'rgba(232, 255, 255, 0.76)',
    accent: '#2de1c2',
    ambientType: 'sea_bubbles',   // bulles irisées & embruns scintillants
    ambientColors: ['#8cf7ff', '#ffffff', '#ff99b8'],
    hazardType: 'water_geyser',   // geysers d'écume latéraux télégraphiés
    mapPos: { x: 0.34, y: 0.725 },
    bossId: 3,
    musicId: 3 ? '03' : '03',
  },
  {
    id: 4,
    key: 'world_04',
    bg: 'assets/bg/bg_world_04.webp',
    skyTop: '#5b8ef0',
    skyBottom: '#ffd2e4',
    cloudTint: 'rgba(255, 242, 248, 0.75)',
    accent: '#f5b841',
    ambientType: 'clock_sparks',  // micro-engrenages & étincelles dorées
    ambientColors: ['#ffd466', '#ff9ecd', '#ffffff'],
    hazardType: 'gear_gate',      // anneaux d'engrenages mobiles avec couloir central sûr
    mapPos: { x: 0.71, y: 0.625 },
    bossId: 4,
    musicId: '04',
  },
  {
    id: 5,
    key: 'world_05',
    bg: 'assets/bg/bg_world_05.webp',
    skyTop: '#3e84d6',
    skyBottom: '#ffbe7b',
    cloudTint: 'rgba(255, 236, 210, 0.74)',
    accent: '#f07137',
    ambientType: 'maple_leaves',  // feuilles d'érable cuivrées tourbillonnantes
    ambientColors: ['#ff7b3a', '#ffb833', '#d9483b'],
    hazardType: 'autumn_vortex',  // tourbillons de feuilles qui dévient doucement
    mapPos: { x: 0.34, y: 0.545 },
    bossId: 5,
    musicId: '05',
  },
  {
    id: 6,
    key: 'world_06',
    bg: 'assets/bg/bg_world_06.webp',
    skyTop: '#193b7a',
    skyBottom: '#6fd9f5',
    cloudTint: 'rgba(218, 248, 255, 0.72)',
    accent: '#66ffe0',
    ambientType: 'aurora_snow',   // flocons cristallins & rubans d'aurore boréale
    ambientColors: ['#d6fbff', '#72ffe6', '#b894ff'],
    hazardType: 'ice_shard',      // stalactites de givre annoncées par rayon bleu
    mapPos: { x: 0.67, y: 0.455 },
    bossId: 6,
    musicId: '06',
  },
  {
    id: 7,
    key: 'world_07',
    bg: 'assets/bg/bg_world_07.webp',
    skyTop: '#162559',
    skyBottom: '#3c5aa8',
    cloudTint: 'rgba(186, 205, 255, 0.48)',
    accent: '#ffba42',
    ambientType: 'lantern_glow',  // lanternes dorées flottantes à halos chauds vacillants
    ambientColors: ['#ffd166', '#ff9e3d', '#fff0b3'],
    hazardType: 'lantern_mine',   // lanternes-étincelles dérivantes faciles à contourner/détruire
    mapPos: { x: 0.34, y: 0.375 },
    bossId: 7,
    musicId: '07',
  },
  {
    id: 8,
    key: 'world_08',
    bg: 'assets/bg/bg_world_08.webp',
    skyTop: '#1c7c7d',
    skyBottom: '#7de39c',
    cloudTint: 'rgba(225, 255, 236, 0.7)',
    accent: '#63f5a0',
    ambientType: 'fireflies',     // lucioles lumineuses & gouttes de cascade
    ambientColors: ['#9dff78', '#56f5d5', '#fff59d'],
    hazardType: 'spore_drift',    // nuées de spores lumineuses à passages ouverts
    mapPos: { x: 0.68, y: 0.285 },
    bossId: 8,
    musicId: '08',
  },
  {
    id: 9,
    key: 'world_09',
    bg: 'assets/bg/bg_world_09.webp',
    skyTop: '#472663',
    skyBottom: '#f2784b',
    cloudTint: 'rgba(255, 198, 165, 0.56)',
    accent: '#ff9233',
    ambientType: 'forge_embers',  // braises dorées montantes & vapeur lumineuse
    ambientColors: ['#ffbb33', '#ff6d2e', '#ffe999'],
    hazardType: 'magma_plume',    // colonnes de vapeur/braises télégraphiées
    mapPos: { x: 0.33, y: 0.215 },
    bossId: 9,
    musicId: '09',
  },
  {
    id: 10,
    key: 'world_10',
    bg: 'assets/bg/bg_world_10.webp',
    skyTop: '#2474db',
    skyBottom: '#ffe694',
    cloudTint: 'rgba(255, 250, 235, 0.82)',
    accent: '#ffd447',
    ambientType: 'solar_motes',   // éclats solaires dorés & plumes de lumière
    ambientColors: ['#fff2a6', '#ffd13b', '#ffffff'],
    hazardType: 'solar_beam',     // rayons solaires annoncés par ligne d'or
    mapPos: { x: 0.50, y: 0.105 },
    bossId: 10,
    musicId: '10',
  },
];

export function getWorldById(id) {
  return WORLDS.find((w) => w.id === Number(id)) || WORLDS[0];
}
