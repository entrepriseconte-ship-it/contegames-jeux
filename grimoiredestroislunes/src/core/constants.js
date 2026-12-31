// Constantes globales — Le Grimoire des Trois Lunes (CONTE GAMES STUDIO)

export const GAME_ID = 'com.contegames.grimoiredestroislunes';
export const GAME_NAME = 'Le Grimoire des Trois Lunes';
export const STUDIO_NAME = 'CONTE GAMES STUDIO';
export const TOTAL_LEVELS = 100;
export const TOTAL_CHAPTERS = 10;
export const STORAGE_KEY = 'grimoire_trois_lunes_save_v1';

// Règle permanente 5 vies (dès niveau 5) & économie serrée — CONTE GAMES STUDIO
export const MAX_LIVES = 5;
export const LIVES_START_LEVEL = 5;
export const LIFE_REGEN_MS = 5 * 60 * 1000;      // +1 vie gratuite toutes les 5 min (horloge réelle)
export const DAILY_GIFT_MS = 30 * 60 * 1000;     // Cadeau du jour : 30 min ∞ (1×/jour)
export const PASS_2H_MS = 2 * 60 * 60 * 1000;    // Pass 2 h ∞
export const COST_ONE_LIFE = 25;                // +1 vie = 25 pièces
export const COST_PASS_2H = 350;                 // Pass 2 h ∞ = 350 pièces
export const COINS_FIRST_WIN = Object.freeze({ 1: 20, 2: 25, 3: 30 });
export const COINS_REPLAY_WIN = 5;               // Replay d'un niveau déjà gagné = 5 pièces

export const CHAPTERS = Object.freeze([
  { id: 1, key: 'ch_1', bgPort: 'bg_chap_01_port.jpg', bgWide: 'bg_chap_01_wide.jpg', accent: '#14c7b8', cardBack: 1 },
  { id: 2, key: 'ch_2', bgPort: 'bg_chap_02.jpg', bgWide: 'bg_chap_01_wide.jpg', accent: '#5db6ff', cardBack: 1 },
  { id: 3, key: 'ch_3', bgPort: 'bg_chap_03.jpg', bgWide: 'bg_chap_01_wide.jpg', accent: '#4be8c8', cardBack: 2 },
  { id: 4, key: 'ch_4', bgPort: 'bg_chap_04.jpg', bgWide: 'bg_chap_01_wide.jpg', accent: '#f3be57', cardBack: 2 },
  { id: 5, key: 'ch_5', bgPort: 'bg_chap_05.jpg', bgWide: 'bg_chap_01_wide.jpg', accent: '#3ef0e4', cardBack: 2 },
  { id: 6, key: 'ch_6', bgPort: 'bg_chap_06.jpg', bgWide: 'bg_chap_01_wide.jpg', accent: '#a974ff', cardBack: 3 },
  { id: 7, key: 'ch_7', bgPort: 'bg_chap_07.jpg', bgWide: 'bg_chap_01_wide.jpg', accent: '#7ad8ff', cardBack: 3 },
  { id: 8, key: 'ch_8', bgPort: 'bg_chap_08.jpg', bgWide: 'bg_chap_01_wide.jpg', accent: '#d284ff', cardBack: 3 },
  { id: 9, key: 'ch_9', bgPort: 'bg_chap_09.jpg', bgWide: 'bg_chap_01_wide.jpg', accent: '#56f5d5', cardBack: 3 },
  { id: 10, key: 'ch_10', bgPort: 'bg_chap_10.jpg', bgWide: 'bg_chap_01_wide.jpg', accent: '#ffe184', cardBack: 3 }
]);

// Catalogue des 24 symboles fantastiques HD (tous ultra-distincts par silhouette et couleur)
export const SYMBOLS = Object.freeze([
  { id: 'fox', file: 'card_01_fox.jpg', key: 'sym_fox', loreKey: 'lore_fox', chapter: 1 },
  { id: 'owl', file: 'card_02_owl.jpg', key: 'sym_owl', loreKey: 'lore_owl', chapter: 1 },
  { id: 'butterfly', file: 'card_03_butterfly.jpg', key: 'sym_butterfly', loreKey: 'lore_butterfly', chapter: 1 },
  { id: 'key', file: 'card_04_key.jpg', key: 'sym_key', loreKey: 'lore_key', chapter: 1 },
  { id: 'egg', file: 'card_05_egg.jpg', key: 'sym_egg', loreKey: 'lore_egg', chapter: 1 },
  { id: 'phial', file: 'card_06_phial.jpg', key: 'sym_phial', loreKey: 'lore_phial', chapter: 1 },
  { id: 'star_rune', file: 'card_07_rune.jpg', key: 'sym_rune', loreKey: 'lore_rune', chapter: 1 },
  { id: 'phoenix', file: 'card_08_phoenix.jpg', key: 'sym_phoenix', loreKey: 'lore_phoenix', chapter: 1 },
  { id: 'wolf', file: 'card_09_wolf.jpg', key: 'sym_wolf', loreKey: 'lore_wolf', chapter: 2 },
  { id: 'hourglass', file: 'card_10_hourglass.jpg', key: 'sym_hourglass', loreKey: 'lore_hourglass', chapter: 2 },
  { id: 'astrolabe', file: 'card_11_astrolabe.jpg', key: 'sym_astrolabe', loreKey: 'lore_astrolabe', chapter: 2 },
  { id: 'raven', file: 'card_12_raven.jpg', key: 'sym_raven', loreKey: 'lore_raven', chapter: 3 },
  { id: 'chalice', file: 'card_13_chalice.jpg', key: 'sym_chalice', loreKey: 'lore_chalice', chapter: 3 },
  { id: 'grimoire', file: 'card_14_grimoire.jpg', key: 'sym_grimoire', loreKey: 'lore_grimoire', chapter: 4 },
  { id: 'lantern', file: 'card_15_lantern.jpg', key: 'sym_lantern', loreKey: 'lore_lantern', chapter: 4 },
  { id: 'dragon', file: 'card_16_dragon.jpg', key: 'sym_dragon', loreKey: 'lore_dragon', chapter: 5 },
  { id: 'stag', file: 'card_17_stag.jpg', key: 'sym_stag', loreKey: 'lore_stag', chapter: 5 },
  { id: 'harp', file: 'card_18_harp.jpg', key: 'sym_harp', loreKey: 'lore_harp', chapter: 6 },
  { id: 'crown', file: 'card_19_crown.jpg', key: 'sym_crown', loreKey: 'lore_crown', chapter: 7 },
  { id: 'cat', file: 'card_20_cat.jpg', key: 'sym_cat', loreKey: 'lore_cat', chapter: 7 },
  { id: 'mirror', file: 'card_21_mirror.jpg', key: 'sym_mirror', loreKey: 'lore_mirror', chapter: 8 },
  { id: 'feather', file: 'card_22_feather.jpg', key: 'sym_feather', loreKey: 'lore_feather', chapter: 8 },
  { id: 'lotus', file: 'card_23_lotus.jpg', key: 'sym_lotus', loreKey: 'lore_lotus', chapter: 9 },
  { id: 'amulet', file: 'card_24_amulet.jpg', key: 'sym_amulet', loreKey: 'lore_amulet', chapter: 10 }
]);
