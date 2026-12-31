// Le Sous-Marin de Corail — Constantes, 10 Océans, 30 Biomes Vivants & 7+1 Familles de Missions
// CONTE GAMES STUDIO

export const GAME_ID = 'com.contegames.lesousmarindecorail';
export const SAVE_KEY = 'conte_sous_marin_corail_v1';

export const WORLD_W = 1600;
export const WORLD_H = 900;

export const FAUNA_SPECIES = Object.freeze([
  'manta',
  'seahorse',
  'angelfish',
  'octopus',
  'dolphin',
  'lanternfish',
  'butterflyfish',
  'hermitcrab'
]);

export const MISSION_FAMILIES = Object.freeze({
  harvest: 'family_harvest',
  rescue: 'family_rescue',
  sonar: 'family_sonar',
  mines: 'family_mines',
  escort: 'family_escort',
  valves: 'family_valves',
  scan: 'family_scan',
  runes: 'family_runes',
  keylock: 'family_keylock',
  boss: 'family_boss'
});

export const MISSION_BRIEFING_KEYS = Object.freeze({
  harvest: 'brief_harvest',
  rescue: 'brief_rescue',
  sonar: 'brief_sonar',
  mines: 'brief_mines',
  escort: 'brief_escort',
  valves: 'brief_valves',
  scan: 'brief_scan',
  runes: 'brief_runes',
  keylock: 'brief_keylock',
  boss: 'brief_boss'
});

export const MISSION_ICONS = Object.freeze({
  harvest: './assets/sprites/clam.webp',
  rescue: './assets/sprites/turtle.webp',
  sonar: './assets/sprites/chest.webp',
  mines: './assets/sprites/submarine.webp',
  escort: './assets/sprites/fauna/dolphin.webp',
  valves: './assets/sprites/submarine.webp',
  scan: './assets/sprites/fauna/manta.webp',
  runes: './assets/sprites/clam.webp',
  keylock: './assets/sprites/chest.webp',
  boss: './assets/sprites/jellyfish.webp'
});

export const OCEANS = Object.freeze([
  {
    id: 1,
    key: 'ocean_1',
    tint: null,
    rayColor: 'rgba(195, 252, 255, 0.22)',
    fogColor: 'rgba(6, 52, 82, 0.56)',
    accent: '#42e8f5',
    badge: 'assets/sprites/fauna/angelfish.webp'
  },
  {
    id: 2,
    key: 'ocean_2',
    tint: null,
    rayColor: 'rgba(170, 255, 232, 0.20)',
    fogColor: 'rgba(5, 58, 66, 0.58)',
    accent: '#38ebb4',
    badge: 'assets/sprites/turtle.webp'
  },
  {
    id: 3,
    key: 'ocean_3',
    tint: null,
    rayColor: 'rgba(225, 240, 255, 0.20)',
    fogColor: 'rgba(14, 42, 88, 0.60)',
    accent: '#9bd2ff',
    badge: 'assets/sprites/clam.webp'
  },
  {
    id: 4,
    key: 'ocean_4',
    tint: null,
    rayColor: 'rgba(255, 236, 172, 0.19)',
    fogColor: 'rgba(6, 48, 52, 0.62)',
    accent: '#ffd86b',
    badge: 'assets/sprites/chest.webp'
  },
  {
    id: 5,
    key: 'ocean_5',
    tint: null,
    rayColor: 'rgba(154, 232, 255, 0.20)',
    fogColor: 'rgba(8, 36, 78, 0.64)',
    accent: '#52c8ff',
    badge: 'assets/sprites/fauna/dolphin.webp'
  },
  {
    id: 6,
    key: 'ocean_6',
    tint: null,
    rayColor: 'rgba(164, 142, 255, 0.18)',
    fogColor: 'rgba(16, 14, 58, 0.72)',
    accent: '#b482ff',
    badge: 'assets/sprites/fauna/lanternfish.webp'
  },
  {
    id: 7,
    key: 'ocean_7',
    tint: null,
    rayColor: 'rgba(255, 224, 210, 0.20)',
    fogColor: 'rgba(42, 18, 56, 0.64)',
    accent: '#ff96a8',
    badge: 'assets/sprites/fauna/seahorse.webp'
  },
  {
    id: 8,
    key: 'ocean_8',
    tint: null,
    rayColor: 'rgba(255, 220, 136, 0.18)',
    fogColor: 'rgba(6, 24, 54, 0.72)',
    accent: '#ffca54',
    badge: 'assets/sprites/fauna/octopus.webp'
  },
  {
    id: 9,
    key: 'ocean_9',
    tint: null,
    rayColor: 'rgba(148, 236, 255, 0.16)',
    fogColor: 'rgba(18, 8, 48, 0.76)',
    accent: '#d084ff',
    badge: 'assets/sprites/fauna/manta.webp'
  },
  {
    id: 10,
    key: 'ocean_10',
    tint: null,
    rayColor: 'rgba(255, 240, 178, 0.24)',
    fogColor: 'rgba(8, 28, 62, 0.68)',
    accent: '#ffe072',
    badge: 'assets/sprites/submarine.webp'
  }
]);

// 30 décors sous-marins différents & vivants (sceneIndex = (levelId - 1) % 30)
// 2 niveaux consécutifs ont TOUJOURS un décor différent !
export const BIOME_SCENES_30 = Object.freeze([
  { id: 1,  bgKey: 'bgBoard', bgPath: './assets/bg/bg_board_corail.webp',            tint: null,                        rayColor: 'rgba(205, 252, 255, 0.16)', ambientEffect: 'sun_motes',      weedHue: 142, fauna: ['angelfish', 'dolphin', 'butterflyfish', 'seahorse', 'manta'] },
  { id: 2,  bgKey: 'bg_01',   bgPath: './assets/backgrounds/biomes/bg_01.webp',     tint: null,                        rayColor: 'rgba(255, 236, 175, 0.16)', ambientEffect: 'golden_dust',    weedHue: 128, fauna: ['octopus', 'hermitcrab', 'seahorse', 'angelfish', 'dolphin'] },
  { id: 3,  bgKey: 'bg_02',   bgPath: './assets/backgrounds/biomes/bg_02.webp',     tint: null,                        rayColor: 'rgba(185, 246, 255, 0.18)', ambientEffect: 'plankton_glow',  weedHue: 164, fauna: ['manta', 'seahorse', 'angelfish', 'butterflyfish', 'lanternfish'] },
  { id: 4,  bgKey: 'bg_03',   bgPath: './assets/backgrounds/biomes/bg_03.webp',     tint: null,                        rayColor: 'rgba(148, 198, 255, 0.14)', ambientEffect: 'plankton_glow',  weedHue: 196, fauna: ['lanternfish', 'octopus', 'manta', 'seahorse', 'angelfish'] },
  { id: 5,  bgKey: 'bg_04',   bgPath: './assets/backgrounds/biomes/bg_04.webp',     tint: null,                        rayColor: 'rgba(232, 255, 172, 0.18)', ambientEffect: 'kelp_spores',    weedHue: 112, fauna: ['dolphin', 'seahorse', 'butterflyfish', 'hermitcrab', 'angelfish'] },
  { id: 6,  bgKey: 'bg_05',   bgPath: './assets/backgrounds/biomes/bg_05.webp',     tint: null,                        rayColor: 'rgba(255, 186, 128, 0.15)', ambientEffect: 'thermal_embers', weedHue: 28,  fauna: ['octopus', 'hermitcrab', 'lanternfish', 'manta', 'seahorse'] },
  { id: 7,  bgKey: 'bg_06',   bgPath: './assets/backgrounds/biomes/bg_06.webp',     tint: null,                        rayColor: 'rgba(215, 248, 255, 0.20)', ambientEffect: 'arctic_snow',    weedHue: 186, fauna: ['manta', 'dolphin', 'butterflyfish', 'lanternfish', 'angelfish'] },
  { id: 8,  bgKey: 'bg_07',   bgPath: './assets/backgrounds/biomes/bg_07.webp',     tint: null,                        rayColor: 'rgba(255, 232, 244, 0.16)', ambientEffect: 'sun_motes',      weedHue: 156, fauna: ['angelfish', 'seahorse', 'butterflyfish', 'octopus', 'hermitcrab'] },
  { id: 9,  bgKey: 'bg_08',   bgPath: './assets/backgrounds/biomes/bg_08.webp',     tint: null,                        rayColor: 'rgba(255, 224, 182, 0.17)', ambientEffect: 'golden_dust',    weedHue: 138, fauna: ['butterflyfish', 'seahorse', 'manta', 'angelfish', 'dolphin'] },
  { id: 10, bgKey: 'bg_09',   bgPath: './assets/backgrounds/biomes/bg_09.webp',     tint: null,                        rayColor: 'rgba(255, 214, 138, 0.20)', ambientEffect: 'golden_dust',    weedHue: 145, fauna: ['dolphin', 'manta', 'angelfish', 'butterflyfish', 'hermitcrab'] },
  { id: 11, bgKey: 'bg_10',   bgPath: './assets/backgrounds/biomes/bg_10.webp',     tint: null,                        rayColor: 'rgba(225, 250, 255, 0.18)', ambientEffect: 'plankton_glow',  weedHue: 168, fauna: ['seahorse', 'butterflyfish', 'angelfish', 'hermitcrab', 'manta'] },
  { id: 12, bgKey: 'bg_11',   bgPath: './assets/backgrounds/biomes/bg_11.webp',     tint: null,                        rayColor: 'rgba(216, 255, 192, 0.18)', ambientEffect: 'kelp_spores',    weedHue: 118, fauna: ['hermitcrab', 'seahorse', 'octopus', 'dolphin', 'butterflyfish'] },
  { id: 13, bgKey: 'bg_12',   bgPath: './assets/backgrounds/biomes/bg_12.webp',     tint: null,                        rayColor: 'rgba(176, 255, 216, 0.16)', ambientEffect: 'kelp_spores',    weedHue: 144, fauna: ['manta', 'octopus', 'angelfish', 'lanternfish', 'seahorse'] },
  { id: 14, bgKey: 'bg_13',   bgPath: './assets/backgrounds/biomes/bg_13.webp',     tint: null,                        rayColor: 'rgba(202, 168, 255, 0.16)', ambientEffect: 'plankton_glow',  weedHue: 256, fauna: ['lanternfish', 'manta', 'angelfish', 'seahorse', 'octopus'] },
  { id: 15, bgKey: 'bg_14',   bgPath: './assets/backgrounds/biomes/bg_14.webp',     tint: null,                        rayColor: 'rgba(255, 240, 185, 0.17)', ambientEffect: 'sun_motes',      weedHue: 152, fauna: ['dolphin', 'hermitcrab', 'octopus', 'butterflyfish', 'manta'] },
  { id: 16, bgKey: 'bg_15',   bgPath: './assets/backgrounds/biomes/bg_15.webp',     tint: null,                        rayColor: 'rgba(175, 255, 224, 0.17)', ambientEffect: 'bubbles_dense',  weedHue: 148, fauna: ['seahorse', 'angelfish', 'butterflyfish', 'manta', 'hermitcrab'] },
  { id: 17, bgKey: 'bg_16',   bgPath: './assets/backgrounds/biomes/bg_16.webp',     tint: null,                        rayColor: 'rgba(255, 226, 152, 0.18)', ambientEffect: 'golden_dust',    weedHue: 132, fauna: ['manta', 'seahorse', 'octopus', 'angelfish', 'hermitcrab'] },
  { id: 18, bgKey: 'bg_17',   bgPath: './assets/backgrounds/biomes/bg_17.webp',     tint: null,                        rayColor: 'rgba(255, 218, 212, 0.18)', ambientEffect: 'sun_motes',      weedHue: 160, fauna: ['butterflyfish', 'dolphin', 'angelfish', 'seahorse', 'manta'] },
  { id: 19, bgKey: 'bg_18',   bgPath: './assets/backgrounds/biomes/bg_18.webp',     tint: null,                        rayColor: 'rgba(148, 255, 224, 0.19)', ambientEffect: 'aurora_shimmer', weedHue: 178, fauna: ['manta', 'lanternfish', 'dolphin', 'butterflyfish', 'octopus'] },
  { id: 20, bgKey: 'bg_19',   bgPath: './assets/backgrounds/biomes/bg_19.webp',     tint: null,                        rayColor: 'rgba(255, 214, 128, 0.17)', ambientEffect: 'thermal_embers', weedHue: 38,  fauna: ['lanternfish', 'octopus', 'seahorse', 'hermitcrab', 'angelfish'] },
  { id: 21, bgKey: 'bg_20',   bgPath: './assets/backgrounds/biomes/bg_20.webp',     tint: null,                        rayColor: 'rgba(218, 242, 255, 0.17)', ambientEffect: 'golden_dust',    weedHue: 162, fauna: ['dolphin', 'angelfish', 'seahorse', 'butterflyfish', 'octopus'] },
  { id: 22, bgKey: 'bgHome',  bgPath: './assets/bg/bg_home_corail.webp',            tint: null,                        rayColor: 'rgba(210, 255, 255, 0.19)', ambientEffect: 'sun_motes',      weedHue: 146, fauna: ['dolphin', 'manta', 'angelfish', 'seahorse', 'butterflyfish'] },
  { id: 23, bgKey: 'bg_01',   bgPath: './assets/backgrounds/biomes/bg_01.webp',     tint: 'rgba(42, 18, 86, 0.20)',    rayColor: 'rgba(176, 152, 255, 0.16)', ambientEffect: 'plankton_glow',  weedHue: 235, fauna: ['lanternfish', 'octopus', 'manta', 'hermitcrab', 'seahorse'] },
  { id: 24, bgKey: 'bg_02',   bgPath: './assets/backgrounds/biomes/bg_02.webp',     tint: 'rgba(240, 156, 62, 0.14)',  rayColor: 'rgba(255, 232, 152, 0.22)', ambientEffect: 'golden_dust',    weedHue: 136, fauna: ['dolphin', 'seahorse', 'angelfish', 'manta', 'butterflyfish'] },
  { id: 25, bgKey: 'bg_04',   bgPath: './assets/backgrounds/biomes/bg_04.webp',     tint: 'rgba(12, 118, 128, 0.18)',  rayColor: 'rgba(142, 255, 232, 0.18)', ambientEffect: 'bubbles_dense',  weedHue: 158, fauna: ['seahorse', 'manta', 'hermitcrab', 'butterflyfish', 'octopus'] },
  { id: 26, bgKey: 'bg_06',   bgPath: './assets/backgrounds/biomes/bg_06.webp',     tint: 'rgba(72, 32, 148, 0.18)',   rayColor: 'rgba(138, 255, 224, 0.20)', ambientEffect: 'aurora_shimmer', weedHue: 192, fauna: ['lanternfish', 'manta', 'dolphin', 'angelfish', 'butterflyfish'] },
  { id: 27, bgKey: 'bg_08',   bgPath: './assets/backgrounds/biomes/bg_08.webp',     tint: 'rgba(22, 68, 124, 0.18)',   rayColor: 'rgba(180, 236, 255, 0.16)', ambientEffect: 'plankton_glow',  weedHue: 172, fauna: ['seahorse', 'lanternfish', 'angelfish', 'octopus', 'manta'] },
  { id: 28, bgKey: 'bg_12',   bgPath: './assets/backgrounds/biomes/bg_12.webp',     tint: 'rgba(196, 112, 42, 0.15)',  rayColor: 'rgba(255, 220, 132, 0.20)', ambientEffect: 'golden_dust',    weedHue: 122, fauna: ['hermitcrab', 'octopus', 'dolphin', 'seahorse', 'angelfish'] },
  { id: 29, bgKey: 'bg_15',   bgPath: './assets/backgrounds/biomes/bg_15.webp',     tint: 'rgba(116, 38, 142, 0.17)',  rayColor: 'rgba(222, 178, 255, 0.17)', ambientEffect: 'plankton_glow',  weedHue: 248, fauna: ['lanternfish', 'manta', 'butterflyfish', 'seahorse', 'octopus'] },
  { id: 30, bgKey: 'bg_20',   bgPath: './assets/backgrounds/biomes/bg_20.webp',     tint: 'rgba(18, 92, 138, 0.16)',   rayColor: 'rgba(255, 240, 172, 0.22)', ambientEffect: 'aurora_shimmer', weedHue: 166, fauna: ['dolphin', 'manta', 'angelfish', 'seahorse', 'butterflyfish'] }
]);

export function getBiomeForLevel(levelId) {
  const idx = ((Math.max(1, Number(levelId) || 1) - 1) % BIOME_SCENES_30.length);
  return BIOME_SCENES_30[idx];
}
