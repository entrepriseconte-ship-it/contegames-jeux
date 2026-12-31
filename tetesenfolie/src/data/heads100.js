// ============================================================================
// TÊTES EN FOLIE ! — 100 Têtes Pixar 3D Uniques à Débloquer (10 Mondes × 10)
// 100 % appuyé sur les 20 sprites Pixar 3D détourés assets/pixar_4k/head_*.webp
// et le fond 4K Pixar Fête Foraine assets/pixar_4k/bg_carnival_4k.webp
// ============================================================================

export const PIXAR_SPRITES = [
  'head_papy',
  'head_mamie',
  'head_gamin',
  'head_chef',
  'head_pirate',
  'head_roi_or',
  'head_bombe',
  'head_boss_clown',
  'head_savant',
  'head_diva',
  'head_viking',
  'head_sorciere',
  'head_cowboy',
  'head_astronaute',
  'head_pharaon',
  'head_ninja',
  'head_rockeur',
  'head_jardinier',
  'head_magicien',
  'head_boxeuse'
];

export const WORLDS = [
  {
    id: 0,
    key: 'world_fairground',
    bgImage: 'assets/pixar_4k/bg_carnival_4k.webp',
    tint: 'rgba(255, 190, 90, 0.06)',
    tintMode: 'source-over',
    accent: '#ff7b29',
    accent2: '#ffd447',
    woodLight: '#a95b26',
    woodDark: '#4f2209',
    rimGold: '#ffcf56',
    particle: 'confetti'
  },
  {
    id: 1,
    key: 'world_garden',
    bgImage: 'assets/pixar_4k/bg_carnival_4k.webp',
    tint: 'rgba(46, 175, 96, 0.24)',
    tintMode: 'source-over',
    accent: '#4cd964',
    accent2: '#ffe047',
    woodLight: '#8c5a2b',
    woodDark: '#3c230e',
    rimGold: '#f2cf5c',
    particle: 'petals'
  },
  {
    id: 2,
    key: 'world_beach',
    bgImage: 'assets/pixar_4k/bg_carnival_4k.webp',
    tint: 'rgba(0, 175, 235, 0.22)',
    tintMode: 'source-over',
    accent: '#00c6ff',
    accent2: '#ff9f1c',
    woodLight: '#bd7c3e',
    woodDark: '#5d3412',
    rimGold: '#ffd966',
    particle: 'bubbles'
  },
  {
    id: 3,
    key: 'world_circus',
    bgImage: 'assets/pixar_4k/bg_carnival_4k.webp',
    tint: 'rgba(180, 18, 56, 0.28)',
    tintMode: 'source-over',
    accent: '#ff2e63',
    accent2: '#ffdd57',
    woodLight: '#963024',
    woodDark: '#451013',
    rimGold: '#ffcf48',
    particle: 'stars'
  },
  {
    id: 4,
    key: 'world_kitchen',
    bgImage: 'assets/pixar_4k/bg_carnival_4k.webp',
    tint: 'rgba(255, 145, 36, 0.18)',
    tintMode: 'source-over',
    accent: '#ff8a00',
    accent2: '#fff275',
    woodLight: '#b06d38',
    woodDark: '#522910',
    rimGold: '#f4c95d',
    particle: 'steam'
  },
  {
    id: 5,
    key: 'world_lab',
    bgImage: 'assets/pixar_4k/bg_carnival_4k.webp',
    tint: 'rgba(18, 128, 170, 0.34)',
    tintMode: 'source-over',
    accent: '#7dff3b',
    accent2: '#00e5ff',
    woodLight: '#495a74',
    woodDark: '#1b2434',
    rimGold: '#80f0ff',
    particle: 'sparks'
  },
  {
    id: 6,
    key: 'world_pirates',
    bgImage: 'assets/pixar_4k/bg_carnival_4k.webp',
    tint: 'rgba(16, 48, 92, 0.32)',
    tintMode: 'source-over',
    accent: '#ff595e',
    accent2: '#ffca3a',
    woodLight: '#7c4420',
    woodDark: '#331708',
    rimGold: '#ffbe3d',
    particle: 'coins'
  },
  {
    id: 7,
    key: 'world_space',
    bgImage: 'assets/pixar_4k/bg_carnival_4k.webp',
    tint: 'rgba(54, 22, 118, 0.42)',
    tintMode: 'source-over',
    accent: '#b56bff',
    accent2: '#3bf0ff',
    woodLight: '#3c4070',
    woodDark: '#171836',
    rimGold: '#9ae8ff',
    particle: 'stardust'
  },
  {
    id: 8,
    key: 'world_castle',
    bgImage: 'assets/pixar_4k/bg_carnival_4k.webp',
    tint: 'rgba(92, 26, 84, 0.34)',
    tintMode: 'source-over',
    accent: '#ffbe0b',
    accent2: '#fb5607',
    woodLight: '#6e4e3f',
    woodDark: '#2c1b15',
    rimGold: '#ffd166',
    particle: 'embers'
  },
  {
    id: 9,
    key: 'world_finale',
    bgImage: 'assets/pixar_4k/bg_carnival_4k.webp',
    tint: 'rgba(148, 14, 78, 0.26)',
    tintMode: 'source-over',
    accent: '#ff007f',
    accent2: '#ffe600',
    woodLight: '#9e3347',
    woodDark: '#3a0b19',
    rimGold: '#ffe45e',
    particle: 'fireworks'
  }
];

// [nomFR, nomEN, spriteKey, accent, role, rarity, voicePitch, frameVariant]
const RAW_HEADS = [
  // === MONDE 1 : FÊTE FORAINE (1..10) ===
  ['Papy Bouffon', 'Jester Grandpa', 'head_papy', '#ffd166', 'normal', 'common', 0.92, 'gold'],
  ['Léo le Malicieux', 'Cheeky Leo', 'head_gamin', '#ff595e', 'normal', 'common', 1.24, 'crimson'],
  ['Mamie Pétillante', 'Sparkly Granny', 'head_mamie', '#ff8fab', 'trickster', 'common', 1.12, 'rose'],
  ['Diva des Lumières', 'Spotlight Diva', 'head_diva', '#c77dff', 'normal', 'common', 1.26, 'amethyst'],
  ['Merlin du Chapiteau', 'Fairground Wizard', 'head_magicien', '#4cc9f0', 'teleporter', 'rare', 0.88, 'sapphire'],
  ['Rico Rock-Roll', 'Rockstar Rico', 'head_rockeur', '#ff006e', 'swapper', 'rare', 1.02, 'ruby'],
  ['Lola Uppercut', 'Boxer Lola', 'head_boxeuse', '#ff9f1c', 'peeker', 'rare', 1.18, 'amber'],
  ['Boum-Boum Farceur', 'Boom Prank Bomb', 'head_bombe', '#ff2e4c', 'trap', 'epic', 0.82, 'obsidian'],
  ['Roi d’Or Ressort', 'Golden Spring King', 'head_roi_or', '#ffe066', 'hold', 'epic', 1.06, 'royal'],
  ['MAXI-CLOWN BOUFFON', 'MEGA CLOWN BOSS', 'head_boss_clown', '#ff0054', 'boss', 'boss', 0.70, 'boss'],

  // === MONDE 2 : JARDIN FOU (11..20) ===
  ['Gaston le Jardinier', 'Gardener Gaston', 'head_jardinier', '#52b788', 'normal', 'common', 0.94, 'emerald'],
  ['Mamie Potager', 'Garden Granny', 'head_mamie', '#74c69d', 'normal', 'common', 1.14, 'emerald'],
  ['Toto Arrosoir', 'Sprinkler Kid', 'head_gamin', '#ffd166', 'trickster', 'common', 1.26, 'gold'],
  ['Papy Taupinière', 'Molehill Grandpa', 'head_papy', '#b7e4c7', 'teleporter', 'common', 0.90, 'emerald'],
  ['Morgane des Bois', 'Forest Witch', 'head_sorciere', '#9d4edd', 'swapper', 'rare', 1.16, 'amethyst'],
  ['Chef Salade-Folle', 'Salad Chef', 'head_chef', '#ffb703', 'normal', 'rare', 0.98, 'amber'],
  ['Billy Botte-de-Foin', 'Haystack Cowboy', 'head_cowboy', '#e09f3e', 'peeker', 'rare', 0.86, 'copper'],
  ['Bombe Pétard-Vert', 'Garden Cracker Bomb', 'head_bombe', '#ff2e4c', 'trap', 'epic', 0.84, 'obsidian'],
  ['Roi Trèfle-d’Or', 'Golden Clover King', 'head_roi_or', '#ffe066', 'hold', 'epic', 1.08, 'royal'],
  ['CLOWN ROI DU JARDIN', 'GARDEN CLOWN BOSS', 'head_boss_clown', '#40916c', 'boss', 'boss', 0.68, 'boss'],

  // === MONDE 3 : PLAGE RÉTRO (21..30) ===
  ['Surfeur Léo', 'Surfer Leo', 'head_gamin', '#00bbf9', 'normal', 'common', 1.22, 'sapphire'],
  ['Diva Parasol', 'Beach Diva', 'head_diva', '#ff70a6', 'trickster', 'common', 1.28, 'rose'],
  ['Capitaine Coco', 'Captain Coco', 'head_pirate', '#ffbe0b', 'teleporter', 'common', 0.84, 'gold'],
  ['Mamie Coquillage', 'Seashell Granny', 'head_mamie', '#48cae4', 'normal', 'common', 1.15, 'sapphire'],
  ['Billy Plage-Ouest', 'Beach Cowboy', 'head_cowboy', '#ff9f1c', 'swapper', 'rare', 0.90, 'amber'],
  ['Lola Volley-Choc', 'Beach Boxer Lola', 'head_boxeuse', '#ff4d6d', 'peeker', 'rare', 1.18, 'crimson'],
  ['Rico Guitare-Sable', 'Surf Rocker', 'head_rockeur', '#00f5d4', 'normal', 'rare', 1.04, 'sapphire'],
  ['Mine Marine Farce', 'Sea Mine Trap', 'head_bombe', '#ff2e4c', 'trap', 'epic', 0.80, 'obsidian'],
  ['Roi Perle-d’Or', 'Golden Pearl King', 'head_roi_or', '#ffe066', 'hold', 'epic', 1.10, 'royal'],
  ['MÉGA-CLOWN DES SABLES', 'MEGA BEACH CLOWN', 'head_boss_clown', '#0096c7', 'boss', 'boss', 0.66, 'boss'],

  // === MONDE 4 : CIRQUE MAGIQUE (31..40) ===
  ['Papy Acrobate', 'Acrobat Grandpa', 'head_papy', '#ff4d6d', 'normal', 'common', 0.94, 'crimson'],
  ['Houdini Express', 'Flash Magician', 'head_magicien', '#ffd166', 'trickster', 'common', 0.92, 'gold'],
  ['Diva Trapèze', 'Trapeze Diva', 'head_diva', '#ff006e', 'normal', 'common', 1.30, 'ruby'],
  ['Kaze Jongleur', 'Ninja Juggler', 'head_ninja', '#4cc9f0', 'teleporter', 'rare', 1.16, 'sapphire'],
  ['Thor le Costaud', 'Strongman Viking', 'head_viking', '#fb8500', 'swapper', 'rare', 0.78, 'copper'],
  ['Léo Pop-Corn', 'Popcorn Kid', 'head_gamin', '#ffe066', 'peeker', 'rare', 1.26, 'amber'],
  ['Lola Ring-Étoile', 'Star Ring Boxer', 'head_boxeuse', '#ff595e', 'normal', 'rare', 1.18, 'crimson'],
  ['Boulet de Canon', 'Cannonball Trap', 'head_bombe', '#ff2e4c', 'trap', 'epic', 0.78, 'obsidian'],
  ['Roi Ticket-d’Or', 'Golden Ticket King', 'head_roi_or', '#ffe066', 'hold', 'epic', 1.08, 'royal'],
  ['MONSIEUR LOYAL CLOWN', 'RINGMASTER CLOWN', 'head_boss_clown', '#d00000', 'boss', 'boss', 0.68, 'boss'],

  // === MONDE 5 : CUISINE FOLLE (41..50) ===
  ['Chef Toque-Fol', 'Crazy Chef', 'head_chef', '#ffffff', 'normal', 'common', 0.96, 'gold'],
  ['Mamie Crêpes-Volantes', 'Pancake Granny', 'head_mamie', '#ffbe0b', 'trickster', 'common', 1.14, 'amber'],
  ['Gaston Primeur', 'Veggie Gaston', 'head_jardinier', '#52b788', 'normal', 'common', 0.92, 'emerald'],
  ['Papy Gourmand', 'Hungry Grandpa', 'head_papy', '#ff9f1c', 'teleporter', 'rare', 0.90, 'amber'],
  ['Léo Choco-Tache', 'Choco Kid', 'head_gamin', '#e07a5f', 'swapper', 'rare', 1.25, 'copper'],
  ['Morgane Marmite', 'Cauldron Witch', 'head_sorciere', '#9d4edd', 'peeker', 'rare', 1.16, 'amethyst'],
  ['Prof. Micro-Ondes', 'Microwave Prof', 'head_savant', '#00bbf9', 'normal', 'rare', 0.88, 'sapphire'],
  ['Cocotte Explosive', 'Pressure Bomb', 'head_bombe', '#ff2e4c', 'trap', 'epic', 0.82, 'obsidian'],
  ['Roi Brioche-d’Or', 'Golden Brioche King', 'head_roi_or', '#ffe066', 'hold', 'epic', 1.08, 'royal'],
  ['MÉGA-CLOWN PÂTISSIER', 'PASTRY CLOWN BOSS', 'head_boss_clown', '#ff4d6d', 'boss', 'boss', 0.72, 'boss'],

  // === MONDE 6 : LABORATOIRE (51..60) ===
  ['Prof. Éclair-Fou', 'Prof. Lightning', 'head_savant', '#00f5d4', 'normal', 'common', 0.88, 'sapphire'],
  ['Cosmo-Stagiaire', 'Lab Astronaut', 'head_astronaute', '#4cc9f0', 'trickster', 'common', 1.10, 'sapphire'],
  ['Rico Haute-Tension', 'High-Volt Rocker', 'head_rockeur', '#7dff3b', 'teleporter', 'common', 1.04, 'emerald'],
  ['Kaze Laser', 'Laser Ninja', 'head_ninja', '#ff006e', 'normal', 'common', 1.18, 'ruby'],
  ['Merlin Quantique', 'Quantum Wizard', 'head_magicien', '#c77dff', 'swapper', 'rare', 0.90, 'amethyst'],
  ['Chef Moléculaire', 'Molecular Chef', 'head_chef', '#ffd166', 'peeker', 'rare', 0.98, 'gold'],
  ['Diva Néon', 'Neon Diva', 'head_diva', '#ff70a6', 'normal', 'rare', 1.28, 'rose'],
  ['Bombe Acide-Boom', 'Acid Lab Bomb', 'head_bombe', '#7dff3b', 'trap', 'epic', 0.84, 'obsidian'],
  ['Roi Pile-d’Or 100%', 'Golden Power King', 'head_roi_or', '#ffe066', 'hold', 'epic', 1.06, 'royal'],
  ['CLOWN CYBER-GÉANT', 'CYBER CLOWN BOSS', 'head_boss_clown', '#00e5ff', 'boss', 'boss', 0.70, 'boss'],

  // === MONDE 7 : ÎLE PIRATES (61..70) ===
  ['Barbe-d’Or Corsaire', 'Goldtooth Pirate', 'head_pirate', '#ffbe0b', 'normal', 'common', 0.82, 'gold'],
  ['Thor des Mers', 'Sea Viking', 'head_viking', '#ff595e', 'trickster', 'common', 0.76, 'crimson'],
  ['Papy Jambe-de-Bois', 'Pegleg Grandpa', 'head_papy', '#e09f3e', 'normal', 'common', 0.90, 'copper'],
  ['Kaze Abordage', 'Boarding Ninja', 'head_ninja', '#4cc9f0', 'teleporter', 'rare', 1.16, 'sapphire'],
  ['Diva Sirène', 'Mermaid Diva', 'head_diva', '#ff70a6', 'swapper', 'rare', 1.28, 'rose'],
  ['Billy Boucanier', 'Buccaneer Billy', 'head_cowboy', '#f4a261', 'peeker', 'rare', 0.88, 'amber'],
  ['Chef Cambuse', 'Galley Chef', 'head_chef', '#ffd166', 'normal', 'rare', 0.96, 'gold'],
  ['Poudre Noire Boom', 'Black Powder Bomb', 'head_bombe', '#ff2e4c', 'trap', 'epic', 0.78, 'obsidian'],
  ['Roi Doublon-d’Or', 'Golden Doubloon King', 'head_roi_or', '#ffe066', 'hold', 'epic', 1.08, 'royal'],
  ['CAPITAINE CLOWN NOIR', 'PIRATE CLOWN BOSS', 'head_boss_clown', '#ff595e', 'boss', 'boss', 0.66, 'boss'],

  // === MONDE 8 : ESPACE FOU (71..80) ===
  ['Astro-Max', 'Astro Max', 'head_astronaute', '#00f5d4', 'normal', 'common', 1.10, 'sapphire'],
  ['Prof. Galaxie', 'Prof. Galaxy', 'head_savant', '#c77dff', 'trickster', 'common', 0.90, 'amethyst'],
  ['Diva Stellaire', 'Starlight Diva', 'head_diva', '#ff70a6', 'normal', 'common', 1.30, 'rose'],
  ['Kaze Comète', 'Comet Ninja', 'head_ninja', '#3bf0ff', 'teleporter', 'rare', 1.18, 'sapphire'],
  ['Ramsès Cosmique', 'Cosmic Pharaoh', 'head_pharaon', '#ffd166', 'swapper', 'rare', 0.84, 'gold'],
  ['Rico Supernova', 'Supernova Rocker', 'head_rockeur', '#ff007f', 'peeker', 'rare', 1.04, 'ruby'],
  ['Lola Gravité-Zéro', 'Zero-G Boxer', 'head_boxeuse', '#4cc9f0', 'normal', 'rare', 1.20, 'sapphire'],
  ['Météorite Piège', 'Trap Meteor Bomb', 'head_bombe', '#ff4d00', 'trap', 'epic', 0.82, 'obsidian'],
  ['Roi Soleil-d’Or', 'Golden Sun King', 'head_roi_or', '#ffe600', 'hold', 'epic', 1.10, 'royal'],
  ['EMPEREUR CLOWN COSMOS', 'GALACTIC CLOWN BOSS', 'head_boss_clown', '#9b5de5', 'boss', 'boss', 0.66, 'boss'],

  // === MONDE 9 : CHÂTEAU ROYAL (81..90) ===
  ['Thor le Conquérant', 'Castle Viking', 'head_viking', '#ffbe0b', 'normal', 'common', 0.78, 'gold'],
  ['Morgane la Malicieuse', 'Castle Witch', 'head_sorciere', '#9d4edd', 'trickster', 'common', 1.18, 'amethyst'],
  ['Merlin le Grand', 'Grand Wizard', 'head_magicien', '#4cc9f0', 'normal', 'common', 0.86, 'sapphire'],
  ['Ramsès Trésor', 'Treasure Pharaoh', 'head_pharaon', '#ffd166', 'teleporter', 'rare', 0.84, 'gold'],
  ['Papy Bouffon du Roi', 'Royal Jester Grandpa', 'head_papy', '#ff4d6d', 'swapper', 'rare', 0.92, 'crimson'],
  ['Mamie Comtesse', 'Countess Granny', 'head_mamie', '#ff8fab', 'peeker', 'rare', 1.14, 'rose'],
  ['Lola Championne', 'Royal Champion', 'head_boxeuse', '#ff9f1c', 'normal', 'rare', 1.18, 'amber'],
  ['Bombe Donjon', 'Dungeon Trap Bomb', 'head_bombe', '#ff2e4c', 'trap', 'epic', 0.78, 'obsidian'],
  ['Roi Couronne-Sacrée', 'Sacred Crown King', 'head_roi_or', '#ffe066', 'hold', 'epic', 1.06, 'royal'],
  ['ROI CLOWN DU CHÂTEAU', 'CASTLE CLOWN BOSS', 'head_boss_clown', '#fb5607', 'boss', 'boss', 0.64, 'boss'],

  // === MONDE 10 : GRAND FINAL (91..100) ===
  ['Rico Légende-Live', 'Legend Rocker', 'head_rockeur', '#ff007f', 'normal', 'rare', 1.04, 'ruby'],
  ['Kaze Éclair-Suprême', 'Supreme Ninja', 'head_ninja', '#00f5d4', 'trickster', 'rare', 1.18, 'sapphire'],
  ['Ramsès Doré 4K', 'Golden Pharaoh 4K', 'head_pharaon', '#ffe600', 'teleporter', 'epic', 0.84, 'royal'],
  ['Billy Shérif-Turbo', 'Turbo Sheriff', 'head_cowboy', '#ff9f1c', 'swapper', 'epic', 0.88, 'amber'],
  ['Astro-Champion', 'Champion Astro', 'head_astronaute', '#4cc9f0', 'peeker', 'epic', 1.10, 'sapphire'],
  ['Morgane Feu-d’Artifice', 'Fireworks Witch', 'head_sorciere', '#c77dff', 'normal', 'epic', 1.18, 'amethyst'],
  ['Gaston Super-Fête', 'Super Fiesta Gaston', 'head_jardinier', '#52b788', 'trickster', 'epic', 0.94, 'emerald'],
  ['MÉGA-BOMBE FINALE', 'FINAL MEGA BOMB', 'head_bombe', '#ff006e', 'trap', 'legendary', 0.76, 'obsidian'],
  ['ROI SUPRÊME D’OR 4K', 'SUPREME GOLDEN KING', 'head_roi_or', '#ffe600', 'hold', 'legendary', 1.12, 'royal'],
  ['DIEU CLOWN DES TÊTES', 'GOD CLOWN BOSS', 'head_boss_clown', '#ff007f', 'boss', 'boss', 0.62, 'boss']
];

export const HEADS_100 = RAW_HEADS.map((r, idx) => {
  const id = idx + 1;
  const padded = String(id).padStart(3, '0');
  return {
    id,
    code: `head_${padded}`,
    image: `assets/heads/head_${padded}.webp`,
    spriteKey: r[2],
    spriteSrc: `assets/pixar_4k/${r[2]}.webp`,
    worldIndex: Math.floor(idx / 10),
    nameFr: r[0],
    nameEn: r[1],
    accent: r[3],
    role: r[4],
    rarity: r[5],
    voicePitch: r[6],
    frameVariant: r[7]
  };
});

export function getHeadById(id) {
  return HEADS_100[Math.max(0, Math.min(HEADS_100.length - 1, id - 1))];
}

export function getHeadsForWorld(worldIndex) {
  const start = worldIndex * 10;
  return HEADS_100.slice(start, start + 10);
}
