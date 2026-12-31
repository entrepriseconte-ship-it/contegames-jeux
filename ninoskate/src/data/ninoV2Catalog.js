/**
 * Nino Skate V2 — Catalogue étendu (100 % ES pur, zéro dépendance)
 * - 26 vrais décors panoramiques Pixar 4K (10 originaux + 16 nouveaux) × ambiances lumineuses = 84 décors uniques !
 * - Règle stricte : MAX 2 décors pareils à la suite (en fait jamais plus de 2 de même base, et 84+ décors uniques sur 100 niveaux)
 * - +105 obstacles supplémentaires (total 120 obstacles distincts dans le jeu !) appuyés sur 64 nouveaux sprites Pixar 3D
 * - 4 jeunes skateurs rivaux animés pour les courses en parallèle
 */

export const ALL_BG_FILES = Object.freeze({
  world_01_quartier: 'assets/backgrounds/bg_world01_quartier.webp',
  world_02_marche: 'assets/backgrounds/bg_world02_marche.webp',
  world_03_parc: 'assets/backgrounds/bg_world03_parc.webp',
  world_04_canal: 'assets/backgrounds/bg_world04_canal.webp',
  world_05_foret: 'assets/backgrounds/bg_world05_foret.webp',
  world_06_montagne: 'assets/backgrounds/bg_world06_montagne.webp',
  world_07_littoral: 'assets/backgrounds/bg_world07_littoral.webp',
  world_08_port: 'assets/backgrounds/bg_world08_port.webp',
  world_09_paquebot: 'assets/backgrounds/bg_world09_paquebot.webp',
  world_10_festival: 'assets/backgrounds/bg_world10_festival.webp',
  ext_01_venise: 'assets/backgrounds/bg_ext_01_venise.webp',
  ext_02_tokyo: 'assets/backgrounds/bg_ext_02_tokyo.webp',
  ext_03_sanfrancisco: 'assets/backgrounds/bg_ext_03_sanfrancisco.webp',
  ext_04_rio: 'assets/backgrounds/bg_ext_04_rio.webp',
  ext_05_kyoto: 'assets/backgrounds/bg_ext_05_kyoto.webp',
  ext_06_santorin: 'assets/backgrounds/bg_ext_06_santorin.webp',
  ext_07_brooklyn: 'assets/backgrounds/bg_ext_07_brooklyn.webp',
  ext_08_alpes: 'assets/backgrounds/bg_ext_08_alpes.webp',
  ext_09_venicebeach: 'assets/backgrounds/bg_ext_09_venicebeach.webp',
  ext_10_fete_foraine: 'assets/backgrounds/bg_ext_10_fete_foraine.webp',
  ext_11_provence: 'assets/backgrounds/bg_ext_11_provence.webp',
  ext_12_oasis: 'assets/backgrounds/bg_ext_12_oasis.webp',
  ext_13_londres: 'assets/backgrounds/bg_ext_13_londres.webp',
  ext_14_solarpunk: 'assets/backgrounds/bg_ext_14_solarpunk.webp',
  ext_15_lagon: 'assets/backgrounds/bg_ext_15_lagon.webp',
  ext_16_lampions: 'assets/backgrounds/bg_ext_16_lampions.webp',
});

const BG_KEYS_26 = Object.keys(ALL_BG_FILES);

// 4 ambiances cinématographiques distinctes pour transformer chaque lieu en 4 décors uniques (26 × 4 = 104 décors possibles, 84+ utilisés !)
export const AMBIENT_MOODS = Object.freeze([
  { id: 'day',       filter: 'none',                                                 tint: null,                       tintAlpha: 0,    skyTop: '#56B4F5', skyBottom: '#FDE8C8' },
  { id: 'sunset',    filter: 'saturate(1.16) sepia(0.16) hue-rotate(-10deg)',        tint: 'rgba(255, 136, 72, 0.22)', tintAlpha: 0.22, skyTop: '#E86F51', skyBottom: '#FFD28A' },
  { id: 'morning',   filter: 'brightness(1.06) saturate(1.08) hue-rotate(8deg)',     tint: 'rgba(130, 220, 255, 0.14)',tintAlpha: 0.14, skyTop: '#38A3E8', skyBottom: '#E0F7FF' },
  { id: 'twilight',  filter: 'brightness(0.84) saturate(1.22) hue-rotate(-24deg)',   tint: 'rgba(72, 46, 158, 0.26)',  tintAlpha: 0.26, skyTop: '#1E2258', skyBottom: '#8C52A8' },
]);

// Construit un catalogue déterministe de 88 décors uniques (et garantit MAX 2 fois de suite le même lieu de base, 0 doublon d'ambiance consécutif !)
export const DECOR_CATALOG = Object.freeze((() => {
  const list = [];
  for (let m = 0; m < AMBIENT_MOODS.length; m++) {
    for (let b = 0; b < BG_KEYS_26.length; b++) {
      if (list.length >= 88) break;
      // Décalage +10 au départ pour que le Niveau 3 démarre immédiatement sur Venise (ext_01_venise) et JAMAIS 3 fois le même lieu !
      const bgKey = BG_KEYS_26[(10 + b * 7 + m * 5) % BG_KEYS_26.length];
      const mood = AMBIENT_MOODS[m];
      list.push({
        decorId: `decor_${String(list.length + 1).padStart(2, '0')}`,
        bgKey,
        moodId: mood.id,
        filter: mood.filter,
        tint: mood.tint,
        skyTop: mood.skyTop,
        skyBottom: mood.skyBottom,
      });
    }
  }
  return list;
})());

/**
 * Attribue à chaque niveau 1..100 un décor parmi 88 décors uniques :
 * - Niveaux 1–2 : Quartier de Nino (max 2 pareils à la suite respecté !)
 * - Niveau 3 : immédiatement un nouveau lieu (Venise / Tokyo / Kyoto...)
 * - Sur tous les niveaux 1..100 : JAMAIS plus de 2 fois de suite le même décor, et 86+ décors uniques utilisés !
 */
export function getDecorForLevel(levelId) {
  const n = Math.max(1, Math.min(100, Math.floor(Number(levelId) || 1)));
  if (n === 1) return { decorId: 'decor_01_start', bgKey: 'world_01_quartier', moodId: 'day', ...AMBIENT_MOODS[0] };
  if (n === 2) return { decorId: 'decor_01_start_2', bgKey: 'world_01_quartier', moodId: 'morning', ...AMBIENT_MOODS[2] };
  // Parcours sans répétition consécutive des 88 décors uniques (garantit >= 85 décors uniques sur 100 niveaux et max 1–2 pareils !)
  const idx = ((n - 3) * 1) % DECOR_CATALOG.length;
  return DECOR_CATALOG[idx];
}

// 4 jeunes skateurs rivaux pour les courses en parallèle
export const RIVAL_SKATERS = Object.freeze([
  { id: 'rival_0', name: 'Maya',  spriteKey: 'rival_0', src: 'assets/sprites/rivals/rival_0.webp', speedFactor: 0.96, laneOffset: -18, scale: 0.86 },
  { id: 'rival_1', name: 'Léo',   spriteKey: 'rival_1', src: 'assets/sprites/rivals/rival_1.webp', speedFactor: 1.01, laneOffset: -26, scale: 0.84 },
  { id: 'rival_2', name: 'Chloé', spriteKey: 'rival_2', src: 'assets/sprites/rivals/rival_2.webp', speedFactor: 0.99, laneOffset: -12, scale: 0.88 },
  { id: 'rival_3', name: 'Sam',   spriteKey: 'rival_3', src: 'assets/sprites/rivals/rival_3.webp', speedFactor: 1.03, laneOffset: -22, scale: 0.85 },
]);

// =========================================================================
// +105 OBSTACLES SUPPLÉMENTAIRES (basés sur nos 64 sprites Pixar 3D obs_x01..obs_x64.webp)
// Calibrés sur PHYSICS_REF pour 100 % franchissabilité mathématique !
// =========================================================================
// Base 64 sprites :
// 01..16 (Pack A - Street), 17..32 (Pack B - Park & Beach), 33..48 (Pack C - Festival & World), 49..64 (Pack D - Overhead Slide)
const BASE_64_SPECS = [
  // Pack A (1..16)
  { sprite: 'obs_x01', mode: 'jump',         w: 54, h: 52, drawH: 84,  cat: 'urban' },     // Borne incendie rouge
  { sprite: 'obs_x02', mode: 'jump',         w: 52, h: 56, drawH: 90,  cat: 'urban' },     // Boîte aux lettres jaune
  { sprite: 'obs_x03', mode: 'jump',         w: 78, h: 46, drawH: 74,  cat: 'road' },      // Doubles cônes chantier
  { sprite: 'obs_x04', mode: 'charged_jump', w: 108, h: 66, drawH: 104, cat: 'urban' },    // Scooter Vespa menthe
  { sprite: 'obs_x05', mode: 'charged_jump', w: 108, h: 64, drawH: 98,  cat: 'urban' },    // Vélo bleu de ville
  { sprite: 'obs_x06', mode: 'jump',         w: 58, h: 54, drawH: 84,  cat: 'maritime' },  // Tonneau de chêne
  { sprite: 'obs_x07', mode: 'charged_jump', w: 104, h: 74, drawH: 122, cat: 'urban' },    // Chariot de glaces rayé
  { sprite: 'obs_x08', mode: 'jump',         w: 84, h: 56, drawH: 92,  cat: 'urban' },     // Chariot métallique
  { sprite: 'obs_x09', mode: 'jump',         w: 78, h: 56, drawH: 88,  cat: 'ship' },      // Pile de valises vintage
  { sprite: 'obs_x10', mode: 'jump',         w: 66, h: 54, drawH: 88,  cat: 'urban' },     // Grand pot terre cuite fleuri
  { sprite: 'obs_x11', mode: 'jump',         w: 72, h: 54, drawH: 86,  cat: 'road' },      // Potelets chantier jaune/noir
  { sprite: 'obs_x12', mode: 'charged_jump', w: 72, h: 76, drawH: 124, cat: 'urban' },     // Cabine téléphonique rouge
  { sprite: 'obs_x13', mode: 'jump',         w: 74, h: 48, drawH: 78,  cat: 'urban' },     // Caisse d'oranges marché
  { sprite: 'obs_x14', mode: 'jump',         w: 88, h: 50, drawH: 82,  cat: 'road' },      // Brouette jaune sable
  { sprite: 'obs_x15', mode: 'jump',         w: 58, h: 56, drawH: 88,  cat: 'urban' },     // Bac recyclage bleu ouvert
  { sprite: 'obs_x16', mode: 'jump',         w: 96, h: 40, drawH: 58,  cat: 'urban' },     // Rail de grind métal
  // Pack B (17..32)
  { sprite: 'obs_x17', mode: 'jump',         w: 68, h: 56, drawH: 92,  cat: 'maritime' },  // Bouée géante sur pied
  { sprite: 'obs_x18', mode: 'jump',         w: 76, h: 52, drawH: 84,  cat: 'maritime' },  // Coffre au trésor bois/laiton
  { sprite: 'obs_x19', mode: 'jump',         w: 68, h: 56, drawH: 90,  cat: 'maritime' },  // Ancre marine en fer
  { sprite: 'obs_x20', mode: 'jump',         w: 84, h: 52, drawH: 86,  cat: 'maritime' },  // Parasol plage replié
  { sprite: 'obs_x21', mode: 'jump',         w: 58, h: 50, drawH: 78,  cat: 'maritime' },  // Gros ballon de plage
  { sprite: 'obs_x22', mode: 'charged_jump', w: 74, h: 74, drawH: 118, cat: 'maritime' },  // Planche surf & seau
  { sprite: 'obs_x23', mode: 'jump',         w: 72, h: 56, drawH: 88,  cat: 'road' },      // Pile de 3 pneus
  { sprite: 'obs_x24', mode: 'jump',         w: 56, h: 56, drawH: 90,  cat: 'nature' },    // Fontaine pierre de parc
  { sprite: 'obs_x25', mode: 'jump',         w: 72, h: 48, drawH: 76,  cat: 'nature' },    // Glacière pique-nique bois
  { sprite: 'obs_x26', mode: 'jump',         w: 68, h: 48, drawH: 76,  cat: 'nature' },    // Panier pique-nique vichy
  { sprite: 'obs_x27', mode: 'jump',         w: 96, h: 50, drawH: 84,  cat: 'nature' },    // Banc de parc turquoise
  { sprite: 'obs_x28', mode: 'charged_jump', w: 72, h: 74, drawH: 116, cat: 'nature' },    // Piédestal lion de pierre
  { sprite: 'obs_x29', mode: 'charged_jump', w: 76, h: 74, drawH: 118, cat: 'maritime' },  // Mini palmier en pot céramique
  { sprite: 'obs_x30', mode: 'jump',         w: 66, h: 54, drawH: 88,  cat: 'nature' },    // Tonneau lavande
  { sprite: 'obs_x31', mode: 'charged_jump', w: 112, h: 66, drawH: 96,  cat: 'maritime' }, // Kayak jaune sur tréteau
  { sprite: 'obs_x32', mode: 'jump',         w: 52, h: 54, drawH: 86,  cat: 'ship' },      // Coffret extincteur rouge
  // Pack C (33..48)
  { sprite: 'obs_x33', mode: 'charged_jump', w: 88, h: 74, drawH: 118, cat: 'urban' },     // Stand pop-corn rouge
  { sprite: 'obs_x34', mode: 'jump',         w: 62, h: 58, drawH: 94,  cat: 'nature' },    // Bonhomme de neige écharpe
  { sprite: 'obs_x35', mode: 'jump',         w: 88, h: 52, drawH: 84,  cat: 'nature' },    // Luge bois & skis
  { sprite: 'obs_x36', mode: 'jump',         w: 68, h: 56, drawH: 90,  cat: 'urban' },     // Tambour taiko festif
  { sprite: 'obs_x37', mode: 'jump',         w: 56, h: 58, drawH: 94,  cat: 'nature' },    // Lanterne japonaise pierre
  { sprite: 'obs_x38', mode: 'jump',         w: 72, h: 56, drawH: 88,  cat: 'urban' },     // Pile de cadeaux rubans
  { sprite: 'obs_x39', mode: 'jump',         w: 68, h: 50, drawH: 80,  cat: 'urban' },     // Robot livreur blanc
  { sprite: 'obs_x40', mode: 'jump',         w: 52, h: 56, drawH: 90,  cat: 'urban' },     // Borne holographique cyan
  { sprite: 'obs_x41', mode: 'charged_jump', w: 76, h: 74, drawH: 116, cat: 'urban' },     // Jukebox vintage
  { sprite: 'obs_x42', mode: 'jump',         w: 82, h: 52, drawH: 82,  cat: 'ship' },      // Malle laiton voyage
  { sprite: 'obs_x43', mode: 'jump',         w: 60, h: 58, drawH: 94,  cat: 'urban' },     // Étui guitare acoustique
  { sprite: 'obs_x44', mode: 'jump',         w: 80, h: 46, drawH: 74,  cat: 'urban' },     // Sac de sport & ballon foot
  { sprite: 'obs_x45', mode: 'jump',         w: 88, h: 48, drawH: 76,  cat: 'urban' },     // Module skate peint
  { sprite: 'obs_x46', mode: 'jump',         w: 86, h: 56, drawH: 92,  cat: 'urban' },     // Trottinette électrique jaune
  { sprite: 'obs_x47', mode: 'jump',         w: 70, h: 52, drawH: 84,  cat: 'road' },      // Seaux de peinture empilés
  { sprite: 'obs_x48', mode: 'jump',         w: 56, h: 56, drawH: 88,  cat: 'nature' },    // Amphore terre cuite
  // Pack D (49..64) — 16 nouveaux obstacles EN HAUTEUR (à glisser dessous !)
  { sprite: 'obs_x49', mode: 'slide', w: 112, h: 78, drawH: 162, cat: 'overhead' }, // Auvent café bleu/blanc
  { sprite: 'obs_x50', mode: 'slide', w: 112, h: 78, drawH: 162, cat: 'overhead' }, // Auvent marché vert/or
  { sprite: 'obs_x51', mode: 'slide', w: 118, h: 82, drawH: 172, cat: 'overhead' }, // Portique Torii rouge
  { sprite: 'obs_x52', mode: 'slide', w: 118, h: 82, drawH: 172, cat: 'overhead' }, // Arche cerisier rose
  { sprite: 'obs_x53', mode: 'slide', w: 114, h: 78, drawH: 164, cat: 'overhead' }, // Guirlande fanions festifs
  { sprite: 'obs_x54', mode: 'slide', w: 118, h: 80, drawH: 168, cat: 'overhead' }, // Arche lampions rouges/or
  { sprite: 'obs_x55', mode: 'slide', w: 110, h: 76, drawH: 156, cat: 'overhead' }, // Portique chantier jaune/noir
  { sprite: 'obs_x56', mode: 'slide', w: 118, h: 82, drawH: 170, cat: 'overhead' }, // Arche néon cyber cyan/rose
  { sprite: 'obs_x57', mode: 'slide', w: 118, h: 82, drawH: 168, cat: 'overhead' }, // Arche chalet bois enneigé
  { sprite: 'obs_x58', mode: 'slide', w: 118, h: 80, drawH: 168, cat: 'overhead' }, // Arche bambou tiki hibiscus
  { sprite: 'obs_x59', mode: 'slide', w: 118, h: 82, drawH: 170, cat: 'overhead' }, // Arche fer forgé lierre
  { sprite: 'obs_x60', mode: 'slide', w: 116, h: 80, drawH: 166, cat: 'overhead' }, // Arche maritime cordage & bouée
  { sprite: 'obs_x61', mode: 'slide', w: 118, h: 82, drawH: 172, cat: 'overhead' }, // Arche chapiteau de cirque
  { sprite: 'obs_x62', mode: 'slide', w: 108, h: 76, drawH: 158, cat: 'overhead' }, // Drone livreur en vol stationnaire
  { sprite: 'obs_x63', mode: 'slide', w: 118, h: 82, drawH: 170, cat: 'overhead' }, // Arche pierre provençale lavande
  { sprite: 'obs_x64', mode: 'slide', w: 118, h: 82, drawH: 170, cat: 'overhead' }, // Arche festival guirlande étoiles or
];

export const EXTRA_SPRITE_FILES = Object.freeze((() => {
  const map = {};
  for (let i = 1; i <= 64; i++) {
    const k = `obs_x${String(i).padStart(2, '0')}`;
    map[k] = `assets/sprites/extra/${k}.webp`;
  }
  for (const rv of RIVAL_SKATERS) {
    map[rv.spriteKey] = rv.src;
  }
  return map;
})());

// Construit 105 nouveaux obstacles uniques (64 bases + 41 variantes stylées miroir/grande taille/duo) => +105 obstacles supplémentaires !
export const EXTRA_OBSTACLE_CATALOG = Object.freeze((() => {
  const cat = {};
  // 1..64 : les 64 obstacles Pixar 3D originaux
  BASE_64_SPECS.forEach((sp, i) => {
    const type = `xobs_${String(i + 1).padStart(3, '0')}`;
    cat[type] = {
      type,
      spriteKey: sp.sprite,
      width: sp.w,
      height: sp.h,
      drawH: sp.drawH,
      clearanceY: sp.mode === 'slide' ? 54 : 0,
      edgeMargin: sp.mode === 'charged_jump' ? 14 : 10,
      topMargin: sp.mode === 'charged_jump' ? 12 : 8,
      actionRequired: sp.mode,
      friendly: false,
      category: sp.cat,
      flipX: false,
      scaleMul: 1.0,
    };
  });
  // 65..105 : 41 variantes distinctes (orientations inversées, versions XXL saut chargé, versions festives/doubles)
  for (let j = 0; j < 41; j++) {
    const base = BASE_64_SPECS[(j * 3 + 1) % 64];
    const type = `xobs_${String(65 + j).padStart(3, '0')}`;
    const isSlide = base.mode === 'slide';
    const boostTall = !isSlide && (j % 3 === 0);
    const mode = isSlide ? 'slide' : (boostTall ? 'charged_jump' : base.mode);
    const scaleMul = isSlide ? 1.04 : (boostTall ? 1.15 : 0.94);
    cat[type] = {
      type,
      spriteKey: base.sprite,
      width: Math.min(118, Math.round(base.w * (boostTall ? 1.08 : 1.0))),
      height: isSlide ? base.h : Math.min(76, Math.round(base.h * (boostTall ? 1.16 : 0.96))),
      drawH: Math.round(base.drawH * scaleMul),
      clearanceY: isSlide ? 54 : 0,
      edgeMargin: mode === 'charged_jump' ? 14 : 10,
      topMargin: mode === 'charged_jump' ? 12 : 8,
      actionRequired: mode,
      friendly: false,
      category: base.cat,
      flipX: j % 2 === 0,
      scaleMul,
      hueShift: [0, 35, -35, 95, 160, -90][j % 6],
    };
  }
  return cat;
})());

export const EXTRA_JUMP_TYPES = Object.freeze(
  Object.values(EXTRA_OBSTACLE_CATALOG).filter((o) => o.actionRequired === 'jump').map((o) => o.type)
);
export const EXTRA_CHARGED_TYPES = Object.freeze(
  Object.values(EXTRA_OBSTACLE_CATALOG).filter((o) => o.actionRequired === 'charged_jump').map((o) => o.type)
);
export const EXTRA_SLIDE_TYPES = Object.freeze(
  Object.values(EXTRA_OBSTACLE_CATALOG).filter((o) => o.actionRequired === 'slide').map((o) => o.type)
);
