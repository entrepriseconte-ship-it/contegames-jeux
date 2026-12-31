// Bille d'Évasion — 100 Décors Uniques PBR 4K (5 Mondes × 20 Niveaux)
// Règle permanente : CHAQUE niveau (1 à 100) possède son propre décor unique
// (matière de sol sans couture, cadre noyer/bois sculpté, finition or/bronze/cuivre des murs,
// marqueterie, éclairage, symboles gravés sur glissières/plateformes/boucliers/arche sortie).
import * as THREE from '../vendor/three.module.js';

export const WORLD_THEMES = [
  {
    id: 1, key: 'world_1', nameFr: 'Atelier de Bois',
    accent: '#E8B84B', bgTop: '#24140B', bgBot: '#0E0704',
    particleType: 'dust', particleColor: 0xffe09a,
    musicMood: 'atelier'
  },
  {
    id: 2, key: 'world_2', nameFr: 'Horlogerie Ancienne',
    accent: '#D9A74A', bgTop: '#1E1812', bgBot: '#0B0907',
    particleType: 'sparks', particleColor: 0xffd27a,
    musicMood: 'horlogerie'
  },
  {
    id: 3, key: 'world_3', nameFr: 'Ponts et Navire',
    accent: '#4CC5D6', bgTop: '#10202C', bgBot: '#070E14',
    particleType: 'mist', particleColor: 0x9be7ff,
    musicMood: 'navire'
  },
  {
    id: 4, key: 'world_4', nameFr: 'Galerie Volcanique',
    accent: '#FF6B2B', bgTop: '#260E09', bgBot: '#0C0403',
    particleType: 'embers', particleColor: 0xff7733,
    musicMood: 'volcan'
  },
  {
    id: 5, key: 'world_5', nameFr: 'Palais Doré',
    accent: '#FFD966', bgTop: '#211428', bgBot: '#0B060F',
    particleType: 'gold', particleColor: 0xfff0a8,
    musicMood: 'palais'
  }
];

// 20 variations artistiques TRÈS CONTRASTÉES par monde (= 100 plateaux & décors 100 % uniques, jamais deux niveaux proches identiques !)
const WORLD_RECIPES = {
  1: [ // Atelier & Tablettes Variées (Niv. 1–20) — chaque niveau change drastiquement de plateau, cadre, métal & décor d'arrière-plan !
    { name: 'Velours Carmin & Noyer', floor: ['#96141A','#5E080D'], frame: ['#5D2E14','#331607'], wall: '#D89B2E', wallSpec: '#F6CA58', grain: 'velvet_wood', inlay: 'lines', light: '#FFECC8', sunAngle: 0.45, table: '#241209', tableStyle: 'wood_warm', particleHex: 0xffe09a },
    { name: 'Marbre Saphir & Platine', floor: ['#163B82','#0A1D48'], frame: ['#1D2A42','#0D1424'], wall: '#AFC9E8', wallSpec: '#E8F4FF', grain: 'marble', inlay: 'astro', light: '#DFF0FF', sunAngle: 0.78, table: '#0A1733', tableStyle: 'sapphire_marble', particleHex: 0x99dcff },
    { name: 'Jade Émeraude & Or', floor: ['#0E6B4F','#063B2B'], frame: ['#5E461C','#33240C'], wall: '#E5B63E', wallSpec: '#FCE076', grain: 'marble', inlay: 'diamond', light: '#E6FFF5', sunAngle: 1.08, table: '#07241C', tableStyle: 'emerald_jade', particleHex: 0x7effcc },
    { name: 'Glace Polaire & Chrome', floor: ['#1F5F88','#0F324C'], frame: ['#2E4A64','#182A3B'], wall: '#98D8F5', wallSpec: '#E2F8FF', grain: 'enamel', inlay: 'hex', light: '#E8F8FF', sunAngle: 1.40, table: '#0B1E30', tableStyle: 'polar_ice', particleHex: 0xb8f0ff },
    { name: 'Obsidienne & Cuivre Ardent', floor: ['#3A1A18','#1C0B0A'], frame: ['#2D1B18','#140B09'], wall: '#E47B2E', wallSpec: '#FFBA66', grain: 'volcanic', inlay: 'magma', light: '#FFD8B0', sunAngle: 1.72, table: '#1D0906', tableStyle: 'forge_ember', particleHex: 0xff8844 },
    { name: 'Velours Améthyste & Or Rose', floor: ['#5A1B7C','#310C48'], frame: ['#3E1842','#200A24'], wall: '#E69F8C', wallSpec: '#FFD8CC', grain: 'velvet', inlay: 'rosette', light: '#F8E4FF', sunAngle: 2.05, table: '#1B0A26', tableStyle: 'royal_amethyst', particleHex: 0xebb0ff },
    { name: 'Lagon Turquoise & Teck', floor: ['#0E6A75','#063A42'], frame: ['#734A22','#422810'], wall: '#E2AE3C', wallSpec: '#FAD66A', grain: 'deck_planks', inlay: 'wave', light: '#E0FCFF', sunAngle: 2.38, table: '#062028', tableStyle: 'ocean_lagoon', particleHex: 0x6ef6ff },
    { name: 'Marbre Ivoire & Bronze', floor: ['#9A7A54','#63482B'], frame: ['#4D2315','#2B1109'], wall: '#D29234', wallSpec: '#F4C662', grain: 'marble', inlay: 'marquetry', light: '#FFF4DC', sunAngle: 2.75, table: '#241910', tableStyle: 'ivory_palace', particleHex: 0xffe8b0 },
    { name: 'Ardoise Horlogère & Or', floor: ['#283348','#141B28'], frame: ['#5A341C','#321A0C'], wall: '#EEB63E', wallSpec: '#FFE076', grain: 'clock_dial', inlay: 'gears', light: '#EBF0FF', sunAngle: 0.30, table: '#111622', tableStyle: 'clock_slate', particleHex: 0xffdc7a },
    { name: 'Terre Cuite Saharienne', floor: ['#A64A1C','#682B0C'], frame: ['#6E411B','#3F220C'], wall: '#E5AE3C', wallSpec: '#FCE074', grain: 'stone', inlay: 'chevron', light: '#FFEBD0', sunAngle: 0.62, table: '#261308', tableStyle: 'desert_terracotta', particleHex: 0xffc878 },
    { name: 'Forêt Mousse & Laiton', floor: ['#245C2E','#113318'], frame: ['#57381C','#311E0D'], wall: '#DFAC38', wallSpec: '#F8D466', grain: 'wood_v', inlay: 'herringbone', light: '#EEFFE4', sunAngle: 0.95, table: '#0D2112', tableStyle: 'emerald_jade', particleHex: 0xa6ff9e },
    { name: 'Émail Indigo & Argent', floor: ['#1E2A66','#0F163B'], frame: ['#2D374F','#161C2B'], wall: '#BCCCE0', wallSpec: '#F0F6FF', grain: 'enamel', inlay: 'compass', light: '#E6ECFF', sunAngle: 1.28, table: '#0B1028', tableStyle: 'sapphire_marble', particleHex: 0xaaccff },
    { name: 'Grenat Impérial & Ébène', floor: ['#8A1432','#52081B'], frame: ['#2A1D1B','#140C0B'], wall: '#EAA93C', wallSpec: '#FDD46A', grain: 'velvet_wood', inlay: 'lattice', light: '#FFE8F0', sunAngle: 1.60, table: '#210912', tableStyle: 'wood_warm', particleHex: 0xffb0c8 },
    { name: 'Cuivre Oxydé & Malachite', floor: ['#16665C','#0A3A34'], frame: ['#593420','#311B0F'], wall: '#E28942', wallSpec: '#FFC07A', grain: 'brushed_metal', inlay: 'rings', light: '#E2FFF8', sunAngle: 1.95, table: '#092220', tableStyle: 'ocean_lagoon', particleHex: 0x76ffe2 },
    { name: 'Chêne Doré & Rubis', floor: ['#A86D2A','#6B4112'], frame: ['#5E1D1E','#350D0E'], wall: '#E5B23E', wallSpec: '#FCE076', grain: 'wood_h', inlay: 'diamond', light: '#FFF4D8', sunAngle: 2.25, table: '#24160A', tableStyle: 'ivory_palace', particleHex: 0xffe48c },
    { name: 'Onyx Noir & Or 24K', floor: ['#24222C','#100F15'], frame: ['#66411B','#38220B'], wall: '#F2BC46', wallSpec: '#FFE47C', grain: 'marble', inlay: 'astro', light: '#FFF6E4', sunAngle: 2.60, table: '#100E16', tableStyle: 'clock_slate', particleHex: 0xffe27a },
    { name: 'Corail Riviera & Or Blanc', floor: ['#A6323C','#691A22'], frame: ['#68482B','#3D2816'], wall: '#DFC096', wallSpec: '#FFF0D8', grain: 'velvet', inlay: 'wave', light: '#FFF0EC', sunAngle: 2.95, table: '#241014', tableStyle: 'desert_terracotta', particleHex: 0xffb8a8 },
    { name: 'Saphir Glacier & Cuivre', floor: ['#144D7A','#092946'], frame: ['#5E341C','#351B0C'], wall: '#E69244', wallSpec: '#FFC478', grain: 'deck_planks', inlay: 'compass', light: '#E2F4FF', sunAngle: 0.50, table: '#081B2C', tableStyle: 'polar_ice', particleHex: 0x8cd8ff },
    { name: 'Prune Royale & Or Bruni', floor: ['#68184C','#3B0A2B'], frame: ['#563318','#2F1A0A'], wall: '#E4AC3E', wallSpec: '#FCD66C', grain: 'marble_red', inlay: 'rosette', light: '#FFEAF8', sunAngle: 1.15, table: '#1C0918', tableStyle: 'royal_amethyst', particleHex: 0xffaef0 },
    { name: 'Maître Ébéniste — Marqueterie', floor: ['#96141A','#61090E'], frame: ['#683816','#3A1B08'], wall: '#F0B844', wallSpec: '#FFE078', grain: 'velvet_wood', inlay: 'compass', light: '#FFF5DD', sunAngle: 1.85, table: '#221007', tableStyle: 'wood_warm', particleHex: 0xffe896 },
  ],
  2: [ // Horlogerie Ancienne (Niv. 21–40)
    { name: 'Cadran Rubis & Laiton', floor: ['#7A191E','#4A0D10'], frame: ['#49311B','#28190C'], wall: '#D79E38', wallSpec: '#F5C85E', grain: 'clock_dial', inlay: 'gears', light: '#FFF0D0', sunAngle: 0.55, table: '#17120D' },
    { name: 'Émail Bleu Nuit & Or', floor: ['#17284A','#0D172E'], frame: ['#4D321B','#2B1A0D'], wall: '#E0A63E', wallSpec: '#F8D064', grain: 'enamel', inlay: 'clock_ticks', light: '#E6F0FF', sunAngle: 0.90, table: '#0C111C' },
    { name: 'Cuivre Patiné & Acajou', floor: ['#6C2418','#41130B'], frame: ['#3E2B1E','#22160F'], wall: '#D6843A', wallSpec: '#F3B462', grain: 'brushed_metal', inlay: 'gears', light: '#FFE4C4', sunAngle: 1.25, table: '#18100C' },
    { name: 'Vert Horloger & Laiton', floor: ['#154032','#0B261D'], frame: ['#51341B','#2E1C0D'], wall: '#DBA33D', wallSpec: '#F6CC60', grain: 'velvet_wood', inlay: 'compass', light: '#E8FFF4', sunAngle: 1.60, table: '#0C1712' },
    { name: 'Bordeaux Mécanique & Or', floor: ['#7D141C','#4B090E'], frame: ['#543118','#2E180B'], wall: '#DFAA3E', wallSpec: '#F9D268', grain: 'clock_dial', inlay: 'gears', light: '#FFF0D4', sunAngle: 1.95, table: '#1A0F0A' },
    { name: 'Ambre Solaire & Bronze', floor: ['#7C3C12','#4C2208'], frame: ['#4B2D16','#29170A'], wall: '#DFA53A', wallSpec: '#F7CE60', grain: 'wood_h', inlay: 'gears', light: '#FFE8B8', sunAngle: 2.30, table: '#19110A' },
    { name: 'Ardoise Astronomique & Or', floor: ['#242C3D','#141924'], frame: ['#56381D','#311E0E'], wall: '#E5AE42', wallSpec: '#FAD56A', grain: 'enamel', inlay: 'astro', light: '#EAEFFF', sunAngle: 2.65, table: '#0E1219' },
    { name: 'Grenat Balancier & Cuivre', floor: ['#811920','#500D12'], frame: ['#47281A','#27140C'], wall: '#D48036', wallSpec: '#F1B05E', grain: 'clock_dial', inlay: 'clock_ticks', light: '#FFE7CC', sunAngle: 0.40, table: '#180E0C' },
    { name: 'Émeraude Ressort & Or', floor: ['#194938','#0D2B20'], frame: ['#5B3A1E','#341F0E'], wall: '#E2AA3F', wallSpec: '#FAD268', grain: 'enamel', inlay: 'gears', light: '#E8FFF2', sunAngle: 0.78, table: '#0C1A14' },
    { name: 'Sépia Planétaire & Laiton', floor: ['#5D3720','#371F10'], frame: ['#3E2312','#211108'], wall: '#D99E36', wallSpec: '#F5C95C', grain: 'wood_diag', inlay: 'astro', light: '#FFEBD0', sunAngle: 1.12, table: '#150E09' },
    { name: 'Indigo Chronomètre & Or', floor: ['#1C2752','#0F1633'], frame: ['#55391E','#301F0F'], wall: '#E6B044', wallSpec: '#FBD66C', grain: 'clock_dial', inlay: 'compass', light: '#E6EEFF', sunAngle: 1.48, table: '#0C1020' },
    { name: 'Pourpre Régulateur & Cuivre', floor: ['#541936','#310C1F'], frame: ['#46281C','#26140D'], wall: '#D9893E', wallSpec: '#F5BA68', grain: 'velvet', inlay: 'gears', light: '#FFE8F0', sunAngle: 1.82, table: '#160B12' },
    { name: 'Noyer Comtoise & Or Bruni', floor: ['#752019','#48110D'], frame: ['#613C1F','#382110'], wall: '#D29632', wallSpec: '#F0C052', grain: 'wood_v', inlay: 'clock_ticks', light: '#FFF0D4', sunAngle: 2.18, table: '#1B110B' },
    { name: 'Bronze Vert-de-Gris & Or', floor: ['#244943','#132B27'], frame: ['#4D3620','#2B1D10'], wall: '#DDA43C', wallSpec: '#F6CC60', grain: 'brushed_metal', inlay: 'rings', light: '#E0FFF9', sunAngle: 2.52, table: '#0E1918' },
    { name: 'Carmin Carillon & Laiton', floor: ['#88161C','#540B0F'], frame: ['#523219','#2F1B0C'], wall: '#E1A83E', wallSpec: '#F8D064', grain: 'clock_dial', inlay: 'gears', light: '#FFF2D8', sunAngle: 2.88, table: '#1A0D0B' },
    { name: 'Obsidienne Tourbillon & Or', floor: ['#23232A','#121217'], frame: ['#5B3D1F','#34220F'], wall: '#E8B044', wallSpec: '#FBD66E', grain: 'brushed_metal', inlay: 'astro', light: '#F4F0FF', sunAngle: 0.35, table: '#0D0D12' },
    { name: 'Chocolat Automate & Cuivre', floor: ['#572B19','#34170C'], frame: ['#6B4423','#3F2612'], wall: '#D8873A', wallSpec: '#F4B864', grain: 'wood_h', inlay: 'gears', light: '#FFEAD0', sunAngle: 0.85, table: '#170E09' },
    { name: 'Saphir Astrolabe & Or', floor: ['#143454','#0A1E33'], frame: ['#4F331A','#2C1B0D'], wall: '#E4AC42', wallSpec: '#FAD36A', grain: 'enamel', inlay: 'astro', light: '#E2F2FF', sunAngle: 1.40, table: '#0A1420' },
    { name: 'Bordeaux Sonnerie & Or', floor: ['#781424','#490A14'], frame: ['#4B2D19','#29170C'], wall: '#DFA53A', wallSpec: '#F7CE62', grain: 'clock_dial', inlay: 'compass', light: '#FFF1D8', sunAngle: 2.00, table: '#170B0E' },
    { name: 'Grand Maître Horloger', floor: ['#691518','#3E0A0C'], frame: ['#5C3A1B','#341F0D'], wall: '#EEB848', wallSpec: '#FDDE76', grain: 'clock_dial', inlay: 'astro', light: '#FFF5DA', sunAngle: 2.45, table: '#191009' },
  ],
  3: [ // Ponts et Navire (Niv. 41–60)
    { name: 'Pont de Teck & Laiton Marin', floor: ['#6F3B1D','#45220E'], frame: ['#472512','#281308'], wall: '#D79E38', wallSpec: '#F5C85E', grain: 'deck_planks', inlay: 'compass', light: '#EBF6FF', sunAngle: 0.50, table: '#0D1C26' },
    { name: 'Cale Écarlate & Chêne Marin', floor: ['#7A1D1B','#4B0F0E'], frame: ['#4E2D18','#2B170B'], wall: '#D99E36', wallSpec: '#F5C85C', grain: 'deck_planks', inlay: 'rope_border', light: '#FFF0D6', sunAngle: 0.85, table: '#101C24' },
    { name: 'Lagon Profond & Teck', floor: ['#124554','#092933'], frame: ['#663D1E','#3C220F'], wall: '#E0A73E', wallSpec: '#F8D064', grain: 'deck_planks', inlay: 'wave', light: '#DFF6FF', sunAngle: 1.20, table: '#081820' },
    { name: 'Cabine du Capitaine', floor: ['#741A20','#470D11'], frame: ['#5B3318','#351C0C'], wall: '#E4AC40', wallSpec: '#FAD368', grain: 'wood_h', inlay: 'compass', light: '#FFEED2', sunAngle: 1.55, table: '#0F1922' },
    { name: 'Pont d’Orage & Cuivre', floor: ['#283B4A','#16222C'], frame: ['#4A2E1B','#28170C'], wall: '#D4853C', wallSpec: '#F2B664', grain: 'deck_planks', inlay: 'rope_border', light: '#DCEBF8', sunAngle: 1.90, table: '#0A131A' },
    { name: 'Bois Flotté & Bronze', floor: ['#5E4936','#392B1E'], frame: ['#3F2A1A','#23160D'], wall: '#CE9434', wallSpec: '#EEC154', grain: 'deck_planks', inlay: 'herringbone', light: '#F0F5FA', sunAngle: 2.25, table: '#0E1920' },
    { name: 'Pavillon Amiral & Or', floor: ['#1A2F54','#0E1B33'], frame: ['#613A1C','#39200E'], wall: '#E5AE44', wallSpec: '#FAD56C', grain: 'velvet_wood', inlay: 'compass', light: '#E6F0FF', sunAngle: 2.60, table: '#0A1320' },
    { name: 'Soute aux Épices & Cuivre', floor: ['#7E2E16','#4E1A0B'], frame: ['#522E16','#2E180A'], wall: '#D6883A', wallSpec: '#F3BA64', grain: 'deck_planks', inlay: 'diamond', light: '#FFE8CA', sunAngle: 0.35, table: '#131A20' },
    { name: 'Passerelle Turquoise & Or', floor: ['#155258','#0B3136'], frame: ['#5D371B','#351E0D'], wall: '#DFA53B', wallSpec: '#F7CE62', grain: 'deck_planks', inlay: 'wave', light: '#E0FAFF', sunAngle: 0.70, table: '#081A20' },
    { name: 'Poupe Dorée & Velours', floor: ['#83171F','#520B10'], frame: ['#643A1C','#3B200E'], wall: '#E7B044', wallSpec: '#FBD66E', grain: 'velvet', inlay: 'rosette', light: '#FFF2D8', sunAngle: 1.05, table: '#111922' },
    { name: 'Pont de Corde & Acajou', floor: ['#682A1A','#3F170D'], frame: ['#533219','#2F1B0C'], wall: '#D39634', wallSpec: '#F0C256', grain: 'deck_planks', inlay: 'rope_border', light: '#FFEED4', sunAngle: 1.40, table: '#0F1820' },
    { name: 'Mer d’Émeraude & Teck', floor: ['#164A3E','#0B2C24'], frame: ['#633D1F','#3A2210'], wall: '#DDA43A', wallSpec: '#F6CC60', grain: 'deck_planks', inlay: 'compass', light: '#E2FFF5', sunAngle: 1.75, table: '#091A18' },
    { name: 'Quartier des Cartes & Or', floor: ['#6E4A24','#442C13'], frame: ['#492914','#291509'], wall: '#E1A83D', wallSpec: '#F8D064', grain: 'wood_diag', inlay: 'astro', light: '#FFF3D8', sunAngle: 2.10, table: '#12181E' },
    { name: 'Coque de Fer & Laiton', floor: ['#2E3A44','#1A2229'], frame: ['#54361E','#2F1D0E'], wall: '#D99E38', wallSpec: '#F5C95E', grain: 'brushed_metal', inlay: 'stripes', light: '#E6F0FA', sunAngle: 2.45, table: '#0C1218' },
    { name: 'Fanal Rouge & Chêne', floor: ['#871E1A','#54100D'], frame: ['#5B371B','#341E0E'], wall: '#E0A63C', wallSpec: '#F7CE62', grain: 'deck_planks', inlay: 'lattice', light: '#FFEBD0', sunAngle: 2.80, table: '#13161E' },
    { name: 'Crique Nocturne & Or', floor: ['#172B40','#0C1826'], frame: ['#50311A','#2D1A0C'], wall: '#E4AC42', wallSpec: '#FAD46A', grain: 'deck_planks', inlay: 'wave', light: '#E0F0FF', sunAngle: 0.45, table: '#08121C' },
    { name: 'Pont Supérieur & Cuivre', floor: ['#753A1C','#48210E'], frame: ['#472814','#271409'], wall: '#D88A3E', wallSpec: '#F4BC68', grain: 'deck_planks', inlay: 'chevron', light: '#FFF0D6', sunAngle: 0.95, table: '#101A22' },
    { name: 'Boussole Royale & Rubis', floor: ['#7D1620','#4D0B11'], frame: ['#5E381B','#361E0D'], wall: '#E6AF44', wallSpec: '#FBD66C', grain: 'velvet_wood', inlay: 'compass', light: '#FFF3DA', sunAngle: 1.50, table: '#0E1620' },
    { name: 'Vaisseau de Ligne & Laiton', floor: ['#233D4E','#13242F'], frame: ['#58351A','#331D0D'], wall: '#DFA43A', wallSpec: '#F6CC60', grain: 'deck_planks', inlay: 'rope_border', light: '#E4F3FF', sunAngle: 2.15, table: '#0A151E' },
    { name: 'Gouvernail d’Or', floor: ['#8B151A','#560A0E'], frame: ['#62391A','#391F0C'], wall: '#EAB246', wallSpec: '#FCD970', grain: 'velvet_wood', inlay: 'compass', light: '#FFF5DE', sunAngle: 2.55, table: '#16110C' },
  ],
  4: [ // Galerie Volcanique (Niv. 61–80)
    { name: 'Basalte & Braises d’Or', floor: ['#2B1E1D','#18100F'], frame: ['#402218','#22100B'], wall: '#E08834', wallSpec: '#F8BC60', grain: 'volcanic', inlay: 'magma', light: '#FFD8B0', sunAngle: 0.55, table: '#1A0906' },
    { name: 'Obsidienne & Cuivre Vif', floor: ['#221A20','#120D11'], frame: ['#4A2417','#28110A'], wall: '#E57E30', wallSpec: '#F8B458', grain: 'volcanic', inlay: 'cracks', light: '#FFD0A4', sunAngle: 0.90, table: '#160807' },
    { name: 'Magma Cramoisi & Fer', floor: ['#5A1412','#340908'], frame: ['#33201C','#1B100D'], wall: '#DF953A', wallSpec: '#F7C662', grain: 'volcanic', inlay: 'magma', light: '#FFD8B0', sunAngle: 1.25, table: '#1D0906' },
    { name: 'Cendre Ardoise & Bronze', floor: ['#2F2B2E','#1B181A'], frame: ['#4D2B1B','#2A150C'], wall: '#D68E38', wallSpec: '#F2BF5E', grain: 'stone', inlay: 'hex', light: '#FFE0BC', sunAngle: 1.60, table: '#140A08' },
    { name: 'Forge de Vulcain & Or', floor: ['#4C1A13','#2B0C08'], frame: ['#3A2319','#1E110B'], wall: '#E89E3C', wallSpec: '#FACE66', grain: 'volcanic', inlay: 'chevron', light: '#FFDAB0', sunAngle: 1.95, table: '#1A0A06' },
    { name: 'Granit Rouge & Laiton', floor: ['#521C1C','#300E0E'], frame: ['#45251A','#25120C'], wall: '#DC9036', wallSpec: '#F5C15E', grain: 'stone', inlay: 'cracks', light: '#FFD6AE', sunAngle: 2.30, table: '#180907' },
    { name: 'Porphyre Sombre & Cuivre', floor: ['#3E1924','#230C13'], frame: ['#4C2719','#29130B'], wall: '#DF8438', wallSpec: '#F6B85E', grain: 'volcanic', inlay: 'magma', light: '#FFD2A8', sunAngle: 2.65, table: '#160809' },
    { name: 'Pierre de Lave & Or Chaud', floor: ['#292220','#161110'], frame: ['#572C18','#30160B'], wall: '#E6A440', wallSpec: '#FAD268', grain: 'volcanic', inlay: 'diamond', light: '#FFE2B8', sunAngle: 0.40, table: '#1A0B07' },
    { name: 'Cratère Rubis & Bronze', floor: ['#661614','#3C0A09'], frame: ['#3B1F18','#1F0E0A'], wall: '#DB903A', wallSpec: '#F4C260', grain: 'volcanic', inlay: 'rings', light: '#FFD4A8', sunAngle: 0.80, table: '#1E0906' },
    { name: 'Fer Forgé & Braise', floor: ['#282428','#151216'], frame: ['#462519','#26120B'], wall: '#E28A32', wallSpec: '#F8BC5A', grain: 'brushed_metal', inlay: 'magma', light: '#FFD0A4', sunAngle: 1.18, table: '#150808' },
    { name: 'Rhyolite Ambrée & Or', floor: ['#592616','#34140A'], frame: ['#472818','#27140B'], wall: '#E4A03E', wallSpec: '#F9CE64', grain: 'stone', inlay: 'lattice', light: '#FFE4BA', sunAngle: 1.54, table: '#1B0C07' },
    { name: 'Grotte Soufrée & Bronze', floor: ['#3D3118','#231B0C'], frame: ['#4D2D16','#2B170A'], wall: '#DF9F3A', wallSpec: '#F7CD62', grain: 'volcanic', inlay: 'cracks', light: '#FFEAB8', sunAngle: 1.90, table: '#171007' },
    { name: 'Charbon Ardent & Or', floor: ['#241D1D','#120E0E'], frame: ['#532917','#2E150B'], wall: '#E89A3A', wallSpec: '#FAC964', grain: 'volcanic', inlay: 'magma', light: '#FFD8AC', sunAngle: 2.26, table: '#180906' },
    { name: 'Ponce Pourpre & Cuivre', floor: ['#481B22','#290D12'], frame: ['#42231A','#23110C'], wall: '#DC8436', wallSpec: '#F4B85C', grain: 'stone', inlay: 'hex', light: '#FFD4AC', sunAngle: 2.62, table: '#160809' },
    { name: 'Coulée Grenat & Or', floor: ['#6E1816','#420C0A'], frame: ['#472516','#27120A'], wall: '#E7A540', wallSpec: '#FAD268', grain: 'volcanic', inlay: 'magma', light: '#FFDCAC', sunAngle: 2.95, table: '#1E0A06' },
    { name: 'Schiste Noir & Cuivre Or', floor: ['#25272B','#131417'], frame: ['#512A17','#2D160B'], wall: '#E09138', wallSpec: '#F6C260', grain: 'stone', inlay: 'stripes', light: '#FFDFB6', sunAngle: 0.48, table: '#140A08' },
    { name: 'Enclume Rouge & Laiton', floor: ['#5E1B16','#380D0A'], frame: ['#3E2318','#21110B'], wall: '#E29C3C', wallSpec: '#F8CB64', grain: 'volcanic', inlay: 'chevron', light: '#FFDAB0', sunAngle: 1.02, table: '#1B0A07' },
    { name: 'Pyrite Dorée & Basalte', floor: ['#342B22','#1D1712'], frame: ['#543118','#301A0C'], wall: '#EAAC42', wallSpec: '#FBD66C', grain: 'volcanic', inlay: 'diamond', light: '#FFE8BC', sunAngle: 1.65, table: '#180E08' },
    { name: 'Cœur de Magma & Fer Or', floor: ['#681412','#3E0807'], frame: ['#421E14','#230E09'], wall: '#E89336', wallSpec: '#FAC25E', grain: 'volcanic', inlay: 'magma', light: '#FFD4A4', sunAngle: 2.20, table: '#1E0805' },
    { name: 'Sanctuaire de la Caldeira', floor: ['#4D1314','#2B0809'], frame: ['#562B16','#30160A'], wall: '#F0AC42', wallSpec: '#FCD76E', grain: 'volcanic', inlay: 'astro', light: '#FFE0B4', sunAngle: 2.70, table: '#1C0906' },
  ],
  5: [ // Palais Doré (Niv. 81–100)
    { name: 'Soie Impériale & Or Pur', floor: ['#8F1219','#5A090E'], frame: ['#623718','#391E0B'], wall: '#EBB344', wallSpec: '#FCD870', grain: 'marble_red', inlay: 'rosette', light: '#FFF4DA', sunAngle: 0.45, table: '#1C0D0C' },
    { name: 'Lapis-Lazuli & Or Royal', floor: ['#162E63','#0B1A3B'], frame: ['#5E3A1B','#361F0D'], wall: '#EFB748', wallSpec: '#FDDC74', grain: 'marble', inlay: 'astro', light: '#E8F0FF', sunAngle: 0.80, table: '#0C1222' },
    { name: 'Marbre Émeraude & Or', floor: ['#114D3B','#082D22'], frame: ['#633D1C','#3A220E'], wall: '#ECB446', wallSpec: '#FCD970', grain: 'marble', inlay: 'lattice', light: '#E8FFF5', sunAngle: 1.15, table: '#0B1A15' },
    { name: 'Onyx Impérial & Or Vif', floor: ['#242029','#120F16'], frame: ['#6B441E','#3E260F'], wall: '#F0BA4C', wallSpec: '#FEDE78', grain: 'marble', inlay: 'compass', light: '#FFF6E6', sunAngle: 1.50, table: '#120E16' },
    { name: 'Améthyste Royale & Or', floor: ['#4D1C5C','#2C0E36'], frame: ['#5F3B1B','#361F0D'], wall: '#EEB648', wallSpec: '#FDDB74', grain: 'marble', inlay: 'rosette', light: '#F6E8FF', sunAngle: 1.85, table: '#160B1C' },
    { name: 'Marbre Ivoire Rubis & Or', floor: ['#8B1B24','#560E15'], frame: ['#6B4120','#3F2410'], wall: '#E9B142', wallSpec: '#FBD66C', grain: 'marble_red', inlay: 'marquetry', light: '#FFF5DF', sunAngle: 2.20, table: '#1D0F0E' },
    { name: 'Jade Impérial & Or Ciselé', floor: ['#195748','#0D332A'], frame: ['#5C3719','#341E0C'], wall: '#ECB546', wallSpec: '#FCD972', grain: 'marble', inlay: 'hex', light: '#E6FFF8', sunAngle: 2.55, table: '#0B1B17' },
    { name: 'Velours Pourpre & Couronne', floor: ['#681234','#3D081E'], frame: ['#643D1C','#3B220E'], wall: '#EEB84A', wallSpec: '#FDDC74', grain: 'velvet', inlay: 'diamond', light: '#FFECF4', sunAngle: 0.35, table: '#190A12' },
    { name: 'Saphir Royal & Or Poli', floor: ['#18376E','#0C1F42'], frame: ['#68421F','#3D2510'], wall: '#F0BA4C', wallSpec: '#FDDD76', grain: 'marble', inlay: 'compass', light: '#E6F2FF', sunAngle: 0.72, table: '#0B1324' },
    { name: 'Porphyre Impérial & Or', floor: ['#6E1624','#420B14'], frame: ['#5E381B','#361F0D'], wall: '#EBB244', wallSpec: '#FCD86E', grain: 'marble_red', inlay: 'herringbone', light: '#FFF2DC', sunAngle: 1.08, table: '#1A0B0E' },
    { name: 'Malachite & Filigrane Or', floor: ['#14563A','#0A3322'], frame: ['#663F1E','#3C230F'], wall: '#EFB748', wallSpec: '#FDDC74', grain: 'marble', inlay: 'rosette', light: '#E8FFF2', sunAngle: 1.44, table: '#0B1B13' },
    { name: 'Greige Palais & Or Bruni', floor: ['#5D4635','#38291E'], frame: ['#533219','#2F1B0C'], wall: '#EAB344', wallSpec: '#FCD86E', grain: 'marble', inlay: 'lattice', light: '#FFF5E2', sunAngle: 1.80, table: '#18120D' },
    { name: 'Rubis Cathédrale & Or', floor: ['#96141C','#60090F'], frame: ['#623A1A','#39200D'], wall: '#F0BA4C', wallSpec: '#FEDE78', grain: 'velvet_wood', inlay: 'astro', light: '#FFF5DE', sunAngle: 2.16, table: '#1E0C0C' },
    { name: 'Nuit d’Or & Étoiles', floor: ['#191E3A','#0D1021'], frame: ['#6B441E','#3E260F'], wall: '#F2BD50', wallSpec: '#FEE07C', grain: 'enamel', inlay: 'astro', light: '#ECF0FF', sunAngle: 2.52, table: '#0B0E1A' },
    { name: 'Grenat de Cour & Noyer', floor: ['#7F141E','#4F0A11'], frame: ['#6E4220','#412510'], wall: '#ECB446', wallSpec: '#FCD970', grain: 'marble_red', inlay: 'chevron', light: '#FFF4DC', sunAngle: 2.88, table: '#1C0D0C' },
    { name: 'Turquoise du Trône & Or', floor: ['#13505E','#092F38'], frame: ['#643D1C','#3B210E'], wall: '#EFB84A', wallSpec: '#FDDC74', grain: 'marble', inlay: 'wave', light: '#E2FAFF', sunAngle: 0.42, table: '#091A1F' },
    { name: 'Bordeaux Sceptre & Or', floor: ['#741122','#460813'], frame: ['#5F381A','#371F0D'], wall: '#EEB648', wallSpec: '#FDDB72', grain: 'velvet_wood', inlay: 'compass', light: '#FFF3DA', sunAngle: 0.96, table: '#190B0E' },
    { name: 'Ambre Impérial & Or', floor: ['#8A4212','#562709'], frame: ['#573116','#321B0B'], wall: '#F1BC4E', wallSpec: '#FEDF7A', grain: 'marble', inlay: 'rosette', light: '#FFF2D2', sunAngle: 1.56, table: '#1C1108' },
    { name: 'Antichambre du Souverain', floor: ['#88121B','#54090F'], frame: ['#6A3E1A','#3E220D'], wall: '#F2BC4E', wallSpec: '#FEE07C', grain: 'marble_red', inlay: 'marquetry', light: '#FFF6E0', sunAngle: 2.15, table: '#1E0E0B' },
    { name: 'Salle du Trône Royale', floor: ['#991118','#5F070C'], frame: ['#6A3C19','#3D200C'], wall: '#F2BE50', wallSpec: '#FFE27E', grain: 'velvet_wood', inlay: 'compass', light: '#FFF7E2', sunAngle: 0.60, table: '#21100A' },
  ]
};

export function getLevelDecor(levelNumber) {
  const idx = Math.max(1, Math.min(100, levelNumber));
  const worldId = Math.ceil(idx / 20);
  const inWorld = (idx - 1) % 20;
  const world = WORLD_THEMES[worldId - 1];
  const recipe = WORLD_RECIPES[worldId][inWorld];
  return { levelNumber: idx, worldId, inWorld, world, ...recipe };
}

function seededRand(seed) {
  let s = (seed * 2654435761) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Génère un vrai décor de table / arrière-plan riche unique pour CHAQUE niveau (marbre, jade, bois, glace, forge, velours, océan, horlogerie...)
export function buildTabletopBackdropDataURL(decor) {
  const W = 512, H = 768;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const rnd = seededRand(decor.levelNumber * 431 + decor.worldId * 29);

  // Palette d'arrière-plan dérivée du plateau + style d'ambiance
  const style = decor.tableStyle || (
    decor.worldId === 2 ? 'clock_slate' :
    decor.worldId === 3 ? 'ocean_lagoon' :
    decor.worldId === 4 ? 'forge_ember' :
    decor.worldId === 5 ? 'royal_amethyst' : 'wood_warm'
  );

  const bgG = ctx.createRadialGradient(W * 0.5, H * 0.44, 40, W * 0.5, H * 0.5, H * 0.72);
  bgG.addColorStop(0, decor.floor[0]);
  bgG.addColorStop(0.55, decor.floor[1]);
  bgG.addColorStop(1, decor.table || '#0D0806');
  ctx.fillStyle = bgG;
  ctx.fillRect(0, 0, W, H);

  // Voile d'assombrissement élégant pour que la tablette 3D ressorte en avant-plan
  ctx.fillStyle = 'rgba(6, 4, 10, 0.34)';
  ctx.fillRect(0, 0, W, H);

  if (style === 'sapphire_marble' || style === 'emerald_jade' || style === 'ivory_palace') {
    // Veines de marbre / jade lumineuses + poussière d'or
    for (let v = 0; v < 26; v++) {
      let x = rnd() * W, y = 0;
      ctx.strokeStyle = v % 3 === 0 ? 'rgba(255,226,142,0.22)' : 'rgba(255,255,255,0.10)';
      ctx.lineWidth = 1.2 + rnd() * 2.8;
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let s = 0; s < 18; s++) { x += (rnd() - 0.46) * 48; y += H / 17; ctx.lineTo(x, y); }
      ctx.stroke();
    }
  } else if (style === 'polar_ice') {
    // Cristaux géométriques glacés + aurores polaires douces
    const aur = ctx.createLinearGradient(0, 0, W, H * 0.55);
    aur.addColorStop(0, 'rgba(90,220,255,0.22)');
    aur.addColorStop(0.5, 'rgba(180,245,255,0.08)');
    aur.addColorStop(1, 'rgba(30,120,200,0.18)');
    ctx.fillStyle = aur; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(200,245,255,0.14)'; ctx.lineWidth = 1.6;
    for (let i = 0; i < 22; i++) {
      const cx = rnd() * W, cy = rnd() * H, r = 24 + rnd() * 68;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.stroke();
    }
  } else if (style === 'forge_ember') {
    // Pierres de basalte + fissures de lave rougeoyante
    for (let f = 0; f < 16; f++) {
      let x = rnd() * W, y = rnd() * H;
      ctx.strokeStyle = 'rgba(255,112,38,0.34)'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let s = 0; s < 8; s++) { x += (rnd() - 0.5) * 90; y += (rnd() - 0.5) * 90; ctx.lineTo(x, y); }
      ctx.stroke();
    }
    for (let e = 0; e < 60; e++) {
      ctx.fillStyle = 'rgba(255,178,72,0.38)';
      ctx.beginPath(); ctx.arc(rnd() * W, rnd() * H, 1 + rnd() * 2.5, 0, Math.PI * 2); ctx.fill();
    }
  } else if (style === 'ocean_lagoon') {
    // Ondulations d'eau turquoise + planches pont de navire
    ctx.strokeStyle = 'rgba(130,245,255,0.16)'; ctx.lineWidth = 2.0;
    for (let y = 24; y < H; y += 42) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 16) {
        const py = y + Math.sin(x * 0.025 + y * 0.04) * 9;
        if (x === 0) ctx.moveTo(x, py); else ctx.lineTo(x, py);
      }
      ctx.stroke();
    }
  } else if (style === 'clock_slate') {
    // Grands rouages d'horlogerie gravés en filigrane doré
    ctx.strokeStyle = 'rgba(255,214,112,0.16)'; ctx.lineWidth = 2.2;
    for (const [gx, gy, gr] of [[95, 130, 82], [430, 180, 96], [85, 640, 104], [435, 620, 78]]) {
      ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(gx, gy, gr * 0.62, 0, Math.PI * 2); ctx.stroke();
      for (let t = 0; t < 16; t++) {
        const a = (t / 16) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(gx + Math.cos(a) * gr * 0.92, gy + Math.sin(a) * gr * 0.92);
        ctx.lineTo(gx + Math.cos(a) * gr * 1.12, gy + Math.sin(a) * gr * 1.12);
        ctx.stroke();
      }
    }
  } else if (style === 'royal_amethyst' || style === 'desert_terracotta') {
    // Motifs damassés / mosaïque royale dorée
    ctx.strokeStyle = 'rgba(255,215,135,0.14)'; ctx.lineWidth = 1.6;
    const step = 64;
    for (let y = 0; y <= H; y += step) {
      for (let x = 0; x <= W; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, y - 24); ctx.lineTo(x + 24, y); ctx.lineTo(x, y + 24); ctx.lineTo(x - 24, y);
        ctx.closePath(); ctx.stroke();
      }
    }
  } else {
    // Planches de bois d'atelier chaleureuses
    for (let i = 0; i < 160; i++) {
      const px = rnd() * W;
      ctx.strokeStyle = rnd() > 0.5 ? 'rgba(255,210,145,0.08)' : 'rgba(12,4,2,0.18)';
      ctx.lineWidth = 1.2 + rnd() * 3.0;
      ctx.beginPath(); ctx.moveTo(px, 0);
      for (let y = 0; y <= H; y += 36) ctx.lineTo(px + Math.sin(y * 0.01 + i) * 4, y);
      ctx.stroke();
    }
  }

  // Halo lumineux subtil en haut + vignette bords
  const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, W * 0.25, W * 0.5, H * 0.5, H * 0.68);
  vig.addColorStop(0, 'rgba(255,245,220,0.08)');
  vig.addColorStop(1, 'rgba(4,2,6,0.52)');
  ctx.fillStyle = vig; ctx.fillRect(0, 0, W, H);
  return c.toDataURL('image/jpeg', 0.84);
}

// Sol haute définition SANS COUTURE (1 seule feuille continue 768×1024 — zéro ligne de répétition !)
export function buildFloorPBR(decor) {
  const W = 768, H = 1024;
  const cMap = document.createElement('canvas'); cMap.width = W; cMap.height = H;
  const ctx = cMap.getContext('2d');
  const cBump = document.createElement('canvas'); cBump.width = W; cBump.height = H;
  const bCtx = cBump.getContext('2d');
  const rnd = seededRand(decor.levelNumber * 97 + decor.worldId * 13);

  // Dégradé lumineux central chaleureux (comme éclairé par une lampe d'atelier au-dessus !)
  const rg = ctx.createRadialGradient(W * 0.48, H * 0.44, 60, W * 0.5, H * 0.5, H * 0.68);
  rg.addColorStop(0, decor.floor[0]);
  rg.addColorStop(0.72, decor.floor[1]);
  rg.addColorStop(1, '#1A0505');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, W, H);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, W, H);

  // 1) Texture matière continue sur toute la planche
  if (decor.grain === 'velvet_wood' || decor.grain === 'wood_v' || decor.grain === 'wood_h' || decor.grain === 'wood_diag') {
    const horiz = decor.grain === 'wood_h';
    for (let i = 0; i < 280; i++) {
      const pos = rnd() * (horiz ? H : W);
      const w = 1 + rnd() * 3.8;
      const alpha = 0.045 + rnd() * 0.11;
      const bright = rnd() > 0.48;
      ctx.strokeStyle = bright ? `rgba(255,215,165,${alpha})` : `rgba(18,3,3,${alpha * 1.45})`;
      ctx.lineWidth = w;
      bCtx.strokeStyle = bright ? `rgba(205,205,205,${alpha * 1.8})` : `rgba(55,55,55,${alpha * 1.8})`;
      bCtx.lineWidth = w;
      ctx.beginPath(); bCtx.beginPath();
      if (horiz) {
        ctx.moveTo(0, pos); bCtx.moveTo(0, pos);
        for (let x = 0; x <= W; x += 32) {
          const dy = Math.sin(x * 0.011 + i * 0.65) * (3 + rnd() * 5);
          ctx.lineTo(x, pos + dy); bCtx.lineTo(x, pos + dy);
        }
      } else {
        ctx.moveTo(pos, 0); bCtx.moveTo(pos, 0);
        for (let y = 0; y <= H; y += 32) {
          const dx = Math.sin(y * 0.011 + i * 0.65) * (3 + rnd() * 5);
          ctx.lineTo(pos + dx, y); bCtx.lineTo(pos + dx, y);
        }
      }
      ctx.stroke(); bCtx.stroke();
    }
    if (decor.grain === 'velvet_wood') {
      for (let i = 0; i < 2400; i++) {
        ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,220,190,0.032)' : 'rgba(10,0,0,0.05)';
        ctx.fillRect(rnd() * W, rnd() * H, 2, 2);
      }
    }
  } else if (decor.grain === 'deck_planks') {
    const planks = 9;
    const pw = W / planks;
    for (let i = 0; i < planks; i++) {
      const shade = (rnd() - 0.5) * 18;
      ctx.fillStyle = shade > 0 ? `rgba(255,220,180,${shade / 255})` : `rgba(0,0,0,${-shade / 255})`;
      ctx.fillRect(i * pw, 0, pw, H);
      ctx.fillStyle = 'rgba(8,4,2,0.52)';
      ctx.fillRect(i * pw, 0, 2.5, H);
      bCtx.fillStyle = '#202020';
      bCtx.fillRect(i * pw, 0, 3, H);
      for (let y = 64; y < H; y += 160) {
        ctx.fillStyle = 'rgba(228,185,95,0.5)';
        ctx.beginPath(); ctx.arc(i * pw + 10, y, 2.4, 0, Math.PI * 2); ctx.arc((i + 1) * pw - 10, y, 2.4, 0, Math.PI * 2); ctx.fill();
      }
    }
  } else if (decor.grain === 'volcanic' || decor.grain === 'stone') {
    for (let i = 0; i < 900; i++) {
      const x = rnd() * W, y = rnd() * H, r = 2 + rnd() * 16;
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,190,140,0.045)' : 'rgba(0,0,0,0.14)';
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      bCtx.fillStyle = rnd() > 0.5 ? '#a5a5a5' : '#4a4a4a';
      bCtx.beginPath(); bCtx.arc(x, y, r * 0.7, 0, Math.PI * 2); bCtx.fill();
    }
    if (decor.grain === 'volcanic') {
      for (let c = 0; c < 14; c++) {
        let x = rnd() * W, y = rnd() * H;
        ctx.strokeStyle = 'rgba(255,105,30,0.36)';
        ctx.lineWidth = 2.4;
        bCtx.strokeStyle = '#181818'; bCtx.lineWidth = 3;
        ctx.beginPath(); bCtx.beginPath(); ctx.moveTo(x, y); bCtx.moveTo(x, y);
        for (let s = 0; s < 10; s++) {
          x += (rnd() - 0.5) * 110; y += (rnd() - 0.5) * 110;
          ctx.lineTo(x, y); bCtx.lineTo(x, y);
        }
        ctx.stroke(); bCtx.stroke();
      }
    }
  } else if (decor.grain === 'marble' || decor.grain === 'marble_red') {
    for (let v = 0; v < 30; v++) {
      let x = rnd() * W, y = 0;
      ctx.strokeStyle = v % 3 === 0 ? 'rgba(255,218,120,0.22)' : 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1 + rnd() * 2.4;
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let step = 0; step < 20; step++) {
        x += (rnd() - 0.45) * 56; y += H / 19;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  } else {
    for (let i = 0; i < 240; i++) {
      const y = (i / 240) * H;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,235,190,0.032)' : 'rgba(0,0,0,0.042)';
      ctx.fillRect(0, y, W, 2);
    }
  }

  // 2) Marqueterie / gravure dorée subtile et centrée sur le plateau (sans couture !)
  ctx.save();
  ctx.strokeStyle = 'rgba(245,198,96,0.14)';
  ctx.lineWidth = 1.8;
  const cx = W / 2, cy = H / 2;
  if (decor.inlay === 'gears' || decor.inlay === 'clock_ticks' || decor.inlay === 'astro') {
    for (const r of [115, 220, 310]) {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    }
    for (let a = 0; a < 36; a++) {
      const ang = (a / 36) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * 206, cy + Math.sin(ang) * 206);
      ctx.lineTo(cx + Math.cos(ang) * 234, cy + Math.sin(ang) * 234);
      ctx.stroke();
    }
  } else if (decor.inlay === 'compass' || decor.inlay === 'rosette') {
    ctx.beginPath(); ctx.arc(cx, cy, 210, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 224, 0, Math.PI * 2); ctx.stroke();
    for (let a = 0; a < 12; a++) {
      const ang = (a / 12) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * 240, cy + Math.sin(ang) * 240); ctx.stroke();
    }
  } else if (decor.inlay === 'diamond' || decor.inlay === 'lattice' || decor.inlay === 'hex') {
    const step = 96;
    for (let y = 48; y < H; y += step) {
      for (let x = 48; x < W; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, y - 26); ctx.lineTo(x + 26, y); ctx.lineTo(x, y + 26); ctx.lineTo(x - 26, y); ctx.closePath();
        ctx.stroke();
      }
    }
  } else if (decor.inlay === 'chevron' || decor.inlay === 'herringbone') {
    for (let y = 40; y < H; y += 72) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 72) {
        ctx.moveTo(x, y); ctx.lineTo(x + 36, y + 32); ctx.lineTo(x + 72, y);
      }
      ctx.stroke();
    }
  } else if (decor.inlay === 'wave') {
    for (let y = 48; y < H; y += 78) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 16) ctx.lineTo(x, y + Math.sin(x * 0.035) * 11);
      ctx.stroke();
    }
  } else {
    ctx.strokeRect(28, 28, W - 56, H - 56);
    ctx.strokeRect(42, 42, W - 84, H - 84);
  }

  // Ombre douce périmétrique intérieure (encastrement naturel dans le cadre bois)
  const edgeGrad = ctx.createRadialGradient(cx, cy, W * 0.34, cx, cy, H * 0.65);
  edgeGrad.addColorStop(0, 'rgba(0,0,0,0)');
  edgeGrad.addColorStop(1, 'rgba(10,2,2,0.34)');
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  const map = new THREE.CanvasTexture(cMap);
  map.wrapS = map.wrapT = THREE.ClampToEdgeWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(cBump);
  bumpMap.wrapS = bumpMap.wrapT = THREE.ClampToEdgeWrapping;

  return { map, bumpMap };
}

// Texture bois noyer sculpté 100 % SANS COUTURE (périodique — zéro ligne de raccord sur le cadre arrondi !)
export function buildFrameWoodTexture(decor) {
  const S = 512;
  const c = document.createElement('canvas'); c.width = S; c.height = S;
  const ctx = c.getContext('2d');
  const rnd = seededRand(decor.levelNumber * 313 + 7);

  // Fond uniforme chaleureux (la vraie lumière 3D PBR donne le relief, jamais de dégradé qui bande au raccord !)
  ctx.fillStyle = decor.frame[0];
  ctx.fillRect(0, 0, S, S);

  // Nuances organiques périodiques (sinus harmoniques parfaits sur 2*PI -> raccord X et Y invisible !)
  for (let i = 0; i < 64; i++) {
    const x = (i / 64) * S;
    const wave = Math.sin((i / 64) * Math.PI * 2) * 0.5 + Math.sin((i / 64) * Math.PI * 6 + 1.3) * 0.5;
    ctx.fillStyle = wave > 0 ? `rgba(255,205,135,${0.03 + wave * 0.04})` : `rgba(14,5,1,${0.06 - wave * 0.09})`;
    ctx.fillRect(x, 0, S / 64 + 1, S);
  }

  // Veines de noyer verni périodiques en Y (raccord parfait haut/bas et gauche/droite)
  for (let i = 0; i < 240; i++) {
    const x0 = rnd() * S;
    const freq = 1 + Math.floor(rnd() * 3); // fréquence entière = raccord parfait en Y !
    const amp = 3 + rnd() * 6;
    const phase = rnd() * Math.PI * 2;
    const bright = rnd() > 0.52;
    ctx.strokeStyle = bright ? 'rgba(255,208,142,0.13)' : 'rgba(18,6,2,0.28)';
    ctx.lineWidth = 0.9 + rnd() * 2.4;
    for (const offX of [-S, 0, S]) {
      ctx.beginPath();
      for (let y = 0; y <= S; y += 16) {
        const t = (y / S) * Math.PI * 2;
        const px = x0 + offX + Math.sin(t * freq + phase) * amp;
        if (y === 0) ctx.moveTo(px, y); else ctx.lineTo(px, y);
      }
      ctx.stroke();
    }
  }

  // Micro-pores de bois fin
  for (let i = 0; i < 1200; i++) {
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,220,165,0.05)' : 'rgba(10,3,1,0.12)';
    ctx.fillRect(rnd() * S, rnd() * S, 1.5, 4 + rnd() * 8);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Texture or 18K brossé 100 % SANS COUTURE (zéro rayure/bande répétée sur les rebords arrondis !)
export function buildGoldMetalTexture(decor) {
  const S = 256;
  const c = document.createElement('canvas'); c.width = S; c.height = S;
  const ctx = c.getContext('2d');
  const rnd = seededRand(decor.levelNumber * 179 + 19);

  // Base or satiné homogène (l'éclairage directionnel + HDRI studio créent le vrai éclat 3D)
  ctx.fillStyle = '#F2D280';
  ctx.fillRect(0, 0, S, S);

  // Brossage métallique horizontal ultra-fin et parfaitement périodique
  for (let y = 0; y < S; y++) {
    const v = Math.sin((y / S) * Math.PI * 16) * 0.5 + (rnd() - 0.5);
    ctx.fillStyle = v > 0 ? `rgba(255,250,224,${0.04 + Math.abs(v) * 0.06})` : `rgba(115,72,14,${0.04 + Math.abs(v) * 0.07})`;
    ctx.fillRect(0, y, S, 1);
  }
  for (let i = 0; i < 320; i++) {
    const x = rnd() * S, y = rnd() * S, len = 18 + rnd() * 64;
    ctx.fillStyle = rnd() > 0.5 ? 'rgba(255,248,215,0.09)' : 'rgba(92,54,8,0.08)';
    ctx.fillRect(x, y, len, 1);
    if (x + len > S) ctx.fillRect(0, y, x + len - S, 1);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Texture des blocs coulissants dorés avec flèches sculptées ▲▼ ou ◀◆▶ (fidèle à ref_5 !)
export function buildSliderTopTexture(axis) {
  const W = 256, H = 128;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#9B651A');
  g.addColorStop(0.5, '#C98F2E');
  g.addColorStop(1, '#75460C');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#FFE496';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, W - 16, H - 16);

  ctx.fillStyle = '#FFF0B8';
  ctx.shadowColor = '#3A1A04';
  ctx.shadowBlur = 4;
  if (axis === 'h') {
    // ◀ ◆ ▶
    ctx.beginPath(); ctx.moveTo(42, 64); ctx.lineTo(84, 38); ctx.lineTo(84, 90); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(128, 38); ctx.lineTo(154, 64); ctx.lineTo(128, 90); ctx.lineTo(102, 64); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(214, 64); ctx.lineTo(172, 38); ctx.lineTo(172, 90); ctx.closePath(); ctx.fill();
  } else {
    // ▲ ▼ (orienté pour axe vertical)
    ctx.beginPath(); ctx.moveTo(128, 22); ctx.lineTo(176, 56); ctx.lineTo(80, 56); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(128, 106); ctx.lineTo(176, 72); ctx.lineTo(80, 72); ctx.closePath(); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Texture plateforme tournante en laiton gravé avec flèches courbes (fidèle à ref_4 Niveau 60 !)
export function buildTurntableTexture(speedSign = 1) {
  const S = 256;
  const c = document.createElement('canvas'); c.width = S; c.height = S;
  const ctx = c.getContext('2d');
  const cx = 128, cy = 128;
  const rg = ctx.createRadialGradient(cx, cy, 10, cx, cy, 126);
  rg.addColorStop(0, '#E8BA54');
  rg.addColorStop(0.32, '#B67B24');
  rg.addColorStop(0.84, '#7E4F12');
  rg.addColorStop(1, '#4C2B07');
  ctx.fillStyle = rg;
  ctx.beginPath(); ctx.arc(cx, cy, 126, 0, Math.PI * 2); ctx.fill();

  // Cercle gravé & rivets
  ctx.strokeStyle = '#FFE38E';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(cx, cy, 114, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(255,230,150,0.5)';
  ctx.beginPath(); ctx.arc(cx, cy, 86, 0, Math.PI * 2); ctx.stroke();

  // 2 flèches courbes lumineuses indiquant clairement le sens de rotation
  ctx.strokeStyle = '#FFF2C0';
  ctx.fillStyle = '#FFF2C0';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  for (let i = 0; i < 2; i++) {
    const a0 = i * Math.PI + 0.35;
    const a1 = a0 + 1.45;
    ctx.beginPath();
    ctx.arc(cx, cy, 66, a0, a1);
    ctx.stroke();
    const tipAng = speedSign >= 0 ? a1 : a0;
    const dir = speedSign >= 0 ? 1 : -1;
    const tx = cx + Math.cos(tipAng) * 66;
    const ty = cy + Math.sin(tipAng) * 66;
    const tan = tipAng + dir * Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(tx + Math.cos(tan) * 18, ty + Math.sin(tan) * 18);
    ctx.lineTo(tx + Math.cos(tipAng) * 13 - Math.cos(tan) * 6, ty + Math.sin(tipAng) * 13 - Math.sin(tan) * 6);
    ctx.lineTo(tx - Math.cos(tipAng) * 13 - Math.cos(tan) * 6, ty - Math.sin(tipAng) * 13 - Math.sin(tan) * 6);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Texture médaillon de point de contrôle : bouclier émeraude (ref_4) OU couronne de laurier or (ref_5)
export function buildCheckpointTexture(style = 'shield') {
  const S = 256;
  const c = document.createElement('canvas'); c.width = S; c.height = S;
  const ctx = c.getContext('2d');
  const cx = 128, cy = 128;
  const isLaurel = style === 'laurel';

  const rg = ctx.createRadialGradient(cx, cy, 12, cx, cy, 120);
  if (isLaurel) {
    rg.addColorStop(0, '#FFF4B0');
    rg.addColorStop(0.55, '#DF9F28');
    rg.addColorStop(1, '#78490A');
  } else {
    rg.addColorStop(0, '#8BFFB6');
    rg.addColorStop(0.55, '#1CA852');
    rg.addColorStop(1, '#0B4D24');
  }
  ctx.fillStyle = rg;
  ctx.beginPath(); ctx.arc(cx, cy, 118, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#FFE89B';
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(cx, cy, 112, 0, Math.PI * 2); ctx.stroke();

  if (isLaurel) {
    // Couronne de laurier dorée droite (rotation -90° compensant l'UV du capot CylinderGeometry)
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-Math.PI / 2); ctx.translate(-cx, -cy);
    ctx.strokeStyle = '#FFFCE2';
    ctx.fillStyle = '#FFFCE2';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(cx, cy + 4, 62, 0.55, Math.PI - 0.55, true); ctx.stroke();
    for (let side of [-1, 1]) {
      for (let i = 0; i < 6; i++) {
        const t = i / 5;
        const ang = Math.PI * 0.72 - t * 1.65;
        const x = cx + side * Math.cos(ang - Math.PI / 2) * 62;
        const y = cy + 6 + Math.sin(ang - Math.PI / 2) * 62;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(side * (0.4 + t * 0.8));
        ctx.beginPath(); ctx.ellipse(0, 0, 15, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  } else {
    // Bouclier émeraude droit + coche lumineuse (compense UV du CylinderGeometry)
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-Math.PI / 2); ctx.translate(-cx, -cy);
    ctx.fillStyle = '#E8FFF0';
    ctx.strokeStyle = '#0D5226';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx, 48);
    ctx.lineTo(188, 76);
    ctx.quadraticCurveTo(186, 162, cx, 206);
    ctx.quadraticCurveTo(70, 162, 68, 76);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#17A34A';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(96, 128); ctx.lineTo(120, 152); ctx.lineTo(164, 102); ctx.stroke();
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Texture porte dorée de sortie avec lauriers et lumière royale (fidèle à ref_1 & ref_5 !)
export function buildExitPortalTexture(isFinal = false) {
  const S = 256;
  const c = document.createElement('canvas'); c.width = S; c.height = S;
  const ctx = c.getContext('2d');
  const cx = 128, cy = 128;

  // Halo lumineux doré chaud qui se répand sur le velours rouge
  const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 124);
  g.addColorStop(0, 'rgba(255,252,205,1)');
  g.addColorStop(0.38, 'rgba(255,204,70,0.92)');
  g.addColorStop(0.72, 'rgba(230,145,25,0.45)');
  g.addColorStop(1, 'rgba(220,120,10,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);

  // Arche porte dorée gravée
  ctx.fillStyle = '#6E3C0C';
  ctx.strokeStyle = '#FFF1B2';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(cx, 118, 64, Math.PI, 0);
  ctx.lineTo(192, 198);
  ctx.lineTo(64, 198);
  ctx.closePath();
  ctx.fill(); ctx.stroke();

  // Lumière dorée qui jaillit de l'ouverture des doubles portes
  const dg = ctx.createLinearGradient(cx, 72, cx, 200);
  dg.addColorStop(0, '#C9831D');
  dg.addColorStop(0.5, '#FFE078');
  dg.addColorStop(1, '#FFFFFF');
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.arc(cx, 122, 50, Math.PI, 0);
  ctx.lineTo(178, 194);
  ctx.lineTo(78, 194);
  ctx.closePath();
  ctx.fill();

  // Séparation double battant + feuilles de laurier
  ctx.strokeStyle = '#995912';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx, 76); ctx.lineTo(cx, 194); ctx.stroke();

  if (isFinal) {
    // Étoile d'or au sommet pour le Niveau 100 !
    ctx.fillStyle = '#FFFBE0';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 18 : 8;
      const a = -Math.PI / 2 + i * Math.PI / 5;
      ctx.lineTo(cx + Math.cos(a) * r, 48 + Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Texture bille acier chromé miroir ultra-propre (reflets argent cristallins + subtiles micro-facettes pour sentir la rotation)
export function buildChromeBallTexture() {
  const S = 512;
  const c = document.createElement('canvas'); c.width = S; c.height = S;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, S);
  g.addColorStop(0, '#FFFFFF');
  g.addColorStop(0.32, '#EEF3F9');
  g.addColorStop(0.55, '#DCE4EE');
  g.addColorStop(0.82, '#C7D2DF');
  g.addColorStop(1, '#E8EFF7');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);

  // Micro-brossage circulaire ultra-fin permettant de voir la bille rouler sans salir le miroir chrome
  const rnd = seededRand(4242);
  for (let i = 0; i < 120; i++) {
    ctx.strokeStyle = rnd() > 0.5 ? 'rgba(255,255,255,0.20)' : 'rgba(130,148,172,0.10)';
    ctx.lineWidth = 1;
    const x = rnd() * S, y = rnd() * S;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 14 + rnd() * 22, y); ctx.stroke();
  }
  // 2 fins reflets latéraux satinés qui rendent le roulement 3D immédiatement perceptible
  ctx.strokeStyle = 'rgba(150,168,192,0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, S * 0.36); ctx.lineTo(S, S * 0.36); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, S * 0.64); ctx.lineTo(S, S * 0.64); ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Environnement HDRI studio 4K (contraste or 18K chaud + softboxes blanches/argent pour une bille acier chromé étincelante !)
export function buildStudioEnvMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x2B2219);

  const panels = [
    // Grande softbox blanche cristalline en haut à gauche -> reflet miroir éclatant sur la bille acier (façon ref_1 & ref_2)
    { pos: [-5.5, 13.5, 5.5], size: [8.5, 8.5], color: 0xffffff },
    // Seconde softbox argent-champagne en haut à droite
    { pos: [7.5, 12.5, -4.5], size: [7.0, 6.5], color: 0xfff2d6 },
    // Dôme zénithal or lumineux (illumine les chanfreins 18K)
    { pos: [0, 16, 0], size: [12, 12], color: 0xf7d88b },
    // Contraste sombre sous l'horizon (donne le vrai contraste miroir chromé à la bille acier !)
    { pos: [0, -8, 0], size: [22, 22], color: 0x161214 },
    // Rebonds latéraux chauds + frais
    { pos: [-12, 5, -4], size: [9, 7], color: 0xdde8f8 },
    { pos: [12, 4.5, 5], size: [9, 7], color: 0xf2c566 },
    { pos: [0, -3, 11], size: [12, 6], color: 0x8e221a },
  ];
  for (const p of panels) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(p.size[0], p.size[1]),
      new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
    );
    m.position.set(...p.pos);
    m.lookAt(0, 0, 0);
    envScene.add(m);
  }
  const rt = pmrem.fromScene(envScene, 0.02);
  pmrem.dispose();
  return rt.texture;
}

// Environnement HDRI dôme photographique 4K dédié à la bille acier chromé (reflet liquide argent façon ref_1 & ref_2 !)
export function buildChromeBallEnvMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();

  const W = 512, H = 256;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d');

  // Dégradé studio sphérique continu : zénith blanc-argent lumineux -> horizon acier -> sol chaud foncé
  const vg = ctx.createLinearGradient(0, 0, 0, H);
  vg.addColorStop(0.00, '#FFFFFF');
  vg.addColorStop(0.24, '#F0F5FB');
  vg.addColorStop(0.42, '#C8D4E2');
  vg.addColorStop(0.50, '#5A6678');
  vg.addColorStop(0.58, '#2C323C');
  vg.addColorStop(0.76, '#46352A');
  vg.addColorStop(1.00, '#1B1412');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  // Softbox principale ronde douce (reflet spéculaire rond éclatant sur le haut-gauche de la bille)
  const drawSoftSpot = (x, y, rx, ry, colA, colB) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    const rg = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
    rg.addColorStop(0, colA);
    rg.addColorStop(0.6, colB);
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg;
    ctx.beginPath(); ctx.arc(0, 0, rx, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  };
  drawSoftSpot(W * 0.28, H * 0.24, 96, 54, 'rgba(255,255,255,1)', 'rgba(245,250,255,0.75)');
  drawSoftSpot(W * 0.74, H * 0.28, 72, 42, 'rgba(255,244,218,0.92)', 'rgba(255,232,188,0.45)');
  // Fin rebond doré chaud de la table d'atelier sur le bas de la bille
  drawSoftSpot(W * 0.50, H * 0.78, 180, 44, 'rgba(230,170,76,0.48)', 'rgba(180,100,32,0.18)');

  const domeTex = new THREE.CanvasTexture(c);
  domeTex.colorSpace = THREE.SRGBColorSpace;
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(20, 32, 24),
    new THREE.MeshBasicMaterial({ map: domeTex, side: THREE.BackSide })
  );
  envScene.add(dome);

  const rt = pmrem.fromScene(envScene, 0.018);
  domeTex.dispose();
  dome.geometry.dispose();
  dome.material.dispose();
  pmrem.dispose();
  return rt.texture;
}
