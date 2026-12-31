// Données générées des 100 sites de fouille uniques (10 chapitres × 10 sites) — L'Archéologue des Brumes
// NE PAS MODIFIER À LA MAIN — régénérer via : node tools/generate_100_levels.mjs

export const LEVELS_100 = Object.freeze([
  {
    "id": 1,
    "chapterId": 1,
    "name": "Parvis des Fougères",
    "rows": 3,
    "cols": 3,
    "archPattern": "open",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.5,
    "timeLimitSec": 38,
    "maxTries": 4,
    "obstacles": [],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "quetzal_jade",
        "isGolden": false
      }
    ],
    "relicIds": [
      "sun_medallion",
      "scarab_emerald",
      "quetzal_jade"
    ]
  },
  {
    "id": 2,
    "chapterId": 1,
    "name": "Autel du Soleil Levé",
    "rows": 3,
    "cols": 3,
    "archPattern": "twin_wings",
    "missionType": "crust_break",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.2,
    "timeLimitSec": 39,
    "maxTries": 4,
    "obstacles": [],
    "crusts": [
      {
        "r": 0,
        "c": 0
      }
    ],
    "relicPositions": [
      {
        "r": 2,
        "c": 0,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "serpent_ring",
        "isGolden": false
      }
    ],
    "relicIds": [
      "scarab_emerald",
      "quetzal_jade",
      "serpent_ring"
    ]
  },
  {
    "id": 3,
    "chapterId": 1,
    "name": "Escalier des Colibris",
    "rows": 3,
    "cols": 4,
    "archPattern": "corners",
    "missionType": "golden_relic",
    "goldenRelicIndex": 0,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.5,
    "timeLimitSec": 46,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      }
    ],
    "crusts": [
      {
        "r": 1,
        "c": 3
      },
      {
        "r": 1,
        "c": 2
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 3,
        "relicId": "quetzal_jade",
        "isGolden": true
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "scarab_emerald",
        "isGolden": false
      }
    ],
    "relicIds": [
      "quetzal_jade",
      "serpent_ring",
      "sun_medallion",
      "scarab_emerald"
    ]
  },
  {
    "id": 4,
    "chapterId": 1,
    "name": "Bassin de Jade",
    "rows": 3,
    "cols": 4,
    "archPattern": "courtyard",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5,
    "timeLimitSec": 38,
    "maxTries": 4,
    "obstacles": [],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 2,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "quetzal_jade",
        "isGolden": false
      }
    ],
    "relicIds": [
      "serpent_ring",
      "sun_medallion",
      "scarab_emerald",
      "quetzal_jade"
    ]
  },
  {
    "id": 5,
    "chapterId": 1,
    "name": "Terrasse de la Cascade",
    "rows": 3,
    "cols": 4,
    "archPattern": "open",
    "missionType": "sanctuary",
    "goldenRelicIndex": -1,
    "isBreather": true,
    "isChapterFinale": false,
    "observeSeconds": 6,
    "timeLimitSec": 53,
    "maxTries": 5,
    "obstacles": [],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "serpent_ring",
        "isGolden": false
      }
    ],
    "relicIds": [
      "sun_medallion",
      "scarab_emerald",
      "quetzal_jade",
      "serpent_ring"
    ]
  },
  {
    "id": 6,
    "chapterId": 1,
    "name": "Arche des Anciens",
    "rows": 4,
    "cols": 4,
    "archPattern": "split_channel",
    "missionType": "crust_break",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.5,
    "timeLimitSec": 47,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "crusts": [
      {
        "r": 2,
        "c": 0
      },
      {
        "r": 1,
        "c": 2
      },
      {
        "r": 3,
        "c": 0
      }
    ],
    "relicPositions": [
      {
        "r": 1,
        "c": 1,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "sun_medallion",
        "isGolden": false
      }
    ],
    "relicIds": [
      "scarab_emerald",
      "quetzal_jade",
      "serpent_ring",
      "sun_medallion"
    ]
  },
  {
    "id": 7,
    "chapterId": 1,
    "name": "Sanctuaire Moussé",
    "rows": 3,
    "cols": 4,
    "archPattern": "diagonal_ridge",
    "missionType": "golden_relic",
    "goldenRelicIndex": 2,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.5,
    "timeLimitSec": 43,
    "maxTries": 4,
    "obstacles": [],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 1,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "sun_medallion",
        "isGolden": true
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "scarab_emerald",
        "isGolden": false
      }
    ],
    "relicIds": [
      "quetzal_jade",
      "serpent_ring",
      "sun_medallion",
      "scarab_emerald"
    ]
  },
  {
    "id": 8,
    "chapterId": 1,
    "name": "Crypte du Scarabée",
    "rows": 4,
    "cols": 4,
    "archPattern": "center_pillar",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5,
    "timeLimitSec": 42,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 2,
        "c": 2
      }
    ],
    "crusts": [
      {
        "r": 0,
        "c": 3
      },
      {
        "r": 2,
        "c": 3
      },
      {
        "r": 1,
        "c": 0
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 2,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "quetzal_jade",
        "isGolden": false
      }
    ],
    "relicIds": [
      "serpent_ring",
      "sun_medallion",
      "scarab_emerald",
      "quetzal_jade"
    ]
  },
  {
    "id": 9,
    "chapterId": 1,
    "name": "Galerie des Lianes",
    "rows": 3,
    "cols": 4,
    "archPattern": "checker_posts",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.5,
    "timeLimitSec": 43,
    "maxTries": 4,
    "obstacles": [],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 1,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "serpent_ring",
        "isGolden": false
      }
    ],
    "relicIds": [
      "sun_medallion",
      "scarab_emerald",
      "quetzal_jade",
      "serpent_ring"
    ]
  },
  {
    "id": 10,
    "chapterId": 1,
    "name": "Cœur du Temple Brumeux",
    "rows": 4,
    "cols": 4,
    "archPattern": "twin_wings",
    "missionType": "sanctuary",
    "goldenRelicIndex": 3,
    "isBreather": false,
    "isChapterFinale": true,
    "observeSeconds": 5.7,
    "timeLimitSec": 62,
    "maxTries": 4,
    "obstacles": [],
    "crusts": [
      {
        "r": 3,
        "c": 2
      },
      {
        "r": 2,
        "c": 1
      },
      {
        "r": 2,
        "c": 3
      },
      {
        "r": 3,
        "c": 1
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 2,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 3,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "sun_medallion",
        "isGolden": true
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "scarab_emerald",
        "isGolden": false
      }
    ],
    "relicIds": [
      "scarab_emerald",
      "quetzal_jade",
      "serpent_ring",
      "sun_medallion",
      "scarab_emerald"
    ]
  },
  {
    "id": 11,
    "chapterId": 2,
    "name": "Seuil du Canyon Rouge",
    "rows": 4,
    "cols": 4,
    "archPattern": "split_channel",
    "missionType": "golden_relic",
    "goldenRelicIndex": 3,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.2,
    "timeLimitSec": 43,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "eagle_crest",
        "isGolden": true
      }
    ],
    "relicIds": [
      "terracotta_urn",
      "stone_compass",
      "sand_sphinx",
      "eagle_crest"
    ]
  },
  {
    "id": 12,
    "chapterId": 2,
    "name": "Passage des Bannières",
    "rows": 4,
    "cols": 5,
    "archPattern": "diagonal_ridge",
    "missionType": "crust_break",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.5,
    "timeLimitSec": 50,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 1,
        "c": 3
      },
      {
        "r": 2,
        "c": 1
      }
    ],
    "crusts": [
      {
        "r": 0,
        "c": 1
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "stone_compass",
        "isGolden": false
      }
    ],
    "relicIds": [
      "stone_compass",
      "sand_sphinx",
      "eagle_crest",
      "terracotta_urn",
      "stone_compass"
    ]
  },
  {
    "id": 13,
    "chapterId": 2,
    "name": "Pilier du Vent Chaud",
    "rows": 4,
    "cols": 4,
    "archPattern": "center_pillar",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.2,
    "timeLimitSec": 43,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 2,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 2,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 3,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "stone_compass",
        "isGolden": false
      }
    ],
    "relicIds": [
      "sand_sphinx",
      "eagle_crest",
      "terracotta_urn",
      "stone_compass"
    ]
  },
  {
    "id": 14,
    "chapterId": 2,
    "name": "Gorge du Trésor",
    "rows": 4,
    "cols": 4,
    "archPattern": "checker_posts",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.5,
    "timeLimitSec": 51,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 1,
        "c": 1
      },
      {
        "r": 2,
        "c": 2
      }
    ],
    "crusts": [
      {
        "r": 3,
        "c": 3
      },
      {
        "r": 3,
        "c": 0
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 1,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "eagle_crest",
        "isGolden": false
      }
    ],
    "relicIds": [
      "eagle_crest",
      "terracotta_urn",
      "stone_compass",
      "sand_sphinx",
      "eagle_crest"
    ]
  },
  {
    "id": 15,
    "chapterId": 2,
    "name": "Terrasse d’Ocre",
    "rows": 4,
    "cols": 5,
    "archPattern": "twin_wings",
    "missionType": "sanctuary",
    "goldenRelicIndex": -1,
    "isBreather": true,
    "isChapterFinale": false,
    "observeSeconds": 5.9,
    "timeLimitSec": 53,
    "maxTries": 5,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 4,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "eagle_crest",
        "isGolden": false
      }
    ],
    "relicIds": [
      "terracotta_urn",
      "stone_compass",
      "sand_sphinx",
      "eagle_crest"
    ]
  },
  {
    "id": 16,
    "chapterId": 2,
    "name": "Niche du Faucon",
    "rows": 4,
    "cols": 4,
    "archPattern": "corners",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5,
    "timeLimitSec": 48,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 3
      }
    ],
    "crusts": [
      {
        "r": 1,
        "c": 2
      },
      {
        "r": 3,
        "c": 1
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": false
      }
    ],
    "relicIds": [
      "stone_compass",
      "sand_sphinx",
      "eagle_crest",
      "terracotta_urn",
      "stone_compass"
    ]
  },
  {
    "id": 17,
    "chapterId": 2,
    "name": "Façade Taillée",
    "rows": 4,
    "cols": 4,
    "archPattern": "courtyard",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.2,
    "timeLimitSec": 43,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 2,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "stone_compass",
        "isGolden": false
      }
    ],
    "relicIds": [
      "sand_sphinx",
      "eagle_crest",
      "terracotta_urn",
      "stone_compass"
    ]
  },
  {
    "id": 18,
    "chapterId": 2,
    "name": "Puits du Sable Sec",
    "rows": 4,
    "cols": 5,
    "archPattern": "open",
    "missionType": "crust_break",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.5,
    "timeLimitSec": 53,
    "maxTries": 4,
    "obstacles": [],
    "crusts": [
      {
        "r": 1,
        "c": 4
      },
      {
        "r": 3,
        "c": 4
      },
      {
        "r": 0,
        "c": 3
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 4,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "eagle_crest",
        "isGolden": false
      }
    ],
    "relicIds": [
      "eagle_crest",
      "terracotta_urn",
      "stone_compass",
      "sand_sphinx",
      "eagle_crest"
    ]
  },
  {
    "id": 19,
    "chapterId": 2,
    "name": "Canyon des Échos",
    "rows": 4,
    "cols": 4,
    "archPattern": "split_channel",
    "missionType": "golden_relic",
    "goldenRelicIndex": 1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.2,
    "timeLimitSec": 43,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 0,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "stone_compass",
        "isGolden": true
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "eagle_crest",
        "isGolden": false
      }
    ],
    "relicIds": [
      "terracotta_urn",
      "stone_compass",
      "sand_sphinx",
      "eagle_crest"
    ]
  },
  {
    "id": 20,
    "chapterId": 2,
    "name": "Citadelle de Grès",
    "rows": 4,
    "cols": 4,
    "archPattern": "diagonal_ridge",
    "missionType": "sanctuary",
    "goldenRelicIndex": 0,
    "isBreather": false,
    "isChapterFinale": true,
    "observeSeconds": 5.5,
    "timeLimitSec": 62,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 1,
        "c": 2
      },
      {
        "r": 2,
        "c": 1
      }
    ],
    "crusts": [
      {
        "r": 0,
        "c": 1
      },
      {
        "r": 2,
        "c": 0
      },
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 2,
        "c": 2
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": true
      },
      {
        "r": 0,
        "c": 2,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 3,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "stone_compass",
        "isGolden": false
      }
    ],
    "relicIds": [
      "stone_compass",
      "sand_sphinx",
      "eagle_crest",
      "terracotta_urn",
      "stone_compass"
    ]
  },
  {
    "id": 21,
    "chapterId": 3,
    "name": "Seuil de Givre",
    "rows": 4,
    "cols": 5,
    "archPattern": "corners",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.3,
    "timeLimitSec": 48,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 4
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 0,
        "relicId": "frost_seal",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "frost_seal",
        "isGolden": false
      }
    ],
    "relicIds": [
      "frost_seal",
      "temple_crystal",
      "lunar_disc",
      "jade_mask",
      "frost_seal"
    ]
  },
  {
    "id": 22,
    "chapterId": 3,
    "name": "Voûte Cristalline",
    "rows": 4,
    "cols": 4,
    "archPattern": "courtyard",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.3,
    "timeLimitSec": 50,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 3
      }
    ],
    "crusts": [
      {
        "r": 2,
        "c": 1
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 2,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "frost_seal",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "temple_crystal",
        "isGolden": false
      }
    ],
    "relicIds": [
      "temple_crystal",
      "lunar_disc",
      "jade_mask",
      "frost_seal",
      "temple_crystal"
    ]
  },
  {
    "id": 23,
    "chapterId": 3,
    "name": "Pont de Glace Bleue",
    "rows": 4,
    "cols": 5,
    "archPattern": "open",
    "missionType": "golden_relic",
    "goldenRelicIndex": 0,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.3,
    "timeLimitSec": 48,
    "maxTries": 4,
    "obstacles": [],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 2,
        "relicId": "lunar_disc",
        "isGolden": true
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "frost_seal",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "lunar_disc",
        "isGolden": false
      }
    ],
    "relicIds": [
      "lunar_disc",
      "jade_mask",
      "frost_seal",
      "temple_crystal",
      "lunar_disc"
    ]
  },
  {
    "id": 24,
    "chapterId": 3,
    "name": "Chambre des Stalactites",
    "rows": 5,
    "cols": 5,
    "archPattern": "split_channel",
    "missionType": "crust_break",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.3,
    "timeLimitSec": 51,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 4,
        "c": 2
      }
    ],
    "crusts": [
      {
        "r": 2,
        "c": 1
      },
      {
        "r": 1,
        "c": 3
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 4,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "frost_seal",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "jade_mask",
        "isGolden": false
      }
    ],
    "relicIds": [
      "jade_mask",
      "frost_seal",
      "temple_crystal",
      "lunar_disc",
      "jade_mask"
    ]
  },
  {
    "id": 25,
    "chapterId": 3,
    "name": "Source Gelée",
    "rows": 4,
    "cols": 4,
    "archPattern": "diagonal_ridge",
    "missionType": "sanctuary",
    "goldenRelicIndex": -1,
    "isBreather": true,
    "isChapterFinale": false,
    "observeSeconds": 5.7,
    "timeLimitSec": 53,
    "maxTries": 5,
    "obstacles": [
      {
        "r": 1,
        "c": 2
      },
      {
        "r": 2,
        "c": 1
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 3,
        "relicId": "frost_seal",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "jade_mask",
        "isGolden": false
      }
    ],
    "relicIds": [
      "frost_seal",
      "temple_crystal",
      "lunar_disc",
      "jade_mask"
    ]
  },
  {
    "id": 26,
    "chapterId": 3,
    "name": "Miroir du Glacier",
    "rows": 5,
    "cols": 5,
    "archPattern": "center_pillar",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.3,
    "timeLimitSec": 53,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 2,
        "c": 2
      },
      {
        "r": 2,
        "c": 1
      }
    ],
    "crusts": [
      {
        "r": 4,
        "c": 3
      },
      {
        "r": 0,
        "c": 3
      },
      {
        "r": 4,
        "c": 1
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 1,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "frost_seal",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "temple_crystal",
        "isGolden": false
      }
    ],
    "relicIds": [
      "temple_crystal",
      "lunar_disc",
      "jade_mask",
      "frost_seal",
      "temple_crystal"
    ]
  },
  {
    "id": 27,
    "chapterId": 3,
    "name": "Piliers de Saphir",
    "rows": 4,
    "cols": 5,
    "archPattern": "checker_posts",
    "missionType": "golden_relic",
    "goldenRelicIndex": 2,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.3,
    "timeLimitSec": 48,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 1,
        "c": 1
      },
      {
        "r": 2,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 4,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "frost_seal",
        "isGolden": true
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "lunar_disc",
        "isGolden": false
      }
    ],
    "relicIds": [
      "lunar_disc",
      "jade_mask",
      "frost_seal",
      "temple_crystal",
      "lunar_disc"
    ]
  },
  {
    "id": 28,
    "chapterId": 3,
    "name": "Galerie Boréale",
    "rows": 5,
    "cols": 4,
    "archPattern": "twin_wings",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.8,
    "timeLimitSec": 48,
    "maxTries": 4,
    "obstacles": [],
    "crusts": [
      {
        "r": 3,
        "c": 3
      },
      {
        "r": 4,
        "c": 1
      },
      {
        "r": 4,
        "c": 0
      }
    ],
    "relicPositions": [
      {
        "r": 1,
        "c": 0,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "frost_seal",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 1,
        "relicId": "jade_mask",
        "isGolden": false
      }
    ],
    "relicIds": [
      "jade_mask",
      "frost_seal",
      "temple_crystal",
      "lunar_disc",
      "jade_mask"
    ]
  },
  {
    "id": 29,
    "chapterId": 3,
    "name": "Cœur du Givre Éternel",
    "rows": 4,
    "cols": 5,
    "archPattern": "corners",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.3,
    "timeLimitSec": 48,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 4
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 3,
        "relicId": "frost_seal",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "frost_seal",
        "isGolden": false
      }
    ],
    "relicIds": [
      "frost_seal",
      "temple_crystal",
      "lunar_disc",
      "jade_mask",
      "frost_seal"
    ]
  },
  {
    "id": 30,
    "chapterId": 3,
    "name": "Sanctuaire de Cristal",
    "rows": 5,
    "cols": 5,
    "archPattern": "courtyard",
    "missionType": "sanctuary",
    "goldenRelicIndex": 4,
    "isBreather": false,
    "isChapterFinale": true,
    "observeSeconds": 5.6,
    "timeLimitSec": 67,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 4
      },
      {
        "r": 1,
        "c": 1
      }
    ],
    "crusts": [
      {
        "r": 3,
        "c": 0
      },
      {
        "r": 4,
        "c": 2
      },
      {
        "r": 3,
        "c": 1
      },
      {
        "r": 1,
        "c": 0
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "frost_seal",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 1,
        "relicId": "temple_crystal",
        "isGolden": true
      },
      {
        "r": 4,
        "c": 4,
        "relicId": "lunar_disc",
        "isGolden": false
      }
    ],
    "relicIds": [
      "temple_crystal",
      "lunar_disc",
      "jade_mask",
      "frost_seal",
      "temple_crystal",
      "lunar_disc"
    ]
  },
  {
    "id": 31,
    "chapterId": 4,
    "name": "Colonnes Immergées",
    "rows": 4,
    "cols": 4,
    "archPattern": "center_pillar",
    "missionType": "golden_relic",
    "goldenRelicIndex": 4,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.1,
    "timeLimitSec": 48,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 2,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 1,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "pearl_crown",
        "isGolden": true
      }
    ],
    "relicIds": [
      "pearl_crown",
      "trident_shell",
      "temple_crystal",
      "quetzal_jade",
      "pearl_crown"
    ]
  },
  {
    "id": 32,
    "chapterId": 4,
    "name": "Récif des Anémones",
    "rows": 5,
    "cols": 5,
    "archPattern": "checker_posts",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.6,
    "timeLimitSec": 43,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 1,
        "c": 1
      },
      {
        "r": 3,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 0,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "trident_shell",
        "isGolden": false
      }
    ],
    "relicIds": [
      "trident_shell",
      "temple_crystal",
      "quetzal_jade",
      "pearl_crown",
      "trident_shell"
    ]
  },
  {
    "id": 33,
    "chapterId": 4,
    "name": "Cour aux Poissons d’Or",
    "rows": 4,
    "cols": 5,
    "archPattern": "twin_wings",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.1,
    "timeLimitSec": 48,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 3,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "temple_crystal",
        "isGolden": false
      }
    ],
    "relicIds": [
      "temple_crystal",
      "quetzal_jade",
      "pearl_crown",
      "trident_shell",
      "temple_crystal"
    ]
  },
  {
    "id": 34,
    "chapterId": 4,
    "name": "Arche de Corail",
    "rows": 5,
    "cols": 4,
    "archPattern": "corners",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.1,
    "timeLimitSec": 48,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 1,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "quetzal_jade",
        "isGolden": false
      }
    ],
    "relicIds": [
      "quetzal_jade",
      "pearl_crown",
      "trident_shell",
      "temple_crystal",
      "quetzal_jade"
    ]
  },
  {
    "id": 35,
    "chapterId": 4,
    "name": "Clairière Sous-Marine",
    "rows": 4,
    "cols": 5,
    "archPattern": "courtyard",
    "missionType": "sanctuary",
    "goldenRelicIndex": -1,
    "isBreather": true,
    "isChapterFinale": false,
    "observeSeconds": 5.5,
    "timeLimitSec": 53,
    "maxTries": 5,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 4
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 3,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "quetzal_jade",
        "isGolden": false
      }
    ],
    "relicIds": [
      "pearl_crown",
      "trident_shell",
      "temple_crystal",
      "quetzal_jade"
    ]
  },
  {
    "id": 36,
    "chapterId": 4,
    "name": "Lagon du Trident",
    "rows": 5,
    "cols": 5,
    "archPattern": "open",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.6,
    "timeLimitSec": 43,
    "maxTries": 4,
    "obstacles": [],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 4,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 4,
        "relicId": "trident_shell",
        "isGolden": false
      }
    ],
    "relicIds": [
      "trident_shell",
      "temple_crystal",
      "quetzal_jade",
      "pearl_crown",
      "trident_shell"
    ]
  },
  {
    "id": 37,
    "chapterId": 4,
    "name": "Salle des Caustiques",
    "rows": 4,
    "cols": 4,
    "archPattern": "split_channel",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.1,
    "timeLimitSec": 48,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 3,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "temple_crystal",
        "isGolden": false
      }
    ],
    "relicIds": [
      "temple_crystal",
      "quetzal_jade",
      "pearl_crown",
      "trident_shell",
      "temple_crystal"
    ]
  },
  {
    "id": 38,
    "chapterId": 4,
    "name": "Nef aux Perles",
    "rows": 5,
    "cols": 5,
    "archPattern": "diagonal_ridge",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.1,
    "timeLimitSec": 48,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 1,
        "c": 3
      },
      {
        "r": 3,
        "c": 1
      },
      {
        "r": 3,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 2,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 4,
        "relicId": "quetzal_jade",
        "isGolden": false
      }
    ],
    "relicIds": [
      "quetzal_jade",
      "pearl_crown",
      "trident_shell",
      "temple_crystal",
      "quetzal_jade"
    ]
  },
  {
    "id": 39,
    "chapterId": 4,
    "name": "Abysse Lumineux",
    "rows": 4,
    "cols": 5,
    "archPattern": "center_pillar",
    "missionType": "golden_relic",
    "goldenRelicIndex": 0,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.1,
    "timeLimitSec": 48,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 2,
        "c": 2
      },
      {
        "r": 2,
        "c": 1
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "pearl_crown",
        "isGolden": true
      },
      {
        "r": 0,
        "c": 3,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "pearl_crown",
        "isGolden": false
      }
    ],
    "relicIds": [
      "pearl_crown",
      "trident_shell",
      "temple_crystal",
      "quetzal_jade",
      "pearl_crown"
    ]
  },
  {
    "id": 40,
    "chapterId": 4,
    "name": "Autel du Temple Englouti",
    "rows": 5,
    "cols": 4,
    "archPattern": "checker_posts",
    "missionType": "sanctuary",
    "goldenRelicIndex": 5,
    "isBreather": false,
    "isChapterFinale": true,
    "observeSeconds": 5.4,
    "timeLimitSec": 61,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 1,
        "c": 1
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 2,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "quetzal_jade",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 1,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "temple_crystal",
        "isGolden": true
      }
    ],
    "relicIds": [
      "trident_shell",
      "temple_crystal",
      "quetzal_jade",
      "pearl_crown",
      "trident_shell",
      "temple_crystal"
    ]
  },
  {
    "id": 41,
    "chapterId": 5,
    "name": "Orée des Monolithes",
    "rows": 5,
    "cols": 4,
    "archPattern": "open",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.1,
    "timeLimitSec": 53,
    "maxTries": 4,
    "obstacles": [],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 3,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "serpent_ring",
        "isGolden": false
      }
    ],
    "relicIds": [
      "forest_crown",
      "serpent_ring",
      "jade_mask",
      "scarab_emerald",
      "forest_crown",
      "serpent_ring"
    ]
  },
  {
    "id": 42,
    "chapterId": 5,
    "name": "Allée des Fougères Géantes",
    "rows": 5,
    "cols": 5,
    "archPattern": "split_channel",
    "missionType": "crust_break",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.1,
    "timeLimitSec": 55,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 4,
        "c": 2
      },
      {
        "r": 2,
        "c": 1
      }
    ],
    "crusts": [
      {
        "r": 3,
        "c": 0
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 4,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "jade_mask",
        "isGolden": false
      }
    ],
    "relicIds": [
      "serpent_ring",
      "jade_mask",
      "scarab_emerald",
      "forest_crown",
      "serpent_ring",
      "jade_mask"
    ]
  },
  {
    "id": 43,
    "chapterId": 5,
    "name": "Menhir du Matin",
    "rows": 5,
    "cols": 4,
    "archPattern": "diagonal_ridge",
    "missionType": "golden_relic",
    "goldenRelicIndex": 2,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.1,
    "timeLimitSec": 53,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 1,
        "c": 2
      },
      {
        "r": 3,
        "c": 1
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 0,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "forest_crown",
        "isGolden": true
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "scarab_emerald",
        "isGolden": false
      }
    ],
    "relicIds": [
      "jade_mask",
      "scarab_emerald",
      "forest_crown",
      "serpent_ring",
      "jade_mask",
      "scarab_emerald"
    ]
  },
  {
    "id": 44,
    "chapterId": 5,
    "name": "Ruisseau des Lucioles",
    "rows": 5,
    "cols": 5,
    "archPattern": "center_pillar",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.6,
    "timeLimitSec": 51,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 2,
        "c": 2
      },
      {
        "r": 2,
        "c": 1
      },
      {
        "r": 1,
        "c": 2
      }
    ],
    "crusts": [
      {
        "r": 1,
        "c": 1
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 4,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "forest_crown",
        "isGolden": false
      }
    ],
    "relicIds": [
      "scarab_emerald",
      "forest_crown",
      "serpent_ring",
      "jade_mask",
      "scarab_emerald",
      "forest_crown"
    ]
  },
  {
    "id": 45,
    "chapterId": 5,
    "name": "Bosquet Gravé",
    "rows": 5,
    "cols": 4,
    "archPattern": "checker_posts",
    "missionType": "sanctuary",
    "goldenRelicIndex": -1,
    "isBreather": true,
    "isChapterFinale": false,
    "observeSeconds": 5.6,
    "timeLimitSec": 58,
    "maxTries": 5,
    "obstacles": [
      {
        "r": 1,
        "c": 1
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 0,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 1,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "forest_crown",
        "isGolden": false
      }
    ],
    "relicIds": [
      "forest_crown",
      "serpent_ring",
      "jade_mask",
      "scarab_emerald",
      "forest_crown"
    ]
  },
  {
    "id": 46,
    "chapterId": 5,
    "name": "Cercle de Pierre Moussue",
    "rows": 5,
    "cols": 5,
    "archPattern": "twin_wings",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.1,
    "timeLimitSec": 58,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 4,
        "c": 2
      },
      {
        "r": 1,
        "c": 2
      }
    ],
    "crusts": [
      {
        "r": 0,
        "c": 3
      },
      {
        "r": 4,
        "c": 1
      },
      {
        "r": 4,
        "c": 0
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 4,
        "relicId": "jade_mask",
        "isGolden": false
      }
    ],
    "relicIds": [
      "serpent_ring",
      "jade_mask",
      "scarab_emerald",
      "forest_crown",
      "serpent_ring",
      "jade_mask"
    ]
  },
  {
    "id": 47,
    "chapterId": 5,
    "name": "Racines Séculaires",
    "rows": 5,
    "cols": 4,
    "archPattern": "corners",
    "missionType": "golden_relic",
    "goldenRelicIndex": 5,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.1,
    "timeLimitSec": 53,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 2,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "scarab_emerald",
        "isGolden": true
      }
    ],
    "relicIds": [
      "jade_mask",
      "scarab_emerald",
      "forest_crown",
      "serpent_ring",
      "jade_mask",
      "scarab_emerald"
    ]
  },
  {
    "id": 48,
    "chapterId": 5,
    "name": "Clairière Dorée",
    "rows": 5,
    "cols": 5,
    "archPattern": "courtyard",
    "missionType": "crust_break",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.1,
    "timeLimitSec": 58,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 4
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "crusts": [
      {
        "r": 2,
        "c": 1
      },
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 4,
        "c": 3
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 3,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "forest_crown",
        "isGolden": false
      }
    ],
    "relicIds": [
      "scarab_emerald",
      "forest_crown",
      "serpent_ring",
      "jade_mask",
      "scarab_emerald",
      "forest_crown"
    ]
  },
  {
    "id": 49,
    "chapterId": 5,
    "name": "Dôme des Racines",
    "rows": 5,
    "cols": 4,
    "archPattern": "open",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5.1,
    "timeLimitSec": 53,
    "maxTries": 4,
    "obstacles": [],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 1,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 2,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "serpent_ring",
        "isGolden": false
      }
    ],
    "relicIds": [
      "forest_crown",
      "serpent_ring",
      "jade_mask",
      "scarab_emerald",
      "forest_crown",
      "serpent_ring"
    ]
  },
  {
    "id": 50,
    "chapterId": 5,
    "name": "Sanctuaire Sylvestre",
    "rows": 5,
    "cols": 5,
    "archPattern": "split_channel",
    "missionType": "sanctuary",
    "goldenRelicIndex": 4,
    "isBreather": false,
    "isChapterFinale": true,
    "observeSeconds": 5.4,
    "timeLimitSec": 72,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 4,
        "c": 2
      },
      {
        "r": 2,
        "c": 3
      }
    ],
    "crusts": [
      {
        "r": 2,
        "c": 4
      },
      {
        "r": 2,
        "c": 1
      },
      {
        "r": 4,
        "c": 3
      },
      {
        "r": 2,
        "c": 0
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "serpent_ring",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 4,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "scarab_emerald",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "serpent_ring",
        "isGolden": true
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "jade_mask",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "scarab_emerald",
        "isGolden": false
      }
    ],
    "relicIds": [
      "serpent_ring",
      "jade_mask",
      "scarab_emerald",
      "forest_crown",
      "serpent_ring",
      "jade_mask",
      "scarab_emerald"
    ]
  },
  {
    "id": 51,
    "chapterId": 6,
    "name": "Balcon des Lanternes",
    "rows": 5,
    "cols": 4,
    "archPattern": "twin_wings",
    "missionType": "golden_relic",
    "goldenRelicIndex": 1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.9,
    "timeLimitSec": 53,
    "maxTries": 4,
    "obstacles": [],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 1,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "terracotta_urn",
        "isGolden": true
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "terracotta_urn",
        "isGolden": false
      }
    ],
    "relicIds": [
      "oil_lamp",
      "terracotta_urn",
      "stone_compass",
      "lunar_disc",
      "oil_lamp",
      "terracotta_urn"
    ]
  },
  {
    "id": 52,
    "chapterId": 6,
    "name": "Voûte Troglodyte",
    "rows": 5,
    "cols": 5,
    "archPattern": "corners",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.4,
    "timeLimitSec": 50,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 4
      }
    ],
    "crusts": [
      {
        "r": 0,
        "c": 1
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 3,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "stone_compass",
        "isGolden": false
      }
    ],
    "relicIds": [
      "terracotta_urn",
      "stone_compass",
      "lunar_disc",
      "oil_lamp",
      "terracotta_urn",
      "stone_compass"
    ]
  },
  {
    "id": 53,
    "chapterId": 6,
    "name": "Atelier des Potiers",
    "rows": 5,
    "cols": 4,
    "archPattern": "courtyard",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.9,
    "timeLimitSec": 53,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "lunar_disc",
        "isGolden": false
      }
    ],
    "relicIds": [
      "stone_compass",
      "lunar_disc",
      "oil_lamp",
      "terracotta_urn",
      "stone_compass",
      "lunar_disc"
    ]
  },
  {
    "id": 54,
    "chapterId": 6,
    "name": "Escalier Suspendu",
    "rows": 5,
    "cols": 5,
    "archPattern": "open",
    "missionType": "crust_break",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.9,
    "timeLimitSec": 56,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 2,
        "c": 1
      }
    ],
    "crusts": [
      {
        "r": 4,
        "c": 1
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 4,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "oil_lamp",
        "isGolden": false
      }
    ],
    "relicIds": [
      "lunar_disc",
      "oil_lamp",
      "terracotta_urn",
      "stone_compass",
      "lunar_disc",
      "oil_lamp"
    ]
  },
  {
    "id": 55,
    "chapterId": 6,
    "name": "Passage de la Falaise",
    "rows": 5,
    "cols": 4,
    "archPattern": "split_channel",
    "missionType": "sanctuary",
    "goldenRelicIndex": -1,
    "isBreather": true,
    "isChapterFinale": false,
    "observeSeconds": 5.3,
    "timeLimitSec": 58,
    "maxTries": 5,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 4,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "oil_lamp",
        "isGolden": false
      }
    ],
    "relicIds": [
      "oil_lamp",
      "terracotta_urn",
      "stone_compass",
      "lunar_disc",
      "oil_lamp"
    ]
  },
  {
    "id": 56,
    "chapterId": 6,
    "name": "Galerie aux Bougies",
    "rows": 5,
    "cols": 5,
    "archPattern": "diagonal_ridge",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.4,
    "timeLimitSec": 53,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 1,
        "c": 3
      },
      {
        "r": 3,
        "c": 1
      },
      {
        "r": 2,
        "c": 3
      }
    ],
    "crusts": [
      {
        "r": 2,
        "c": 0
      },
      {
        "r": 1,
        "c": 0
      },
      {
        "r": 1,
        "c": 1
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "stone_compass",
        "isGolden": false
      }
    ],
    "relicIds": [
      "terracotta_urn",
      "stone_compass",
      "lunar_disc",
      "oil_lamp",
      "terracotta_urn",
      "stone_compass"
    ]
  },
  {
    "id": 57,
    "chapterId": 6,
    "name": "Terrasse du Guetteur",
    "rows": 5,
    "cols": 4,
    "archPattern": "center_pillar",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.9,
    "timeLimitSec": 53,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 2,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 2,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 3,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "lunar_disc",
        "isGolden": false
      }
    ],
    "relicIds": [
      "stone_compass",
      "lunar_disc",
      "oil_lamp",
      "terracotta_urn",
      "stone_compass",
      "lunar_disc"
    ]
  },
  {
    "id": 58,
    "chapterId": 6,
    "name": "Halle Souterraine",
    "rows": 5,
    "cols": 5,
    "archPattern": "checker_posts",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.9,
    "timeLimitSec": 58,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 1,
        "c": 1
      },
      {
        "r": 3,
        "c": 3
      }
    ],
    "crusts": [
      {
        "r": 0,
        "c": 3
      },
      {
        "r": 3,
        "c": 2
      },
      {
        "r": 2,
        "c": 4
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 4,
        "relicId": "oil_lamp",
        "isGolden": false
      }
    ],
    "relicIds": [
      "lunar_disc",
      "oil_lamp",
      "terracotta_urn",
      "stone_compass",
      "lunar_disc",
      "oil_lamp"
    ]
  },
  {
    "id": 59,
    "chapterId": 6,
    "name": "Arche des Falaises",
    "rows": 5,
    "cols": 4,
    "archPattern": "twin_wings",
    "missionType": "golden_relic",
    "goldenRelicIndex": 4,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.9,
    "timeLimitSec": 53,
    "maxTries": 4,
    "obstacles": [],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 2,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "oil_lamp",
        "isGolden": true
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "terracotta_urn",
        "isGolden": false
      }
    ],
    "relicIds": [
      "oil_lamp",
      "terracotta_urn",
      "stone_compass",
      "lunar_disc",
      "oil_lamp",
      "terracotta_urn"
    ]
  },
  {
    "id": 60,
    "chapterId": 6,
    "name": "Grand Hall Troglodyte",
    "rows": 5,
    "cols": 5,
    "archPattern": "corners",
    "missionType": "sanctuary",
    "goldenRelicIndex": 0,
    "isBreather": false,
    "isChapterFinale": true,
    "observeSeconds": 5.2,
    "timeLimitSec": 72,
    "maxTries": 4,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 4
      },
      {
        "r": 2,
        "c": 1
      }
    ],
    "crusts": [
      {
        "r": 3,
        "c": 3
      },
      {
        "r": 4,
        "c": 2
      },
      {
        "r": 0,
        "c": 3
      },
      {
        "r": 2,
        "c": 3
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "terracotta_urn",
        "isGolden": true
      },
      {
        "r": 0,
        "c": 3,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "terracotta_urn",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "lunar_disc",
        "isGolden": false
      }
    ],
    "relicIds": [
      "terracotta_urn",
      "stone_compass",
      "lunar_disc",
      "oil_lamp",
      "terracotta_urn",
      "stone_compass",
      "lunar_disc"
    ]
  },
  {
    "id": 61,
    "chapterId": 7,
    "name": "Seuil de Basalte",
    "rows": 5,
    "cols": 4,
    "archPattern": "diagonal_ridge",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.7,
    "timeLimitSec": 53,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 1,
        "c": 2
      },
      {
        "r": 3,
        "c": 1
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 2,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "sun_medallion",
        "isGolden": false
      }
    ],
    "relicIds": [
      "obsidian_idol",
      "sun_medallion",
      "eagle_crest",
      "oil_lamp",
      "obsidian_idol",
      "sun_medallion"
    ]
  },
  {
    "id": 62,
    "chapterId": 7,
    "name": "Fissure d’Ambre",
    "rows": 5,
    "cols": 5,
    "archPattern": "center_pillar",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5,
    "timeLimitSec": 60,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 2,
        "c": 2
      },
      {
        "r": 2,
        "c": 1
      },
      {
        "r": 3,
        "c": 1
      }
    ],
    "crusts": [
      {
        "r": 1,
        "c": 0
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 1,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "oil_lamp",
        "isGolden": false
      }
    ],
    "relicIds": [
      "sun_medallion",
      "eagle_crest",
      "oil_lamp",
      "obsidian_idol",
      "sun_medallion",
      "eagle_crest",
      "oil_lamp"
    ]
  },
  {
    "id": 63,
    "chapterId": 7,
    "name": "Pont de Lave Figée",
    "rows": 5,
    "cols": 4,
    "archPattern": "checker_posts",
    "missionType": "golden_relic",
    "goldenRelicIndex": 4,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.7,
    "timeLimitSec": 53,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 1,
        "c": 1
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 0,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "eagle_crest",
        "isGolden": true
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "oil_lamp",
        "isGolden": false
      }
    ],
    "relicIds": [
      "eagle_crest",
      "oil_lamp",
      "obsidian_idol",
      "sun_medallion",
      "eagle_crest",
      "oil_lamp"
    ]
  },
  {
    "id": 64,
    "chapterId": 7,
    "name": "Pilier d’Obsidienne",
    "rows": 5,
    "cols": 5,
    "archPattern": "twin_wings",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.5,
    "timeLimitSec": 56,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 4,
        "c": 2
      }
    ],
    "crusts": [
      {
        "r": 2,
        "c": 3
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 3,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "sun_medallion",
        "isGolden": false
      }
    ],
    "relicIds": [
      "oil_lamp",
      "obsidian_idol",
      "sun_medallion",
      "eagle_crest",
      "oil_lamp",
      "obsidian_idol",
      "sun_medallion"
    ]
  },
  {
    "id": 65,
    "chapterId": 7,
    "name": "Cratère Calme",
    "rows": 5,
    "cols": 4,
    "archPattern": "corners",
    "missionType": "sanctuary",
    "goldenRelicIndex": -1,
    "isBreather": true,
    "isChapterFinale": false,
    "observeSeconds": 5.1,
    "timeLimitSec": 58,
    "maxTries": 5,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 0,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "obsidian_idol",
        "isGolden": false
      }
    ],
    "relicIds": [
      "obsidian_idol",
      "sun_medallion",
      "eagle_crest",
      "oil_lamp",
      "obsidian_idol"
    ]
  },
  {
    "id": 66,
    "chapterId": 7,
    "name": "Brasier des Anciens",
    "rows": 6,
    "cols": 5,
    "archPattern": "courtyard",
    "missionType": "crust_break",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 5,
    "timeLimitSec": 63,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 4
      }
    ],
    "crusts": [
      {
        "r": 1,
        "c": 3
      },
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 0,
        "c": 3
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 3,
        "relicId": "oil_lamp",
        "isGolden": false
      }
    ],
    "relicIds": [
      "sun_medallion",
      "eagle_crest",
      "oil_lamp",
      "obsidian_idol",
      "sun_medallion",
      "eagle_crest",
      "oil_lamp"
    ]
  },
  {
    "id": 67,
    "chapterId": 7,
    "name": "Arche Ardente",
    "rows": 5,
    "cols": 5,
    "archPattern": "open",
    "missionType": "golden_relic",
    "goldenRelicIndex": 1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.7,
    "timeLimitSec": 53,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 3,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 4,
        "relicId": "oil_lamp",
        "isGolden": true
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "oil_lamp",
        "isGolden": false
      }
    ],
    "relicIds": [
      "eagle_crest",
      "oil_lamp",
      "obsidian_idol",
      "sun_medallion",
      "eagle_crest",
      "oil_lamp"
    ]
  },
  {
    "id": 68,
    "chapterId": 7,
    "name": "Forge Souterraine",
    "rows": 5,
    "cols": 5,
    "archPattern": "split_channel",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.5,
    "timeLimitSec": 58,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 4,
        "c": 2
      },
      {
        "r": 3,
        "c": 1
      }
    ],
    "crusts": [
      {
        "r": 0,
        "c": 4
      },
      {
        "r": 4,
        "c": 3
      },
      {
        "r": 4,
        "c": 0
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 3,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 4,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "sun_medallion",
        "isGolden": false
      }
    ],
    "relicIds": [
      "oil_lamp",
      "obsidian_idol",
      "sun_medallion",
      "eagle_crest",
      "oil_lamp",
      "obsidian_idol",
      "sun_medallion"
    ]
  },
  {
    "id": 69,
    "chapterId": 7,
    "name": "Dôme Volcanique",
    "rows": 6,
    "cols": 5,
    "archPattern": "diagonal_ridge",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.7,
    "timeLimitSec": 53,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 1,
        "c": 3
      },
      {
        "r": 4,
        "c": 1
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 2,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 4,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "sun_medallion",
        "isGolden": false
      }
    ],
    "relicIds": [
      "obsidian_idol",
      "sun_medallion",
      "eagle_crest",
      "oil_lamp",
      "obsidian_idol",
      "sun_medallion"
    ]
  },
  {
    "id": 70,
    "chapterId": 7,
    "name": "Cœur du Plateau Noir",
    "rows": 5,
    "cols": 5,
    "archPattern": "center_pillar",
    "missionType": "sanctuary",
    "goldenRelicIndex": 3,
    "isBreather": false,
    "isChapterFinale": true,
    "observeSeconds": 5.3,
    "timeLimitSec": 78,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 2,
        "c": 2
      },
      {
        "r": 2,
        "c": 1
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "crusts": [
      {
        "r": 2,
        "c": 4
      },
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 3,
        "c": 3
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "obsidian_idol",
        "isGolden": true
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "oil_lamp",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 1,
        "relicId": "obsidian_idol",
        "isGolden": false
      }
    ],
    "relicIds": [
      "sun_medallion",
      "eagle_crest",
      "oil_lamp",
      "obsidian_idol",
      "sun_medallion",
      "eagle_crest",
      "oil_lamp",
      "obsidian_idol"
    ]
  },
  {
    "id": 71,
    "chapterId": 8,
    "name": "Cadran des Dunes",
    "rows": 5,
    "cols": 5,
    "archPattern": "courtyard",
    "missionType": "golden_relic",
    "goldenRelicIndex": 2,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.5,
    "timeLimitSec": 53,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 4
      },
      {
        "r": 1,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 2,
        "relicId": "star_tablet",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "lunar_disc",
        "isGolden": true
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 4,
        "relicId": "astrolabe",
        "isGolden": false
      }
    ],
    "relicIds": [
      "astrolabe",
      "star_tablet",
      "lunar_disc",
      "temple_crystal",
      "sand_sphinx",
      "astrolabe"
    ]
  },
  {
    "id": 72,
    "chapterId": 8,
    "name": "Observatoire du Couchant",
    "rows": 6,
    "cols": 5,
    "archPattern": "open",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.3,
    "timeLimitSec": 53,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 1,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 2,
        "relicId": "star_tablet",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "star_tablet",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "lunar_disc",
        "isGolden": false
      }
    ],
    "relicIds": [
      "star_tablet",
      "lunar_disc",
      "temple_crystal",
      "sand_sphinx",
      "astrolabe",
      "star_tablet",
      "lunar_disc"
    ]
  },
  {
    "id": 73,
    "chapterId": 8,
    "name": "Obélisque Lunaire",
    "rows": 5,
    "cols": 5,
    "archPattern": "split_channel",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.5,
    "timeLimitSec": 53,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 4,
        "c": 2
      },
      {
        "r": 1,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 3,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "star_tablet",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "lunar_disc",
        "isGolden": false
      }
    ],
    "relicIds": [
      "lunar_disc",
      "temple_crystal",
      "sand_sphinx",
      "astrolabe",
      "star_tablet",
      "lunar_disc"
    ]
  },
  {
    "id": 74,
    "chapterId": 8,
    "name": "Oasis aux Lotus",
    "rows": 5,
    "cols": 5,
    "archPattern": "diagonal_ridge",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.8,
    "timeLimitSec": 58,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 1,
        "c": 3
      },
      {
        "r": 3,
        "c": 1
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "star_tablet",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 4,
        "relicId": "sand_sphinx",
        "isGolden": false
      }
    ],
    "relicIds": [
      "temple_crystal",
      "sand_sphinx",
      "astrolabe",
      "star_tablet",
      "lunar_disc",
      "temple_crystal",
      "sand_sphinx"
    ]
  },
  {
    "id": 75,
    "chapterId": 8,
    "name": "Cour de l’Astrolabe",
    "rows": 5,
    "cols": 5,
    "archPattern": "center_pillar",
    "missionType": "sanctuary",
    "goldenRelicIndex": -1,
    "isBreather": true,
    "isChapterFinale": false,
    "observeSeconds": 4.9,
    "timeLimitSec": 58,
    "maxTries": 5,
    "obstacles": [
      {
        "r": 2,
        "c": 2
      },
      {
        "r": 2,
        "c": 1
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 3,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "star_tablet",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "temple_crystal",
        "isGolden": false
      }
    ],
    "relicIds": [
      "sand_sphinx",
      "astrolabe",
      "star_tablet",
      "lunar_disc",
      "temple_crystal"
    ]
  },
  {
    "id": 76,
    "chapterId": 8,
    "name": "Méridien de Sable",
    "rows": 5,
    "cols": 5,
    "archPattern": "checker_posts",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.3,
    "timeLimitSec": 53,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 1,
        "c": 1
      },
      {
        "r": 3,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "star_tablet",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 1,
        "relicId": "star_tablet",
        "isGolden": false
      }
    ],
    "relicIds": [
      "astrolabe",
      "star_tablet",
      "lunar_disc",
      "temple_crystal",
      "sand_sphinx",
      "astrolabe",
      "star_tablet"
    ]
  },
  {
    "id": 77,
    "chapterId": 8,
    "name": "Terrasse des Étoiles",
    "rows": 5,
    "cols": 5,
    "archPattern": "twin_wings",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.5,
    "timeLimitSec": 53,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 4,
        "c": 2
      },
      {
        "r": 1,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 4,
        "relicId": "star_tablet",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "star_tablet",
        "isGolden": false
      }
    ],
    "relicIds": [
      "star_tablet",
      "lunar_disc",
      "temple_crystal",
      "sand_sphinx",
      "astrolabe",
      "star_tablet"
    ]
  },
  {
    "id": 78,
    "chapterId": 8,
    "name": "Pavillon Céleste",
    "rows": 6,
    "cols": 5,
    "archPattern": "corners",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.8,
    "timeLimitSec": 58,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 4
      },
      {
        "r": 4,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 3,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "star_tablet",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 0,
        "relicId": "temple_crystal",
        "isGolden": false
      }
    ],
    "relicIds": [
      "lunar_disc",
      "temple_crystal",
      "sand_sphinx",
      "astrolabe",
      "star_tablet",
      "lunar_disc",
      "temple_crystal"
    ]
  },
  {
    "id": 79,
    "chapterId": 8,
    "name": "Table des Constellations",
    "rows": 5,
    "cols": 5,
    "archPattern": "courtyard",
    "missionType": "golden_relic",
    "goldenRelicIndex": 3,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.5,
    "timeLimitSec": 53,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 4
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 1,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "star_tablet",
        "isGolden": true
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "lunar_disc",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "temple_crystal",
        "isGolden": false
      }
    ],
    "relicIds": [
      "temple_crystal",
      "sand_sphinx",
      "astrolabe",
      "star_tablet",
      "lunar_disc",
      "temple_crystal"
    ]
  },
  {
    "id": 80,
    "chapterId": 8,
    "name": "Grand Observatoire Solaire",
    "rows": 5,
    "cols": 5,
    "archPattern": "open",
    "missionType": "sanctuary",
    "goldenRelicIndex": 3,
    "isBreather": false,
    "isChapterFinale": true,
    "observeSeconds": 5,
    "timeLimitSec": 72,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 2,
        "c": 1
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 1,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "star_tablet",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "lunar_disc",
        "isGolden": true
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "temple_crystal",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "sand_sphinx",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 1,
        "relicId": "star_tablet",
        "isGolden": false
      }
    ],
    "relicIds": [
      "sand_sphinx",
      "astrolabe",
      "star_tablet",
      "lunar_disc",
      "temple_crystal",
      "sand_sphinx",
      "astrolabe",
      "star_tablet"
    ]
  },
  {
    "id": 81,
    "chapterId": 9,
    "name": "Crique du Phare",
    "rows": 6,
    "cols": 5,
    "archPattern": "checker_posts",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.5,
    "timeLimitSec": 58,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 1,
        "c": 1
      },
      {
        "r": 4,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 4,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 3,
        "relicId": "stone_compass",
        "isGolden": false
      }
    ],
    "relicIds": [
      "trident_shell",
      "pearl_crown",
      "stone_compass",
      "eagle_crest",
      "trident_shell",
      "pearl_crown",
      "stone_compass"
    ]
  },
  {
    "id": 82,
    "chapterId": 9,
    "name": "Escalier des Mouettes",
    "rows": 5,
    "cols": 5,
    "archPattern": "twin_wings",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.8,
    "timeLimitSec": 65,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 4,
        "c": 2
      }
    ],
    "crusts": [
      {
        "r": 3,
        "c": 1
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 4,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "trident_shell",
        "isGolden": false
      }
    ],
    "relicIds": [
      "pearl_crown",
      "stone_compass",
      "eagle_crest",
      "trident_shell",
      "pearl_crown",
      "stone_compass",
      "eagle_crest",
      "trident_shell"
    ]
  },
  {
    "id": 83,
    "chapterId": 9,
    "name": "Bassin aux Coquillages",
    "rows": 5,
    "cols": 5,
    "archPattern": "corners",
    "missionType": "golden_relic",
    "goldenRelicIndex": 3,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.5,
    "timeLimitSec": 58,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 4
      },
      {
        "r": 3,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 2,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "pearl_crown",
        "isGolden": true
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "trident_shell",
        "isGolden": false
      }
    ],
    "relicIds": [
      "stone_compass",
      "eagle_crest",
      "trident_shell",
      "pearl_crown",
      "stone_compass",
      "eagle_crest",
      "trident_shell"
    ]
  },
  {
    "id": 84,
    "chapterId": 9,
    "name": "Arche de l’Écume",
    "rows": 6,
    "cols": 5,
    "archPattern": "courtyard",
    "missionType": "crust_break",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.8,
    "timeLimitSec": 67,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 4
      },
      {
        "r": 2,
        "c": 1
      }
    ],
    "crusts": [
      {
        "r": 3,
        "c": 1
      },
      {
        "r": 4,
        "c": 0
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 2,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": false
      }
    ],
    "relicIds": [
      "eagle_crest",
      "trident_shell",
      "pearl_crown",
      "stone_compass",
      "eagle_crest",
      "trident_shell",
      "pearl_crown",
      "stone_compass"
    ]
  },
  {
    "id": 85,
    "chapterId": 9,
    "name": "Falaise Turquoise",
    "rows": 5,
    "cols": 5,
    "archPattern": "open",
    "missionType": "sanctuary",
    "goldenRelicIndex": -1,
    "isBreather": true,
    "isChapterFinale": false,
    "observeSeconds": 5,
    "timeLimitSec": 63,
    "maxTries": 5,
    "obstacles": [
      {
        "r": 1,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 2,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "pearl_crown",
        "isGolden": false
      }
    ],
    "relicIds": [
      "trident_shell",
      "pearl_crown",
      "stone_compass",
      "eagle_crest",
      "trident_shell",
      "pearl_crown"
    ]
  },
  {
    "id": 86,
    "chapterId": 9,
    "name": "Belvédère Marin",
    "rows": 6,
    "cols": 5,
    "archPattern": "split_channel",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.8,
    "timeLimitSec": 68,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 5,
        "c": 2
      },
      {
        "r": 3,
        "c": 3
      }
    ],
    "crusts": [
      {
        "r": 1,
        "c": 3
      },
      {
        "r": 2,
        "c": 4
      },
      {
        "r": 5,
        "c": 4
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 3,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 1,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 4,
        "relicId": "trident_shell",
        "isGolden": false
      }
    ],
    "relicIds": [
      "pearl_crown",
      "stone_compass",
      "eagle_crest",
      "trident_shell",
      "pearl_crown",
      "stone_compass",
      "eagle_crest",
      "trident_shell"
    ]
  },
  {
    "id": 87,
    "chapterId": 9,
    "name": "Portail des Vagues",
    "rows": 5,
    "cols": 5,
    "archPattern": "diagonal_ridge",
    "missionType": "golden_relic",
    "goldenRelicIndex": 5,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.5,
    "timeLimitSec": 58,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 1,
        "c": 3
      },
      {
        "r": 3,
        "c": 1
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "eagle_crest",
        "isGolden": true
      },
      {
        "r": 4,
        "c": 4,
        "relicId": "trident_shell",
        "isGolden": false
      }
    ],
    "relicIds": [
      "stone_compass",
      "eagle_crest",
      "trident_shell",
      "pearl_crown",
      "stone_compass",
      "eagle_crest",
      "trident_shell"
    ]
  },
  {
    "id": 88,
    "chapterId": 9,
    "name": "Promontoire d’Azur",
    "rows": 6,
    "cols": 5,
    "archPattern": "center_pillar",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.3,
    "timeLimitSec": 63,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 3,
        "c": 2
      },
      {
        "r": 3,
        "c": 1
      }
    ],
    "crusts": [
      {
        "r": 5,
        "c": 3
      },
      {
        "r": 1,
        "c": 0
      },
      {
        "r": 5,
        "c": 4
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 2,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 3,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 0,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 0,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 1,
        "relicId": "stone_compass",
        "isGolden": false
      }
    ],
    "relicIds": [
      "eagle_crest",
      "trident_shell",
      "pearl_crown",
      "stone_compass",
      "eagle_crest",
      "trident_shell",
      "pearl_crown",
      "stone_compass"
    ]
  },
  {
    "id": 89,
    "chapterId": 9,
    "name": "Ruines de la Marée",
    "rows": 5,
    "cols": 5,
    "archPattern": "checker_posts",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.5,
    "timeLimitSec": 58,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 1,
        "c": 1
      },
      {
        "r": 3,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "trident_shell",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "stone_compass",
        "isGolden": false
      }
    ],
    "relicIds": [
      "trident_shell",
      "pearl_crown",
      "stone_compass",
      "eagle_crest",
      "trident_shell",
      "pearl_crown",
      "stone_compass"
    ]
  },
  {
    "id": 90,
    "chapterId": 9,
    "name": "Phare des Brumes",
    "rows": 6,
    "cols": 5,
    "archPattern": "twin_wings",
    "missionType": "sanctuary",
    "goldenRelicIndex": 3,
    "isBreather": false,
    "isChapterFinale": true,
    "observeSeconds": 4.8,
    "timeLimitSec": 78,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 5,
        "c": 2
      },
      {
        "r": 3,
        "c": 3
      }
    ],
    "crusts": [
      {
        "r": 4,
        "c": 4
      },
      {
        "r": 2,
        "c": 4
      },
      {
        "r": 1,
        "c": 2
      },
      {
        "r": 3,
        "c": 4
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 3,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 4,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "trident_shell",
        "isGolden": true
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "pearl_crown",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "stone_compass",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 0,
        "relicId": "eagle_crest",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 4,
        "relicId": "trident_shell",
        "isGolden": false
      }
    ],
    "relicIds": [
      "pearl_crown",
      "stone_compass",
      "eagle_crest",
      "trident_shell",
      "pearl_crown",
      "stone_compass",
      "eagle_crest",
      "trident_shell"
    ]
  },
  {
    "id": 91,
    "chapterId": 10,
    "name": "Porte des Nuages",
    "rows": 5,
    "cols": 5,
    "archPattern": "split_channel",
    "missionType": "golden_relic",
    "goldenRelicIndex": 5,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.3,
    "timeLimitSec": 58,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 4,
        "c": 2
      },
      {
        "r": 3,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "lost_chalice",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 1,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 4,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "lost_chalice",
        "isGolden": true
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "sun_medallion",
        "isGolden": false
      }
    ],
    "relicIds": [
      "lost_chalice",
      "sun_medallion",
      "astrolabe",
      "forest_crown",
      "obsidian_idol",
      "lost_chalice",
      "sun_medallion"
    ]
  },
  {
    "id": 92,
    "chapterId": 10,
    "name": "Terrasse d’Émeraude",
    "rows": 6,
    "cols": 6,
    "archPattern": "diagonal_ridge",
    "missionType": "blitz",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.1,
    "timeLimitSec": 60,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 1,
        "c": 4
      },
      {
        "r": 4,
        "c": 1
      }
    ],
    "crusts": [
      {
        "r": 3,
        "c": 3
      }
    ],
    "relicPositions": [
      {
        "r": 1,
        "c": 2,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "lost_chalice",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 5,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 2,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 4,
        "relicId": "forest_crown",
        "isGolden": false
      }
    ],
    "relicIds": [
      "sun_medallion",
      "astrolabe",
      "forest_crown",
      "obsidian_idol",
      "lost_chalice",
      "sun_medallion",
      "astrolabe",
      "forest_crown"
    ]
  },
  {
    "id": 93,
    "chapterId": 10,
    "name": "Pont des Cascades",
    "rows": 5,
    "cols": 5,
    "archPattern": "center_pillar",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.3,
    "timeLimitSec": 58,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 2,
        "c": 2
      },
      {
        "r": 2,
        "c": 1
      },
      {
        "r": 3,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 4,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 4,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 1,
        "relicId": "lost_chalice",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 1,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 4,
        "relicId": "forest_crown",
        "isGolden": false
      }
    ],
    "relicIds": [
      "astrolabe",
      "forest_crown",
      "obsidian_idol",
      "lost_chalice",
      "sun_medallion",
      "astrolabe",
      "forest_crown"
    ]
  },
  {
    "id": 94,
    "chapterId": 10,
    "name": "Pavillon de Jade",
    "rows": 6,
    "cols": 6,
    "archPattern": "checker_posts",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.6,
    "timeLimitSec": 67,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 1,
        "c": 1
      },
      {
        "r": 4,
        "c": 4
      }
    ],
    "crusts": [
      {
        "r": 5,
        "c": 0
      },
      {
        "r": 1,
        "c": 3
      }
    ],
    "relicPositions": [
      {
        "r": 1,
        "c": 0,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 3,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 5,
        "relicId": "lost_chalice",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 1,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 5,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 5,
        "relicId": "lost_chalice",
        "isGolden": false
      }
    ],
    "relicIds": [
      "forest_crown",
      "obsidian_idol",
      "lost_chalice",
      "sun_medallion",
      "astrolabe",
      "forest_crown",
      "obsidian_idol",
      "lost_chalice"
    ]
  },
  {
    "id": 95,
    "chapterId": 10,
    "name": "Cour des Aigles",
    "rows": 5,
    "cols": 5,
    "archPattern": "twin_wings",
    "missionType": "sanctuary",
    "goldenRelicIndex": -1,
    "isBreather": true,
    "isChapterFinale": false,
    "observeSeconds": 4.7,
    "timeLimitSec": 63,
    "maxTries": 5,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 4,
        "c": 2
      },
      {
        "r": 1,
        "c": 3
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 3,
        "relicId": "lost_chalice",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 4,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "obsidian_idol",
        "isGolden": false
      }
    ],
    "relicIds": [
      "obsidian_idol",
      "lost_chalice",
      "sun_medallion",
      "astrolabe",
      "forest_crown",
      "obsidian_idol"
    ]
  },
  {
    "id": 96,
    "chapterId": 10,
    "name": "Galerie Céleste",
    "rows": 6,
    "cols": 6,
    "archPattern": "corners",
    "missionType": "crust_break",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.6,
    "timeLimitSec": 68,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 5
      }
    ],
    "crusts": [
      {
        "r": 2,
        "c": 2
      },
      {
        "r": 1,
        "c": 2
      },
      {
        "r": 4,
        "c": 3
      }
    ],
    "relicPositions": [
      {
        "r": 1,
        "c": 1,
        "relicId": "lost_chalice",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 4,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 0,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 3,
        "relicId": "lost_chalice",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 4,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 5,
        "relicId": "astrolabe",
        "isGolden": false
      }
    ],
    "relicIds": [
      "lost_chalice",
      "sun_medallion",
      "astrolabe",
      "forest_crown",
      "obsidian_idol",
      "lost_chalice",
      "sun_medallion",
      "astrolabe"
    ]
  },
  {
    "id": 97,
    "chapterId": 10,
    "name": "Sanctuaire d’Or",
    "rows": 5,
    "cols": 5,
    "archPattern": "courtyard",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.3,
    "timeLimitSec": 58,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 0
      },
      {
        "r": 0,
        "c": 4
      },
      {
        "r": 3,
        "c": 1
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 1,
        "c": 4,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 2,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 1,
        "relicId": "lost_chalice",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 3,
        "relicId": "astrolabe",
        "isGolden": false
      }
    ],
    "relicIds": [
      "sun_medallion",
      "astrolabe",
      "forest_crown",
      "obsidian_idol",
      "lost_chalice",
      "sun_medallion",
      "astrolabe"
    ]
  },
  {
    "id": 98,
    "chapterId": 10,
    "name": "Escalier du Sommet",
    "rows": 6,
    "cols": 6,
    "archPattern": "open",
    "missionType": "classic",
    "goldenRelicIndex": -1,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.6,
    "timeLimitSec": 68,
    "maxTries": 3,
    "obstacles": [],
    "crusts": [
      {
        "r": 4,
        "c": 4
      },
      {
        "r": 3,
        "c": 4
      },
      {
        "r": 0,
        "c": 0
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 0,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 2,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 0,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 2,
        "relicId": "lost_chalice",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 3,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 2,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 3,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 5,
        "relicId": "obsidian_idol",
        "isGolden": false
      }
    ],
    "relicIds": [
      "astrolabe",
      "forest_crown",
      "obsidian_idol",
      "lost_chalice",
      "sun_medallion",
      "astrolabe",
      "forest_crown",
      "obsidian_idol"
    ]
  },
  {
    "id": 99,
    "chapterId": 10,
    "name": "Veille des Brumes",
    "rows": 5,
    "cols": 5,
    "archPattern": "split_channel",
    "missionType": "golden_relic",
    "goldenRelicIndex": 6,
    "isBreather": false,
    "isChapterFinale": false,
    "observeSeconds": 4.3,
    "timeLimitSec": 58,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 0,
        "c": 2
      },
      {
        "r": 4,
        "c": 2
      }
    ],
    "crusts": [],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 1,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "lost_chalice",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 0,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 3,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 4,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 4,
        "c": 0,
        "relicId": "obsidian_idol",
        "isGolden": true
      }
    ],
    "relicIds": [
      "forest_crown",
      "obsidian_idol",
      "lost_chalice",
      "sun_medallion",
      "astrolabe",
      "forest_crown",
      "obsidian_idol"
    ]
  },
  {
    "id": 100,
    "chapterId": 10,
    "name": "Cité Perdue des Brumes",
    "rows": 6,
    "cols": 6,
    "archPattern": "diagonal_ridge",
    "missionType": "sanctuary",
    "goldenRelicIndex": 8,
    "isBreather": false,
    "isChapterFinale": true,
    "observeSeconds": 4.9,
    "timeLimitSec": 83,
    "maxTries": 3,
    "obstacles": [
      {
        "r": 1,
        "c": 4
      },
      {
        "r": 4,
        "c": 1
      },
      {
        "r": 3,
        "c": 1
      }
    ],
    "crusts": [
      {
        "r": 2,
        "c": 1
      },
      {
        "r": 3,
        "c": 4
      },
      {
        "r": 0,
        "c": 1
      },
      {
        "r": 3,
        "c": 0
      }
    ],
    "relicPositions": [
      {
        "r": 0,
        "c": 1,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 3,
        "relicId": "lost_chalice",
        "isGolden": false
      },
      {
        "r": 0,
        "c": 5,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 1,
        "c": 2,
        "relicId": "astrolabe",
        "isGolden": false
      },
      {
        "r": 2,
        "c": 4,
        "relicId": "forest_crown",
        "isGolden": false
      },
      {
        "r": 3,
        "c": 5,
        "relicId": "obsidian_idol",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 0,
        "relicId": "lost_chalice",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 2,
        "relicId": "sun_medallion",
        "isGolden": false
      },
      {
        "r": 5,
        "c": 4,
        "relicId": "astrolabe",
        "isGolden": true
      }
    ],
    "relicIds": [
      "obsidian_idol",
      "lost_chalice",
      "sun_medallion",
      "astrolabe",
      "forest_crown",
      "obsidian_idol",
      "lost_chalice",
      "sun_medallion",
      "astrolabe"
    ]
  }
]);
