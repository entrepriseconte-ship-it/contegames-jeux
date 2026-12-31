// Les Corsaires de l'Archipel — Catalogue 15 Musiques Studio Modernes 100 % Instrumentales (Gemini Lyria -18 LUFS)
// 2 thèmes par zone maritime (z1_01..z5_02) + 5 thèmes Port & Batailles Majeures (epic_01..epic_05).
// Mis à jour automatiquement par tools/import_gemini_music.mjs (0 erreur 404 avant import).

export const TRACK_CATALOG = [
  { id: 'z1_01', num: '01', zone: 1, file: 'assets/music/z1_01.mp3', titleFr: 'Voiles sur le Lagon Turquoise', titleEn: 'Sails Over Turquoise Lagoon', mood: 'Zone 1 • Flûte irlandaise, cordes & accordéon marin' },
  { id: 'z1_02', num: '02', zone: 1, file: 'assets/music/z1_02.mp3', titleFr: 'Brise des Récifs de Corail', titleEn: 'Coral Reef Tradewind', mood: 'Zone 1 • Violons héroïques, harpe & percussions boisées' },
  { id: 'z2_01', num: '03', zone: 2, file: 'assets/music/z2_01.mp3', titleFr: 'Soleil Rouge sur la Braise', titleEn: 'Crimson Ember Horizon', mood: 'Zone 2 • Cuivres nobles, violoncelles rythmés & guitare espagnole' },
  { id: 'z2_02', num: '04', zone: 2, file: 'assets/music/z2_02.mp3', titleFr: 'Course des Goélettes Ardentes', titleEn: 'Chase of the Burning Schooners', mood: 'Zone 2 • Cordes rapides, timbales & cuivres d’aventure' },
  { id: 'z3_01', num: '05', zone: 3, file: 'assets/music/z3_01.mp3', titleFr: 'Passage des Écueils Chantants', titleEn: 'Singing Shoals Passage', mood: 'Zone 3 • Accordéon, flûte traversière & cordes dynamiques' },
  { id: 'z3_02', num: '06', zone: 3, file: 'assets/music/z3_02.mp3', titleFr: 'Embuscade au Détroit d’Or', titleEn: 'Golden Strait Ambush', mood: 'Zone 3 • Violoncelle ostinato, cors & percussions marines' },
  { id: 'z4_01', num: '07', zone: 4, file: 'assets/music/z4_01.mp3', titleFr: 'Veille sous la Côte des Brumes', titleEn: 'Watch on the Misty Coast', mood: 'Zone 4 • Harpe celtique, hautbois, cordes profondes & cloches' },
  { id: 'z4_02', num: '08', zone: 4, file: 'assets/music/z4_02.mp3', titleFr: 'Le Phare dans l’Écume', titleEn: 'Beacon Through the Sea Fog', mood: 'Zone 4 • Orchestre cinématique mystérieux & cuivres chauds' },
  { id: 'z5_01', num: '09', zone: 5, file: 'assets/music/z5_01.mp3', titleFr: 'Assaut sur le Bastion de l’Orage', titleEn: 'Assault on Storm Bastion', mood: 'Zone 5 • Grand orchestre héroïque, timbales & cuivres puissants' },
  { id: 'z5_02', num: '10', zone: 5, file: 'assets/music/z5_02.mp3', titleFr: 'Tonnerre des Sept Mers', titleEn: 'Thunder of the Seven Seas', mood: 'Zone 5 • Violons déchaînés, cuivres épiques & tambours' },
  { id: 'epic_01', num: '11', zone: 0, file: 'assets/music/epic_01.mp3', titleFr: 'Quai du Port aux Lanternes', titleEn: 'Lantern Harbor Quay', mood: 'Port & Accueil • Accordéon chaleureux, guitare & violon' },
  { id: 'epic_02', num: '12', zone: 0, file: 'assets/music/epic_02.mp3', titleFr: 'Cap sur l’Archipel Libre', titleEn: 'Course for the Free Archipelago', mood: 'Port & Carte • Orchestre marin lumineux & flûte joyeuse' },
  { id: 'epic_03', num: '13', zone: 0, file: 'assets/music/epic_03.mp3', titleFr: 'Duel de Capitaines', titleEn: 'Captains Broadside Duel', mood: 'Bataille Majeure • Cuivres triomphants & timbales rapides' },
  { id: 'epic_04', num: '14', zone: 0, file: 'assets/music/epic_04.mp3', titleFr: 'Bordée du Destin', titleEn: 'Broadside of Destiny', mood: 'Bataille Majeure • Grand thème symphonique naval' },
  { id: 'epic_05', num: '15', zone: 0, file: 'assets/music/epic_05.mp3', titleFr: 'Légende des Corsaires de l’Archipel', titleEn: 'Legend of the Archipelago', mood: 'Grande Finale • Chœur d’orchestre instrumental grandiose' },
];

export const AVAILABLE_MUSIC_FILES = new Set([
  'assets/music/z1_01.mp3',
  'assets/music/z1_02.mp3',
  'assets/music/z2_01.mp3',
  'assets/music/z2_02.mp3',
  'assets/music/z3_01.mp3',
  'assets/music/z3_02.mp3',
  'assets/music/z4_01.mp3',
  'assets/music/z4_02.mp3',
  'assets/music/z5_01.mp3',
  'assets/music/z5_02.mp3',
  'assets/music/epic_01.mp3',
  'assets/music/epic_02.mp3',
  'assets/music/epic_03.mp3',
  'assets/music/epic_04.mp3',
  'assets/music/epic_05.mp3',
]);

export function getAvailableTracks() {
  return TRACK_CATALOG.filter((t) => AVAILABLE_MUSIC_FILES.has(t.file));
}

// Historique anti-répétition : lecture TOUJOURS aléatoire sur les 15 pistes uniques, JAMAIS la même piste sur 2 niveaux à la suite !
const _recentTrackIds = [];

export function pickRandomTrack(zoneId = 1, lastTrackId = null, preferEpic = false) {
  const avail = getAvailableTracks();
  if (avail.length === 0) return null;
  if (avail.length === 1) return avail[0];

  const excluded = new Set(_recentTrackIds);
  if (lastTrackId) excluded.add(lastTrackId);

  // Pool aléatoire complet (toutes les 15 pistes uniques), en excluant strictement la dernière piste et l'historique récent
  let pool = avail.filter((t) => !excluded.has(t.id));
  if (pool.length === 0) {
    // Si presque tout le catalogue vient de tourner, on garde uniquement l'interdiction absolue de rejouer lastTrackId
    pool = avail.filter((t) => t.id !== lastTrackId);
  }
  const finalPool = pool.length > 0 ? pool : avail;

  // Légère préférence (sans enfermer dans 2 pistes) : 50 % chance de favoriser les thèmes épiques en menu/boss si plusieurs disponibles
  let chosen;
  if (preferEpic) {
    const epicPool = finalPool.filter((t) => t.zone === 0);
    if (epicPool.length >= 2 && Math.random() < 0.5) {
      chosen = epicPool[Math.floor(Math.random() * epicPool.length)];
    }
  }
  if (!chosen) {
    chosen = finalPool[Math.floor(Math.random() * finalPool.length)];
  }

  _recentTrackIds.push(chosen.id);
  const maxMem = Math.min(4, Math.max(1, avail.length - 2));
  while (_recentTrackIds.length > maxMem) _recentTrackIds.shift();
  return chosen;
}
