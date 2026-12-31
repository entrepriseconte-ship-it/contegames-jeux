// Zeus le Chat — Catalogue des 112 Ennemis Volants Uniques Peints HD (+ 8 Boss Uniques = 120 Ennemis Différents !)
// Chaque ennemi possède son propre sprite détouré HD, son monde, son comportement de vol et sa couleur d'éclat.

const BEHAVIORS = ['gust', 'wave', 'swooper', 'spinner', 'bobber', 'dasher', 'zigzag', 'glider'];

// Profils spécifiques pour les créatures emblématiques (souffleurs de vent, tourbillons, piqués...)
const SPECIAL_PROFILES = {
  1: { behavior: 'gust', speed: 0.90, size: 1.08, burst: '#b8ecff' },      // Nuage grincheux (Réf 02)
  2: { behavior: 'spinner', speed: 0.98, size: 0.98, burst: '#d4b46a' },   // Boule de ronces
  3: { behavior: 'zigzag', speed: 1.14, size: 0.96, burst: '#c890ff' },    // Chauve-souris forêt
  4: { behavior: 'dasher', speed: 1.08, size: 0.96, burst: '#ffe066' },    // Bourdon casqué
  5: { behavior: 'glider', speed: 0.88, size: 1.05, burst: '#8ceeff' },    // Tête golem runes
  6: { behavior: 'wave', speed: 1.15, size: 0.96, burst: '#ff8ec6' },      // Frelon cerisier
  7: { behavior: 'spinner', speed: 1.06, size: 1.02, burst: '#ff944d' },   // Tornade feuilles
  8: { behavior: 'bobber', speed: 1.02, size: 0.94, burst: '#ffd275' },    // Lutin gland
  9: { behavior: 'swooper', speed: 1.10, size: 1.04, burst: '#d6f2ff' },   // Harfang neiges
  10: { behavior: 'swooper', speed: 1.16, size: 1.04, burst: '#b8c4d9' },  // Corbeau blindé
  11: { behavior: 'glider', speed: 1.02, size: 1.00, burst: '#c4c9d4' },   // Gargouille
  12: { behavior: 'dasher', speed: 1.22, size: 1.06, burst: '#a8f8ff' },   // Aigle tempête
  13: { behavior: 'wave', speed: 1.04, size: 0.98, burst: '#d9a466' },     // Scarabée pin
  14: { behavior: 'spinner', speed: 1.00, size: 0.96, burst: '#fff080' },  // Oursin éclair
  15: { behavior: 'bobber', speed: 1.08, size: 1.04, burst: '#eef6ff' },   // Bélier nuages
  16: { behavior: 'dasher', speed: 1.24, size: 1.06, burst: '#ffe659' },   // Faucon tonnerre
  64: { behavior: 'gust', speed: 0.92, size: 1.08, burst: '#ffe09e' },     // Djinn nuage de sable
  88: { behavior: 'spinner', speed: 1.12, size: 1.04, burst: '#a6e8ff' },  // Cyclone blizzard
};

const WORLD_BURST = {
  1: '#ffe082',
  2: '#d4f0ff',
  3: '#d08aff',
  4: '#7ef6ff',
  5: '#ffca64',
  6: '#ffa8df',
  7: '#9cf5ff',
  8: '#c6a2ff',
};

function worldForEnemyNum(n) {
  if (n <= 8) return 1;
  if (n <= 16) return 2;
  if (n <= 32) return 3;
  if (n <= 48) return 4;
  if (n <= 64) return 5;
  if (n <= 80) return 6;
  if (n <= 96) return 7;
  return 8;
}

export const ENEMIES_112 = Array.from({ length: 112 }, (_, idx) => {
  const num = idx + 1;
  const id = `enemy_${String(num).padStart(3, '0')}`;
  const worldId = worldForEnemyNum(num);
  const spec = SPECIAL_PROFILES[num];
  // Répartit harmonieusement les 7 autres comportements (hors gust réservé aux nuages souffleurs)
  const fallbackBehaviors = ['wave', 'swooper', 'spinner', 'bobber', 'dasher', 'zigzag', 'glider'];
  const behavior = spec?.behavior || fallbackBehaviors[idx % fallbackBehaviors.length];
  return {
    id,
    num,
    worldId,
    behavior,
    speed: spec?.speed ?? (0.94 + ((num * 7) % 10) * 0.03),
    size: spec?.size ?? (0.94 + ((num * 5) % 5) * 0.035),
    burstColor: spec?.burst || WORLD_BURST[worldId] || '#9cf0ff',
    asset: `assets/sprites/enemies/${id}.webp`,
  };
});

export const ENEMY_BY_ID = Object.fromEntries(ENEMIES_112.map((e) => [e.id, e]));

// Pool dédié par monde (chaque monde possède son bestiaire aérien unique, et tous les 112 sont utilisés dans les 100 niveaux !)
export function getEnemiesForWorld(worldId) {
  const w = Number(worldId) || 1;
  return ENEMIES_112.filter((e) => e.worldId === w);
}
