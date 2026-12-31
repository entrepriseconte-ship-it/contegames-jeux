// L’Archéologue des Brumes — Constantes officielles, 10 chapitres, 20 reliques uniques & équipements
// CONTE GAMES STUDIO — 100 % original

export const GAME_ID = 'com.contegames.archeologuedesbrumes';
export const GAME_VERSION = '1.0.0';
export const DESKTOP_PORT = 4229;

/**
 * Les 10 chapitres (100 sites uniques : 10 sites par chapitre).
 * Chaque chapitre possède son décor HD, sa palette d’ambiance, ses particules vivantes 60 FPS
 * et son style de dalle de fouille sans jamais révéler l’emplacement des reliques.
 */
export const CHAPTERS = Object.freeze([
  {
    id: 1,
    startLevel: 1,
    endLevel: 10,
    key: 'ch1_name',
    bgFile: 'assets/backgrounds/ch1_jungle.webp',
    wideBgFile: 'assets/backgrounds/bg_home_wide.webp',
    musicId: 'ch1_jungle_brumes',
    ambientType: 'jungle', // lucioles dorées, brume, perroquet/oiseaux, rayons de soleil
    accentColor: '#39d98a',
    sandTint: 'rgba(214, 166, 92, 0.14)',
    relicIds: ['sun_medallion', 'scarab_emerald', 'quetzal_jade', 'serpent_ring']
  },
  {
    id: 2,
    startLevel: 11,
    endLevel: 20,
    key: 'ch2_name',
    bgFile: 'assets/backgrounds/ch2_canyon.webp',
    wideBgFile: 'assets/backgrounds/ch2_canyon.webp',
    musicId: 'ch2_canyon_gres',
    ambientType: 'canyon', // poussières dorées au vent, bannières animées, rapace
    accentColor: '#f59e42',
    sandTint: 'rgba(225, 130, 72, 0.14)',
    relicIds: ['terracotta_urn', 'stone_compass', 'sand_sphinx', 'eagle_crest']
  },
  {
    id: 3,
    startLevel: 21,
    endLevel: 30,
    key: 'ch3_name',
    bgFile: 'assets/backgrounds/ch3_ice.webp',
    wideBgFile: 'assets/backgrounds/ch3_ice.webp',
    musicId: 'ch3_grotte_glacee',
    ambientType: 'ice', // cristaux scintillants, vapeur froide douce, reflets bleutés
    accentColor: '#67e8f9',
    sandTint: 'rgba(110, 210, 245, 0.18)',
    relicIds: ['frost_seal', 'temple_crystal', 'lunar_disc', 'jade_mask']
  },
  {
    id: 4,
    startLevel: 31,
    endLevel: 40,
    key: 'ch4_name',
    bgFile: 'assets/backgrounds/ch4_sunken.webp',
    wideBgFile: 'assets/backgrounds/ch4_sunken.webp',
    musicId: 'ch4_temple_englouti',
    ambientType: 'sunken', // bulles montantes, caustiques lumineux, poissons lointains
    accentColor: '#2dd4bf',
    sandTint: 'rgba(45, 212, 191, 0.16)',
    relicIds: ['pearl_crown', 'trident_shell', 'temple_crystal', 'quetzal_jade']
  },
  {
    id: 5,
    startLevel: 41,
    endLevel: 50,
    key: 'ch5_name',
    bgFile: 'assets/backgrounds/ch5_forest.webp',
    wideBgFile: 'assets/backgrounds/ch5_forest.webp',
    musicId: 'ch5_foret_pierres',
    ambientType: 'forest', // feuilles dorées flottantes, rayons de soleil, lucioles
    accentColor: '#84cc16',
    sandTint: 'rgba(130, 185, 70, 0.14)',
    relicIds: ['forest_crown', 'serpent_ring', 'jade_mask', 'scarab_emerald']
  },
  {
    id: 6,
    startLevel: 51,
    endLevel: 60,
    key: 'ch6_name',
    bgFile: 'assets/backgrounds/ch6_troglodyte.webp',
    wideBgFile: 'assets/backgrounds/ch6_troglodyte.webp',
    musicId: 'ch6_cite_troglodyte',
    ambientType: 'troglodyte', // lanternes vacillantes à halos chauds, étincelles douces
    accentColor: '#fbbf24',
    sandTint: 'rgba(245, 180, 80, 0.15)',
    relicIds: ['oil_lamp', 'terracotta_urn', 'stone_compass', 'lunar_disc']
  },
  {
    id: 7,
    startLevel: 61,
    endLevel: 70,
    key: 'ch7_name',
    bgFile: 'assets/backgrounds/ch7_volcano.webp',
    wideBgFile: 'assets/backgrounds/ch7_volcano.webp',
    musicId: 'ch7_plateau_volcanique',
    ambientType: 'volcano', // braises ascendantes, légère fumée dorée, lueur chaude
    accentColor: '#fb7185',
    sandTint: 'rgba(240, 95, 75, 0.14)',
    relicIds: ['obsidian_idol', 'sun_medallion', 'eagle_crest', 'oil_lamp']
  },
  {
    id: 8,
    startLevel: 71,
    endLevel: 80,
    key: 'ch8_name',
    bgFile: 'assets/backgrounds/ch8_desert.webp',
    wideBgFile: 'assets/backgrounds/ch8_desert.webp',
    musicId: 'ch8_desert_astronomie',
    ambientType: 'desert', // sable au vent, bannière animée, faucon en vol, reflets oasis
    accentColor: '#facc15',
    sandTint: 'rgba(250, 200, 75, 0.15)',
    relicIds: ['astrolabe', 'star_tablet', 'lunar_disc', 'temple_crystal', 'sand_sphinx']
  },
  {
    id: 9,
    startLevel: 81,
    endLevel: 90,
    key: 'ch9_name',
    bgFile: 'assets/backgrounds/ch9_coast.webp',
    wideBgFile: 'assets/backgrounds/ch9_coast.webp',
    musicId: 'ch9_ruines_cotieres',
    ambientType: 'coast', // vagues scintillantes, oiseaux marins, embruns dorés
    accentColor: '#38bdf8',
    sandTint: 'rgba(72, 188, 240, 0.14)',
    relicIds: ['trident_shell', 'pearl_crown', 'stone_compass', 'eagle_crest']
  },
  {
    id: 10,
    startLevel: 91,
    endLevel: 100,
    key: 'ch10_name',
    bgFile: 'assets/backgrounds/ch10_lost_city.webp',
    wideBgFile: 'assets/backgrounds/ch10_lost_city.webp',
    musicId: null, // Choix aléatoire parmi les pistes disponibles.
    ambientType: 'lostcity', // poussières d'or royales, brume lumineuse, oiseaux sacrés
    accentColor: '#ffe074',
    sandTint: 'rgba(255, 215, 95, 0.16)',
    relicIds: ['lost_chalice', 'sun_medallion', 'astrolabe', 'forest_crown', 'obsidian_idol']
  }
]);

/**
 * Catalogue des 20 reliques archéologiques HD originales (100 % distinctes).
 */
export const RELICS_CATALOG = Object.freeze([
  { id: 'sun_medallion',  chapter: 1, file: 'assets/sprites/relic_sun_medallion.webp',  nameKey: 'relic_sun_medallion',  loreKey: 'lore_sun_medallion' },
  { id: 'scarab_emerald', chapter: 1, file: 'assets/sprites/relic_scarab_emerald.webp', nameKey: 'relic_scarab_emerald', loreKey: 'lore_scarab_emerald' },
  { id: 'quetzal_jade',   chapter: 1, file: 'assets/sprites/relic_quetzal_jade.webp',   nameKey: 'relic_quetzal_jade',   loreKey: 'lore_quetzal_jade' },
  { id: 'lunar_disc',     chapter: 3, file: 'assets/sprites/relic_lunar_disc.webp',     nameKey: 'relic_lunar_disc',     loreKey: 'lore_lunar_disc' },
  { id: 'jade_mask',      chapter: 5, file: 'assets/sprites/relic_jade_mask.webp',      nameKey: 'relic_jade_mask',      loreKey: 'lore_jade_mask' },
  { id: 'terracotta_urn', chapter: 2, file: 'assets/sprites/relic_terracotta_urn.webp', nameKey: 'relic_terracotta_urn', loreKey: 'lore_terracotta_urn' },
  { id: 'stone_compass',  chapter: 2, file: 'assets/sprites/relic_stone_compass.webp',  nameKey: 'relic_stone_compass',  loreKey: 'lore_stone_compass' },
  { id: 'temple_crystal', chapter: 3, file: 'assets/sprites/relic_temple_crystal.webp', nameKey: 'relic_temple_crystal', loreKey: 'lore_temple_crystal' },
  { id: 'serpent_ring',   chapter: 5, file: 'assets/sprites/relic_serpent_ring.webp',   nameKey: 'relic_serpent_ring',   loreKey: 'lore_serpent_ring' },
  { id: 'forest_crown',   chapter: 5, file: 'assets/sprites/relic_forest_crown.webp',   nameKey: 'relic_forest_crown',   loreKey: 'lore_forest_crown' },
  { id: 'astrolabe',      chapter: 8, file: 'assets/sprites/relic_astrolabe.webp',      nameKey: 'relic_astrolabe',      loreKey: 'lore_astrolabe' },
  { id: 'oil_lamp',       chapter: 6, file: 'assets/sprites/relic_oil_lamp.webp',       nameKey: 'relic_oil_lamp',       loreKey: 'lore_oil_lamp' },
  { id: 'obsidian_idol',  chapter: 7, file: 'assets/sprites/relic_obsidian_idol.webp',  nameKey: 'relic_obsidian_idol',  loreKey: 'lore_obsidian_idol' },
  { id: 'star_tablet',    chapter: 8, file: 'assets/sprites/relic_star_tablet.webp',    nameKey: 'relic_star_tablet',    loreKey: 'lore_star_tablet' },
  { id: 'trident_shell',  chapter: 4, file: 'assets/sprites/relic_trident_shell.webp',  nameKey: 'relic_trident_shell',  loreKey: 'lore_trident_shell' },
  { id: 'pearl_crown',    chapter: 4, file: 'assets/sprites/relic_pearl_crown.webp',    nameKey: 'relic_pearl_crown',    loreKey: 'lore_pearl_crown' },
  { id: 'eagle_crest',    chapter: 2, file: 'assets/sprites/relic_eagle_crest.webp',    nameKey: 'relic_eagle_crest',    loreKey: 'lore_eagle_crest' },
  { id: 'sand_sphinx',    chapter: 8, file: 'assets/sprites/relic_sand_sphinx.webp',    nameKey: 'relic_sand_sphinx',    loreKey: 'lore_sand_sphinx' },
  { id: 'frost_seal',     chapter: 3, file: 'assets/sprites/relic_frost_seal.webp',     nameKey: 'relic_frost_seal',     loreKey: 'lore_frost_seal' },
  { id: 'lost_chalice',   chapter: 10, file: 'assets/sprites/relic_lost_chalice.webp',  nameKey: 'relic_lost_chalice',   loreKey: 'lore_lost_chalice' }
]);

export const RELIC_BY_ID = Object.freeze(
  Object.fromEntries(RELICS_CATALOG.map((r) => [r.id, r]))
);

/**
 * Objets d’expédition (outils achetables en Pièces d’or ou obtenus via défi / récompense).
 */
export const EXPEDITION_TOOLS = Object.freeze([
  { id: 'hint',  price: 55,  canWatchAd: true,  nameKey: 'tool_hint_name',  descKey: 'tool_hint_desc' },
  { id: 'loupe', price: 70,  canWatchAd: true,  nameKey: 'tool_loupe_name', descKey: 'tool_loupe_desc' },
  { id: 'trowel', price: 85, canWatchAd: false, nameKey: 'tool_trowel_name', descKey: 'tool_trowel_desc' },
  { id: 'sandglass', price: 75, canWatchAd: false, nameKey: 'tool_sandglass_name', descKey: 'tool_sandglass_desc' }
]);

export const BRUSH_SKINS = Object.freeze([
  { id: 'teak_classic', unlockRelics: 0,  nameKey: 'skin_teak',    tint: '#d99a4e' },
  { id: 'jade_royal',   unlockRelics: 5,  nameKey: 'skin_jade',    tint: '#34d399' },
  { id: 'cobalt_star',  unlockRelics: 12, nameKey: 'skin_cobalt',  tint: '#38bdf8' },
  { id: 'gold_lost',    unlockRelics: 18, nameKey: 'skin_gold',    tint: '#fde047' }
]);

export function getChapterForLevel(levelId) {
  return CHAPTERS.find((c) => levelId >= c.startLevel && levelId <= c.endLevel) || CHAPTERS[0];
}
