// AéroPistils : Brigade des Nuages — Catalogue Audio Studio Moderne Manga/Anime (Gemini Lyria -18 LUFS, 100 % instrumental)
// 15 musiques aléatoires Aventure/Niveaux (stage_01..stage_15) + 3 musiques aléatoires Boss (boss_01..boss_03)
// Mis à jour automatiquement par tools/import_gemini_music.mjs (0 erreur 404 console)

export const TRACK_CATALOG = [
  { id: 'stage_01', num: '01', category: 'stage', isBoss: false, file: 'assets/music/stage_01.mp3', titleFr: 'Envol de la Brigade', titleEn: 'Takeoff of the Cloud Brigade', mood: 'anime_opening' },
  { id: 'stage_02', num: '02', category: 'stage', isBoss: false, file: 'assets/music/stage_02.mp3', titleFr: 'Brise de Néphélia', titleEn: 'Breeze of Nephelia', mood: 'ghibli_spring' },
  { id: 'stage_03', num: '03', category: 'stage', isBoss: false, file: 'assets/music/stage_03.mp3', titleFr: 'Moulins dans le Vent', titleEn: 'Windmills in the Sky', mood: 'golden_voyage' },
  { id: 'stage_04', num: '04', category: 'stage', isBoss: false, file: 'assets/music/stage_04.mp3', titleFr: 'Valse des Nuages d’Or', titleEn: 'Waltz of the Golden Clouds', mood: 'sky_castle_waltz' },
  { id: 'stage_05', num: '05', category: 'stage', isBoss: false, file: 'assets/music/stage_05.mp3', titleFr: 'Escadrille Shōnen', titleEn: 'Shonen Sky Squadron', mood: 'shonen_action' },
  { id: 'stage_06', num: '06', category: 'stage', isBoss: false, file: 'assets/music/stage_06.mp3', titleFr: 'Lagon d’Azur', titleEn: 'Azure Sky Lagoon', mood: 'summer_lagoon' },
  { id: 'stage_07', num: '07', category: 'stage', isBoss: false, file: 'assets/music/stage_07.mp3', titleFr: 'Horloges de Laiton', titleEn: 'Clockwork Brass Waltz', mood: 'steampunk_clockwork' },
  { id: 'stage_08', num: '08', category: 'stage', isBoss: false, file: 'assets/music/stage_08.mp3', titleFr: 'Feuilles de Cuivre', titleEn: 'Copper Autumn Drift', mood: 'autumn_heroic' },
  { id: 'stage_09', num: '09', category: 'stage', isBoss: false, file: 'assets/music/stage_09.mp3', titleFr: 'Éclats d’Aurore', titleEn: 'Shards of Aurora', mood: 'crystalline_sky' },
  { id: 'stage_10', num: '10', category: 'stage', isBoss: false, file: 'assets/music/stage_10.mp3', titleFr: 'Festival des Lanternes', titleEn: 'Sky Lantern Festival', mood: 'japanese_festival' },
  { id: 'stage_11', num: '11', category: 'stage', isBoss: false, file: 'assets/music/stage_11.mp3', titleFr: 'Tempête de Pétales', titleEn: 'Petal Storm Rush', mood: 'shonen_rush' },
  { id: 'stage_12', num: '12', category: 'stage', isBoss: false, file: 'assets/music/stage_12.mp3', titleFr: 'Canopée Émeraude', titleEn: 'Emerald Sky Canopy', mood: 'lush_adventure' },
  { id: 'stage_13', num: '13', category: 'stage', isBoss: false, file: 'assets/music/stage_13.mp3', titleFr: 'Forge Céleste', titleEn: 'Skyward Iron Forge', mood: 'foundry_epic' },
  { id: 'stage_14', num: '14', category: 'stage', isBoss: false, file: 'assets/music/stage_14.mp3', titleFr: 'Horizon des Légendes', titleEn: 'Horizon of Legends', mood: 'twilight_anthem' },
  { id: 'stage_15', num: '15', category: 'stage', isBoss: false, file: 'assets/music/stage_15.mp3', titleFr: 'Ascension du Zénith', titleEn: 'Ascent to the Zenith', mood: 'zenith_climax' },
  { id: 'boss_01', num: 'B1', category: 'boss', isBoss: true, file: 'assets/music/boss_01.mp3', titleFr: 'Duel des Cieux (Boss)', titleEn: 'Duel of the Skies (Boss)', mood: 'boss_shonen_rock' },
  { id: 'boss_02', num: 'B2', category: 'boss', isBoss: true, file: 'assets/music/boss_02.mp3', titleFr: 'Colosse de l’Ouragan (Boss)', titleEn: 'Hurricane Colossus (Boss)', mood: 'boss_symphonic' },
  { id: 'boss_03', num: 'B3', category: 'boss', isBoss: true, file: 'assets/music/boss_03.mp3', titleFr: 'Climax du Griffon Solaire (Boss)', titleEn: 'Solar Griffin Climax (Boss)', mood: 'boss_final_epic' },
];

export const STAGE_TRACKS = TRACK_CATALOG.filter((t) => !t.isBoss);
export const BOSS_TRACKS = TRACK_CATALOG.filter((t) => t.isBoss);

export const AVAILABLE_MUSIC_FILES = new Set([
  'assets/music/stage_01.mp3',
  'assets/music/stage_02.mp3',
  'assets/music/stage_03.mp3',
  'assets/music/stage_04.mp3',
  'assets/music/stage_05.mp3',
  'assets/music/stage_06.mp3',
  'assets/music/stage_07.mp3',
  'assets/music/stage_08.mp3',
  'assets/music/stage_09.mp3',
  'assets/music/stage_10.mp3',
  'assets/music/stage_11.mp3',
  'assets/music/stage_12.mp3',
  'assets/music/stage_13.mp3',
  'assets/music/stage_14.mp3',
  'assets/music/stage_15.mp3',
  'assets/music/boss_01.mp3',
  'assets/music/boss_02.mp3',
  'assets/music/boss_03.mp3',
]);

export function getAvailableTracks() {
  return TRACK_CATALOG.filter((t) => AVAILABLE_MUSIC_FILES.has(t.file));
}

export function getAvailableStageTracks() {
  return STAGE_TRACKS.filter((t) => AVAILABLE_MUSIC_FILES.has(t.file));
}

export function getAvailableBossTracks() {
  return BOSS_TRACKS.filter((t) => AVAILABLE_MUSIC_FILES.has(t.file));
}

export function pickRandomFromPool(pool, lastTrackId = null) {
  if (!Array.isArray(pool) || pool.length === 0) return null;
  if (pool.length === 1) return pool[0];
  const candidates = pool.filter((t) => t.id !== lastTrackId);
  const list = candidates.length > 0 ? candidates : pool;
  return list[Math.floor(Math.random() * list.length)];
}

export function getTrackForContext(_worldId = 0, isBoss = false, lastTrackId = null) {
  if (isBoss) {
    const bossPool = getAvailableBossTracks();
    if (bossPool.length > 0) return pickRandomFromPool(bossPool, lastTrackId);
  }
  const stagePool = getAvailableStageTracks();
  if (stagePool.length > 0) return pickRandomFromPool(stagePool, lastTrackId);
  const anyAvail = getAvailableTracks();
  return pickRandomFromPool(anyAvail, lastTrackId);
}
