/**
 * Configuration et identité du jeu « Le Cirque du Dernier Fil »
 * Conte Games Studio — V3.0 Cinéma Pixar (100 Numéros, 31 Langues, Cadres Royaux 3D)
 */

export const GAME_META = {
  id: 'cirque-du-dernier-fil',
  packageId: 'com.contegames.cirquedudernierfil',
  title: 'Le Cirque du Dernier Fil',
  subtitle: 'La Grande Tournée — 100 Numéros',
  port: 4233,
  version: '3.0.0',
  totalActs: 100,
  studioUrl: 'https://contegames.com',
};

export const PALETTE = {
  nightDeep: '#070D1D',
  nightMid: '#121E3D',
  nightSoft: '#1D2F59',
  crimsonDeep: '#3D0712',
  crimsonMid: '#6E1222',
  crimsonBright: '#A62336',
  coral: '#E84F3E',
  coralLight: '#FF7D6B',
  ivory: '#F5EBD7',
  ivoryShadow: '#D7C4A3',
  honey: '#DF9D38',
  honeyBright: '#F6C66A',
  gold: '#E7B960',
  goldPale: '#FFF0C2',
  goldDeep: '#9D7128',
};

export const WORLD = {
  width: 1120,
  height: 844,
  mobileViewW: 600,
  anchorY: 36,
  netY: 716,
  gravity: 560,
};

export const DEFAULT_SETTINGS = {
  lang: 'fr',
  comfortMode: false,
  reducedMotion: false,
  muted: false,
  musicEnabled: true,
  sfxVolume: 0.72,
  musicVolume: 0.55,
};
