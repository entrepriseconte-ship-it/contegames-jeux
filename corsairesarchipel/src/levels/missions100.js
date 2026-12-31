// Les Corsaires de l'Archipel — Campagne Complète 100 Missions Uniques (5 Zones × 20 Missions)
// Généré par tools/build_100_missions.mjs — Zéro niveau copier-coller, 12 archétypes variés (Abordage Royal Navy, Pillage & Trésor Enterré, Carte au Trésor, Naufragés, Forts...).
import { setCampaignMissions } from './missionsData.js';

export const CAMPAIGN_100 = [
  {
    "id": 1,
    "zoneId": 1,
    "indexInZone": 1,
    "type": "duel",
    "titleKey": "m_type_duel",
    "nameFr": "Baptême du Lagon",
    "timeLimit": 230,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 1.49,
    "windStrength": 1.1,
    "rewardGold": 126,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 34,
      "heading": -0.14
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": -24,
        "z": -116,
        "scale": 2.35,
        "radius": 22
      },
      {
        "kind": "island_reef.glb",
        "x": -72,
        "z": -30,
        "scale": 1.55,
        "radius": 10
      },
      {
        "kind": "fort_coastal.glb",
        "x": 56,
        "z": -125,
        "scale": 1.85,
        "radius": 14,
        "friendly": true
      },
      {
        "kind": "island_tropical.glb",
        "x": 105,
        "z": -65,
        "scale": 1.9,
        "radius": 18
      },
      {
        "kind": "island_reef.glb",
        "x": 92,
        "z": 22,
        "scale": 1.35,
        "radius": 9
      }
    ],
    "enemies": [
      {
        "id": "e1_1",
        "nameFr": "Brigantin Écarlate",
        "model": "ship_brig_enemy.glb",
        "x": 11,
        "z": -18,
        "heading": -1.1309733552923256,
        "hp": 760,
        "speed": 10.2,
        "turnRate": 0.72,
        "cannonDamage": 42,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": true
  },
  {
    "id": 2,
    "zoneId": 1,
    "indexInZone": 2,
    "type": "boarding",
    "titleKey": "m_type_boarding",
    "nameFr": "Abordage du Galion Anglais",
    "timeLimit": 230,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 3.02,
    "windStrength": 1.1,
    "rewardGold": 137,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 121,
        "z": -16,
        "scale": 2.28,
        "radius": 19,
        "rotY": 5.62
      },
      {
        "kind": "island_reef.glb",
        "x": -62,
        "z": 58,
        "scale": 2.07,
        "radius": 11,
        "rotY": 5.62
      },
      {
        "kind": "island_tropical.glb",
        "x": -111,
        "z": -61,
        "scale": 1.91,
        "radius": 19,
        "rotY": 0.77
      },
      {
        "kind": "island_reef.glb",
        "x": 36,
        "z": -101,
        "scale": 1.83,
        "radius": 11,
        "rotY": 2.55
      }
    ],
    "enemies": [
      {
        "id": "royal_2_0",
        "nameFr": "HMS Britannia",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": 12,
        "z": -24,
        "heading": -1.319468914507713,
        "hp": 813,
        "speed": 9.649999999999999,
        "turnRate": 0.68,
        "cannonDamage": 40,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 3,
    "zoneId": 1,
    "indexInZone": 3,
    "type": "plunder_bury",
    "titleKey": "m_type_plunder_bury",
    "nameFr": "Pillage & Trésor Enterré",
    "timeLimit": 230,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 1.99,
    "windStrength": 1.1,
    "rewardGold": 148,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 118,
        "z": 19,
        "scale": 2.26,
        "radius": 11,
        "rotY": 1.91
      },
      {
        "kind": "island_tropical.glb",
        "x": -27,
        "z": 101,
        "scale": 1.65,
        "radius": 19,
        "rotY": 5.88
      },
      {
        "kind": "island_reef.glb",
        "x": -82,
        "z": 5,
        "scale": 2.37,
        "radius": 11,
        "rotY": 5.86
      },
      {
        "kind": "island_tropical.glb",
        "x": -123,
        "z": -126,
        "scale": 1.6,
        "radius": 19,
        "rotY": 5.79
      },
      {
        "kind": "island_reef.glb",
        "x": 118,
        "z": -97,
        "scale": 1.81,
        "radius": 11,
        "rotY": 5.78
      }
    ],
    "enemies": [
      {
        "id": "merchant_3",
        "nameFr": "Caravelle de Londres",
        "model": "ship_convoy.glb",
        "faction": "english",
        "isMerchant": true,
        "hasTreasure": true,
        "x": 14,
        "z": -38,
        "heading": -1.0995574287564276,
        "hp": 759,
        "speed": 8.5,
        "turnRate": 0.62,
        "cannonDamage": 33,
        "reload": 4.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_guard_3",
        "nameFr": "HMS Albion",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": -34,
        "z": -58,
        "heading": 1.8849555921538759,
        "hp": 499,
        "speed": 11.15,
        "turnRate": 0.82,
        "cannonDamage": 33,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 1
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 4,
    "zoneId": 1,
    "indexInZone": 4,
    "type": "map_treasure",
    "titleKey": "m_type_map_treasure",
    "nameFr": "La Carte au Trésor Volée",
    "timeLimit": 230,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 1.29,
    "windStrength": 1.1,
    "rewardGold": 159,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 112,
        "z": 5,
        "scale": 2.28,
        "radius": 19,
        "rotY": 5.98
      },
      {
        "kind": "island_reef.glb",
        "x": 27,
        "z": 73,
        "scale": 1.95,
        "radius": 11,
        "rotY": 0.41
      },
      {
        "kind": "island_tropical.glb",
        "x": -111,
        "z": 43,
        "scale": 1.85,
        "radius": 19,
        "rotY": 2.48
      },
      {
        "kind": "island_reef.glb",
        "x": -105,
        "z": -107,
        "scale": 2.12,
        "radius": 11,
        "rotY": 1.61
      },
      {
        "kind": "island_tropical.glb",
        "x": -20,
        "z": -107,
        "scale": 2.28,
        "radius": 19,
        "rotY": 5.73
      },
      {
        "kind": "island_reef.glb",
        "x": 82,
        "z": -147,
        "scale": 2.11,
        "radius": 11,
        "rotY": 1.08
      }
    ],
    "enemies": [
      {
        "id": "map_carrier_4",
        "nameFr": "Frégate Royale",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": -10,
        "z": -44,
        "heading": 1.413716694115407,
        "hp": 833,
        "speed": 10.200000000000001,
        "turnRate": 0.72,
        "cannonDamage": 39,
        "reload": 4.12,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 5,
    "zoneId": 1,
    "indexInZone": 5,
    "type": "rescue",
    "titleKey": "m_type_rescue",
    "nameFr": "Sauvetage des Naufragés",
    "timeLimit": 230,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 1.42,
    "windStrength": 1.1,
    "rewardGold": 170,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 82,
        "z": -14,
        "scale": 2.07,
        "radius": 11,
        "rotY": 2.48
      },
      {
        "kind": "island_tropical.glb",
        "x": -63,
        "z": 115,
        "scale": 1.97,
        "radius": 19,
        "rotY": 1.2
      },
      {
        "kind": "island_reef.glb",
        "x": -147,
        "z": -47,
        "scale": 1.47,
        "radius": 11,
        "rotY": 2.12
      },
      {
        "kind": "island_tropical.glb",
        "x": 67,
        "z": -103,
        "scale": 2.32,
        "radius": 19,
        "rotY": 0.54
      }
    ],
    "enemies": [
      {
        "id": "patrol_5",
        "nameFr": "Frégate de la Couronne",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": 22,
        "z": -64,
        "heading": 2.5132741228718345,
        "hp": 486,
        "speed": 10.95,
        "turnRate": 0.82,
        "cannonDamage": 28,
        "reload": 4.3,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [
      {
        "id": "castaway_5_0",
        "x": -33,
        "z": -17
      },
      {
        "id": "castaway_5_1",
        "x": 35,
        "z": -45
      },
      {
        "id": "castaway_5_2",
        "x": -8,
        "z": -93
      }
    ],
    "treasureSite": null,
    "isBreath": true,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 6,
    "zoneId": 1,
    "indexInZone": 6,
    "type": "fort_treasure",
    "titleKey": "m_type_fort_treasure",
    "nameFr": "Assaut du Fort & Trésor",
    "timeLimit": 230,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 5.36,
    "windStrength": 1.1,
    "rewardGold": 181,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 50,
        "z": 5,
        "scale": 1.69,
        "radius": 19,
        "rotY": 1.53
      },
      {
        "kind": "island_reef.glb",
        "x": -35,
        "z": 73,
        "scale": 1.74,
        "radius": 11,
        "rotY": 2.93
      },
      {
        "kind": "island_tropical.glb",
        "x": -84,
        "z": -14,
        "scale": 2,
        "radius": 19,
        "rotY": 4.39
      },
      {
        "kind": "island_reef.glb",
        "x": -43,
        "z": -115,
        "scale": 1.78,
        "radius": 11,
        "rotY": 5.77
      },
      {
        "kind": "island_tropical.glb",
        "x": 85,
        "z": -165,
        "scale": 1.75,
        "radius": 19,
        "rotY": 6.17
      }
    ],
    "enemies": [
      {
        "id": "fort_guard_6",
        "nameFr": "HMS Sovereign",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": -28,
        "z": -48,
        "heading": 1.7278759594743864,
        "hp": 629,
        "speed": 10.549999999999999,
        "turnRate": 0.78,
        "cannonDamage": 41,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_6_0",
        "nameFr": "Fort Royal 6",
        "x": 16,
        "z": -92,
        "radius": 14,
        "hp": 944,
        "cannonDamage": 48,
        "reload": 4.1
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 7,
    "zoneId": 1,
    "indexInZone": 7,
    "type": "gauntlet",
    "titleKey": "m_type_gauntlet",
    "nameFr": "Embouchure Claire",
    "timeLimit": 108,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 0.84,
    "windStrength": 1.1,
    "rewardGold": 192,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 86,
        "z": 1,
        "scale": 2.2,
        "radius": 11,
        "rotY": 0.21
      },
      {
        "kind": "island_tropical.glb",
        "x": 14,
        "z": 138,
        "scale": 1.79,
        "radius": 19,
        "rotY": 1.24
      },
      {
        "kind": "island_reef.glb",
        "x": -66,
        "z": 13,
        "scale": 1.87,
        "radius": 11,
        "rotY": 2.31
      },
      {
        "kind": "island_tropical.glb",
        "x": -156,
        "z": -42,
        "scale": 1.88,
        "radius": 19,
        "rotY": 2.26
      },
      {
        "kind": "island_reef.glb",
        "x": -51,
        "z": -141,
        "scale": 2.06,
        "radius": 11,
        "rotY": 5.08
      },
      {
        "kind": "island_tropical.glb",
        "x": 101,
        "z": -77,
        "scale": 1.68,
        "radius": 19,
        "rotY": 3.53
      }
    ],
    "enemies": [
      {
        "id": "chaser_7_0",
        "nameFr": "Hirondelle Noire",
        "model": "ship_schooner.glb",
        "x": 34,
        "z": -45,
        "heading": 2.199114857512855,
        "hp": 651,
        "speed": 12.5,
        "turnRate": 0.9,
        "cannonDamage": 38,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [
      {
        "x": -15,
        "z": -16,
        "radius": 19
      },
      {
        "x": -44,
        "z": -50,
        "radius": 19
      },
      {
        "x": -8,
        "z": -84,
        "radius": 19
      }
    ],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 8,
    "zoneId": 1,
    "indexInZone": 8,
    "type": "escort",
    "titleKey": "m_type_escort",
    "nameFr": "Criques Jumelles",
    "timeLimit": 230,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 1.07,
    "windStrength": 1.1,
    "rewardGold": 203,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 131,
        "z": 56,
        "scale": 2.16,
        "radius": 19,
        "rotY": 3.99
      },
      {
        "kind": "island_reef.glb",
        "x": -25,
        "z": 117,
        "scale": 2.39,
        "radius": 11,
        "rotY": 1.62
      },
      {
        "kind": "island_tropical.glb",
        "x": -140,
        "z": -72,
        "scale": 1.5,
        "radius": 19,
        "rotY": 0.49
      },
      {
        "kind": "island_reef.glb",
        "x": 64,
        "z": -153,
        "scale": 1.77,
        "radius": 11,
        "rotY": 2.62
      }
    ],
    "enemies": [
      {
        "id": "raider_8_0",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": -4,
        "z": -52,
        "heading": 3.141592653589793,
        "hp": 621,
        "speed": 11.8,
        "turnRate": 0.85,
        "cannonDamage": 41,
        "reload": 4.1,
        "behavior": "hunt_convoy"
      },
      {
        "id": "raider_8_1",
        "nameFr": "Lame Rapide",
        "model": "ship_brig_enemy.glb",
        "x": 40,
        "z": -86,
        "heading": 3.141592653589793,
        "hp": 621,
        "speed": 11.8,
        "turnRate": 0.85,
        "cannonDamage": 41,
        "reload": 4.1,
        "behavior": "hunt_convoy"
      }
    ],
    "convoy": {
      "x": -16,
      "z": 18,
      "heading": 0,
      "speed": 7.4,
      "hp": 1100,
      "waypoints": [
        {
          "x": -12,
          "z": -48
        },
        {
          "x": 14,
          "z": -112
        },
        {
          "x": 0,
          "z": -172
        }
      ]
    },
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 9,
    "zoneId": 1,
    "indexInZone": 9,
    "type": "ambush",
    "titleKey": "m_type_ambush",
    "nameFr": "Brise des Alizés",
    "timeLimit": 135,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 2.13,
    "windStrength": 1.1,
    "rewardGold": 214,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 130,
        "z": 58,
        "scale": 2.29,
        "radius": 11,
        "rotY": 5.34
      },
      {
        "kind": "island_tropical.glb",
        "x": -4,
        "z": 87,
        "scale": 2.29,
        "radius": 19,
        "rotY": 0.95
      },
      {
        "kind": "island_reef.glb",
        "x": -138,
        "z": -13,
        "scale": 2.12,
        "radius": 11,
        "rotY": 2.15
      },
      {
        "kind": "island_tropical.glb",
        "x": -80,
        "z": -97,
        "scale": 2.32,
        "radius": 19,
        "rotY": 2.34
      },
      {
        "kind": "island_reef.glb",
        "x": 33,
        "z": -109,
        "scale": 2.38,
        "radius": 11,
        "rotY": 1.39
      }
    ],
    "enemies": [
      {
        "id": "e_9_0",
        "nameFr": "Épervier",
        "model": "ship_brig_enemy.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 714,
        "speed": 10.549999999999999,
        "turnRate": 0.74,
        "cannonDamage": 45,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_9_1",
        "nameFr": "Brigantin Écarlate",
        "model": "ship_brig_enemy.glb",
        "x": 0,
        "z": -86,
        "heading": -3.141592653589793,
        "hp": 714,
        "speed": 10.549999999999999,
        "turnRate": 0.74,
        "cannonDamage": 45,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 10,
    "zoneId": 1,
    "indexInZone": 10,
    "type": "boss",
    "titleKey": "m_type_boss",
    "nameFr": "Défi du Faucon",
    "timeLimit": 270,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 5.72,
    "windStrength": 1.1,
    "rewardGold": 365,
    "rewardSapphires": 18,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 95,
        "z": -17,
        "scale": 1.83,
        "radius": 19,
        "rotY": 5.6
      },
      {
        "kind": "island_reef.glb",
        "x": 22,
        "z": 73,
        "scale": 2.19,
        "radius": 11,
        "rotY": 5.23
      },
      {
        "kind": "island_tropical.glb",
        "x": -140,
        "z": 55,
        "scale": 2.27,
        "radius": 19,
        "rotY": 0.92
      },
      {
        "kind": "island_reef.glb",
        "x": -95,
        "z": -55,
        "scale": 1.54,
        "radius": 11,
        "rotY": 2.69
      },
      {
        "kind": "island_tropical.glb",
        "x": -31,
        "z": -109,
        "scale": 2.19,
        "radius": 19,
        "rotY": 3.78
      },
      {
        "kind": "island_reef.glb",
        "x": 68,
        "z": -71,
        "scale": 2.14,
        "radius": 11,
        "rotY": 4.07
      }
    ],
    "enemies": [
      {
        "id": "boss_10",
        "nameFr": "Galion Impérial",
        "model": "ship_frigate.glb",
        "x": 14,
        "z": -62,
        "heading": 2.0420352248333655,
        "hp": 2028,
        "speed": 10.4,
        "turnRate": 0.68,
        "cannonDamage": 85,
        "reload": 3.8799999999999994,
        "behavior": "orbit_broadside",
        "isBoss": true
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": true,
    "tutorTips": false
  },
  {
    "id": 11,
    "zoneId": 1,
    "indexInZone": 11,
    "type": "boarding",
    "titleKey": "m_type_boarding",
    "nameFr": "Abordage des Sirènes",
    "timeLimit": 230,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 0.64,
    "windStrength": 1.1,
    "rewardGold": 236,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 54,
        "z": 5,
        "scale": 1.83,
        "radius": 11,
        "rotY": 1.26
      },
      {
        "kind": "island_tropical.glb",
        "x": -61,
        "z": 132,
        "scale": 1.93,
        "radius": 19,
        "rotY": 0.67
      },
      {
        "kind": "island_reef.glb",
        "x": -102,
        "z": -29,
        "scale": 1.85,
        "radius": 11,
        "rotY": 5.04
      },
      {
        "kind": "island_tropical.glb",
        "x": 50,
        "z": -91,
        "scale": 2.06,
        "radius": 19,
        "rotY": 4.77
      }
    ],
    "enemies": [
      {
        "id": "royal_11_0",
        "nameFr": "Galion Royal Anglais",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": 1,
        "z": -54,
        "heading": 2.356194490192345,
        "hp": 1221,
        "speed": 9.649999999999999,
        "turnRate": 0.68,
        "cannonDamage": 54,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 12,
    "zoneId": 1,
    "indexInZone": 12,
    "type": "plunder_bury",
    "titleKey": "m_type_plunder_bury",
    "nameFr": "Butin des Phares du Sud",
    "timeLimit": 230,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 2.85,
    "windStrength": 1.1,
    "rewardGold": 247,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 140,
        "z": 46,
        "scale": 1.84,
        "radius": 19,
        "rotY": 1.52
      },
      {
        "kind": "island_reef.glb",
        "x": -3,
        "z": 89,
        "scale": 2.12,
        "radius": 11,
        "rotY": 0.2
      },
      {
        "kind": "island_tropical.glb",
        "x": -161,
        "z": -29,
        "scale": 1.95,
        "radius": 19,
        "rotY": 1.18
      },
      {
        "kind": "island_reef.glb",
        "x": -94,
        "z": -97,
        "scale": 1.68,
        "radius": 11,
        "rotY": 0.09
      },
      {
        "kind": "island_tropical.glb",
        "x": 123,
        "z": -129,
        "scale": 1.91,
        "radius": 19,
        "rotY": 5.89
      }
    ],
    "enemies": [
      {
        "id": "merchant_12",
        "nameFr": "Trésorier Royal",
        "model": "ship_convoy.glb",
        "faction": "english",
        "isMerchant": true,
        "hasTreasure": true,
        "x": 14,
        "z": -38,
        "heading": -1.0995574287564276,
        "hp": 1023,
        "speed": 8.5,
        "turnRate": 0.62,
        "cannonDamage": 44,
        "reload": 4.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_guard_12",
        "nameFr": "Frégate de la Couronne",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": -34,
        "z": -58,
        "heading": 1.8849555921538759,
        "hp": 673,
        "speed": 11.15,
        "turnRate": 0.82,
        "cannonDamage": 44,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 13,
    "zoneId": 1,
    "indexInZone": 13,
    "type": "rescue",
    "titleKey": "m_type_rescue",
    "nameFr": "Naufragés des Voiles Blanches",
    "timeLimit": 230,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 4.32,
    "windStrength": 1.1,
    "rewardGold": 258,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 86,
        "z": 45,
        "scale": 2.13,
        "radius": 11,
        "rotY": 5.94
      },
      {
        "kind": "island_tropical.glb",
        "x": 15,
        "z": 134,
        "scale": 1.98,
        "radius": 19,
        "rotY": 0.68
      },
      {
        "kind": "island_reef.glb",
        "x": -69,
        "z": 51,
        "scale": 1.86,
        "radius": 11,
        "rotY": 2.35
      },
      {
        "kind": "island_tropical.glb",
        "x": -98,
        "z": -69,
        "scale": 1.59,
        "radius": 19,
        "rotY": 2.43
      },
      {
        "kind": "island_reef.glb",
        "x": -36,
        "z": -181,
        "scale": 1.47,
        "radius": 11,
        "rotY": 3.62
      },
      {
        "kind": "island_tropical.glb",
        "x": 152,
        "z": -97,
        "scale": 2.29,
        "radius": 19,
        "rotY": 2.73
      }
    ],
    "enemies": [
      {
        "id": "patrol_13",
        "nameFr": "HMS Vanguard",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": 22,
        "z": -64,
        "heading": 2.5132741228718345,
        "hp": 782,
        "speed": 10.95,
        "turnRate": 0.82,
        "cannonDamage": 45,
        "reload": 4.3,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [
      {
        "id": "castaway_13_0",
        "x": -30,
        "z": -9
      },
      {
        "id": "castaway_13_1",
        "x": 40,
        "z": -49
      },
      {
        "id": "castaway_13_2",
        "x": 2,
        "z": -93
      }
    ],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 14,
    "zoneId": 1,
    "indexInZone": 14,
    "type": "fort",
    "titleKey": "m_type_fort",
    "nameFr": "Baie de Nacre",
    "timeLimit": 230,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 4.81,
    "windStrength": 1.1,
    "rewardGold": 269,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 58,
        "z": 7,
        "scale": 1.83,
        "radius": 19,
        "rotY": 2.63
      },
      {
        "kind": "island_reef.glb",
        "x": -62,
        "z": 122,
        "scale": 1.98,
        "radius": 11,
        "rotY": 3.1
      },
      {
        "kind": "island_tropical.glb",
        "x": -115,
        "z": -102,
        "scale": 1.62,
        "radius": 19,
        "rotY": 5.61
      },
      {
        "kind": "island_reef.glb",
        "x": 20,
        "z": -147,
        "scale": 1.75,
        "radius": 11,
        "rotY": 0.67
      }
    ],
    "enemies": [
      {
        "id": "guard_14_0",
        "nameFr": "Épervier",
        "model": "ship_brig_enemy.glb",
        "x": -26,
        "z": -46,
        "heading": 1.5707963267948966,
        "hp": 866,
        "speed": 11,
        "turnRate": 0.78,
        "cannonDamage": 56,
        "reload": 4,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_14_0",
        "nameFr": "Fortin 14",
        "x": 18,
        "z": -96,
        "radius": 14,
        "hp": 1268,
        "cannonDamage": 65,
        "reload": 4.1
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 15,
    "zoneId": 1,
    "indexInZone": 15,
    "type": "map_treasure",
    "titleKey": "m_type_map_treasure",
    "nameFr": "Carte de l’Éclaireur",
    "timeLimit": 230,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 1.61,
    "windStrength": 1.1,
    "rewardGold": 280,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 125,
        "z": 7,
        "scale": 2.37,
        "radius": 11,
        "rotY": 5.01
      },
      {
        "kind": "island_tropical.glb",
        "x": -12,
        "z": 141,
        "scale": 2.06,
        "radius": 19,
        "rotY": 0.3
      },
      {
        "kind": "island_reef.glb",
        "x": -117,
        "z": 12,
        "scale": 2.07,
        "radius": 11,
        "rotY": 1.88
      },
      {
        "kind": "island_tropical.glb",
        "x": -78,
        "z": -145,
        "scale": 1.68,
        "radius": 19,
        "rotY": 2.71
      },
      {
        "kind": "island_reef.glb",
        "x": 56,
        "z": -64,
        "scale": 1.59,
        "radius": 11,
        "rotY": 1.88
      }
    ],
    "enemies": [
      {
        "id": "map_carrier_15",
        "nameFr": "HMS Vanguard",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": -10,
        "z": -44,
        "heading": 1.413716694115407,
        "hp": 940,
        "speed": 10.200000000000001,
        "turnRate": 0.72,
        "cannonDamage": 44,
        "reload": 4.12,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 1
    },
    "isBreath": true,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 16,
    "zoneId": 1,
    "indexInZone": 16,
    "type": "ambush",
    "titleKey": "m_type_ambush",
    "nameFr": "Cercle des Atolls",
    "timeLimit": 135,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 4.21,
    "windStrength": 1.1,
    "rewardGold": 291,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 133,
        "z": 33,
        "scale": 2.13,
        "radius": 19,
        "rotY": 1.06
      },
      {
        "kind": "island_reef.glb",
        "x": 57,
        "z": 125,
        "scale": 2.39,
        "radius": 11,
        "rotY": 4.72
      },
      {
        "kind": "island_tropical.glb",
        "x": -145,
        "z": 32,
        "scale": 1.93,
        "radius": 19,
        "rotY": 5.37
      },
      {
        "kind": "island_reef.glb",
        "x": -140,
        "z": -116,
        "scale": 1.46,
        "radius": 11,
        "rotY": 2.75
      },
      {
        "kind": "island_tropical.glb",
        "x": -9,
        "z": -164,
        "scale": 2.19,
        "radius": 19,
        "rotY": 2.06
      },
      {
        "kind": "island_reef.glb",
        "x": 83,
        "z": -98,
        "scale": 1.48,
        "radius": 11,
        "rotY": 4.37
      }
    ],
    "enemies": [
      {
        "id": "e_16_0",
        "nameFr": "Corsaire de Fer",
        "model": "ship_brig_enemy.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 871,
        "speed": 10.549999999999999,
        "turnRate": 0.74,
        "cannonDamage": 55,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_16_1",
        "nameFr": "Vent Pourpre",
        "model": "ship_brig_enemy.glb",
        "x": 0,
        "z": -86,
        "heading": -3.141592653589793,
        "hp": 871,
        "speed": 10.549999999999999,
        "turnRate": 0.74,
        "cannonDamage": 55,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 17,
    "zoneId": 1,
    "indexInZone": 17,
    "type": "hunt",
    "titleKey": "m_type_hunt",
    "nameFr": "Goulet Turquoise",
    "timeLimit": 230,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 2.78,
    "windStrength": 1.1,
    "rewardGold": 302,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 92,
        "z": 8,
        "scale": 1.78,
        "radius": 11,
        "rotY": 5.29
      },
      {
        "kind": "island_tropical.glb",
        "x": -88,
        "z": 115,
        "scale": 1.79,
        "radius": 19,
        "rotY": 3.6
      },
      {
        "kind": "island_reef.glb",
        "x": -104,
        "z": -85,
        "scale": 1.62,
        "radius": 11,
        "rotY": 5.16
      },
      {
        "kind": "island_tropical.glb",
        "x": 14,
        "z": -181,
        "scale": 2.08,
        "radius": 19,
        "rotY": 4.44
      }
    ],
    "enemies": [
      {
        "id": "e_17_0",
        "nameFr": "Vent Pourpre",
        "model": "ship_brig_enemy.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 894,
        "speed": 10.549999999999999,
        "turnRate": 0.74,
        "cannonDamage": 57,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_17_1",
        "nameFr": "Requin Gris",
        "model": "ship_brig_enemy.glb",
        "x": 0,
        "z": -86,
        "heading": -3.141592653589793,
        "hp": 894,
        "speed": 10.549999999999999,
        "turnRate": 0.74,
        "cannonDamage": 57,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 18,
    "zoneId": 1,
    "indexInZone": 18,
    "type": "gauntlet",
    "titleKey": "m_type_gauntlet",
    "nameFr": "Course du Fort Vert",
    "timeLimit": 104,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 3.36,
    "windStrength": 1.1,
    "rewardGold": 313,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 87,
        "z": 17,
        "scale": 1.92,
        "radius": 19,
        "rotY": 5.48
      },
      {
        "kind": "island_reef.glb",
        "x": -25,
        "z": 103,
        "scale": 1.69,
        "radius": 11,
        "rotY": 1.8
      },
      {
        "kind": "island_tropical.glb",
        "x": -156,
        "z": 12,
        "scale": 2.36,
        "radius": 19,
        "rotY": 1.5
      },
      {
        "kind": "island_reef.glb",
        "x": -103,
        "z": -120,
        "scale": 1.92,
        "radius": 11,
        "rotY": 4.03
      },
      {
        "kind": "island_tropical.glb",
        "x": 113,
        "z": -117,
        "scale": 1.9,
        "radius": 19,
        "rotY": 0.89
      }
    ],
    "enemies": [
      {
        "id": "chaser_18_0",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": 34,
        "z": -45,
        "heading": 2.199114857512855,
        "hp": 891,
        "speed": 12.5,
        "turnRate": 0.9,
        "cannonDamage": 51,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [
      {
        "x": 18,
        "z": -16,
        "radius": 19
      },
      {
        "x": -34,
        "z": -50,
        "radius": 19
      },
      {
        "x": -36,
        "z": -84,
        "radius": 19
      },
      {
        "x": 14,
        "z": -118,
        "radius": 19
      }
    ],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 19,
    "zoneId": 1,
    "indexInZone": 19,
    "type": "fort_treasure",
    "titleKey": "m_type_fort_treasure",
    "nameFr": "Trésor des Palmes",
    "timeLimit": 230,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 3.37,
    "windStrength": 1.1,
    "rewardGold": 324,
    "rewardSapphires": 5,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 109,
        "z": 52,
        "scale": 2.11,
        "radius": 11,
        "rotY": 4.56
      },
      {
        "kind": "island_tropical.glb",
        "x": -6,
        "z": 118,
        "scale": 1.54,
        "radius": 19,
        "rotY": 0.77
      },
      {
        "kind": "island_reef.glb",
        "x": -59,
        "z": 27,
        "scale": 1.69,
        "radius": 11,
        "rotY": 0.17
      },
      {
        "kind": "island_tropical.glb",
        "x": -138,
        "z": -115,
        "scale": 2.04,
        "radius": 19,
        "rotY": 0.25
      },
      {
        "kind": "island_reef.glb",
        "x": -40,
        "z": -143,
        "scale": 1.46,
        "radius": 11,
        "rotY": 2.88
      },
      {
        "kind": "island_tropical.glb",
        "x": 126,
        "z": -92,
        "scale": 1.46,
        "radius": 19,
        "rotY": 3.61
      }
    ],
    "enemies": [
      {
        "id": "fort_guard_19",
        "nameFr": "Galion Royal Anglais",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": -28,
        "z": -48,
        "heading": 1.7278759594743864,
        "hp": 913,
        "speed": 10.549999999999999,
        "turnRate": 0.78,
        "cannonDamage": 60,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_19_0",
        "nameFr": "Fort Royal 19",
        "x": 16,
        "z": -92,
        "radius": 14,
        "hp": 1370,
        "cannonDamage": 70,
        "reload": 4.1
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 1
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 20,
    "zoneId": 1,
    "indexInZone": 20,
    "type": "boss",
    "titleKey": "m_type_boss",
    "nameFr": "Capitaine Varek",
    "timeLimit": 270,
    "weatherProgression": [
      "sunny",
      "sunny_clouds"
    ],
    "windAngle": 3.28,
    "windStrength": 1.1,
    "rewardGold": 475,
    "rewardSapphires": 18,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 108,
        "z": 42,
        "scale": 2.11,
        "radius": 19,
        "rotY": 5.95
      },
      {
        "kind": "island_reef.glb",
        "x": -58,
        "z": 95,
        "scale": 1.55,
        "radius": 11,
        "rotY": 1.44
      },
      {
        "kind": "island_tropical.glb",
        "x": -118,
        "z": -57,
        "scale": 1.83,
        "radius": 19,
        "rotY": 3.79
      },
      {
        "kind": "island_reef.glb",
        "x": 4,
        "z": -124,
        "scale": 1.76,
        "radius": 11,
        "rotY": 3.65
      }
    ],
    "enemies": [
      {
        "id": "boss_20",
        "nameFr": "Capitaine Varek le Faucon",
        "model": "ship_galleon_boss.glb",
        "x": 14,
        "z": -62,
        "heading": 2.0420352248333655,
        "hp": 3308,
        "speed": 10.4,
        "turnRate": 0.68,
        "cannonDamage": 110,
        "reload": 3.8799999999999994,
        "behavior": "orbit_broadside",
        "isBoss": true
      },
      {
        "id": "e_20_0",
        "nameFr": "Goélette Vive",
        "model": "ship_schooner.glb",
        "x": -42,
        "z": -82,
        "heading": 2.670353755551324,
        "hp": 1197,
        "speed": 12.7,
        "turnRate": 0.88,
        "cannonDamage": 74,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": true,
    "tutorTips": false
  },
  {
    "id": 21,
    "zoneId": 2,
    "indexInZone": 1,
    "type": "duel",
    "titleKey": "m_type_duel",
    "nameFr": "Cap des Cendres",
    "timeLimit": 230,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 5.07,
    "windStrength": 1.3,
    "rewardGold": 346,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_volcano.glb",
        "x": 155,
        "z": 47,
        "scale": 2.21,
        "radius": 19,
        "rotY": 4.87
      },
      {
        "kind": "island_reef.glb",
        "x": 35,
        "z": 136,
        "scale": 2.12,
        "radius": 11,
        "rotY": 1.09
      },
      {
        "kind": "island_tropical.glb",
        "x": -111,
        "z": 50,
        "scale": 1.95,
        "radius": 19,
        "rotY": 0.81
      },
      {
        "kind": "island_volcano.glb",
        "x": -123,
        "z": -91,
        "scale": 1.97,
        "radius": 19,
        "rotY": 4.96
      },
      {
        "kind": "island_reef.glb",
        "x": -9,
        "z": -113,
        "scale": 1.63,
        "radius": 11,
        "rotY": 2.06
      },
      {
        "kind": "island_tropical.glb",
        "x": 51,
        "z": -98,
        "scale": 2,
        "radius": 19,
        "rotY": 1.07
      }
    ],
    "enemies": [
      {
        "id": "e_21_0",
        "nameFr": "Corsaire de Fer",
        "model": "ship_brig_enemy.glb",
        "x": -33,
        "z": 34,
        "heading": 0.7704738984073634,
        "hp": 1141,
        "speed": 10.899999999999999,
        "turnRate": 0.74,
        "cannonDamage": 63,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 22,
    "zoneId": 2,
    "indexInZone": 2,
    "type": "boarding",
    "titleKey": "m_type_boarding",
    "nameFr": "Abordage de la Braise",
    "timeLimit": 230,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 2.89,
    "windStrength": 1.3,
    "rewardGold": 357,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 104,
        "z": 26,
        "scale": 1.84,
        "radius": 11,
        "rotY": 4.31
      },
      {
        "kind": "island_tropical.glb",
        "x": -57,
        "z": 89,
        "scale": 1.5,
        "radius": 19,
        "rotY": 4.48
      },
      {
        "kind": "island_volcano.glb",
        "x": -64,
        "z": -48,
        "scale": 1.96,
        "radius": 19,
        "rotY": 1.51
      },
      {
        "kind": "island_reef.glb",
        "x": 104,
        "z": -156,
        "scale": 1.72,
        "radius": 11,
        "rotY": 0.32
      }
    ],
    "enemies": [
      {
        "id": "royal_22_0",
        "nameFr": "HMS Sovereign",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": 15,
        "z": -54,
        "heading": 2.356194490192345,
        "hp": 1619,
        "speed": 10.1,
        "turnRate": 0.68,
        "cannonDamage": 72,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 23,
    "zoneId": 2,
    "indexInZone": 3,
    "type": "plunder_bury",
    "titleKey": "m_type_plunder_bury",
    "nameFr": "Butin des Goélettes",
    "timeLimit": 230,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 2.53,
    "windStrength": 1.3,
    "rewardGold": 368,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 104,
        "z": 7,
        "scale": 2.23,
        "radius": 19,
        "rotY": 0.24
      },
      {
        "kind": "island_volcano.glb",
        "x": -29,
        "z": 85,
        "scale": 1.71,
        "radius": 19,
        "rotY": 5.3
      },
      {
        "kind": "island_reef.glb",
        "x": -145,
        "z": 53,
        "scale": 2.21,
        "radius": 11,
        "rotY": 0.83
      },
      {
        "kind": "island_tropical.glb",
        "x": -101,
        "z": -118,
        "scale": 2.06,
        "radius": 19,
        "rotY": 0.17
      },
      {
        "kind": "island_volcano.glb",
        "x": 57,
        "z": -75,
        "scale": 2.13,
        "radius": 19,
        "rotY": 0.86
      }
    ],
    "enemies": [
      {
        "id": "merchant_23",
        "nameFr": "Marchand Royal",
        "model": "ship_convoy.glb",
        "faction": "english",
        "isMerchant": true,
        "hasTreasure": true,
        "x": 14,
        "z": -38,
        "heading": -1.0995574287564276,
        "hp": 1347,
        "speed": 8.799999999999999,
        "turnRate": 0.62,
        "cannonDamage": 58,
        "reload": 4.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_guard_23",
        "nameFr": "HMS Albion",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": -34,
        "z": -58,
        "heading": 1.8849555921538759,
        "hp": 885,
        "speed": 11.5,
        "turnRate": 0.82,
        "cannonDamage": 58,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 24,
    "zoneId": 2,
    "indexInZone": 4,
    "type": "map_treasure",
    "titleKey": "m_type_map_treasure",
    "nameFr": "Carte du Détroit Ardent",
    "timeLimit": 230,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 2.47,
    "windStrength": 1.3,
    "rewardGold": 379,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_volcano.glb",
        "x": 58,
        "z": 13,
        "scale": 2.23,
        "radius": 19,
        "rotY": 0.57
      },
      {
        "kind": "island_reef.glb",
        "x": 45,
        "z": 71,
        "scale": 1.62,
        "radius": 11,
        "rotY": 0.48
      },
      {
        "kind": "island_tropical.glb",
        "x": -107,
        "z": 43,
        "scale": 1.68,
        "radius": 19,
        "rotY": 0.15
      },
      {
        "kind": "island_volcano.glb",
        "x": -110,
        "z": -92,
        "scale": 1.66,
        "radius": 19,
        "rotY": 5.23
      },
      {
        "kind": "island_reef.glb",
        "x": -37,
        "z": -139,
        "scale": 1.6,
        "radius": 11,
        "rotY": 0.64
      },
      {
        "kind": "island_tropical.glb",
        "x": 60,
        "z": -116,
        "scale": 1.96,
        "radius": 19,
        "rotY": 6.28
      }
    ],
    "enemies": [
      {
        "id": "map_carrier_24",
        "nameFr": "HMS Vanguard",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": -10,
        "z": -44,
        "heading": 1.413716694115407,
        "hp": 1455,
        "speed": 10.600000000000001,
        "turnRate": 0.72,
        "cannonDamage": 69,
        "reload": 3.94,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 25,
    "zoneId": 2,
    "indexInZone": 5,
    "type": "rescue",
    "titleKey": "m_type_rescue",
    "nameFr": "Naufragés du Cratère",
    "timeLimit": 230,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 2.75,
    "windStrength": 1.3,
    "rewardGold": 390,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 118,
        "z": 20,
        "scale": 2.04,
        "radius": 11,
        "rotY": 2.58
      },
      {
        "kind": "island_tropical.glb",
        "x": -62,
        "z": 55,
        "scale": 2.18,
        "radius": 19,
        "rotY": 1.33
      },
      {
        "kind": "island_volcano.glb",
        "x": -128,
        "z": -121,
        "scale": 2.28,
        "radius": 19,
        "rotY": 2.28
      },
      {
        "kind": "island_reef.glb",
        "x": 82,
        "z": -165,
        "scale": 2.16,
        "radius": 11,
        "rotY": 4.31
      }
    ],
    "enemies": [
      {
        "id": "patrol_25",
        "nameFr": "Frégate de la Couronne",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": 22,
        "z": -64,
        "heading": 2.5132741228718345,
        "hp": 835,
        "speed": 11.299999999999999,
        "turnRate": 0.82,
        "cannonDamage": 48,
        "reload": 4.3,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [
      {
        "id": "castaway_25_0",
        "x": -32,
        "z": -9
      },
      {
        "id": "castaway_25_1",
        "x": 36,
        "z": -45
      },
      {
        "id": "castaway_25_2",
        "x": -12,
        "z": -90
      }
    ],
    "treasureSite": null,
    "isBreath": true,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 26,
    "zoneId": 2,
    "indexInZone": 6,
    "type": "fort_treasure",
    "titleKey": "m_type_fort_treasure",
    "nameFr": "Fortin & Trésor des Épices",
    "timeLimit": 230,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 4.69,
    "windStrength": 1.3,
    "rewardGold": 401,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 81,
        "z": 2,
        "scale": 2.21,
        "radius": 19,
        "rotY": 1.46
      },
      {
        "kind": "island_volcano.glb",
        "x": 34,
        "z": 119,
        "scale": 1.75,
        "radius": 19,
        "rotY": 2.7
      },
      {
        "kind": "island_reef.glb",
        "x": -76,
        "z": 7,
        "scale": 1.76,
        "radius": 11,
        "rotY": 4.97
      },
      {
        "kind": "island_tropical.glb",
        "x": -107,
        "z": -133,
        "scale": 1.78,
        "radius": 19,
        "rotY": 6.16
      },
      {
        "kind": "island_volcano.glb",
        "x": 72,
        "z": -89,
        "scale": 1.87,
        "radius": 19,
        "rotY": 2.38
      }
    ],
    "enemies": [
      {
        "id": "fort_guard_26",
        "nameFr": "HMS Sovereign",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": -28,
        "z": -48,
        "heading": 1.7278759594743864,
        "hp": 1066,
        "speed": 10.899999999999999,
        "turnRate": 0.78,
        "cannonDamage": 70,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_26_0",
        "nameFr": "Fort Royal 6",
        "x": 16,
        "z": -92,
        "radius": 14,
        "hp": 1599,
        "cannonDamage": 82,
        "reload": 3.9
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 27,
    "zoneId": 2,
    "indexInZone": 7,
    "type": "gauntlet",
    "titleKey": "m_type_gauntlet",
    "nameFr": "Flamme sur la Houle",
    "timeLimit": 101,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 5.14,
    "windStrength": 1.3,
    "rewardGold": 412,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_volcano.glb",
        "x": 111,
        "z": -18,
        "scale": 1.91,
        "radius": 19,
        "rotY": 1.14
      },
      {
        "kind": "island_reef.glb",
        "x": 0,
        "z": 100,
        "scale": 2.04,
        "radius": 11,
        "rotY": 3.38
      },
      {
        "kind": "island_tropical.glb",
        "x": -77,
        "z": 30,
        "scale": 1.68,
        "radius": 19,
        "rotY": 5.58
      },
      {
        "kind": "island_volcano.glb",
        "x": -84,
        "z": -61,
        "scale": 1.89,
        "radius": 19,
        "rotY": 3.64
      },
      {
        "kind": "island_reef.glb",
        "x": 19,
        "z": -142,
        "scale": 1.76,
        "radius": 11,
        "rotY": 0.01
      },
      {
        "kind": "island_tropical.glb",
        "x": 71,
        "z": -86,
        "scale": 1.8,
        "radius": 19,
        "rotY": 2.85
      }
    ],
    "enemies": [
      {
        "id": "chaser_27_0",
        "nameFr": "Hirondelle Noire",
        "model": "ship_schooner.glb",
        "x": 34,
        "z": -45,
        "heading": 2.199114857512855,
        "hp": 1088,
        "speed": 13,
        "turnRate": 0.9,
        "cannonDamage": 63,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [
      {
        "x": 35,
        "z": -16,
        "radius": 19
      },
      {
        "x": 35,
        "z": -50,
        "radius": 19
      },
      {
        "x": -17,
        "z": -84,
        "radius": 19
      },
      {
        "x": -44,
        "z": -118,
        "radius": 19
      }
    ],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 28,
    "zoneId": 2,
    "indexInZone": 8,
    "type": "escort",
    "titleKey": "m_type_escort",
    "nameFr": "Convoi de Sable Noir",
    "timeLimit": 230,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 5.7,
    "windStrength": 1.3,
    "rewardGold": 423,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 58,
        "z": -12,
        "scale": 1.99,
        "radius": 11,
        "rotY": 0.44
      },
      {
        "kind": "island_tropical.glb",
        "x": -33,
        "z": 71,
        "scale": 2.25,
        "radius": 19,
        "rotY": 0.61
      },
      {
        "kind": "island_volcano.glb",
        "x": -87,
        "z": -23,
        "scale": 1.57,
        "radius": 19,
        "rotY": 5.13
      },
      {
        "kind": "island_reef.glb",
        "x": 31,
        "z": -126,
        "scale": 1.94,
        "radius": 11,
        "rotY": 0.98
      }
    ],
    "enemies": [
      {
        "id": "raider_28_0",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": -4,
        "z": -52,
        "heading": 3.141592653589793,
        "hp": 1024,
        "speed": 12.200000000000001,
        "turnRate": 0.85,
        "cannonDamage": 68,
        "reload": 4.1,
        "behavior": "hunt_convoy"
      },
      {
        "id": "raider_28_1",
        "nameFr": "Lame Rapide",
        "model": "ship_brig_enemy.glb",
        "x": 40,
        "z": -86,
        "heading": 3.141592653589793,
        "hp": 1024,
        "speed": 12.200000000000001,
        "turnRate": 0.85,
        "cannonDamage": 68,
        "reload": 4.1,
        "behavior": "hunt_convoy"
      }
    ],
    "convoy": {
      "x": -16,
      "z": 18,
      "heading": 0,
      "speed": 7.4,
      "hp": 1280,
      "waypoints": [
        {
          "x": -12,
          "z": -48
        },
        {
          "x": 14,
          "z": -112
        },
        {
          "x": 0,
          "z": -172
        }
      ]
    },
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 29,
    "zoneId": 2,
    "indexInZone": 9,
    "type": "ambush",
    "titleKey": "m_type_ambush",
    "nameFr": "Écueils de Basalte",
    "timeLimit": 135,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 1.13,
    "windStrength": 1.3,
    "rewardGold": 434,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 84,
        "z": 13,
        "scale": 1.46,
        "radius": 19,
        "rotY": 4.17
      },
      {
        "kind": "island_volcano.glb",
        "x": 14,
        "z": 90,
        "scale": 1.61,
        "radius": 19,
        "rotY": 1.64
      },
      {
        "kind": "island_reef.glb",
        "x": -88,
        "z": 39,
        "scale": 2.28,
        "radius": 11,
        "rotY": 2.75
      },
      {
        "kind": "island_tropical.glb",
        "x": -113,
        "z": -132,
        "scale": 2.16,
        "radius": 19,
        "rotY": 1.14
      },
      {
        "kind": "island_volcano.glb",
        "x": 91,
        "z": -85,
        "scale": 1.49,
        "radius": 19,
        "rotY": 5.59
      }
    ],
    "enemies": [
      {
        "id": "e_29_0",
        "nameFr": "Épervier",
        "model": "ship_brig_enemy.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 1022,
        "speed": 10.899999999999999,
        "turnRate": 0.74,
        "cannonDamage": 74,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_29_1",
        "nameFr": "Goélette Vive",
        "model": "ship_schooner.glb",
        "x": -58,
        "z": -64,
        "heading": 2.4053352246083652,
        "hp": 775,
        "speed": 13.299999999999999,
        "turnRate": 0.92,
        "cannonDamage": 74,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_29_2",
        "nameFr": "Corsaire de Fer",
        "model": "ship_brig_enemy.glb",
        "x": 39,
        "z": -43,
        "heading": -2.4049363415022764,
        "hp": 1022,
        "speed": 10.899999999999999,
        "turnRate": 0.74,
        "cannonDamage": 74,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 30,
    "zoneId": 2,
    "indexInZone": 10,
    "type": "boss",
    "titleKey": "m_type_boss",
    "nameFr": "Duel de Solène",
    "timeLimit": 270,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 5.23,
    "windStrength": 1.3,
    "rewardGold": 585,
    "rewardSapphires": 18,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_volcano.glb",
        "x": 77,
        "z": -13,
        "scale": 1.84,
        "radius": 19,
        "rotY": 5.55
      },
      {
        "kind": "island_reef.glb",
        "x": -2,
        "z": 142,
        "scale": 2.17,
        "radius": 11,
        "rotY": 2.76
      },
      {
        "kind": "island_tropical.glb",
        "x": -72,
        "z": 23,
        "scale": 2.01,
        "radius": 19,
        "rotY": 4.19
      },
      {
        "kind": "island_volcano.glb",
        "x": -154,
        "z": -67,
        "scale": 2.15,
        "radius": 19,
        "rotY": 3.97
      },
      {
        "kind": "island_reef.glb",
        "x": 21,
        "z": -168,
        "scale": 1.94,
        "radius": 11,
        "rotY": 3.86
      },
      {
        "kind": "island_tropical.glb",
        "x": 108,
        "z": -154,
        "scale": 2.17,
        "radius": 19,
        "rotY": 5.71
      }
    ],
    "enemies": [
      {
        "id": "boss_30",
        "nameFr": "Couronne de Feu",
        "model": "ship_frigate.glb",
        "x": 14,
        "z": -62,
        "heading": 2.0420352248333655,
        "hp": 3265,
        "speed": 11,
        "turnRate": 0.68,
        "cannonDamage": 136,
        "reload": 3.6599999999999997,
        "behavior": "orbit_broadside",
        "isBoss": true
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": true,
    "tutorTips": false
  },
  {
    "id": 31,
    "zoneId": 2,
    "indexInZone": 11,
    "type": "boarding",
    "titleKey": "m_type_boarding",
    "nameFr": "Assaut de Magma",
    "timeLimit": 230,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 1.19,
    "windStrength": 1.3,
    "rewardGold": 456,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 99,
        "z": 24,
        "scale": 1.79,
        "radius": 11,
        "rotY": 2.71
      },
      {
        "kind": "island_tropical.glb",
        "x": -11,
        "z": 103,
        "scale": 1.59,
        "radius": 19,
        "rotY": 5.27
      },
      {
        "kind": "island_volcano.glb",
        "x": -105,
        "z": -88,
        "scale": 1.72,
        "radius": 19,
        "rotY": 4.06
      },
      {
        "kind": "island_reef.glb",
        "x": 35,
        "z": -158,
        "scale": 1.86,
        "radius": 11,
        "rotY": 4.05
      }
    ],
    "enemies": [
      {
        "id": "royal_31_0",
        "nameFr": "HMS Britannia",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": 10,
        "z": -54,
        "heading": 2.356194490192345,
        "hp": 1944,
        "speed": 10.1,
        "turnRate": 0.68,
        "cannonDamage": 86,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 32,
    "zoneId": 2,
    "indexInZone": 12,
    "type": "plunder_bury",
    "titleKey": "m_type_plunder_bury",
    "nameFr": "Trésor de Pourpre",
    "timeLimit": 230,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 4.03,
    "windStrength": 1.3,
    "rewardGold": 467,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 80,
        "z": 8,
        "scale": 1.71,
        "radius": 19,
        "rotY": 1.89
      },
      {
        "kind": "island_volcano.glb",
        "x": -22,
        "z": 118,
        "scale": 1.48,
        "radius": 19,
        "rotY": 4.94
      },
      {
        "kind": "island_reef.glb",
        "x": -97,
        "z": 14,
        "scale": 1.83,
        "radius": 11,
        "rotY": 6.27
      },
      {
        "kind": "island_tropical.glb",
        "x": -84,
        "z": -140,
        "scale": 1.64,
        "radius": 19,
        "rotY": 5.24
      },
      {
        "kind": "island_volcano.glb",
        "x": 33,
        "z": -100,
        "scale": 1.5,
        "radius": 19,
        "rotY": 0.18
      }
    ],
    "enemies": [
      {
        "id": "merchant_32",
        "nameFr": "Caravelle de Londres",
        "model": "ship_convoy.glb",
        "faction": "english",
        "isMerchant": true,
        "hasTreasure": true,
        "x": 14,
        "z": -38,
        "heading": -1.0995574287564276,
        "hp": 1611,
        "speed": 8.799999999999999,
        "turnRate": 0.62,
        "cannonDamage": 69,
        "reload": 4.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_guard_32",
        "nameFr": "Frégate de la Couronne",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": -34,
        "z": -58,
        "heading": 1.8849555921538759,
        "hp": 1059,
        "speed": 11.5,
        "turnRate": 0.82,
        "cannonDamage": 69,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 33,
    "zoneId": 2,
    "indexInZone": 13,
    "type": "rescue",
    "titleKey": "m_type_rescue",
    "nameFr": "Rescapés Volcaniques",
    "timeLimit": 230,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 5.62,
    "windStrength": 1.3,
    "rewardGold": 478,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_volcano.glb",
        "x": 142,
        "z": 43,
        "scale": 2.08,
        "radius": 19,
        "rotY": 2.62
      },
      {
        "kind": "island_reef.glb",
        "x": 41,
        "z": 79,
        "scale": 1.74,
        "radius": 11,
        "rotY": 3.24
      },
      {
        "kind": "island_tropical.glb",
        "x": -108,
        "z": 81,
        "scale": 2.22,
        "radius": 19,
        "rotY": 4.33
      },
      {
        "kind": "island_volcano.glb",
        "x": -139,
        "z": -90,
        "scale": 1.99,
        "radius": 19,
        "rotY": 3.95
      },
      {
        "kind": "island_reef.glb",
        "x": -15,
        "z": -187,
        "scale": 1.57,
        "radius": 11,
        "rotY": 1.2
      },
      {
        "kind": "island_tropical.glb",
        "x": 74,
        "z": -123,
        "scale": 1.72,
        "radius": 19,
        "rotY": 3.84
      }
    ],
    "enemies": [
      {
        "id": "patrol_33",
        "nameFr": "HMS Vanguard",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": 22,
        "z": -64,
        "heading": 2.5132741228718345,
        "hp": 1219,
        "speed": 11.299999999999999,
        "turnRate": 0.82,
        "cannonDamage": 70,
        "reload": 4.3,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [
      {
        "id": "castaway_33_0",
        "x": -39,
        "z": -8
      },
      {
        "id": "castaway_33_1",
        "x": 33,
        "z": -48
      },
      {
        "id": "castaway_33_2",
        "x": 1,
        "z": -103
      }
    ],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 34,
    "zoneId": 2,
    "indexInZone": 14,
    "type": "fort",
    "titleKey": "m_type_fort",
    "nameFr": "Fortin de Basalte",
    "timeLimit": 230,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 2.1,
    "windStrength": 1.3,
    "rewardGold": 489,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 64,
        "z": -8,
        "scale": 2.31,
        "radius": 11,
        "rotY": 6.11
      },
      {
        "kind": "island_tropical.glb",
        "x": -79,
        "z": 102,
        "scale": 2.16,
        "radius": 19,
        "rotY": 3.58
      },
      {
        "kind": "island_volcano.glb",
        "x": -136,
        "z": -123,
        "scale": 2.23,
        "radius": 19,
        "rotY": 2.93
      },
      {
        "kind": "island_reef.glb",
        "x": 79,
        "z": -121,
        "scale": 1.7,
        "radius": 11,
        "rotY": 4.08
      }
    ],
    "enemies": [
      {
        "id": "guard_34_0",
        "nameFr": "Épervier",
        "model": "ship_brig_enemy.glb",
        "x": -26,
        "z": -46,
        "heading": 1.5707963267948966,
        "hp": 1336,
        "speed": 11.4,
        "turnRate": 0.78,
        "cannonDamage": 86,
        "reload": 4,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_34_0",
        "nameFr": "Fortin 14",
        "x": 18,
        "z": -96,
        "radius": 14,
        "hp": 1957,
        "cannonDamage": 100,
        "reload": 3.9
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 35,
    "zoneId": 2,
    "indexInZone": 15,
    "type": "map_treasure",
    "titleKey": "m_type_map_treasure",
    "nameFr": "Carte du Soleil Couchant",
    "timeLimit": 230,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 2.55,
    "windStrength": 1.3,
    "rewardGold": 500,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 67,
        "z": 7,
        "scale": 1.93,
        "radius": 19,
        "rotY": 4.54
      },
      {
        "kind": "island_volcano.glb",
        "x": 0,
        "z": 103,
        "scale": 1.52,
        "radius": 19,
        "rotY": 0.36
      },
      {
        "kind": "island_reef.glb",
        "x": -135,
        "z": -27,
        "scale": 1.83,
        "radius": 11,
        "rotY": 2.34
      },
      {
        "kind": "island_tropical.glb",
        "x": -40,
        "z": -164,
        "scale": 1.47,
        "radius": 19,
        "rotY": 0.08
      },
      {
        "kind": "island_volcano.glb",
        "x": 58,
        "z": -87,
        "scale": 2.11,
        "radius": 19,
        "rotY": 4.74
      }
    ],
    "enemies": [
      {
        "id": "map_carrier_35",
        "nameFr": "HMS Victory",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": -10,
        "z": -44,
        "heading": 1.413716694115407,
        "hp": 1437,
        "speed": 10.600000000000001,
        "turnRate": 0.72,
        "cannonDamage": 68,
        "reload": 3.94,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": true,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 36,
    "zoneId": 2,
    "indexInZone": 16,
    "type": "ambush",
    "titleKey": "m_type_ambush",
    "nameFr": "Cendre et Salpêtre",
    "timeLimit": 135,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 3.55,
    "windStrength": 1.3,
    "rewardGold": 511,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_volcano.glb",
        "x": 123,
        "z": 49,
        "scale": 1.98,
        "radius": 19,
        "rotY": 1.94
      },
      {
        "kind": "island_reef.glb",
        "x": 76,
        "z": 130,
        "scale": 1.56,
        "radius": 11,
        "rotY": 3.99
      },
      {
        "kind": "island_tropical.glb",
        "x": -128,
        "z": 66,
        "scale": 2.23,
        "radius": 19,
        "rotY": 2.5
      },
      {
        "kind": "island_volcano.glb",
        "x": -127,
        "z": -102,
        "scale": 1.68,
        "radius": 19,
        "rotY": 5.65
      },
      {
        "kind": "island_reef.glb",
        "x": 18,
        "z": -157,
        "scale": 1.67,
        "radius": 11,
        "rotY": 1.74
      },
      {
        "kind": "island_tropical.glb",
        "x": 105,
        "z": -148,
        "scale": 1.59,
        "radius": 19,
        "rotY": 0.62
      }
    ],
    "enemies": [
      {
        "id": "e_36_0",
        "nameFr": "Corsaire de Fer",
        "model": "ship_brig_enemy.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 1160,
        "speed": 10.899999999999999,
        "turnRate": 0.74,
        "cannonDamage": 84,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_36_1",
        "nameFr": "Hirondelle Noire",
        "model": "ship_schooner.glb",
        "x": -58,
        "z": -64,
        "heading": 2.4053352246083652,
        "hp": 879,
        "speed": 13.299999999999999,
        "turnRate": 0.92,
        "cannonDamage": 84,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_36_2",
        "nameFr": "Requin Gris",
        "model": "ship_brig_enemy.glb",
        "x": 39,
        "z": -43,
        "heading": -2.4049363415022764,
        "hp": 1160,
        "speed": 10.899999999999999,
        "turnRate": 0.74,
        "cannonDamage": 84,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 37,
    "zoneId": 2,
    "indexInZone": 17,
    "type": "hunt",
    "titleKey": "m_type_hunt",
    "nameFr": "Archipel Ardent",
    "timeLimit": 230,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 4.61,
    "windStrength": 1.3,
    "rewardGold": 522,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 115,
        "z": 12,
        "scale": 1.83,
        "radius": 11,
        "rotY": 0.51
      },
      {
        "kind": "island_tropical.glb",
        "x": -2,
        "z": 100,
        "scale": 1.77,
        "radius": 19,
        "rotY": 4.7
      },
      {
        "kind": "island_volcano.glb",
        "x": -90,
        "z": -47,
        "scale": 2.14,
        "radius": 19,
        "rotY": 2.97
      },
      {
        "kind": "island_reef.glb",
        "x": 58,
        "z": -93,
        "scale": 1.51,
        "radius": 11,
        "rotY": 1.2
      }
    ],
    "enemies": [
      {
        "id": "e_37_0",
        "nameFr": "Vent Pourpre",
        "model": "ship_brig_enemy.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 1343,
        "speed": 10.899999999999999,
        "turnRate": 0.74,
        "cannonDamage": 85,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_37_1",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": 0,
        "z": -86,
        "heading": -3.141592653589793,
        "hp": 1018,
        "speed": 13.299999999999999,
        "turnRate": 0.92,
        "cannonDamage": 85,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 38,
    "zoneId": 2,
    "indexInZone": 18,
    "type": "gauntlet",
    "titleKey": "m_type_gauntlet",
    "nameFr": "Slalom de Lave",
    "timeLimit": 97,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 1.34,
    "windStrength": 1.3,
    "rewardGold": 533,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 103,
        "z": 34,
        "scale": 1.98,
        "radius": 19,
        "rotY": 6.12
      },
      {
        "kind": "island_volcano.glb",
        "x": -43,
        "z": 112,
        "scale": 2.08,
        "radius": 19,
        "rotY": 2.88
      },
      {
        "kind": "island_reef.glb",
        "x": -131,
        "z": 68,
        "scale": 2.05,
        "radius": 11,
        "rotY": 0.41
      },
      {
        "kind": "island_tropical.glb",
        "x": -112,
        "z": -140,
        "scale": 1.55,
        "radius": 19,
        "rotY": 3.2
      },
      {
        "kind": "island_volcano.glb",
        "x": 62,
        "z": -98,
        "scale": 1.76,
        "radius": 19,
        "rotY": 5.47
      }
    ],
    "enemies": [
      {
        "id": "chaser_38_0",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": 34,
        "z": -45,
        "heading": 2.199114857512855,
        "hp": 1328,
        "speed": 13,
        "turnRate": 0.9,
        "cannonDamage": 77,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [
      {
        "x": 7,
        "z": -16,
        "radius": 19
      },
      {
        "x": 44,
        "z": -50,
        "radius": 19
      },
      {
        "x": 17,
        "z": -84,
        "radius": 19
      },
      {
        "x": -35,
        "z": -118,
        "radius": 19
      },
      {
        "x": -35,
        "z": -152,
        "radius": 19
      }
    ],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 39,
    "zoneId": 2,
    "indexInZone": 19,
    "type": "fort_treasure",
    "titleKey": "m_type_fort_treasure",
    "nameFr": "Fort & Or de Rubis",
    "timeLimit": 230,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 0.91,
    "windStrength": 1.3,
    "rewardGold": 544,
    "rewardSapphires": 7,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_volcano.glb",
        "x": 88,
        "z": 39,
        "scale": 2.2,
        "radius": 19,
        "rotY": 2.61
      },
      {
        "kind": "island_reef.glb",
        "x": 39,
        "z": 124,
        "scale": 2.12,
        "radius": 11,
        "rotY": 0.36
      },
      {
        "kind": "island_tropical.glb",
        "x": -63,
        "z": 13,
        "scale": 1.89,
        "radius": 19,
        "rotY": 0.49
      },
      {
        "kind": "island_volcano.glb",
        "x": -79,
        "z": -79,
        "scale": 2.02,
        "radius": 19,
        "rotY": 1.51
      },
      {
        "kind": "island_reef.glb",
        "x": 6,
        "z": -155,
        "scale": 1.67,
        "radius": 11,
        "rotY": 4.25
      },
      {
        "kind": "island_tropical.glb",
        "x": 144,
        "z": -79,
        "scale": 1.49,
        "radius": 19,
        "rotY": 2.24
      }
    ],
    "enemies": [
      {
        "id": "fort_guard_39",
        "nameFr": "Galion Royal Anglais",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": -28,
        "z": -48,
        "heading": 1.7278759594743864,
        "hp": 1350,
        "speed": 10.899999999999999,
        "turnRate": 0.78,
        "cannonDamage": 88,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_39_0",
        "nameFr": "Fort Royal 19",
        "x": 16,
        "z": -92,
        "radius": 14,
        "hp": 2025,
        "cannonDamage": 104,
        "reload": 3.9
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 40,
    "zoneId": 2,
    "indexInZone": 20,
    "type": "boss",
    "titleKey": "m_type_boss",
    "nameFr": "Flotte de Solène",
    "timeLimit": 270,
    "weatherProgression": [
      "sunset_ash",
      "windy_clouds"
    ],
    "windAngle": 3.59,
    "windStrength": 1.3,
    "rewardGold": 695,
    "rewardSapphires": 18,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 67,
        "z": 34,
        "scale": 2.35,
        "radius": 11,
        "rotY": 4.5
      },
      {
        "kind": "island_tropical.glb",
        "x": -39,
        "z": 137,
        "scale": 2.02,
        "radius": 19,
        "rotY": 6.26
      },
      {
        "kind": "island_volcano.glb",
        "x": -91,
        "z": -90,
        "scale": 1.68,
        "radius": 19,
        "rotY": 4.36
      },
      {
        "kind": "island_reef.glb",
        "x": 12,
        "z": -168,
        "scale": 1.72,
        "radius": 11,
        "rotY": 0.9
      }
    ],
    "enemies": [
      {
        "id": "boss_40",
        "nameFr": "Capitaine Solène la Flamboyante",
        "model": "ship_galleon_boss.glb",
        "x": 14,
        "z": -62,
        "heading": 2.0420352248333655,
        "hp": 4854,
        "speed": 11,
        "turnRate": 0.68,
        "cannonDamage": 162,
        "reload": 3.6599999999999997,
        "behavior": "orbit_broadside",
        "isBoss": true
      },
      {
        "id": "e_40_0",
        "nameFr": "Goélette Vive",
        "model": "ship_schooner.glb",
        "x": -42,
        "z": -82,
        "heading": 2.670353755551324,
        "hp": 1756,
        "speed": 13.2,
        "turnRate": 0.88,
        "cannonDamage": 108,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": true,
    "tutorTips": false
  },
  {
    "id": 41,
    "zoneId": 3,
    "indexInZone": 1,
    "type": "duel",
    "titleKey": "m_type_duel",
    "nameFr": "Labyrinthe d’Écueils",
    "timeLimit": 230,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 5.78,
    "windStrength": 1.5,
    "rewardGold": 566,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 138,
        "z": 0,
        "scale": 2.08,
        "radius": 19,
        "rotY": 2.24
      },
      {
        "kind": "island_reef.glb",
        "x": -24,
        "z": 138,
        "scale": 1.58,
        "radius": 11,
        "rotY": 4.3
      },
      {
        "kind": "island_tropical.glb",
        "x": -75,
        "z": 11,
        "scale": 2.12,
        "radius": 19,
        "rotY": 5.27
      },
      {
        "kind": "island_reef.glb",
        "x": -73,
        "z": -50,
        "scale": 2.19,
        "radius": 11,
        "rotY": 0
      },
      {
        "kind": "island_tropical.glb",
        "x": -50,
        "z": -184,
        "scale": 2.01,
        "radius": 19,
        "rotY": 0.38
      },
      {
        "kind": "island_reef.glb",
        "x": 114,
        "z": -103,
        "scale": 1.66,
        "radius": 11,
        "rotY": 4.95
      }
    ],
    "enemies": [
      {
        "id": "e_41_0",
        "nameFr": "Corsaire de Fer",
        "model": "ship_brig_enemy.glb",
        "x": -33,
        "z": 34,
        "heading": 0.7704738984073634,
        "hp": 1662,
        "speed": 11.25,
        "turnRate": 0.74,
        "cannonDamage": 91,
        "reload": 3.6999999999999997,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 42,
    "zoneId": 3,
    "indexInZone": 2,
    "type": "boarding",
    "titleKey": "m_type_boarding",
    "nameFr": "Abordage de Pierre",
    "timeLimit": 230,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 1.57,
    "windStrength": 1.5,
    "rewardGold": 577,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 69,
        "z": -10,
        "scale": 1.83,
        "radius": 11,
        "rotY": 5.81
      },
      {
        "kind": "island_tropical.glb",
        "x": -88,
        "z": 111,
        "scale": 1.74,
        "radius": 19,
        "rotY": 4.79
      },
      {
        "kind": "island_reef.glb",
        "x": -71,
        "z": -35,
        "scale": 1.92,
        "radius": 11,
        "rotY": 3.2
      },
      {
        "kind": "island_tropical.glb",
        "x": 71,
        "z": -172,
        "scale": 2.23,
        "radius": 19,
        "rotY": 1.07
      }
    ],
    "enemies": [
      {
        "id": "royal_42_0",
        "nameFr": "Galion de la Couronne",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": -13,
        "z": -54,
        "heading": 2.356194490192345,
        "hp": 2341,
        "speed": 10.549999999999999,
        "turnRate": 0.68,
        "cannonDamage": 103,
        "reload": 3.6999999999999997,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_esc_42",
        "nameFr": "HMS Victory",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": -38,
        "z": -68,
        "heading": 2.670353755551324,
        "hp": 1225,
        "speed": 12.600000000000001,
        "turnRate": 0.88,
        "cannonDamage": 76,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 43,
    "zoneId": 3,
    "indexInZone": 3,
    "type": "plunder_bury",
    "titleKey": "m_type_plunder_bury",
    "nameFr": "Pillage Vent Contraire",
    "timeLimit": 230,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 2.14,
    "windStrength": 1.5,
    "rewardGold": 588,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 111,
        "z": 2,
        "scale": 2.2,
        "radius": 19,
        "rotY": 4.7
      },
      {
        "kind": "island_reef.glb",
        "x": 10,
        "z": 93,
        "scale": 1.87,
        "radius": 11,
        "rotY": 2.11
      },
      {
        "kind": "island_tropical.glb",
        "x": -146,
        "z": -24,
        "scale": 1.5,
        "radius": 19,
        "rotY": 4.38
      },
      {
        "kind": "island_reef.glb",
        "x": -25,
        "z": -99,
        "scale": 2.26,
        "radius": 11,
        "rotY": 4.6
      },
      {
        "kind": "island_tropical.glb",
        "x": 86,
        "z": -113,
        "scale": 2.23,
        "radius": 19,
        "rotY": 3.86
      }
    ],
    "enemies": [
      {
        "id": "merchant_43",
        "nameFr": "Galion d’Or Anglais",
        "model": "ship_convoy.glb",
        "faction": "english",
        "isMerchant": true,
        "hasTreasure": true,
        "x": 14,
        "z": -38,
        "heading": -1.0995574287564276,
        "hp": 1935,
        "speed": 9.1,
        "turnRate": 0.62,
        "cannonDamage": 83,
        "reload": 4.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_guard_43",
        "nameFr": "HMS Albion",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": -34,
        "z": -58,
        "heading": 1.8849555921538759,
        "hp": 1271,
        "speed": 11.850000000000001,
        "turnRate": 0.82,
        "cannonDamage": 83,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 44,
    "zoneId": 3,
    "indexInZone": 4,
    "type": "map_treasure",
    "titleKey": "m_type_map_treasure",
    "nameFr": "Carte des Arches",
    "timeLimit": 230,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 1.08,
    "windStrength": 1.5,
    "rewardGold": 599,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 105,
        "z": -19,
        "scale": 2.28,
        "radius": 11,
        "rotY": 0.15
      },
      {
        "kind": "island_tropical.glb",
        "x": 29,
        "z": 106,
        "scale": 2.12,
        "radius": 19,
        "rotY": 3.53
      },
      {
        "kind": "island_reef.glb",
        "x": -55,
        "z": 16,
        "scale": 1.77,
        "radius": 11,
        "rotY": 0.52
      },
      {
        "kind": "island_tropical.glb",
        "x": -118,
        "z": -89,
        "scale": 1.45,
        "radius": 19,
        "rotY": 3.2
      },
      {
        "kind": "island_reef.glb",
        "x": -59,
        "z": -128,
        "scale": 1.52,
        "radius": 11,
        "rotY": 4.3
      },
      {
        "kind": "island_tropical.glb",
        "x": 112,
        "z": -71,
        "scale": 1.84,
        "radius": 19,
        "rotY": 0.03
      }
    ],
    "enemies": [
      {
        "id": "map_carrier_44",
        "nameFr": "HMS Victory",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": -10,
        "z": -44,
        "heading": 1.413716694115407,
        "hp": 2076,
        "speed": 11,
        "turnRate": 0.72,
        "cannonDamage": 98,
        "reload": 3.76,
        "behavior": "orbit_broadside"
      },
      {
        "id": "map_esc_44",
        "nameFr": "HMS Britannia",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": 40,
        "z": -72,
        "heading": 2.827433388230814,
        "hp": 1235,
        "speed": 12.649999999999999,
        "turnRate": 0.86,
        "cannonDamage": 79,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 1
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 45,
    "zoneId": 3,
    "indexInZone": 5,
    "type": "rescue",
    "titleKey": "m_type_rescue",
    "nameFr": "Naufragés de l’Écume",
    "timeLimit": 230,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 4.74,
    "windStrength": 1.5,
    "rewardGold": 610,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 122,
        "z": 76,
        "scale": 1.83,
        "radius": 19,
        "rotY": 2.18
      },
      {
        "kind": "island_reef.glb",
        "x": -54,
        "z": 92,
        "scale": 1.88,
        "radius": 11,
        "rotY": 5.93
      },
      {
        "kind": "island_tropical.glb",
        "x": -136,
        "z": -90,
        "scale": 2.24,
        "radius": 19,
        "rotY": 4.05
      },
      {
        "kind": "island_reef.glb",
        "x": 84,
        "z": -162,
        "scale": 2.39,
        "radius": 11,
        "rotY": 3.2
      }
    ],
    "enemies": [
      {
        "id": "patrol_45",
        "nameFr": "Frégate de la Couronne",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": 22,
        "z": -64,
        "heading": 2.5132741228718345,
        "hp": 1185,
        "speed": 11.649999999999999,
        "turnRate": 0.82,
        "cannonDamage": 68,
        "reload": 4.3,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [
      {
        "id": "castaway_45_0",
        "x": -28,
        "z": -13
      },
      {
        "id": "castaway_45_1",
        "x": 32,
        "z": -47
      },
      {
        "id": "castaway_45_2",
        "x": -14,
        "z": -94
      }
    ],
    "treasureSite": null,
    "isBreath": true,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 46,
    "zoneId": 3,
    "indexInZone": 6,
    "type": "fort_treasure",
    "titleKey": "m_type_fort_treasure",
    "nameFr": "Fort & Trésor du Marchand",
    "timeLimit": 230,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 2.17,
    "windStrength": 1.5,
    "rewardGold": 621,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 122,
        "z": 30,
        "scale": 1.61,
        "radius": 11,
        "rotY": 5.4
      },
      {
        "kind": "island_tropical.glb",
        "x": -32,
        "z": 110,
        "scale": 1.55,
        "radius": 19,
        "rotY": 2.48
      },
      {
        "kind": "island_reef.glb",
        "x": -83,
        "z": 8,
        "scale": 2.04,
        "radius": 11,
        "rotY": 3.11
      },
      {
        "kind": "island_tropical.glb",
        "x": -41,
        "z": -121,
        "scale": 1.64,
        "radius": 19,
        "rotY": 5.15
      },
      {
        "kind": "island_reef.glb",
        "x": 90,
        "z": -120,
        "scale": 1.93,
        "radius": 11,
        "rotY": 0.37
      }
    ],
    "enemies": [
      {
        "id": "fort_guard_46",
        "nameFr": "HMS Sovereign",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": -28,
        "z": -48,
        "heading": 1.7278759594743864,
        "hp": 1503,
        "speed": 11.25,
        "turnRate": 0.78,
        "cannonDamage": 98,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_46_0",
        "nameFr": "Fort Royal 6",
        "x": 16,
        "z": -92,
        "radius": 14,
        "hp": 2254,
        "cannonDamage": 116,
        "reload": 3.6999999999999997
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 1
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 47,
    "zoneId": 3,
    "indexInZone": 7,
    "type": "gauntlet",
    "titleKey": "m_type_gauntlet",
    "nameFr": "Brisants du Nord",
    "timeLimit": 94,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 2.82,
    "windStrength": 1.5,
    "rewardGold": 632,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 130,
        "z": 32,
        "scale": 1.9,
        "radius": 19,
        "rotY": 4.74
      },
      {
        "kind": "island_reef.glb",
        "x": 35,
        "z": 70,
        "scale": 1.73,
        "radius": 11,
        "rotY": 1.84
      },
      {
        "kind": "island_tropical.glb",
        "x": -62,
        "z": 52,
        "scale": 1.75,
        "radius": 19,
        "rotY": 3.32
      },
      {
        "kind": "island_reef.glb",
        "x": -141,
        "z": -74,
        "scale": 2.25,
        "radius": 11,
        "rotY": 3.56
      },
      {
        "kind": "island_tropical.glb",
        "x": -7,
        "z": -143,
        "scale": 2.11,
        "radius": 19,
        "rotY": 3
      },
      {
        "kind": "island_reef.glb",
        "x": 103,
        "z": -152,
        "scale": 1.52,
        "radius": 11,
        "rotY": 1.35
      }
    ],
    "enemies": [
      {
        "id": "chaser_47_0",
        "nameFr": "Hirondelle Noire",
        "model": "ship_schooner.glb",
        "x": 34,
        "z": -45,
        "heading": 2.199114857512855,
        "hp": 1525,
        "speed": 13.5,
        "turnRate": 0.9,
        "cannonDamage": 88,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      },
      {
        "id": "chaser_47_1",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": -34,
        "z": -87,
        "heading": 2.199114857512855,
        "hp": 1525,
        "speed": 13.5,
        "turnRate": 0.9,
        "cannonDamage": 88,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [
      {
        "x": -44,
        "z": -16,
        "radius": 19
      },
      {
        "x": -14,
        "z": -50,
        "radius": 19
      },
      {
        "x": 36,
        "z": -84,
        "radius": 19
      },
      {
        "x": 34,
        "z": -118,
        "radius": 19
      }
    ],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 48,
    "zoneId": 3,
    "indexInZone": 8,
    "type": "escort",
    "titleKey": "m_type_escort",
    "nameFr": "Escorte du Tourbillon",
    "timeLimit": 230,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 3.65,
    "windStrength": 1.5,
    "rewardGold": 643,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 56,
        "z": -20,
        "scale": 2.2,
        "radius": 11,
        "rotY": 4.2
      },
      {
        "kind": "island_tropical.glb",
        "x": -53,
        "z": 117,
        "scale": 1.98,
        "radius": 19,
        "rotY": 5.26
      },
      {
        "kind": "island_reef.glb",
        "x": -168,
        "z": -54,
        "scale": 1.89,
        "radius": 11,
        "rotY": 4.17
      },
      {
        "kind": "island_tropical.glb",
        "x": 76,
        "z": -170,
        "scale": 2.32,
        "radius": 19,
        "rotY": 5.17
      }
    ],
    "enemies": [
      {
        "id": "raider_48_0",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": -26,
        "z": -52,
        "heading": 3.141592653589793,
        "hp": 1428,
        "speed": 12.600000000000001,
        "turnRate": 0.85,
        "cannonDamage": 95,
        "reload": 4.1,
        "behavior": "hunt_convoy"
      },
      {
        "id": "raider_48_1",
        "nameFr": "Lame Rapide",
        "model": "ship_brig_enemy.glb",
        "x": 18,
        "z": -86,
        "heading": 3.141592653589793,
        "hp": 1428,
        "speed": 12.600000000000001,
        "turnRate": 0.85,
        "cannonDamage": 95,
        "reload": 4.1,
        "behavior": "hunt_convoy"
      },
      {
        "id": "raider_48_2",
        "nameFr": "Goélette Vive",
        "model": "ship_schooner.glb",
        "x": 62,
        "z": -120,
        "heading": 3.141592653589793,
        "hp": 1428,
        "speed": 12.600000000000001,
        "turnRate": 0.85,
        "cannonDamage": 95,
        "reload": 4.1,
        "behavior": "hunt_convoy"
      }
    ],
    "convoy": {
      "x": -16,
      "z": 18,
      "heading": 0,
      "speed": 7.4,
      "hp": 1460,
      "waypoints": [
        {
          "x": -12,
          "z": -48
        },
        {
          "x": 14,
          "z": -112
        },
        {
          "x": 0,
          "z": -172
        }
      ]
    },
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 49,
    "zoneId": 3,
    "indexInZone": 9,
    "type": "ambush",
    "titleKey": "m_type_ambush",
    "nameFr": "Guet-Apens Doré",
    "timeLimit": 135,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 3.6,
    "windStrength": 1.5,
    "rewardGold": 654,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 75,
        "z": 8,
        "scale": 1.84,
        "radius": 19,
        "rotY": 3.81
      },
      {
        "kind": "island_reef.glb",
        "x": 5,
        "z": 132,
        "scale": 2.38,
        "radius": 11,
        "rotY": 1.04
      },
      {
        "kind": "island_tropical.glb",
        "x": -136,
        "z": 29,
        "scale": 2.2,
        "radius": 19,
        "rotY": 4.41
      },
      {
        "kind": "island_reef.glb",
        "x": -46,
        "z": -150,
        "scale": 2.12,
        "radius": 11,
        "rotY": 5.25
      },
      {
        "kind": "island_tropical.glb",
        "x": 41,
        "z": -106,
        "scale": 2.21,
        "radius": 19,
        "rotY": 4.52
      }
    ],
    "enemies": [
      {
        "id": "e_49_0",
        "nameFr": "Épervier",
        "model": "ship_brig_enemy.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 1417,
        "speed": 11.25,
        "turnRate": 0.74,
        "cannonDamage": 103,
        "reload": 3.6999999999999997,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_49_1",
        "nameFr": "Goélette Vive",
        "model": "ship_schooner.glb",
        "x": -58,
        "z": -64,
        "heading": 2.4053352246083652,
        "hp": 1074,
        "speed": 13.649999999999999,
        "turnRate": 0.92,
        "cannonDamage": 103,
        "reload": 3.6999999999999997,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_49_2",
        "nameFr": "Corsaire de Fer",
        "model": "ship_brig_enemy.glb",
        "x": 39,
        "z": -43,
        "heading": -2.4049363415022764,
        "hp": 1417,
        "speed": 11.25,
        "turnRate": 0.74,
        "cannonDamage": 103,
        "reload": 3.6999999999999997,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 50,
    "zoneId": 3,
    "indexInZone": 10,
    "type": "boss",
    "titleKey": "m_type_boss",
    "nameFr": "Épreuve de Torvald",
    "timeLimit": 270,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 5.02,
    "windStrength": 1.5,
    "rewardGold": 805,
    "rewardSapphires": 18,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 68,
        "z": -10,
        "scale": 2.2,
        "radius": 11,
        "rotY": 5.29
      },
      {
        "kind": "island_tropical.glb",
        "x": 58,
        "z": 113,
        "scale": 1.9,
        "radius": 19,
        "rotY": 4.18
      },
      {
        "kind": "island_reef.glb",
        "x": -103,
        "z": 17,
        "scale": 1.47,
        "radius": 11,
        "rotY": 2.42
      },
      {
        "kind": "island_tropical.glb",
        "x": -119,
        "z": -72,
        "scale": 1.46,
        "radius": 19,
        "rotY": 2.05
      },
      {
        "kind": "island_reef.glb",
        "x": 4,
        "z": -172,
        "scale": 2.34,
        "radius": 11,
        "rotY": 3.59
      },
      {
        "kind": "island_tropical.glb",
        "x": 91,
        "z": -59,
        "scale": 1.79,
        "radius": 19,
        "rotY": 1.37
      }
    ],
    "enemies": [
      {
        "id": "boss_50",
        "nameFr": "Léviathan des Récifs",
        "model": "ship_galleon_boss.glb",
        "x": 14,
        "z": -62,
        "heading": 2.0420352248333655,
        "hp": 4501,
        "speed": 11.600000000000001,
        "turnRate": 0.68,
        "cannonDamage": 188,
        "reload": 3.4399999999999995,
        "behavior": "orbit_broadside",
        "isBoss": true
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": true,
    "tutorTips": false
  },
  {
    "id": 51,
    "zoneId": 3,
    "indexInZone": 11,
    "type": "boarding",
    "titleKey": "m_type_boarding",
    "nameFr": "Abordage des Récifs",
    "timeLimit": 230,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 5.56,
    "windStrength": 1.5,
    "rewardGold": 676,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 77,
        "z": 1,
        "scale": 1.9,
        "radius": 19,
        "rotY": 1.9
      },
      {
        "kind": "island_reef.glb",
        "x": -44,
        "z": 84,
        "scale": 2.26,
        "radius": 11,
        "rotY": 3.24
      },
      {
        "kind": "island_tropical.glb",
        "x": -65,
        "z": -29,
        "scale": 2.23,
        "radius": 19,
        "rotY": 3.35
      },
      {
        "kind": "island_reef.glb",
        "x": 70,
        "z": -149,
        "scale": 2.08,
        "radius": 11,
        "rotY": 4.54
      }
    ],
    "enemies": [
      {
        "id": "royal_51_0",
        "nameFr": "HMS Sovereign",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": 16,
        "z": -54,
        "heading": 2.356194490192345,
        "hp": 2666,
        "speed": 10.549999999999999,
        "turnRate": 0.68,
        "cannonDamage": 118,
        "reload": 3.6999999999999997,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_esc_51",
        "nameFr": "HMS Vanguard",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": -38,
        "z": -68,
        "heading": 2.670353755551324,
        "hp": 1395,
        "speed": 12.600000000000001,
        "turnRate": 0.88,
        "cannonDamage": 87,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 52,
    "zoneId": 3,
    "indexInZone": 12,
    "type": "plunder_bury",
    "titleKey": "m_type_plunder_bury",
    "nameFr": "Butin de la Passe Étroite",
    "timeLimit": 230,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 4.81,
    "windStrength": 1.5,
    "rewardGold": 687,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 159,
        "z": -9,
        "scale": 1.91,
        "radius": 11,
        "rotY": 5.85
      },
      {
        "kind": "island_tropical.glb",
        "x": -42,
        "z": 112,
        "scale": 1.88,
        "radius": 19,
        "rotY": 3.64
      },
      {
        "kind": "island_reef.glb",
        "x": -63,
        "z": -12,
        "scale": 1.51,
        "radius": 11,
        "rotY": 2.78
      },
      {
        "kind": "island_tropical.glb",
        "x": -39,
        "z": -111,
        "scale": 1.73,
        "radius": 19,
        "rotY": 4.23
      },
      {
        "kind": "island_reef.glb",
        "x": 74,
        "z": -123,
        "scale": 1.52,
        "radius": 11,
        "rotY": 0.1
      }
    ],
    "enemies": [
      {
        "id": "merchant_52",
        "nameFr": "Marchand Royal",
        "model": "ship_convoy.glb",
        "faction": "english",
        "isMerchant": true,
        "hasTreasure": true,
        "x": 14,
        "z": -38,
        "heading": -1.0995574287564276,
        "hp": 2199,
        "speed": 9.1,
        "turnRate": 0.62,
        "cannonDamage": 94,
        "reload": 4.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_guard_52",
        "nameFr": "Frégate de la Couronne",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": -34,
        "z": -58,
        "heading": 1.8849555921538759,
        "hp": 1445,
        "speed": 11.850000000000001,
        "turnRate": 0.82,
        "cannonDamage": 94,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 1
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 53,
    "zoneId": 3,
    "indexInZone": 13,
    "type": "rescue",
    "titleKey": "m_type_rescue",
    "nameFr": "Rescapés du Levant",
    "timeLimit": 230,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 0.15,
    "windStrength": 1.5,
    "rewardGold": 698,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 103,
        "z": 7,
        "scale": 1.55,
        "radius": 19,
        "rotY": 3.14
      },
      {
        "kind": "island_reef.glb",
        "x": -14,
        "z": 79,
        "scale": 1.68,
        "radius": 11,
        "rotY": 3.09
      },
      {
        "kind": "island_tropical.glb",
        "x": -104,
        "z": 18,
        "scale": 1.55,
        "radius": 19,
        "rotY": 1.47
      },
      {
        "kind": "island_reef.glb",
        "x": -103,
        "z": -103,
        "scale": 2.02,
        "radius": 11,
        "rotY": 2.5
      },
      {
        "kind": "island_tropical.glb",
        "x": -61,
        "z": -157,
        "scale": 2.08,
        "radius": 19,
        "rotY": 2.99
      },
      {
        "kind": "island_reef.glb",
        "x": 49,
        "z": -90,
        "scale": 1.47,
        "radius": 11,
        "rotY": 4.87
      }
    ],
    "enemies": [
      {
        "id": "patrol_53",
        "nameFr": "HMS Vanguard",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": 22,
        "z": -64,
        "heading": 2.5132741228718345,
        "hp": 1656,
        "speed": 11.649999999999999,
        "turnRate": 0.82,
        "cannonDamage": 96,
        "reload": 4.3,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [
      {
        "id": "castaway_53_0",
        "x": -35,
        "z": -6
      },
      {
        "id": "castaway_53_1",
        "x": 38,
        "z": -49
      },
      {
        "id": "castaway_53_2",
        "x": -14,
        "z": -100
      }
    ],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 54,
    "zoneId": 3,
    "indexInZone": 14,
    "type": "fort",
    "titleKey": "m_type_fort",
    "nameFr": "Bastion de Corail",
    "timeLimit": 230,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 5.53,
    "windStrength": 1.5,
    "rewardGold": 709,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 67,
        "z": 29,
        "scale": 2.34,
        "radius": 11,
        "rotY": 5.6
      },
      {
        "kind": "island_tropical.glb",
        "x": -31,
        "z": 90,
        "scale": 1.82,
        "radius": 19,
        "rotY": 3.22
      },
      {
        "kind": "island_reef.glb",
        "x": -103,
        "z": -61,
        "scale": 2.05,
        "radius": 11,
        "rotY": 1.28
      },
      {
        "kind": "island_tropical.glb",
        "x": 2,
        "z": -190,
        "scale": 1.49,
        "radius": 19,
        "rotY": 3.02
      }
    ],
    "enemies": [
      {
        "id": "guard_54_0",
        "nameFr": "Épervier",
        "model": "ship_brig_enemy.glb",
        "x": -26,
        "z": -46,
        "heading": 1.5707963267948966,
        "hp": 1807,
        "speed": 11.8,
        "turnRate": 0.78,
        "cannonDamage": 116,
        "reload": 4,
        "behavior": "orbit_broadside"
      },
      {
        "id": "guard_54_1",
        "nameFr": "Brigantin Écarlate",
        "model": "ship_brig_enemy.glb",
        "x": 28,
        "z": -46,
        "heading": 1.5707963267948966,
        "hp": 1807,
        "speed": 11.8,
        "turnRate": 0.78,
        "cannonDamage": 116,
        "reload": 4,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_54_0",
        "nameFr": "Fortin 14",
        "x": 18,
        "z": -96,
        "radius": 14,
        "hp": 2645,
        "cannonDamage": 135,
        "reload": 3.6999999999999997
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 55,
    "zoneId": 3,
    "indexInZone": 15,
    "type": "map_treasure",
    "titleKey": "m_type_map_treasure",
    "nameFr": "Carte des Vagues Croisées",
    "timeLimit": 230,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 0.78,
    "windStrength": 1.5,
    "rewardGold": 720,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 98,
        "z": 50,
        "scale": 2.3,
        "radius": 19,
        "rotY": 1.24
      },
      {
        "kind": "island_reef.glb",
        "x": -28,
        "z": 119,
        "scale": 1.48,
        "radius": 11,
        "rotY": 2.49
      },
      {
        "kind": "island_tropical.glb",
        "x": -139,
        "z": 34,
        "scale": 2.06,
        "radius": 19,
        "rotY": 0.29
      },
      {
        "kind": "island_reef.glb",
        "x": -94,
        "z": -103,
        "scale": 2.27,
        "radius": 11,
        "rotY": 2.21
      },
      {
        "kind": "island_tropical.glb",
        "x": 69,
        "z": -111,
        "scale": 1.91,
        "radius": 19,
        "rotY": 6.05
      }
    ],
    "enemies": [
      {
        "id": "map_carrier_55",
        "nameFr": "Frégate de la Couronne",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": -10,
        "z": -44,
        "heading": 1.413716694115407,
        "hp": 1935,
        "speed": 11,
        "turnRate": 0.72,
        "cannonDamage": 92,
        "reload": 3.76,
        "behavior": "orbit_broadside"
      },
      {
        "id": "map_esc_55",
        "nameFr": "HMS Sovereign",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": 40,
        "z": -72,
        "heading": 2.827433388230814,
        "hp": 1150,
        "speed": 12.649999999999999,
        "turnRate": 0.86,
        "cannonDamage": 73,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": true,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 56,
    "zoneId": 3,
    "indexInZone": 16,
    "type": "ambush",
    "titleKey": "m_type_ambush",
    "nameFr": "Cap des Épaves",
    "timeLimit": 135,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 5.02,
    "windStrength": 1.5,
    "rewardGold": 731,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 88,
        "z": -15,
        "scale": 2.29,
        "radius": 11,
        "rotY": 0.73
      },
      {
        "kind": "island_tropical.glb",
        "x": 26,
        "z": 126,
        "scale": 1.89,
        "radius": 19,
        "rotY": 5.9
      },
      {
        "kind": "island_reef.glb",
        "x": -84,
        "z": 28,
        "scale": 2.2,
        "radius": 11,
        "rotY": 4.87
      },
      {
        "kind": "island_tropical.glb",
        "x": -133,
        "z": -58,
        "scale": 1.51,
        "radius": 19,
        "rotY": 4.23
      },
      {
        "kind": "island_reef.glb",
        "x": 7,
        "z": -122,
        "scale": 2.11,
        "radius": 11,
        "rotY": 2.08
      },
      {
        "kind": "island_tropical.glb",
        "x": 71,
        "z": -96,
        "scale": 1.77,
        "radius": 19,
        "rotY": 1.99
      }
    ],
    "enemies": [
      {
        "id": "e_56_0",
        "nameFr": "Corsaire de Fer",
        "model": "ship_brig_enemy.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 1555,
        "speed": 11.25,
        "turnRate": 0.74,
        "cannonDamage": 113,
        "reload": 3.6999999999999997,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_56_1",
        "nameFr": "Hirondelle Noire",
        "model": "ship_schooner.glb",
        "x": -58,
        "z": -64,
        "heading": 2.4053352246083652,
        "hp": 1179,
        "speed": 13.649999999999999,
        "turnRate": 0.92,
        "cannonDamage": 113,
        "reload": 3.6999999999999997,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_56_2",
        "nameFr": "Requin Gris",
        "model": "ship_brig_enemy.glb",
        "x": 39,
        "z": -43,
        "heading": -2.4049363415022764,
        "hp": 1555,
        "speed": 11.25,
        "turnRate": 0.74,
        "cannonDamage": 113,
        "reload": 3.6999999999999997,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 57,
    "zoneId": 3,
    "indexInZone": 17,
    "type": "hunt",
    "titleKey": "m_type_hunt",
    "nameFr": "Double Bordée",
    "timeLimit": 230,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 3.58,
    "windStrength": 1.5,
    "rewardGold": 742,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 99,
        "z": 31,
        "scale": 2.05,
        "radius": 19,
        "rotY": 2.14
      },
      {
        "kind": "island_reef.glb",
        "x": -27,
        "z": 120,
        "scale": 1.79,
        "radius": 11,
        "rotY": 3.31
      },
      {
        "kind": "island_tropical.glb",
        "x": -130,
        "z": -43,
        "scale": 2.06,
        "radius": 19,
        "rotY": 4.13
      },
      {
        "kind": "island_reef.glb",
        "x": 36,
        "z": -77,
        "scale": 2.29,
        "radius": 11,
        "rotY": 5.37
      }
    ],
    "enemies": [
      {
        "id": "e_57_0",
        "nameFr": "Vent Pourpre",
        "model": "ship_brig_enemy.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 1792,
        "speed": 11.25,
        "turnRate": 0.74,
        "cannonDamage": 114,
        "reload": 3.6999999999999997,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_57_1",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": 0,
        "z": -86,
        "heading": -3.141592653589793,
        "hp": 1358,
        "speed": 13.649999999999999,
        "turnRate": 0.92,
        "cannonDamage": 114,
        "reload": 3.6999999999999997,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 58,
    "zoneId": 3,
    "indexInZone": 18,
    "type": "gauntlet",
    "titleKey": "m_type_gauntlet",
    "nameFr": "Course des Aigles",
    "timeLimit": 90,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 2.39,
    "windStrength": 1.5,
    "rewardGold": 753,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 79,
        "z": -3,
        "scale": 1.6,
        "radius": 11,
        "rotY": 5.69
      },
      {
        "kind": "island_tropical.glb",
        "x": 31,
        "z": 78,
        "scale": 1.72,
        "radius": 19,
        "rotY": 3.11
      },
      {
        "kind": "island_reef.glb",
        "x": -151,
        "z": 12,
        "scale": 1.53,
        "radius": 11,
        "rotY": 0.33
      },
      {
        "kind": "island_tropical.glb",
        "x": -95,
        "z": -157,
        "scale": 1.62,
        "radius": 19,
        "rotY": 4.27
      },
      {
        "kind": "island_reef.glb",
        "x": 112,
        "z": -117,
        "scale": 2.11,
        "radius": 11,
        "rotY": 5.32
      }
    ],
    "enemies": [
      {
        "id": "chaser_58_0",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": 34,
        "z": -45,
        "heading": 2.199114857512855,
        "hp": 1765,
        "speed": 13.5,
        "turnRate": 0.9,
        "cannonDamage": 102,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      },
      {
        "id": "chaser_58_1",
        "nameFr": "Lame Rapide",
        "model": "ship_schooner.glb",
        "x": -34,
        "z": -87,
        "heading": 2.199114857512855,
        "hp": 1765,
        "speed": 13.5,
        "turnRate": 0.9,
        "cannonDamage": 102,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [
      {
        "x": -29,
        "z": -16,
        "radius": 19
      },
      {
        "x": -40,
        "z": -50,
        "radius": 19
      },
      {
        "x": 8,
        "z": -84,
        "radius": 19
      },
      {
        "x": 44,
        "z": -118,
        "radius": 19
      },
      {
        "x": 15,
        "z": -152,
        "radius": 19
      }
    ],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 59,
    "zoneId": 3,
    "indexInZone": 19,
    "type": "fort_treasure",
    "titleKey": "m_type_fort_treasure",
    "nameFr": "Fort & Coffre du Tabac",
    "timeLimit": 230,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 2.23,
    "windStrength": 1.5,
    "rewardGold": 764,
    "rewardSapphires": 9,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_tropical.glb",
        "x": 136,
        "z": 12,
        "scale": 2.06,
        "radius": 19,
        "rotY": 3.8
      },
      {
        "kind": "island_reef.glb",
        "x": -3,
        "z": 106,
        "scale": 2.28,
        "radius": 11,
        "rotY": 0.74
      },
      {
        "kind": "island_tropical.glb",
        "x": -88,
        "z": 52,
        "scale": 1.97,
        "radius": 19,
        "rotY": 3.94
      },
      {
        "kind": "island_reef.glb",
        "x": -126,
        "z": -114,
        "scale": 2.25,
        "radius": 11,
        "rotY": 2.02
      },
      {
        "kind": "island_tropical.glb",
        "x": -4,
        "z": -178,
        "scale": 2.03,
        "radius": 19,
        "rotY": 4.56
      },
      {
        "kind": "island_reef.glb",
        "x": 118,
        "z": -101,
        "scale": 1.78,
        "radius": 11,
        "rotY": 5.83
      }
    ],
    "enemies": [
      {
        "id": "fort_guard_59",
        "nameFr": "Galion Royal Anglais",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": -28,
        "z": -48,
        "heading": 1.7278759594743864,
        "hp": 1787,
        "speed": 11.25,
        "turnRate": 0.78,
        "cannonDamage": 117,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_59_0",
        "nameFr": "Fort Royal 19",
        "x": 16,
        "z": -92,
        "radius": 14,
        "hp": 2680,
        "cannonDamage": 137,
        "reload": 3.6999999999999997
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 60,
    "zoneId": 3,
    "indexInZone": 20,
    "type": "boss",
    "titleKey": "m_type_boss",
    "nameFr": "Flotte de Torvald",
    "timeLimit": 270,
    "weatherProgression": [
      "windy_clouds",
      "sunny_clouds"
    ],
    "windAngle": 5.47,
    "windStrength": 1.5,
    "rewardGold": 915,
    "rewardSapphires": 18,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 80,
        "z": 32,
        "scale": 2.35,
        "radius": 11,
        "rotY": 0.72
      },
      {
        "kind": "island_tropical.glb",
        "x": -54,
        "z": 122,
        "scale": 1.96,
        "radius": 19,
        "rotY": 5.42
      },
      {
        "kind": "island_reef.glb",
        "x": -100,
        "z": -83,
        "scale": 2.18,
        "radius": 11,
        "rotY": 2.65
      },
      {
        "kind": "island_tropical.glb",
        "x": 40,
        "z": -141,
        "scale": 1.98,
        "radius": 19,
        "rotY": 3.2
      }
    ],
    "enemies": [
      {
        "id": "boss_60",
        "nameFr": "Amiral Torvald des Récifs",
        "model": "ship_galleon_boss.glb",
        "x": 14,
        "z": -62,
        "heading": 2.0420352248333655,
        "hp": 6400,
        "speed": 11.600000000000001,
        "turnRate": 0.68,
        "cannonDamage": 214,
        "reload": 3.4399999999999995,
        "behavior": "orbit_broadside",
        "isBoss": true
      },
      {
        "id": "e_60_0",
        "nameFr": "Goélette Vive",
        "model": "ship_schooner.glb",
        "x": -42,
        "z": -82,
        "heading": 2.670353755551324,
        "hp": 2315,
        "speed": 13.7,
        "turnRate": 0.88,
        "cannonDamage": 142,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": true,
    "tutorTips": false
  },
  {
    "id": 61,
    "zoneId": 4,
    "indexInZone": 1,
    "type": "duel",
    "titleKey": "m_type_duel",
    "nameFr": "Entrée dans la Brume",
    "timeLimit": 230,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 5.09,
    "windStrength": 1.7,
    "rewardGold": 786,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 55,
        "z": -7,
        "scale": 1.74,
        "radius": 11,
        "rotY": 3.49
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -11,
        "z": 128,
        "scale": 1.58,
        "radius": 19,
        "rotY": 3.93
      },
      {
        "kind": "island_reef.glb",
        "x": -72,
        "z": 66,
        "scale": 1.53,
        "radius": 11,
        "rotY": 3.65
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -124,
        "z": -47,
        "scale": 2.01,
        "radius": 19,
        "rotY": 5.72
      },
      {
        "kind": "island_reef.glb",
        "x": -25,
        "z": -78,
        "scale": 2.12,
        "radius": 11,
        "rotY": 5.85
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 74,
        "z": -93,
        "scale": 2.21,
        "radius": 19,
        "rotY": 1.33
      }
    ],
    "enemies": [
      {
        "id": "e_61_0",
        "nameFr": "Tonnante",
        "model": "ship_frigate.glb",
        "x": -33,
        "z": 34,
        "heading": 0.7704738984073634,
        "hp": 2746,
        "speed": 11.6,
        "turnRate": 0.74,
        "cannonDamage": 120,
        "reload": 3.5,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 62,
    "zoneId": 4,
    "indexInZone": 2,
    "type": "boarding",
    "titleKey": "m_type_boarding",
    "nameFr": "Abordage des Phares",
    "timeLimit": 230,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 0.29,
    "windStrength": 1.7,
    "rewardGold": 797,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 126,
        "z": 37,
        "scale": 1.87,
        "radius": 19,
        "rotY": 0.05
      },
      {
        "kind": "island_reef.glb",
        "x": -42,
        "z": 130,
        "scale": 1.79,
        "radius": 11,
        "rotY": 4.51
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -135,
        "z": -66,
        "scale": 1.54,
        "radius": 19,
        "rotY": 3.24
      },
      {
        "kind": "island_reef.glb",
        "x": 24,
        "z": -114,
        "scale": 1.75,
        "radius": 11,
        "rotY": 3.92
      }
    ],
    "enemies": [
      {
        "id": "royal_62_0",
        "nameFr": "HMS Lion Royal",
        "model": "ship_galleon_boss.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": -5,
        "z": -54,
        "heading": 2.356194490192345,
        "hp": 3063,
        "speed": 11,
        "turnRate": 0.68,
        "cannonDamage": 135,
        "reload": 3.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_esc_62",
        "nameFr": "HMS Victory",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": -38,
        "z": -68,
        "heading": 2.670353755551324,
        "hp": 1603,
        "speed": 13,
        "turnRate": 0.88,
        "cannonDamage": 100,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 63,
    "zoneId": 4,
    "indexInZone": 3,
    "type": "plunder_bury",
    "titleKey": "m_type_plunder_bury",
    "nameFr": "Butin sous la Pluie",
    "timeLimit": 230,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 4.62,
    "windStrength": 1.7,
    "rewardGold": 808,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 169,
        "z": -9,
        "scale": 1.51,
        "radius": 11,
        "rotY": 3.16
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 1,
        "z": 110,
        "scale": 1.95,
        "radius": 19,
        "rotY": 2
      },
      {
        "kind": "island_reef.glb",
        "x": -131,
        "z": 44,
        "scale": 1.99,
        "radius": 11,
        "rotY": 4.55
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -84,
        "z": -96,
        "scale": 1.64,
        "radius": 19,
        "rotY": 4.94
      },
      {
        "kind": "island_reef.glb",
        "x": 134,
        "z": -107,
        "scale": 1.47,
        "radius": 11,
        "rotY": 5.55
      }
    ],
    "enemies": [
      {
        "id": "merchant_63",
        "nameFr": "Nef des Indes",
        "model": "ship_convoy.glb",
        "faction": "english",
        "isMerchant": true,
        "hasTreasure": true,
        "x": 14,
        "z": -38,
        "heading": -1.0995574287564276,
        "hp": 2523,
        "speed": 9.399999999999999,
        "turnRate": 0.62,
        "cannonDamage": 108,
        "reload": 4.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_guard_63",
        "nameFr": "HMS Albion",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": -34,
        "z": -58,
        "heading": 1.8849555921538759,
        "hp": 1658,
        "speed": 12.200000000000001,
        "turnRate": 0.82,
        "cannonDamage": 108,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 1
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 64,
    "zoneId": 4,
    "indexInZone": 4,
    "type": "map_treasure",
    "titleKey": "m_type_map_treasure",
    "nameFr": "Carte de l’Ombre",
    "timeLimit": 230,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 1.38,
    "windStrength": 1.7,
    "rewardGold": 819,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 73,
        "z": -6,
        "scale": 1.64,
        "radius": 19,
        "rotY": 0.66
      },
      {
        "kind": "island_reef.glb",
        "x": 26,
        "z": 100,
        "scale": 1.96,
        "radius": 11,
        "rotY": 5.63
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -98,
        "z": 110,
        "scale": 1.45,
        "radius": 19,
        "rotY": 2.56
      },
      {
        "kind": "island_reef.glb",
        "x": -120,
        "z": -25,
        "scale": 1.85,
        "radius": 11,
        "rotY": 0.82
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -51,
        "z": -175,
        "scale": 1.8,
        "radius": 19,
        "rotY": 2.93
      },
      {
        "kind": "island_reef.glb",
        "x": 121,
        "z": -90,
        "scale": 2.28,
        "radius": 11,
        "rotY": 3.22
      }
    ],
    "enemies": [
      {
        "id": "map_carrier_64",
        "nameFr": "Frégate de la Couronne",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": -10,
        "z": -44,
        "heading": 1.413716694115407,
        "hp": 2698,
        "speed": 11.4,
        "turnRate": 0.72,
        "cannonDamage": 128,
        "reload": 3.58,
        "behavior": "orbit_broadside"
      },
      {
        "id": "map_esc_64",
        "nameFr": "HMS Britannia",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": 40,
        "z": -72,
        "heading": 2.827433388230814,
        "hp": 1604,
        "speed": 13,
        "turnRate": 0.86,
        "cannonDamage": 102,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 65,
    "zoneId": 4,
    "indexInZone": 5,
    "type": "rescue",
    "titleKey": "m_type_rescue",
    "nameFr": "Naufragés du Goulet Fantôme",
    "timeLimit": 230,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 1.54,
    "windStrength": 1.7,
    "rewardGold": 830,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 135,
        "z": 3,
        "scale": 1.73,
        "radius": 11,
        "rotY": 4.34
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -40,
        "z": 83,
        "scale": 2.12,
        "radius": 19,
        "rotY": 2.42
      },
      {
        "kind": "island_reef.glb",
        "x": -124,
        "z": -30,
        "scale": 1.72,
        "radius": 11,
        "rotY": 6.19
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 52,
        "z": -98,
        "scale": 1.69,
        "radius": 19,
        "rotY": 1.22
      }
    ],
    "enemies": [
      {
        "id": "patrol_65",
        "nameFr": "Frégate de la Couronne",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": 22,
        "z": -64,
        "heading": 2.5132741228718345,
        "hp": 1534,
        "speed": 12,
        "turnRate": 0.82,
        "cannonDamage": 89,
        "reload": 4.3,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [
      {
        "id": "castaway_65_0",
        "x": -31,
        "z": -7
      },
      {
        "id": "castaway_65_1",
        "x": 39,
        "z": -53
      },
      {
        "id": "castaway_65_2",
        "x": -9,
        "z": -98
      }
    ],
    "treasureSite": null,
    "isBreath": true,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 66,
    "zoneId": 4,
    "indexInZone": 6,
    "type": "fort_treasure",
    "titleKey": "m_type_fort_treasure",
    "nameFr": "Fort & Trésor du Brouillard",
    "timeLimit": 230,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 0.36,
    "windStrength": 1.7,
    "rewardGold": 841,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 96,
        "z": -16,
        "scale": 2.11,
        "radius": 19,
        "rotY": 3.72
      },
      {
        "kind": "island_reef.glb",
        "x": -35,
        "z": 86,
        "scale": 1.6,
        "radius": 11,
        "rotY": 5.9
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -156,
        "z": 47,
        "scale": 1.79,
        "radius": 19,
        "rotY": 3.09
      },
      {
        "kind": "island_reef.glb",
        "x": -71,
        "z": -165,
        "scale": 2.13,
        "radius": 11,
        "rotY": 4.64
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 63,
        "z": -152,
        "scale": 1.5,
        "radius": 19,
        "rotY": 5.89
      }
    ],
    "enemies": [
      {
        "id": "fort_guard_66",
        "nameFr": "HMS Sovereign",
        "model": "ship_frigate.glb",
        "faction": "english",
        "x": -28,
        "z": -48,
        "heading": 1.7278759594743864,
        "hp": 1940,
        "speed": 11.6,
        "turnRate": 0.78,
        "cannonDamage": 127,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_66_0",
        "nameFr": "Fort Royal 6",
        "x": 16,
        "z": -92,
        "radius": 14,
        "hp": 2909,
        "cannonDamage": 149,
        "reload": 3.5
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 67,
    "zoneId": 4,
    "indexInZone": 7,
    "type": "gauntlet",
    "titleKey": "m_type_gauntlet",
    "nameFr": "Veille Nocturne",
    "timeLimit": 87,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 5.3,
    "windStrength": 1.7,
    "rewardGold": 852,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 66,
        "z": 25,
        "scale": 1.75,
        "radius": 11,
        "rotY": 5.01
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 47,
        "z": 71,
        "scale": 2.15,
        "radius": 19,
        "rotY": 2.37
      },
      {
        "kind": "island_reef.glb",
        "x": -62,
        "z": 49,
        "scale": 1.82,
        "radius": 11,
        "rotY": 0.84
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -109,
        "z": -33,
        "scale": 1.54,
        "radius": 19,
        "rotY": 0.45
      },
      {
        "kind": "island_reef.glb",
        "x": 3,
        "z": -164,
        "scale": 2.3,
        "radius": 11,
        "rotY": 1.49
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 74,
        "z": -101,
        "scale": 2.29,
        "radius": 19,
        "rotY": 2.87
      }
    ],
    "enemies": [
      {
        "id": "chaser_67_0",
        "nameFr": "Hirondelle Noire",
        "model": "ship_schooner.glb",
        "x": 34,
        "z": -45,
        "heading": 2.199114857512855,
        "hp": 1961,
        "speed": 14,
        "turnRate": 0.9,
        "cannonDamage": 113,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      },
      {
        "id": "chaser_67_1",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": -34,
        "z": -87,
        "heading": 2.199114857512855,
        "hp": 1961,
        "speed": 14,
        "turnRate": 0.9,
        "cannonDamage": 113,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [
      {
        "x": 38,
        "z": -16,
        "radius": 19
      },
      {
        "x": -11,
        "z": -50,
        "radius": 19
      },
      {
        "x": -44,
        "z": -84,
        "radius": 19
      },
      {
        "x": -13,
        "z": -118,
        "radius": 19
      },
      {
        "x": 37,
        "z": -152,
        "radius": 19
      }
    ],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 68,
    "zoneId": 4,
    "indexInZone": 8,
    "type": "escort",
    "titleKey": "m_type_escort",
    "nameFr": "Escorte Côte Grise",
    "timeLimit": 230,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 0.75,
    "windStrength": 1.7,
    "rewardGold": 863,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 78,
        "z": 18,
        "scale": 2.16,
        "radius": 19,
        "rotY": 2.94
      },
      {
        "kind": "island_reef.glb",
        "x": -18,
        "z": 84,
        "scale": 1.92,
        "radius": 11,
        "rotY": 1.89
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -149,
        "z": -78,
        "scale": 2.23,
        "radius": 19,
        "rotY": 4.23
      },
      {
        "kind": "island_reef.glb",
        "x": 51,
        "z": -179,
        "scale": 1.47,
        "radius": 11,
        "rotY": 5.84
      }
    ],
    "enemies": [
      {
        "id": "raider_68_0",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": -26,
        "z": -52,
        "heading": 3.141592653589793,
        "hp": 1831,
        "speed": 13,
        "turnRate": 0.85,
        "cannonDamage": 122,
        "reload": 4.1,
        "behavior": "hunt_convoy"
      },
      {
        "id": "raider_68_1",
        "nameFr": "Lame Rapide",
        "model": "ship_brig_enemy.glb",
        "x": 18,
        "z": -86,
        "heading": 3.141592653589793,
        "hp": 1831,
        "speed": 13,
        "turnRate": 0.85,
        "cannonDamage": 122,
        "reload": 4.1,
        "behavior": "hunt_convoy"
      },
      {
        "id": "raider_68_2",
        "nameFr": "Goélette Vive",
        "model": "ship_schooner.glb",
        "x": 62,
        "z": -120,
        "heading": 3.141592653589793,
        "hp": 1831,
        "speed": 13,
        "turnRate": 0.85,
        "cannonDamage": 122,
        "reload": 4.1,
        "behavior": "hunt_convoy"
      }
    ],
    "convoy": {
      "x": -16,
      "z": 18,
      "heading": 0,
      "speed": 7.4,
      "hp": 1640,
      "waypoints": [
        {
          "x": -12,
          "z": -48
        },
        {
          "x": 14,
          "z": -112
        },
        {
          "x": 0,
          "z": -172
        }
      ]
    },
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 69,
    "zoneId": 4,
    "indexInZone": 9,
    "type": "ambush",
    "titleKey": "m_type_ambush",
    "nameFr": "Écho de Cloche",
    "timeLimit": 135,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 0.11,
    "windStrength": 1.7,
    "rewardGold": 874,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 128,
        "z": 71,
        "scale": 2.06,
        "radius": 11,
        "rotY": 0.52
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -36,
        "z": 141,
        "scale": 2.07,
        "radius": 19,
        "rotY": 1.83
      },
      {
        "kind": "island_reef.glb",
        "x": -148,
        "z": 53,
        "scale": 1.83,
        "radius": 11,
        "rotY": 3.85
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -62,
        "z": -133,
        "scale": 1.58,
        "radius": 19,
        "rotY": 0
      },
      {
        "kind": "island_reef.glb",
        "x": 39,
        "z": -74,
        "scale": 2.22,
        "radius": 11,
        "rotY": 0.25
      }
    ],
    "enemies": [
      {
        "id": "e_69_0",
        "nameFr": "Furie Marine",
        "model": "ship_frigate.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 2032,
        "speed": 11.6,
        "turnRate": 0.74,
        "cannonDamage": 131,
        "reload": 3.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_69_1",
        "nameFr": "Goélette Vive",
        "model": "ship_schooner.glb",
        "x": -77,
        "z": -39,
        "heading": 2.0396252365799414,
        "hp": 1225,
        "speed": 14,
        "turnRate": 0.92,
        "cannonDamage": 131,
        "reload": 3.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_69_2",
        "nameFr": "Corsaire de Fer",
        "model": "ship_brig_enemy.glb",
        "x": 0,
        "z": -58,
        "heading": -3.141592653589793,
        "hp": 1615,
        "speed": 11.6,
        "turnRate": 0.74,
        "cannonDamage": 131,
        "reload": 3.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_69_3",
        "nameFr": "Hirondelle Noire",
        "model": "ship_schooner.glb",
        "x": 77,
        "z": -39,
        "heading": -2.0396252365799414,
        "hp": 1225,
        "speed": 14,
        "turnRate": 0.92,
        "cannonDamage": 131,
        "reload": 3.5,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 70,
    "zoneId": 4,
    "indexInZone": 10,
    "type": "boss",
    "titleKey": "m_type_boss",
    "nameFr": "Duel de Néréa",
    "timeLimit": 270,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 2.32,
    "windStrength": 1.7,
    "rewardGold": 1025,
    "rewardSapphires": 18,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 164,
        "z": -4,
        "scale": 2.26,
        "radius": 19,
        "rotY": 6.26
      },
      {
        "kind": "island_reef.glb",
        "x": -28,
        "z": 145,
        "scale": 2.29,
        "radius": 11,
        "rotY": 5.84
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -55,
        "z": 56,
        "scale": 1.9,
        "radius": 19,
        "rotY": 5.13
      },
      {
        "kind": "island_reef.glb",
        "x": -60,
        "z": -44,
        "scale": 1.93,
        "radius": 11,
        "rotY": 5.47
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -26,
        "z": -88,
        "scale": 2.06,
        "radius": 19,
        "rotY": 0.78
      },
      {
        "kind": "island_reef.glb",
        "x": 77,
        "z": -145,
        "scale": 2.27,
        "radius": 11,
        "rotY": 1.17
      }
    ],
    "enemies": [
      {
        "id": "boss_70",
        "nameFr": "Fantôme des Brumes",
        "model": "ship_galleon_boss.glb",
        "x": 14,
        "z": -62,
        "heading": 2.0420352248333655,
        "hp": 5738,
        "speed": 12.200000000000001,
        "turnRate": 0.68,
        "cannonDamage": 239,
        "reload": 3.2199999999999998,
        "behavior": "orbit_broadside",
        "isBoss": true
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": true,
    "tutorTips": false
  },
  {
    "id": 71,
    "zoneId": 4,
    "indexInZone": 11,
    "type": "boarding",
    "titleKey": "m_type_boarding",
    "nameFr": "Abordage de la Frégate",
    "timeLimit": 230,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 4.66,
    "windStrength": 1.7,
    "rewardGold": 896,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 61,
        "z": -7,
        "scale": 2.14,
        "radius": 11,
        "rotY": 0.56
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -58,
        "z": 57,
        "scale": 2.33,
        "radius": 19,
        "rotY": 1.38
      },
      {
        "kind": "island_reef.glb",
        "x": -118,
        "z": -79,
        "scale": 1.9,
        "radius": 11,
        "rotY": 2.34
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 3,
        "z": -138,
        "scale": 1.68,
        "radius": 19,
        "rotY": 4.49
      }
    ],
    "enemies": [
      {
        "id": "royal_71_0",
        "nameFr": "Galion de la Couronne",
        "model": "ship_galleon_boss.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": -2,
        "z": -54,
        "heading": 2.356194490192345,
        "hp": 3388,
        "speed": 11,
        "turnRate": 0.68,
        "cannonDamage": 150,
        "reload": 3.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_esc_71",
        "nameFr": "HMS Vanguard",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": -38,
        "z": -68,
        "heading": 2.670353755551324,
        "hp": 1773,
        "speed": 13,
        "turnRate": 0.88,
        "cannonDamage": 110,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 72,
    "zoneId": 4,
    "indexInZone": 12,
    "type": "plunder_bury",
    "titleKey": "m_type_plunder_bury",
    "nameFr": "Trésor des Averses",
    "timeLimit": 230,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 0.95,
    "windStrength": 1.7,
    "rewardGold": 907,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 62,
        "z": 18,
        "scale": 2.06,
        "radius": 19,
        "rotY": 1.62
      },
      {
        "kind": "island_reef.glb",
        "x": 29,
        "z": 84,
        "scale": 2.34,
        "radius": 11,
        "rotY": 1.3
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -93,
        "z": -28,
        "scale": 1.98,
        "radius": 19,
        "rotY": 0.96
      },
      {
        "kind": "island_reef.glb",
        "x": -62,
        "z": -148,
        "scale": 1.85,
        "radius": 11,
        "rotY": 5.76
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 31,
        "z": -101,
        "scale": 1.86,
        "radius": 19,
        "rotY": 4.92
      }
    ],
    "enemies": [
      {
        "id": "merchant_72",
        "nameFr": "Galion d’Or Anglais",
        "model": "ship_convoy.glb",
        "faction": "english",
        "isMerchant": true,
        "hasTreasure": true,
        "x": 14,
        "z": -38,
        "heading": -1.0995574287564276,
        "hp": 2787,
        "speed": 9.399999999999999,
        "turnRate": 0.62,
        "cannonDamage": 119,
        "reload": 4.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_guard_72",
        "nameFr": "Frégate de la Couronne",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": -34,
        "z": -58,
        "heading": 1.8849555921538759,
        "hp": 1832,
        "speed": 12.200000000000001,
        "turnRate": 0.82,
        "cannonDamage": 119,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 73,
    "zoneId": 4,
    "indexInZone": 13,
    "type": "rescue",
    "titleKey": "m_type_rescue",
    "nameFr": "Rescapés de la Lanterne",
    "timeLimit": 230,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 5.22,
    "windStrength": 1.7,
    "rewardGold": 918,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 97,
        "z": -5,
        "scale": 1.9,
        "radius": 11,
        "rotY": 0.43
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 19,
        "z": 128,
        "scale": 2.26,
        "radius": 19,
        "rotY": 0.76
      },
      {
        "kind": "island_reef.glb",
        "x": -92,
        "z": 92,
        "scale": 1.85,
        "radius": 11,
        "rotY": 4.43
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -70,
        "z": -41,
        "scale": 1.48,
        "radius": 19,
        "rotY": 1.04
      },
      {
        "kind": "island_reef.glb",
        "x": -31,
        "z": -121,
        "scale": 2.06,
        "radius": 11,
        "rotY": 0.2
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 125,
        "z": -126,
        "scale": 1.93,
        "radius": 19,
        "rotY": 3.25
      }
    ],
    "enemies": [
      {
        "id": "patrol_73",
        "nameFr": "HMS Vanguard",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": 22,
        "z": -64,
        "heading": 2.5132741228718345,
        "hp": 2092,
        "speed": 12,
        "turnRate": 0.82,
        "cannonDamage": 121,
        "reload": 4.3,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [
      {
        "id": "castaway_73_0",
        "x": -29,
        "z": -10
      },
      {
        "id": "castaway_73_1",
        "x": 36,
        "z": -54
      },
      {
        "id": "castaway_73_2",
        "x": -13,
        "z": -90
      }
    ],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 74,
    "zoneId": 4,
    "indexInZone": 14,
    "type": "fort",
    "titleKey": "m_type_fort",
    "nameFr": "Bastion Aveugle",
    "timeLimit": 230,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 2.25,
    "windStrength": 1.7,
    "rewardGold": 929,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 97,
        "z": -4,
        "scale": 2.33,
        "radius": 19,
        "rotY": 2.29
      },
      {
        "kind": "island_reef.glb",
        "x": -21,
        "z": 127,
        "scale": 2.29,
        "radius": 11,
        "rotY": 4.72
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -96,
        "z": -33,
        "scale": 1.87,
        "radius": 19,
        "rotY": 5.69
      },
      {
        "kind": "island_reef.glb",
        "x": 2,
        "z": -105,
        "scale": 2.17,
        "radius": 11,
        "rotY": 3.34
      }
    ],
    "enemies": [
      {
        "id": "guard_74_0",
        "nameFr": "Épervier",
        "model": "ship_frigate.glb",
        "x": -26,
        "z": -46,
        "heading": 1.5707963267948966,
        "hp": 2277,
        "speed": 12.2,
        "turnRate": 0.78,
        "cannonDamage": 146,
        "reload": 4,
        "behavior": "orbit_broadside"
      },
      {
        "id": "guard_74_1",
        "nameFr": "Brigantin Écarlate",
        "model": "ship_frigate.glb",
        "x": 28,
        "z": -46,
        "heading": 1.5707963267948966,
        "hp": 2277,
        "speed": 12.2,
        "turnRate": 0.78,
        "cannonDamage": 146,
        "reload": 4,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_74_0",
        "nameFr": "Fortin 14",
        "x": -42,
        "z": -96,
        "radius": 14,
        "hp": 3334,
        "cannonDamage": 171,
        "reload": 3.5
      },
      {
        "id": "fort_74_1",
        "nameFr": "Fortin 14",
        "x": 44,
        "z": -114,
        "radius": 14,
        "hp": 3334,
        "cannonDamage": 171,
        "reload": 3.5
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 75,
    "zoneId": 4,
    "indexInZone": 15,
    "type": "map_treasure",
    "titleKey": "m_type_map_treasure",
    "nameFr": "Carte du Bastion Côtier",
    "timeLimit": 230,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 1.74,
    "windStrength": 1.7,
    "rewardGold": 940,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 97,
        "z": -20,
        "scale": 1.61,
        "radius": 11,
        "rotY": 2.71
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 27,
        "z": 87,
        "scale": 1.84,
        "radius": 19,
        "rotY": 0.6
      },
      {
        "kind": "island_reef.glb",
        "x": -91,
        "z": 20,
        "scale": 2.35,
        "radius": 11,
        "rotY": 5.77
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -82,
        "z": -127,
        "scale": 1.67,
        "radius": 19,
        "rotY": 3.6
      },
      {
        "kind": "island_reef.glb",
        "x": 106,
        "z": -103,
        "scale": 1.48,
        "radius": 11,
        "rotY": 2.43
      }
    ],
    "enemies": [
      {
        "id": "map_carrier_75",
        "nameFr": "HMS Albion",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": -10,
        "z": -44,
        "heading": 1.413716694115407,
        "hp": 2432,
        "speed": 11.4,
        "turnRate": 0.72,
        "cannonDamage": 115,
        "reload": 3.58,
        "behavior": "orbit_broadside"
      },
      {
        "id": "map_esc_75",
        "nameFr": "HMS Sovereign",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": 40,
        "z": -72,
        "heading": 2.827433388230814,
        "hp": 1446,
        "speed": 13,
        "turnRate": 0.86,
        "cannonDamage": 92,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 1
    },
    "isBreath": true,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 76,
    "zoneId": 4,
    "indexInZone": 16,
    "type": "ambush",
    "titleKey": "m_type_ambush",
    "nameFr": "Houle d’Argent",
    "timeLimit": 135,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 5.52,
    "windStrength": 1.7,
    "rewardGold": 951,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 135,
        "z": 26,
        "scale": 1.99,
        "radius": 19,
        "rotY": 5.24
      },
      {
        "kind": "island_reef.glb",
        "x": -17,
        "z": 146,
        "scale": 2.15,
        "radius": 11,
        "rotY": 5.28
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -96,
        "z": 102,
        "scale": 1.59,
        "radius": 19,
        "rotY": 2.67
      },
      {
        "kind": "island_reef.glb",
        "x": -138,
        "z": -73,
        "scale": 1.72,
        "radius": 11,
        "rotY": 0.02
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -16,
        "z": -165,
        "scale": 1.5,
        "radius": 19,
        "rotY": 3.98
      },
      {
        "kind": "island_reef.glb",
        "x": 43,
        "z": -63,
        "scale": 2.21,
        "radius": 11,
        "rotY": 0.04
      }
    ],
    "enemies": [
      {
        "id": "e_76_0",
        "nameFr": "Tonnante",
        "model": "ship_frigate.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 2187,
        "speed": 11.6,
        "turnRate": 0.74,
        "cannonDamage": 141,
        "reload": 3.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_76_1",
        "nameFr": "Hirondelle Noire",
        "model": "ship_schooner.glb",
        "x": -77,
        "z": -39,
        "heading": 2.0396252365799414,
        "hp": 1318,
        "speed": 14,
        "turnRate": 0.92,
        "cannonDamage": 141,
        "reload": 3.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_76_2",
        "nameFr": "Requin Gris",
        "model": "ship_brig_enemy.glb",
        "x": 0,
        "z": -58,
        "heading": -3.141592653589793,
        "hp": 1739,
        "speed": 11.6,
        "turnRate": 0.74,
        "cannonDamage": 141,
        "reload": 3.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_76_3",
        "nameFr": "Lame Rapide",
        "model": "ship_schooner.glb",
        "x": 77,
        "z": -39,
        "heading": -2.0396252365799414,
        "hp": 1318,
        "speed": 14,
        "turnRate": 0.92,
        "cannonDamage": 141,
        "reload": 3.5,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 77,
    "zoneId": 4,
    "indexInZone": 17,
    "type": "hunt",
    "titleKey": "m_type_hunt",
    "nameFr": "Chasse sous l’Ondée",
    "timeLimit": 230,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 4.33,
    "windStrength": 1.7,
    "rewardGold": 962,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 167,
        "z": -16,
        "scale": 2.12,
        "radius": 11,
        "rotY": 2.44
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -7,
        "z": 137,
        "scale": 1.82,
        "radius": 19,
        "rotY": 1.54
      },
      {
        "kind": "island_reef.glb",
        "x": -98,
        "z": -80,
        "scale": 1.88,
        "radius": 11,
        "rotY": 3.57
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 41,
        "z": -141,
        "scale": 1.67,
        "radius": 19,
        "rotY": 1.92
      }
    ],
    "enemies": [
      {
        "id": "e_77_0",
        "nameFr": "Souveraine",
        "model": "ship_frigate.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 2477,
        "speed": 11.6,
        "turnRate": 0.74,
        "cannonDamage": 143,
        "reload": 3.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_77_1",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": -58,
        "z": -64,
        "heading": 2.4053352246083652,
        "hp": 1493,
        "speed": 14,
        "turnRate": 0.92,
        "cannonDamage": 143,
        "reload": 3.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_77_2",
        "nameFr": "Épervier",
        "model": "ship_brig_enemy.glb",
        "x": 39,
        "z": -43,
        "heading": -2.4049363415022764,
        "hp": 1969,
        "speed": 11.6,
        "turnRate": 0.74,
        "cannonDamage": 143,
        "reload": 3.5,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 78,
    "zoneId": 4,
    "indexInZone": 18,
    "type": "gauntlet",
    "titleKey": "m_type_gauntlet",
    "nameFr": "Passe dans la Brume",
    "timeLimit": 83,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 3.53,
    "windStrength": 1.7,
    "rewardGold": 973,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 117,
        "z": -10,
        "scale": 2.35,
        "radius": 19,
        "rotY": 0.1
      },
      {
        "kind": "island_reef.glb",
        "x": -43,
        "z": 100,
        "scale": 2,
        "radius": 11,
        "rotY": 1.79
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -66,
        "z": 17,
        "scale": 2.02,
        "radius": 19,
        "rotY": 3.71
      },
      {
        "kind": "island_reef.glb",
        "x": -80,
        "z": -135,
        "scale": 2.31,
        "radius": 11,
        "rotY": 4.68
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 58,
        "z": -104,
        "scale": 1.93,
        "radius": 19,
        "rotY": 1.09
      }
    ],
    "enemies": [
      {
        "id": "chaser_78_0",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": 34,
        "z": -45,
        "heading": 2.199114857512855,
        "hp": 2202,
        "speed": 14,
        "turnRate": 0.9,
        "cannonDamage": 127,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      },
      {
        "id": "chaser_78_1",
        "nameFr": "Lame Rapide",
        "model": "ship_schooner.glb",
        "x": -34,
        "z": -87,
        "heading": 2.199114857512855,
        "hp": 2202,
        "speed": 14,
        "turnRate": 0.9,
        "cannonDamage": 127,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [
      {
        "x": 42,
        "z": -16,
        "radius": 19
      },
      {
        "x": 23,
        "z": -50,
        "radius": 19
      },
      {
        "x": -30,
        "z": -84,
        "radius": 19
      },
      {
        "x": -39,
        "z": -118,
        "radius": 19
      },
      {
        "x": 10,
        "z": -152,
        "radius": 19
      },
      {
        "x": 44,
        "z": -186,
        "radius": 19
      }
    ],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 79,
    "zoneId": 4,
    "indexInZone": 19,
    "type": "fort_treasure",
    "titleKey": "m_type_fort_treasure",
    "nameFr": "Fort & Or de l’Horizon",
    "timeLimit": 230,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 5.44,
    "windStrength": 1.7,
    "rewardGold": 984,
    "rewardSapphires": 11,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 165,
        "z": -8,
        "scale": 2.13,
        "radius": 11,
        "rotY": 2.07
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -23,
        "z": 121,
        "scale": 2.24,
        "radius": 19,
        "rotY": 5.94
      },
      {
        "kind": "island_reef.glb",
        "x": -55,
        "z": 61,
        "scale": 2.38,
        "radius": 11,
        "rotY": 1.74
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -123,
        "z": -117,
        "scale": 1.67,
        "radius": 19,
        "rotY": 4.36
      },
      {
        "kind": "island_reef.glb",
        "x": -52,
        "z": -137,
        "scale": 2.29,
        "radius": 11,
        "rotY": 5.57
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 122,
        "z": -109,
        "scale": 1.6,
        "radius": 19,
        "rotY": 1.51
      }
    ],
    "enemies": [
      {
        "id": "fort_guard_79",
        "nameFr": "Galion Royal Anglais",
        "model": "ship_frigate.glb",
        "faction": "english",
        "x": -28,
        "z": -48,
        "heading": 1.7278759594743864,
        "hp": 2224,
        "speed": 11.6,
        "turnRate": 0.78,
        "cannonDamage": 145,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_79_0",
        "nameFr": "Fort Royal 19",
        "x": 16,
        "z": -92,
        "radius": 14,
        "hp": 3335,
        "cannonDamage": 171,
        "reload": 3.5
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 1
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 80,
    "zoneId": 4,
    "indexInZone": 20,
    "type": "boss",
    "titleKey": "m_type_boss",
    "nameFr": "Armada de Néréa",
    "timeLimit": 270,
    "weatherProgression": [
      "fog_rain",
      "windy_clouds"
    ],
    "windAngle": 1.05,
    "windStrength": 1.7,
    "rewardGold": 1135,
    "rewardSapphires": 18,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 60,
        "z": -3,
        "scale": 2.33,
        "radius": 19,
        "rotY": 3.49
      },
      {
        "kind": "island_reef.glb",
        "x": -88,
        "z": 87,
        "scale": 1.87,
        "radius": 11,
        "rotY": 0.53
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -126,
        "z": -26,
        "scale": 2.3,
        "radius": 19,
        "rotY": 4.38
      },
      {
        "kind": "island_reef.glb",
        "x": 87,
        "z": -163,
        "scale": 2.12,
        "radius": 11,
        "rotY": 1.94
      }
    ],
    "enemies": [
      {
        "id": "boss_80",
        "nameFr": "Capitaine Néréa des Brumes",
        "model": "ship_galleon_boss.glb",
        "x": 14,
        "z": -62,
        "heading": 2.0420352248333655,
        "hp": 7945,
        "speed": 12.200000000000001,
        "turnRate": 0.68,
        "cannonDamage": 265,
        "reload": 3.2199999999999998,
        "behavior": "orbit_broadside",
        "isBoss": true
      },
      {
        "id": "e_80_0",
        "nameFr": "Goélette Vive",
        "model": "ship_schooner.glb",
        "x": -42,
        "z": -82,
        "heading": 2.670353755551324,
        "hp": 2874,
        "speed": 14.2,
        "turnRate": 0.88,
        "cannonDamage": 177,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_80_1",
        "nameFr": "Flèche Écarlate",
        "model": "ship_brig_enemy.glb",
        "x": 48,
        "z": -82,
        "heading": 2.670353755551324,
        "hp": 2874,
        "speed": 14.2,
        "turnRate": 0.88,
        "cannonDamage": 177,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": true,
    "tutorTips": false
  },
  {
    "id": 81,
    "zoneId": 5,
    "indexInZone": 1,
    "type": "duel",
    "titleKey": "m_type_duel",
    "nameFr": "Ciel de Plomb",
    "timeLimit": 230,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 2.11,
    "windStrength": 1.9,
    "rewardGold": 1006,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_volcano.glb",
        "x": 89,
        "z": 20,
        "scale": 1.58,
        "radius": 19,
        "rotY": 1.53
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 27,
        "z": 139,
        "scale": 1.68,
        "radius": 19,
        "rotY": 4.4
      },
      {
        "kind": "island_reef.glb",
        "x": -116,
        "z": 67,
        "scale": 1.92,
        "radius": 11,
        "rotY": 0.1
      },
      {
        "kind": "island_volcano.glb",
        "x": -97,
        "z": -65,
        "scale": 1.85,
        "radius": 19,
        "rotY": 3.81
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -31,
        "z": -102,
        "scale": 1.64,
        "radius": 19,
        "rotY": 4.34
      },
      {
        "kind": "island_reef.glb",
        "x": 68,
        "z": -78,
        "scale": 1.46,
        "radius": 11,
        "rotY": 2.68
      }
    ],
    "enemies": [
      {
        "id": "e_81_0",
        "nameFr": "Tonnante",
        "model": "ship_frigate.glb",
        "x": -33,
        "z": 34,
        "heading": 0.7704738984073634,
        "hp": 3401,
        "speed": 11.95,
        "turnRate": 0.74,
        "cannonDamage": 148,
        "reload": 3.3,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 82,
    "zoneId": 5,
    "indexInZone": 2,
    "type": "boarding",
    "titleKey": "m_type_boarding",
    "nameFr": "Abordage des Éclairs",
    "timeLimit": 230,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 0.81,
    "windStrength": 1.9,
    "rewardGold": 1017,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 73,
        "z": -16,
        "scale": 1.9,
        "radius": 19,
        "rotY": 3.87
      },
      {
        "kind": "island_reef.glb",
        "x": -59,
        "z": 107,
        "scale": 2.25,
        "radius": 11,
        "rotY": 0.22
      },
      {
        "kind": "island_volcano.glb",
        "x": -87,
        "z": -68,
        "scale": 1.82,
        "radius": 19,
        "rotY": 4.64
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 46,
        "z": -81,
        "scale": 2.17,
        "radius": 19,
        "rotY": 1.4
      }
    ],
    "enemies": [
      {
        "id": "royal_82_0",
        "nameFr": "Galion Royal Anglais",
        "model": "ship_galleon_boss.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": 4,
        "z": -54,
        "heading": 2.356194490192345,
        "hp": 3786,
        "speed": 11.45,
        "turnRate": 0.68,
        "cannonDamage": 167,
        "reload": 3.3,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_esc_82",
        "nameFr": "HMS Victory",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": -38,
        "z": -68,
        "heading": 2.670353755551324,
        "hp": 1981,
        "speed": 13.4,
        "turnRate": 0.88,
        "cannonDamage": 123,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 83,
    "zoneId": 5,
    "indexInZone": 3,
    "type": "plunder_bury",
    "titleKey": "m_type_plunder_bury",
    "nameFr": "Pillage en Mer Déchaînée",
    "timeLimit": 230,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 1.9,
    "windStrength": 1.9,
    "rewardGold": 1028,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 123,
        "z": 24,
        "scale": 1.56,
        "radius": 11,
        "rotY": 3.35
      },
      {
        "kind": "island_volcano.glb",
        "x": -1,
        "z": 84,
        "scale": 2.11,
        "radius": 19,
        "rotY": 3.62
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -127,
        "z": -18,
        "scale": 1.88,
        "radius": 19,
        "rotY": 3.5
      },
      {
        "kind": "island_reef.glb",
        "x": -46,
        "z": -166,
        "scale": 1.56,
        "radius": 11,
        "rotY": 4.73
      },
      {
        "kind": "island_volcano.glb",
        "x": 62,
        "z": -79,
        "scale": 1.93,
        "radius": 19,
        "rotY": 1.56
      }
    ],
    "enemies": [
      {
        "id": "merchant_83",
        "nameFr": "Trésorier Royal",
        "model": "ship_convoy.glb",
        "faction": "english",
        "isMerchant": true,
        "hasTreasure": true,
        "x": 14,
        "z": -38,
        "heading": -1.0995574287564276,
        "hp": 3111,
        "speed": 9.7,
        "turnRate": 0.62,
        "cannonDamage": 133,
        "reload": 4.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_guard_83",
        "nameFr": "HMS Albion",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": -34,
        "z": -58,
        "heading": 1.8849555921538759,
        "hp": 2044,
        "speed": 12.55,
        "turnRate": 0.82,
        "cannonDamage": 133,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 1
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 84,
    "zoneId": 5,
    "indexInZone": 4,
    "type": "map_treasure",
    "titleKey": "m_type_map_treasure",
    "nameFr": "Carte du Tonnerre",
    "timeLimit": 230,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 4.02,
    "windStrength": 1.9,
    "rewardGold": 1039,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_volcano.glb",
        "x": 153,
        "z": 47,
        "scale": 2.15,
        "radius": 19,
        "rotY": 3.91
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 9,
        "z": 101,
        "scale": 1.57,
        "radius": 19,
        "rotY": 0.36
      },
      {
        "kind": "island_reef.glb",
        "x": -93,
        "z": 60,
        "scale": 2.15,
        "radius": 11,
        "rotY": 1.03
      },
      {
        "kind": "island_volcano.glb",
        "x": -135,
        "z": -42,
        "scale": 1.72,
        "radius": 19,
        "rotY": 2.98
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 7,
        "z": -173,
        "scale": 2.32,
        "radius": 19,
        "rotY": 4.64
      },
      {
        "kind": "island_reef.glb",
        "x": 147,
        "z": -90,
        "scale": 1.5,
        "radius": 11,
        "rotY": 5.56
      }
    ],
    "enemies": [
      {
        "id": "map_carrier_84",
        "nameFr": "HMS Albion",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": -10,
        "z": -44,
        "heading": 1.413716694115407,
        "hp": 3320,
        "speed": 11.8,
        "turnRate": 0.72,
        "cannonDamage": 157,
        "reload": 3.4,
        "behavior": "orbit_broadside"
      },
      {
        "id": "map_esc_84",
        "nameFr": "HMS Britannia",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": 40,
        "z": -72,
        "heading": 2.827433388230814,
        "hp": 1974,
        "speed": 13.35,
        "turnRate": 0.86,
        "cannonDamage": 126,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 85,
    "zoneId": 5,
    "indexInZone": 5,
    "type": "rescue",
    "titleKey": "m_type_rescue",
    "nameFr": "Naufragés du Vent",
    "timeLimit": 230,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 1.73,
    "windStrength": 1.9,
    "rewardGold": 1050,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 106,
        "z": 49,
        "scale": 1.58,
        "radius": 19,
        "rotY": 2.64
      },
      {
        "kind": "island_reef.glb",
        "x": -41,
        "z": 48,
        "scale": 1.55,
        "radius": 11,
        "rotY": 3
      },
      {
        "kind": "island_volcano.glb",
        "x": -115,
        "z": -99,
        "scale": 1.93,
        "radius": 19,
        "rotY": 5.22
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 79,
        "z": -142,
        "scale": 1.65,
        "radius": 19,
        "rotY": 0.44
      }
    ],
    "enemies": [
      {
        "id": "patrol_85",
        "nameFr": "Frégate de la Couronne",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": 22,
        "z": -64,
        "heading": 2.5132741228718345,
        "hp": 1884,
        "speed": 12.35,
        "turnRate": 0.82,
        "cannonDamage": 109,
        "reload": 4.3,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [
      {
        "id": "castaway_85_0",
        "x": -35,
        "z": -11
      },
      {
        "id": "castaway_85_1",
        "x": 41,
        "z": -48
      },
      {
        "id": "castaway_85_2",
        "x": -6,
        "z": -90
      }
    ],
    "treasureSite": null,
    "isBreath": true,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 86,
    "zoneId": 5,
    "indexInZone": 6,
    "type": "fort_treasure",
    "titleKey": "m_type_fort_treasure",
    "nameFr": "Fort & Trésor de la Tempête",
    "timeLimit": 230,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 3.14,
    "windStrength": 1.9,
    "rewardGold": 1061,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 105,
        "z": 2,
        "scale": 1.47,
        "radius": 11,
        "rotY": 0.28
      },
      {
        "kind": "island_volcano.glb",
        "x": -7,
        "z": 91,
        "scale": 1.94,
        "radius": 19,
        "rotY": 5.29
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -71,
        "z": -8,
        "scale": 1.53,
        "radius": 19,
        "rotY": 1.51
      },
      {
        "kind": "island_reef.glb",
        "x": -119,
        "z": -124,
        "scale": 1.95,
        "radius": 11,
        "rotY": 3.42
      },
      {
        "kind": "island_volcano.glb",
        "x": 72,
        "z": -120,
        "scale": 2.37,
        "radius": 19,
        "rotY": 2.92
      }
    ],
    "enemies": [
      {
        "id": "fort_guard_86",
        "nameFr": "HMS Sovereign",
        "model": "ship_frigate.glb",
        "faction": "english",
        "x": -28,
        "z": -48,
        "heading": 1.7278759594743864,
        "hp": 2376,
        "speed": 11.95,
        "turnRate": 0.78,
        "cannonDamage": 155,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_86_0",
        "nameFr": "Fort Royal 6",
        "x": 16,
        "z": -92,
        "radius": 14,
        "hp": 3565,
        "cannonDamage": 183,
        "reload": 3.3
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 1
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 87,
    "zoneId": 5,
    "indexInZone": 7,
    "type": "gauntlet",
    "titleKey": "m_type_gauntlet",
    "nameFr": "Lames de Minuit",
    "timeLimit": 80,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 5.3,
    "windStrength": 1.9,
    "rewardGold": 1072,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_volcano.glb",
        "x": 108,
        "z": -19,
        "scale": 1.95,
        "radius": 19,
        "rotY": 2.02
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -24,
        "z": 120,
        "scale": 2.22,
        "radius": 19,
        "rotY": 1.27
      },
      {
        "kind": "island_reef.glb",
        "x": -138,
        "z": 35,
        "scale": 2.32,
        "radius": 11,
        "rotY": 0.81
      },
      {
        "kind": "island_volcano.glb",
        "x": -116,
        "z": -88,
        "scale": 1.9,
        "radius": 19,
        "rotY": 0.65
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 13,
        "z": -183,
        "scale": 1.89,
        "radius": 19,
        "rotY": 5.5
      },
      {
        "kind": "island_reef.glb",
        "x": 72,
        "z": -97,
        "scale": 1.48,
        "radius": 11,
        "rotY": 3.77
      }
    ],
    "enemies": [
      {
        "id": "chaser_87_0",
        "nameFr": "Hirondelle Noire",
        "model": "ship_schooner.glb",
        "x": 34,
        "z": -45,
        "heading": 2.199114857512855,
        "hp": 2398,
        "speed": 14.5,
        "turnRate": 0.9,
        "cannonDamage": 138,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      },
      {
        "id": "chaser_87_1",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": -34,
        "z": -87,
        "heading": 2.199114857512855,
        "hp": 2398,
        "speed": 14.5,
        "turnRate": 0.9,
        "cannonDamage": 138,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [
      {
        "x": -20,
        "z": -16,
        "radius": 19
      },
      {
        "x": 32,
        "z": -50,
        "radius": 19
      },
      {
        "x": 38,
        "z": -84,
        "radius": 19
      },
      {
        "x": -12,
        "z": -118,
        "radius": 19
      },
      {
        "x": -44,
        "z": -152,
        "radius": 19
      }
    ],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 88,
    "zoneId": 5,
    "indexInZone": 8,
    "type": "escort",
    "titleKey": "m_type_escort",
    "nameFr": "Escorte de l’Ouragan",
    "timeLimit": 230,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 0.44,
    "windStrength": 1.9,
    "rewardGold": 1083,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 57,
        "z": -10,
        "scale": 2.14,
        "radius": 19,
        "rotY": 0.59
      },
      {
        "kind": "island_reef.glb",
        "x": -35,
        "z": 59,
        "scale": 1.56,
        "radius": 11,
        "rotY": 5.36
      },
      {
        "kind": "island_volcano.glb",
        "x": -119,
        "z": -92,
        "scale": 2.1,
        "radius": 19,
        "rotY": 3.96
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 67,
        "z": -171,
        "scale": 1.55,
        "radius": 19,
        "rotY": 0.81
      }
    ],
    "enemies": [
      {
        "id": "raider_88_0",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": -26,
        "z": -52,
        "heading": 3.141592653589793,
        "hp": 2234,
        "speed": 13.4,
        "turnRate": 0.85,
        "cannonDamage": 149,
        "reload": 4.1,
        "behavior": "hunt_convoy"
      },
      {
        "id": "raider_88_1",
        "nameFr": "Lame Rapide",
        "model": "ship_brig_enemy.glb",
        "x": 18,
        "z": -86,
        "heading": 3.141592653589793,
        "hp": 2234,
        "speed": 13.4,
        "turnRate": 0.85,
        "cannonDamage": 149,
        "reload": 4.1,
        "behavior": "hunt_convoy"
      },
      {
        "id": "raider_88_2",
        "nameFr": "Goélette Vive",
        "model": "ship_schooner.glb",
        "x": 62,
        "z": -120,
        "heading": 3.141592653589793,
        "hp": 2234,
        "speed": 13.4,
        "turnRate": 0.85,
        "cannonDamage": 149,
        "reload": 4.1,
        "behavior": "hunt_convoy"
      }
    ],
    "convoy": {
      "x": -16,
      "z": 18,
      "heading": 0,
      "speed": 7.4,
      "hp": 1820,
      "waypoints": [
        {
          "x": -12,
          "z": -48
        },
        {
          "x": 14,
          "z": -112
        },
        {
          "x": 0,
          "z": -172
        }
      ]
    },
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 89,
    "zoneId": 5,
    "indexInZone": 9,
    "type": "ambush",
    "titleKey": "m_type_ambush",
    "nameFr": "Assaut Double",
    "timeLimit": 135,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 5.84,
    "windStrength": 1.9,
    "rewardGold": 1094,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 137,
        "z": -6,
        "scale": 1.98,
        "radius": 11,
        "rotY": 4.44
      },
      {
        "kind": "island_volcano.glb",
        "x": -42,
        "z": 142,
        "scale": 1.5,
        "radius": 19,
        "rotY": 1.63
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -122,
        "z": -22,
        "scale": 1.74,
        "radius": 19,
        "rotY": 5.41
      },
      {
        "kind": "island_reef.glb",
        "x": -59,
        "z": -140,
        "scale": 2.09,
        "radius": 11,
        "rotY": 3.53
      },
      {
        "kind": "island_volcano.glb",
        "x": 96,
        "z": -159,
        "scale": 1.9,
        "radius": 19,
        "rotY": 0.07
      }
    ],
    "enemies": [
      {
        "id": "e_89_0",
        "nameFr": "Furie Marine",
        "model": "ship_frigate.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 2475,
        "speed": 11.95,
        "turnRate": 0.74,
        "cannonDamage": 160,
        "reload": 3.3,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_89_1",
        "nameFr": "Goélette Vive",
        "model": "ship_schooner.glb",
        "x": -77,
        "z": -39,
        "heading": 2.0396252365799414,
        "hp": 1491,
        "speed": 14.35,
        "turnRate": 0.92,
        "cannonDamage": 160,
        "reload": 3.3,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_89_2",
        "nameFr": "Corsaire de Fer",
        "model": "ship_brig_enemy.glb",
        "x": 0,
        "z": -58,
        "heading": -3.141592653589793,
        "hp": 1967,
        "speed": 11.95,
        "turnRate": 0.74,
        "cannonDamage": 160,
        "reload": 3.3,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_89_3",
        "nameFr": "Hirondelle Noire",
        "model": "ship_schooner.glb",
        "x": 77,
        "z": -39,
        "heading": -2.0396252365799414,
        "hp": 1491,
        "speed": 14.35,
        "turnRate": 0.92,
        "cannonDamage": 160,
        "reload": 3.3,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 90,
    "zoneId": 5,
    "indexInZone": 10,
    "type": "boss",
    "titleKey": "m_type_boss",
    "nameFr": "Duel des Sept Mers",
    "timeLimit": 270,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 6.01,
    "windStrength": 1.9,
    "rewardGold": 1245,
    "rewardSapphires": 18,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_volcano.glb",
        "x": 56,
        "z": 0,
        "scale": 2.39,
        "radius": 19,
        "rotY": 1.64
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 52,
        "z": 68,
        "scale": 1.78,
        "radius": 19,
        "rotY": 4.98
      },
      {
        "kind": "island_reef.glb",
        "x": -121,
        "z": 77,
        "scale": 1.5,
        "radius": 11,
        "rotY": 1.2
      },
      {
        "kind": "island_volcano.glb",
        "x": -97,
        "z": -82,
        "scale": 1.52,
        "radius": 19,
        "rotY": 4.05
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 18,
        "z": -155,
        "scale": 2.39,
        "radius": 19,
        "rotY": 1.54
      },
      {
        "kind": "island_reef.glb",
        "x": 58,
        "z": -106,
        "scale": 1.91,
        "radius": 11,
        "rotY": 3.38
      }
    ],
    "enemies": [
      {
        "id": "boss_90",
        "nameFr": "Destructeur de l’Orage",
        "model": "ship_galleon_boss.glb",
        "x": 14,
        "z": -62,
        "heading": 2.0420352248333655,
        "hp": 6974,
        "speed": 12.8,
        "turnRate": 0.68,
        "cannonDamage": 291,
        "reload": 2.9999999999999996,
        "behavior": "orbit_broadside",
        "isBoss": true
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": true,
    "tutorTips": false
  },
  {
    "id": 91,
    "zoneId": 5,
    "indexInZone": 11,
    "type": "boarding",
    "titleKey": "m_type_boarding",
    "nameFr": "Abordage des Vagues Géantes",
    "timeLimit": 230,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 4.61,
    "windStrength": 1.9,
    "rewardGold": 1116,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 60,
        "z": 27,
        "scale": 1.96,
        "radius": 19,
        "rotY": 2.67
      },
      {
        "kind": "island_reef.glb",
        "x": -82,
        "z": 79,
        "scale": 1.74,
        "radius": 11,
        "rotY": 5.6
      },
      {
        "kind": "island_volcano.glb",
        "x": -56,
        "z": -27,
        "scale": 2.38,
        "radius": 19,
        "rotY": 3.16
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 35,
        "z": -77,
        "scale": 1.76,
        "radius": 19,
        "rotY": 4.55
      }
    ],
    "enemies": [
      {
        "id": "royal_91_0",
        "nameFr": "HMS Lion Royal",
        "model": "ship_galleon_boss.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": -7,
        "z": -54,
        "heading": 2.356194490192345,
        "hp": 4111,
        "speed": 11.45,
        "turnRate": 0.68,
        "cannonDamage": 182,
        "reload": 3.3,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_esc_91",
        "nameFr": "HMS Vanguard",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": -38,
        "z": -68,
        "heading": 2.670353755551324,
        "hp": 2151,
        "speed": 13.4,
        "turnRate": 0.88,
        "cannonDamage": 134,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 92,
    "zoneId": 5,
    "indexInZone": 12,
    "type": "plunder_bury",
    "titleKey": "m_type_plunder_bury",
    "nameFr": "Trésor de Foudre",
    "timeLimit": 230,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 2.36,
    "windStrength": 1.9,
    "rewardGold": 1127,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 124,
        "z": 21,
        "scale": 1.72,
        "radius": 11,
        "rotY": 6.03
      },
      {
        "kind": "island_volcano.glb",
        "x": -41,
        "z": 119,
        "scale": 2.24,
        "radius": 19,
        "rotY": 5.76
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -118,
        "z": -9,
        "scale": 1.54,
        "radius": 19,
        "rotY": 4.1
      },
      {
        "kind": "island_reef.glb",
        "x": -49,
        "z": -93,
        "scale": 1.76,
        "radius": 11,
        "rotY": 5.04
      },
      {
        "kind": "island_volcano.glb",
        "x": 61,
        "z": -160,
        "scale": 1.76,
        "radius": 19,
        "rotY": 2.08
      }
    ],
    "enemies": [
      {
        "id": "merchant_92",
        "nameFr": "Nef des Indes",
        "model": "ship_convoy.glb",
        "faction": "english",
        "isMerchant": true,
        "hasTreasure": true,
        "x": 14,
        "z": -38,
        "heading": -1.0995574287564276,
        "hp": 3375,
        "speed": 9.7,
        "turnRate": 0.62,
        "cannonDamage": 145,
        "reload": 4.5,
        "behavior": "orbit_broadside"
      },
      {
        "id": "royal_guard_92",
        "nameFr": "Frégate de la Couronne",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": -34,
        "z": -58,
        "heading": 1.8849555921538759,
        "hp": 2218,
        "speed": 12.55,
        "turnRate": 0.82,
        "cannonDamage": 145,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 1
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 93,
    "zoneId": 5,
    "indexInZone": 13,
    "type": "rescue",
    "titleKey": "m_type_rescue",
    "nameFr": "Rescapés du Cyclone",
    "timeLimit": 230,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 2.57,
    "windStrength": 1.9,
    "rewardGold": 1138,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_volcano.glb",
        "x": 146,
        "z": -15,
        "scale": 1.97,
        "radius": 19,
        "rotY": 3.85
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -26,
        "z": 137,
        "scale": 1.67,
        "radius": 19,
        "rotY": 3.75
      },
      {
        "kind": "island_reef.glb",
        "x": -147,
        "z": 65,
        "scale": 1.79,
        "radius": 11,
        "rotY": 3.16
      },
      {
        "kind": "island_volcano.glb",
        "x": -117,
        "z": -75,
        "scale": 1.67,
        "radius": 19,
        "rotY": 1.27
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 19,
        "z": -138,
        "scale": 2.16,
        "radius": 19,
        "rotY": 6.11
      },
      {
        "kind": "island_reef.glb",
        "x": 131,
        "z": -102,
        "scale": 1.66,
        "radius": 11,
        "rotY": 2.15
      }
    ],
    "enemies": [
      {
        "id": "patrol_93",
        "nameFr": "HMS Vanguard",
        "model": "ship_brig_enemy.glb",
        "faction": "english",
        "x": 22,
        "z": -64,
        "heading": 2.5132741228718345,
        "hp": 2529,
        "speed": 12.35,
        "turnRate": 0.82,
        "cannonDamage": 146,
        "reload": 4.3,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [
      {
        "id": "castaway_93_0",
        "x": -31,
        "z": -17
      },
      {
        "id": "castaway_93_1",
        "x": 38,
        "z": -51
      },
      {
        "id": "castaway_93_2",
        "x": -7,
        "z": -91
      }
    ],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 94,
    "zoneId": 5,
    "indexInZone": 14,
    "type": "fort",
    "titleKey": "m_type_fort",
    "nameFr": "Citadelle Noire",
    "timeLimit": 230,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 6.17,
    "windStrength": 1.9,
    "rewardGold": 1149,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 128,
        "z": 52,
        "scale": 2.39,
        "radius": 19,
        "rotY": 3.05
      },
      {
        "kind": "island_reef.glb",
        "x": -2,
        "z": 90,
        "scale": 1.82,
        "radius": 11,
        "rotY": 0.26
      },
      {
        "kind": "island_volcano.glb",
        "x": -143,
        "z": -60,
        "scale": 1.7,
        "radius": 19,
        "rotY": 0.6
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 8,
        "z": -159,
        "scale": 2.1,
        "radius": 19,
        "rotY": 0.35
      }
    ],
    "enemies": [
      {
        "id": "guard_94_0",
        "nameFr": "Épervier",
        "model": "ship_frigate.glb",
        "x": -26,
        "z": -46,
        "heading": 1.5707963267948966,
        "hp": 2747,
        "speed": 12.6,
        "turnRate": 0.78,
        "cannonDamage": 177,
        "reload": 4,
        "behavior": "orbit_broadside"
      },
      {
        "id": "guard_94_1",
        "nameFr": "Brigantin Écarlate",
        "model": "ship_frigate.glb",
        "x": 28,
        "z": -46,
        "heading": 1.5707963267948966,
        "hp": 2747,
        "speed": 12.6,
        "turnRate": 0.78,
        "cannonDamage": 177,
        "reload": 4,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_94_0",
        "nameFr": "Fortin 14",
        "x": -42,
        "z": -96,
        "radius": 14,
        "hp": 4023,
        "cannonDamage": 206,
        "reload": 3.3
      },
      {
        "id": "fort_94_1",
        "nameFr": "Fortin 14",
        "x": 44,
        "z": -114,
        "radius": 14,
        "hp": 4023,
        "cannonDamage": 206,
        "reload": 3.3
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 95,
    "zoneId": 5,
    "indexInZone": 15,
    "type": "map_treasure",
    "titleKey": "m_type_map_treasure",
    "nameFr": "Carte de la Bordée Finale",
    "timeLimit": 230,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 2.51,
    "windStrength": 1.9,
    "rewardGold": 1160,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 52,
        "z": 6,
        "scale": 1.72,
        "radius": 11,
        "rotY": 1.63
      },
      {
        "kind": "island_volcano.glb",
        "x": 4,
        "z": 87,
        "scale": 2.29,
        "radius": 19,
        "rotY": 4.47
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -109,
        "z": 13,
        "scale": 1.64,
        "radius": 19,
        "rotY": 3.2
      },
      {
        "kind": "island_reef.glb",
        "x": -50,
        "z": -68,
        "scale": 2.04,
        "radius": 11,
        "rotY": 0.8
      },
      {
        "kind": "island_volcano.glb",
        "x": 108,
        "z": -142,
        "scale": 1.99,
        "radius": 19,
        "rotY": 5.43
      }
    ],
    "enemies": [
      {
        "id": "map_carrier_95",
        "nameFr": "Frégate Royale",
        "model": "ship_frigate.glb",
        "faction": "english",
        "hasTreasure": true,
        "x": -10,
        "z": -44,
        "heading": 1.413716694115407,
        "hp": 2929,
        "speed": 11.8,
        "turnRate": 0.72,
        "cannonDamage": 139,
        "reload": 3.4,
        "behavior": "orbit_broadside"
      },
      {
        "id": "map_esc_95",
        "nameFr": "HMS Sovereign",
        "model": "ship_schooner.glb",
        "faction": "english",
        "x": 40,
        "z": -72,
        "heading": 2.827433388230814,
        "hp": 1742,
        "speed": 13.35,
        "turnRate": 0.86,
        "cannonDamage": 111,
        "reload": 4.2,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 1
    },
    "isBreath": true,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 96,
    "zoneId": 5,
    "indexInZone": 16,
    "type": "ambush",
    "titleKey": "m_type_ambush",
    "nameFr": "Cœur de la Bourrasque",
    "timeLimit": 135,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 4.08,
    "windStrength": 1.9,
    "rewardGold": 1171,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_volcano.glb",
        "x": 79,
        "z": 31,
        "scale": 2.28,
        "radius": 19,
        "rotY": 4.04
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 47,
        "z": 98,
        "scale": 2.22,
        "radius": 19,
        "rotY": 6.15
      },
      {
        "kind": "island_reef.glb",
        "x": -79,
        "z": 66,
        "scale": 1.84,
        "radius": 11,
        "rotY": 1.93
      },
      {
        "kind": "island_volcano.glb",
        "x": -95,
        "z": -95,
        "scale": 2.18,
        "radius": 19,
        "rotY": 2.85
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -11,
        "z": -133,
        "scale": 2.37,
        "radius": 19,
        "rotY": 2.39
      },
      {
        "kind": "island_reef.glb",
        "x": 111,
        "z": -100,
        "scale": 1.8,
        "radius": 11,
        "rotY": 1.37
      }
    ],
    "enemies": [
      {
        "id": "e_96_0",
        "nameFr": "Tonnante",
        "model": "ship_frigate.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 2630,
        "speed": 11.95,
        "turnRate": 0.74,
        "cannonDamage": 170,
        "reload": 3.3,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_96_1",
        "nameFr": "Hirondelle Noire",
        "model": "ship_schooner.glb",
        "x": -77,
        "z": -39,
        "heading": 2.0396252365799414,
        "hp": 1585,
        "speed": 14.35,
        "turnRate": 0.92,
        "cannonDamage": 170,
        "reload": 3.3,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_96_2",
        "nameFr": "Requin Gris",
        "model": "ship_brig_enemy.glb",
        "x": 0,
        "z": -58,
        "heading": -3.141592653589793,
        "hp": 2090,
        "speed": 11.95,
        "turnRate": 0.74,
        "cannonDamage": 170,
        "reload": 3.3,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_96_3",
        "nameFr": "Lame Rapide",
        "model": "ship_schooner.glb",
        "x": 77,
        "z": -39,
        "heading": -2.0396252365799414,
        "hp": 1585,
        "speed": 14.35,
        "turnRate": 0.92,
        "cannonDamage": 170,
        "reload": 3.3,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 97,
    "zoneId": 5,
    "indexInZone": 17,
    "type": "hunt",
    "titleKey": "m_type_hunt",
    "nameFr": "Frégates d’Obsidienne",
    "timeLimit": 230,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 4.69,
    "windStrength": 1.9,
    "rewardGold": 1182,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 52,
        "z": 9,
        "scale": 1.63,
        "radius": 19,
        "rotY": 4.62
      },
      {
        "kind": "island_reef.glb",
        "x": -60,
        "z": 99,
        "scale": 2.02,
        "radius": 11,
        "rotY": 4.73
      },
      {
        "kind": "island_volcano.glb",
        "x": -127,
        "z": -75,
        "scale": 2.21,
        "radius": 19,
        "rotY": 0.29
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 42,
        "z": -153,
        "scale": 1.61,
        "radius": 19,
        "rotY": 4.84
      }
    ],
    "enemies": [
      {
        "id": "e_97_0",
        "nameFr": "Souveraine",
        "model": "ship_frigate.glb",
        "x": -47,
        "z": 34,
        "heading": 0.9445348891961419,
        "hp": 2973,
        "speed": 11.95,
        "turnRate": 0.74,
        "cannonDamage": 171,
        "reload": 3.3,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_97_1",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": -58,
        "z": -64,
        "heading": 2.4053352246083652,
        "hp": 1792,
        "speed": 14.35,
        "turnRate": 0.92,
        "cannonDamage": 171,
        "reload": 3.3,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_97_2",
        "nameFr": "Épervier",
        "model": "ship_brig_enemy.glb",
        "x": 39,
        "z": -43,
        "heading": -2.4049363415022764,
        "hp": 2364,
        "speed": 11.95,
        "turnRate": 0.74,
        "cannonDamage": 171,
        "reload": 3.3,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 98,
    "zoneId": 5,
    "indexInZone": 18,
    "type": "gauntlet",
    "titleKey": "m_type_gauntlet",
    "nameFr": "Course de la Dernière Escorte",
    "timeLimit": 76,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 1.91,
    "windStrength": 1.9,
    "rewardGold": 1193,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_reef.glb",
        "x": 157,
        "z": 10,
        "scale": 1.97,
        "radius": 11,
        "rotY": 2.29
      },
      {
        "kind": "island_volcano.glb",
        "x": -40,
        "z": 103,
        "scale": 2.32,
        "radius": 19,
        "rotY": 1.47
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -151,
        "z": 5,
        "scale": 1.58,
        "radius": 19,
        "rotY": 4.16
      },
      {
        "kind": "island_reef.glb",
        "x": -67,
        "z": -164,
        "scale": 1.76,
        "radius": 11,
        "rotY": 2.03
      },
      {
        "kind": "island_volcano.glb",
        "x": 67,
        "z": -177,
        "scale": 2.29,
        "radius": 19,
        "rotY": 3.55
      }
    ],
    "enemies": [
      {
        "id": "chaser_98_0",
        "nameFr": "Bourrasque",
        "model": "ship_schooner.glb",
        "x": 34,
        "z": -45,
        "heading": 2.199114857512855,
        "hp": 2638,
        "speed": 14.5,
        "turnRate": 0.9,
        "cannonDamage": 152,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      },
      {
        "id": "chaser_98_1",
        "nameFr": "Lame Rapide",
        "model": "ship_schooner.glb",
        "x": -34,
        "z": -87,
        "heading": 2.199114857512855,
        "hp": 2638,
        "speed": 14.5,
        "turnRate": 0.9,
        "cannonDamage": 152,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [],
    "checkpoints": [
      {
        "x": -42,
        "z": -16,
        "radius": 19
      },
      {
        "x": 2,
        "z": -50,
        "radius": 19
      },
      {
        "x": 43,
        "z": -84,
        "radius": 19
      },
      {
        "x": 21,
        "z": -118,
        "radius": 19
      },
      {
        "x": -31,
        "z": -152,
        "radius": 19
      },
      {
        "x": -38,
        "z": -186,
        "radius": 19
      }
    ],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 99,
    "zoneId": 5,
    "indexInZone": 19,
    "type": "fort_treasure",
    "titleKey": "m_type_fort_treasure",
    "nameFr": "Fort & Trésor de Malcor",
    "timeLimit": 230,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 3.01,
    "windStrength": 1.9,
    "rewardGold": 1204,
    "rewardSapphires": 13,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_volcano.glb",
        "x": 120,
        "z": -19,
        "scale": 1.85,
        "radius": 19,
        "rotY": 4.34
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 8,
        "z": 93,
        "scale": 1.91,
        "radius": 19,
        "rotY": 5.45
      },
      {
        "kind": "island_reef.glb",
        "x": -95,
        "z": 94,
        "scale": 1.66,
        "radius": 11,
        "rotY": 3.18
      },
      {
        "kind": "island_volcano.glb",
        "x": -140,
        "z": -93,
        "scale": 1.9,
        "radius": 19,
        "rotY": 2.48
      },
      {
        "kind": "island_lighthouse.glb",
        "x": -70,
        "z": -166,
        "scale": 1.76,
        "radius": 19,
        "rotY": 4.48
      },
      {
        "kind": "island_reef.glb",
        "x": 66,
        "z": -88,
        "scale": 2.3,
        "radius": 11,
        "rotY": 3.94
      }
    ],
    "enemies": [
      {
        "id": "fort_guard_99",
        "nameFr": "Galion Royal Anglais",
        "model": "ship_frigate.glb",
        "faction": "english",
        "x": -28,
        "z": -48,
        "heading": 1.7278759594743864,
        "hp": 2660,
        "speed": 11.95,
        "turnRate": 0.78,
        "cannonDamage": 174,
        "reload": 4.1,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_99_0",
        "nameFr": "Fort Royal 19",
        "x": 16,
        "z": -92,
        "radius": 14,
        "hp": 3990,
        "cannonDamage": 205,
        "reload": 3.3
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": {
      "islandIndex": 0
    },
    "isBreath": false,
    "isBoss": false,
    "tutorTips": false
  },
  {
    "id": 100,
    "zoneId": 5,
    "indexInZone": 20,
    "type": "boss",
    "titleKey": "m_type_boss",
    "nameFr": "Grande Bataille de l’Archipel",
    "timeLimit": 270,
    "weatherProgression": [
      "storm",
      "fog_rain"
    ],
    "windAngle": 4.25,
    "windStrength": 1.9,
    "rewardGold": 1355,
    "rewardSapphires": 18,
    "playerStart": {
      "x": 0,
      "z": 36,
      "heading": 0
    },
    "islands": [
      {
        "kind": "island_lighthouse.glb",
        "x": 144,
        "z": 14,
        "scale": 1.7,
        "radius": 19,
        "rotY": 2.56
      },
      {
        "kind": "island_reef.glb",
        "x": -32,
        "z": 96,
        "scale": 1.78,
        "radius": 11,
        "rotY": 4.83
      },
      {
        "kind": "island_volcano.glb",
        "x": -116,
        "z": -95,
        "scale": 1.84,
        "radius": 19,
        "rotY": 2.1
      },
      {
        "kind": "island_lighthouse.glb",
        "x": 40,
        "z": -173,
        "scale": 2.17,
        "radius": 19,
        "rotY": 5.4
      }
    ],
    "enemies": [
      {
        "id": "boss_100",
        "nameFr": "Grand Amiral Malcor de l’Orage",
        "model": "ship_galleon_boss.glb",
        "x": 14,
        "z": -62,
        "heading": 2.0420352248333655,
        "hp": 9491,
        "speed": 12.8,
        "turnRate": 0.68,
        "cannonDamage": 317,
        "reload": 2.9999999999999996,
        "behavior": "orbit_broadside",
        "isBoss": true
      },
      {
        "id": "e_100_0",
        "nameFr": "Goélette Vive",
        "model": "ship_schooner.glb",
        "x": -42,
        "z": -82,
        "heading": 2.670353755551324,
        "hp": 3433,
        "speed": 14.7,
        "turnRate": 0.88,
        "cannonDamage": 211,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      },
      {
        "id": "e_100_1",
        "nameFr": "Flèche Écarlate",
        "model": "ship_brig_enemy.glb",
        "x": 48,
        "z": -82,
        "heading": 2.670353755551324,
        "hp": 3433,
        "speed": 14.7,
        "turnRate": 0.88,
        "cannonDamage": 211,
        "reload": 3.9,
        "behavior": "orbit_broadside"
      }
    ],
    "convoy": null,
    "fortTargets": [
      {
        "id": "fort_100",
        "nameFr": "Citadelle de l’Orage",
        "x": -56,
        "z": -115,
        "radius": 15,
        "hp": 9573,
        "cannonDamage": 66,
        "reload": 4
      }
    ],
    "checkpoints": [],
    "castaways": [],
    "treasureSite": null,
    "isBreath": false,
    "isBoss": true,
    "tutorTips": false
  }
];

setCampaignMissions(CAMPAIGN_100);
