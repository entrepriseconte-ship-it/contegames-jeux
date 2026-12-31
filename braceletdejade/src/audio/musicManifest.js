// Le Bracelet de Jade — Catalogue Audio Studio Moderne (15 pistes Gemini Lyria -18 LUFS, 100 % instrumentales)
// 3 musiques par monde (m1_01..m5_03) — tirage aléatoire sans jamais répéter 2 fois de suite.
// Mis à jour automatiquement par tools/import_gemini_music.mjs (0 erreur 404 si les MP3 ne sont pas encore posés).

export const TRACK_CATALOG = [
  { id: 'm1_01', num: '01', world: 1, file: 'assets/music/m1_01.mp3', titleFr: 'Aube sur le Temple Enfoui', titleEn: 'Dawn over the Hidden Temple', mood: 'Jungle solaire & flûte douce' },
  { id: 'm1_02', num: '02', world: 1, file: 'assets/music/m1_02.mp3', titleFr: 'Sentier des Lianes Dorées', titleEn: 'Trail of Golden Vines', mood: 'Marimba chaud & percussions bois' },
  { id: 'm1_03', num: '03', world: 1, file: 'assets/music/m1_03.mp3', titleFr: 'Sommeil du Gardien Émeraude', titleEn: 'Slumber of the Emerald Guardian', mood: 'Harpe maya & brise tropicale' },
  { id: 'm2_01', num: '04', world: 2, file: 'assets/music/m2_01.mp3', titleFr: 'Colonnes du Temple Ancien', titleEn: 'Pillars of the Ancient Temple', mood: 'Flûte de pan & tambours sacrés' },
  { id: 'm2_02', num: '05', world: 2, file: 'assets/music/m2_02.mp3', titleFr: 'Arches de Pierre Dorée', titleEn: 'Arches of Golden Stone', mood: 'Cordes chaudes & carillons pierre' },
  { id: 'm2_03', num: '06', world: 2, file: 'assets/music/m2_03.mp3', titleFr: 'Crépuscule sur la Pyramide', titleEn: 'Twilight on the Pyramid', mood: 'Nappes cinéma & percussions calmes' },
  { id: 'm3_01', num: '07', world: 3, file: 'assets/music/m3_01.mp3', titleFr: 'Cascades de Turquoise', titleEn: 'Turquoise Cascades', mood: 'Harpe cristalline & kalimba' },
  { id: 'm3_02', num: '08', world: 3, file: 'assets/music/m3_02.mp3', titleFr: 'La Rivière Suspendue', titleEn: 'The Suspended River', mood: 'Marimba fluide & flûte aérienne' },
  { id: 'm3_03', num: '09', world: 3, file: 'assets/music/m3_03.mp3', titleFr: 'Embruns du Lagon Sacré', titleEn: 'Mist of the Sacred Lagoon', mood: 'Guitare acoustique & eau vive' },
  { id: 'm4_01', num: '10', world: 4, file: 'assets/music/m4_01.mp3', titleFr: 'Cimes des Arbres Géants', titleEn: 'Giant Canopy Treetops', mood: 'Flûtes hautes & cordes lumineuses' },
  { id: 'm4_02', num: '11', world: 4, file: 'assets/music/m4_02.mp3', titleFr: 'Souffle de la Canopée', titleEn: 'Breath of the Canopy', mood: 'Percussions aériennes & marimba' },
  { id: 'm4_03', num: '12', world: 4, file: 'assets/music/m4_03.mp3', titleFr: 'Ponts du Soleil Levant', titleEn: 'Bridges of the Rising Sun', mood: 'Orchestre acoustique chaleureux' },
  { id: 'm5_01', num: '13', world: 5, file: 'assets/music/m5_01.mp3', titleFr: 'Lucioles du Marécage Mystique', titleEn: 'Fireflies of the Mystic Marsh', mood: 'Nappes mystiques & harpe jade' },
  { id: 'm5_02', num: '14', world: 5, file: 'assets/music/m5_02.mp3', titleFr: 'Lotus de Lumière Dorée', titleEn: 'Lotuses of Golden Light', mood: 'Flûte bambou & bols résonants' },
  { id: 'm5_03', num: '15', world: 5, file: 'assets/music/m5_03.mp3', titleFr: 'Sanctuaire Suprême du Jade', titleEn: 'Supreme Sanctuary of Jade', mood: 'Finale cinéma maya majestueuse' },
];

export const AVAILABLE_MUSIC_FILES = new Set([
  'assets/music/m1_01.mp3',
  'assets/music/m1_02.mp3',
  'assets/music/m1_03.mp3',
  'assets/music/m2_01.mp3',
  'assets/music/m2_02.mp3',
  'assets/music/m2_03.mp3',
  'assets/music/m3_01.mp3',
  'assets/music/m3_02.mp3',
  'assets/music/m3_03.mp3',
  'assets/music/m4_01.mp3',
  'assets/music/m4_02.mp3',
  'assets/music/m4_03.mp3',
  'assets/music/m5_01.mp3',
  'assets/music/m5_02.mp3',
  'assets/music/m5_03.mp3',
]);

export function getAvailableTracks() {
  return TRACK_CATALOG.filter((t) => AVAILABLE_MUSIC_FILES.has(t.file));
}

export function pickRandomTrack(worldId = 0, lastTrackId = null) {
  const avail = getAvailableTracks();
  if (avail.length === 0) return null;
  if (avail.length === 1) return avail[0];
  const worldPool = worldId > 0 ? avail.filter((t) => t.world === worldId) : [];
  const basePool = worldPool.length >= 2 ? worldPool : avail;
  const noRepeat = basePool.filter((t) => t.id !== lastTrackId);
  const pool = noRepeat.length > 0 ? noRepeat : avail.filter((t) => t.id !== lastTrackId);
  const finalPool = pool.length > 0 ? pool : avail;
  return finalPool[Math.floor(Math.random() * finalPool.length)];
}
