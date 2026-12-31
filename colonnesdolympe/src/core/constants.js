// Les Colonnes d'Olympe — Constantes du moteur, pièces (1 à 3 pierres), motifs, pouvoirs et 7 régions
// CONTE GAMES STUDIO — 100 % original

export const GAME_ID = 'com.contegames.colonnesdolympe';
export const GAME_VERSION = '1.0.0';

/**
 * Motifs grecs sculptés dans le marbre.
 * 'flute' est le fût cannelé standard (compatible avec un emplacement neutre).
 * Les 5 motifs sacrés peuvent être exigés à une hauteur donnée sur une colonne.
 */
export const MOTIFS = Object.freeze({
  FLUTE: 'flute',     // Fût cannelé classique
  MEANDER: 'meander', // Frise grecque (méandre)
  LAUREL: 'laurel',   // Couronne d'olivier / laurier
  OWL: 'owl',         // Chouette d'Athéna
  TRIDENT: 'trident', // Trident de Poséidon
  BOLT: 'bolt',       // Foudre de Zeus
  RUIN: 'ruin',       // Pierre de ruine ancienne pré-posée (non-motif)
  OBSIDIAN: 'obsidian'// Bloc volcanique scellé des Portes d'Hadès (destructible par Zeus)
});

export const SACRED_MOTIFS = Object.freeze([
  MOTIFS.MEANDER,
  MOTIFS.LAUREL,
  MOTIFS.OWL,
  MOTIFS.TRIDENT,
  MOTIFS.BOLT
]);

/**
 * Fragments de maçonnerie originaux : STRICTEMENT 1 à 3 pierres reliées.
 * Aucune pièce de 4 carrés (zéro série classique de 7 tétrominos).
 * Coordonnées locales : dx vers la droite, dy vers le HAUT (0 = bas du fragment).
 */
export const PIECE_SHAPES = Object.freeze({
  S1: {
    id: 'S1',
    size: 1,
    cells: [{ dx: 0, dy: 0 }]
  },
  D2: {
    id: 'D2',
    size: 2,
    cells: [{ dx: 0, dy: 0 }, { dx: 1, dy: 0 }]
  },
  T3_I: {
    id: 'T3_I',
    size: 3,
    cells: [{ dx: 0, dy: 0 }, { dx: 1, dy: 0 }, { dx: 2, dy: 0 }]
  },
  T3_L: {
    id: 'T3_L',
    size: 3,
    cells: [{ dx: 0, dy: 0 }, { dx: 0, dy: 1 }, { dx: 1, dy: 1 }]
  },
  T3_J: {
    id: 'T3_J',
    size: 3,
    cells: [{ dx: 0, dy: 0 }, { dx: 1, dy: 0 }, { dx: 1, dy: 1 }]
  }
});

/**
 * Fait pivoter les cellules d'un fragment de 90° sens horaire `rot` fois (0..3),
 * puis normalise minX = 0, minY = 0 tout en conservant l'index de motif de chaque cellule.
 */
export function rotatePieceCells(shapeId, rotation = 0, motifs = null) {
  const shape = PIECE_SHAPES[shapeId];
  if (!shape) throw new Error(`Forme inconnue: ${shapeId}`);
  const r = ((rotation % 4) + 4) % 4;
  let pts = shape.cells.map((c, idx) => ({
    dx: c.dx,
    dy: c.dy,
    motif: (motifs && motifs[idx] !== undefined && motifs[idx] !== null) ? motifs[idx] : MOTIFS.FLUTE
  }));

  for (let i = 0; i < r; i++) {
    // Rotation 90° horaire dans un repère y-haut : (x, y) -> (y, -x)
    pts = pts.map((p) => ({
      dx: p.dy,
      dy: -p.dx,
      motif: p.motif
    }));
  }

  let minX = Infinity;
  let minY = Infinity;
  for (const p of pts) {
    if (p.dx < minX) minX = p.dx;
    if (p.dy < minY) minY = p.dy;
  }

  return pts.map((p) => ({
    dx: p.dx - minX,
    dy: p.dy - minY,
    motif: p.motif
  }));
}

/**
 * Retourne les dimensions (width, height) d'une liste de cellules normalisées.
 */
export function getCellsBounds(cells) {
  let maxX = 0;
  let maxY = 0;
  for (const c of cells) {
    if (c.dx > maxX) maxX = c.dx;
    if (c.dy > maxY) maxY = c.dy;
  }
  return { width: maxX + 1, height: maxY + 1 };
}

/**
 * Les 4 pouvoirs mythologiques équilibrés.
 */
export const POWERS = Object.freeze({
  ATHENA: {
    id: 'athena',
    unlockLevel: 3,
    maxPerLevel: 2,
    accent: '#f0c45c',
    glow: 'rgba(240, 196, 92, 0.55)'
  },
  POSEIDON: {
    id: 'poseidon',
    unlockLevel: 16,
    maxPerLevel: 2,
    accent: '#3fd2ff',
    glow: 'rgba(63, 210, 255, 0.55)'
  },
  HERMES: {
    id: 'hermes',
    unlockLevel: 31,
    maxPerLevel: 2,
    accent: '#7de8b2',
    glow: 'rgba(125, 232, 178, 0.55)'
  },
  ZEUS: {
    id: 'zeus',
    unlockLevel: 45,
    maxPerLevel: 1,
    accent: '#ffd86b',
    glow: 'rgba(255, 216, 107, 0.65)'
  }
});

/**
 * Les 7 régions officielles de la campagne (100 niveaux exacts).
 */
export const REGIONS = Object.freeze([
  {
    id: 1,
    key: 'oliviers',
    startLevel: 1,
    endLevel: 15,
    trialLevel: 15,
    trialKey: 'trial_athena',
    bgImage: 'assets/backgrounds/region_1_oliviers.webp',
    trialBgImage: 'assets/backgrounds/region_1_oliviers.webp',
    musicTrack: 'region_1_oliviers',
    stoneTheme: 'travertine_gold',
    boardTint: '#16293d',
    boardBorder: '#d9b162',
    accentColor: '#90c756',
    ambientType: 'olive_leaves',
    sealId: 'seal_athena',
    mapY: 0.84 // Position verticale sur la carte grecque (0 = haut, 1 = bas)
  },
  {
    id: 2,
    key: 'arcadie',
    startLevel: 16,
    endLevel: 30,
    trialLevel: 30,
    trialKey: 'trial_poseidon',
    bgImage: 'assets/backgrounds/region_2_arcadie.webp',
    trialBgImage: 'assets/backgrounds/epreuve_poseidon_storm.webp',
    musicTrack: 'region_2_arcadie',
    stoneTheme: 'moss_limestone',
    boardTint: '#142b26',
    boardBorder: '#b8c474',
    accentColor: '#5ad18a',
    ambientType: 'fireflies',
    sealId: 'seal_poseidon',
    mapY: 0.72
  },
  {
    id: 3,
    key: 'parnasse',
    startLevel: 31,
    endLevel: 44,
    trialLevel: 44,
    trialKey: 'trial_hermes',
    bgImage: 'assets/backgrounds/region_3_parnasse.webp',
    trialBgImage: 'assets/backgrounds/region_3_parnasse.webp',
    musicTrack: 'region_3_parnasse',
    stoneTheme: 'ochre_marble',
    boardTint: '#232436',
    boardBorder: '#e2a957',
    accentColor: '#f2b857',
    ambientType: 'mountain_clouds',
    sealId: 'seal_hermes',
    mapY: 0.59
  },
  {
    id: 4,
    key: 'oracle',
    startLevel: 45,
    endLevel: 58,
    trialLevel: 58,
    trialKey: 'trial_oracle',
    bgImage: 'assets/backgrounds/region_4_oracle.webp',
    trialBgImage: 'assets/backgrounds/region_4_oracle.webp',
    musicTrack: 'region_4_oracle',
    stoneTheme: 'amethyst_marble',
    boardTint: '#1d1833',
    boardBorder: '#c89ce8',
    accentColor: '#b97aff',
    ambientType: 'oracle_mist',
    sealId: 'seal_oracle',
    mapY: 0.47
  },
  {
    id: 5,
    key: 'egee',
    startLevel: 59,
    endLevel: 72,
    trialLevel: 72,
    trialKey: 'trial_aegean',
    bgImage: 'assets/backgrounds/region_5_egee.webp',
    trialBgImage: 'assets/backgrounds/epreuve_poseidon_storm.webp',
    musicTrack: 'region_5_egee',
    stoneTheme: 'cycladic_cobalt',
    boardTint: '#102942',
    boardBorder: '#68c8f0',
    accentColor: '#4ecbff',
    ambientType: 'sea_spray',
    sealId: 'seal_aegean',
    mapY: 0.35
  },
  {
    id: 6,
    key: 'hades',
    startLevel: 73,
    endLevel: 86,
    trialLevel: 86,
    trialKey: 'trial_hades',
    bgImage: 'assets/backgrounds/region_6_hades.webp',
    trialBgImage: 'assets/backgrounds/region_6_hades.webp',
    musicTrack: 'region_6_hades',
    stoneTheme: 'basalt_bronze',
    boardTint: '#241417',
    boardBorder: '#e28144',
    accentColor: '#ff7043',
    ambientType: 'embers',
    sealId: 'seal_hades',
    mapY: 0.23
  },
  {
    id: 7,
    key: 'olympe',
    startLevel: 87,
    endLevel: 100,
    trialLevel: 100,
    trialKey: 'trial_olympus',
    bgImage: 'assets/backgrounds/region_7_olympe.webp',
    trialBgImage: 'assets/backgrounds/region_7_olympe.webp',
    musicTrack: 'region_7_olympe',
    stoneTheme: 'celestial_gold',
    boardTint: '#1e1f3a',
    boardBorder: '#f9d776',
    accentColor: '#ffe078',
    ambientType: 'gold_rays',
    sealId: 'seal_olympus',
    mapY: 0.11
  }
]);

export function getRegionForLevel(levelId) {
  return REGIONS.find((r) => levelId >= r.startLevel && levelId <= r.endLevel) || REGIONS[0];
}
