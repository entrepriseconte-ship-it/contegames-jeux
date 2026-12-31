// Fichier généré automatiquement par tools/generate_100_levels.mjs — NE PAS ÉDITER À LA MAIN
// 100 missions uniques <= 60s sur 10 Océans, 30 Biomes & 4 Casse-Tête — Le Sous-Marin de Corail (CONTE GAMES STUDIO)

export const LEVELS_100 = [
  {
    "id": 1,
    "ocean": 1,
    "sceneIndex": 0,
    "family": "harvest",
    "spawn": {
      "x": 245,
      "y": 455
    },
    "oxygenMax": 48,
    "oxygenDrain": 1.02,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 780,
        "y": 270,
        "hidden": false
      },
      {
        "id": "c2",
        "x": 1290,
        "y": 585,
        "hidden": false
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 1030,
        "y": 600,
        "period": 5.2,
        "openRatio": 0.62,
        "phase": 0.4,
        "hidden": false
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 540,
        "y": 450,
        "r": 44
      },
      {
        "x": 1010,
        "y": 340,
        "r": 46
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 640,
        "y": 745,
        "r": 60
      },
      {
        "x": 1170,
        "y": 745,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 830,
        "y": 420,
        "pattern": "vertical",
        "ampX": 20,
        "ampY": 115,
        "speed": 0.92,
        "phase": 0.4,
        "radius": 50
      },
      {
        "x": 1230,
        "y": 360,
        "pattern": "circle",
        "ampX": 85,
        "ampY": 85,
        "speed": 0.96,
        "phase": 2.1,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 650,
        "y": 450,
        "w": 300,
        "h": 110,
        "vx": -115,
        "vy": 0
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 101,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 2,
    "ocean": 1,
    "sceneIndex": 1,
    "family": "rescue",
    "spawn": {
      "x": 245,
      "y": 465
    },
    "oxygenMax": 52,
    "oxygenDrain": 1.04,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 745,
        "y": 295,
        "hidden": false
      },
      {
        "id": "t2",
        "species": "dolphin",
        "x": 1265,
        "y": 465,
        "hidden": false,
        "gateId": "g1"
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 560,
        "y": 540,
        "r": 46
      },
      {
        "x": 1015,
        "y": 295,
        "r": 44
      }
    ],
    "coralGates": [
      {
        "id": "g1",
        "x": 1265,
        "y": 465,
        "r": 92
      }
    ],
    "gateValves": [
      {
        "id": "gv1",
        "x": 965,
        "y": 635,
        "gateId": "g1",
        "timerMax": 0
      }
    ],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 520,
        "y": 745,
        "r": 60
      },
      {
        "x": 1140,
        "y": 745,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 920,
        "y": 425,
        "pattern": "vertical",
        "ampX": 30,
        "ampY": 105,
        "speed": 0.95,
        "phase": 0.6,
        "radius": 50
      },
      {
        "x": 1150,
        "y": 265,
        "pattern": "horizontal",
        "ampX": 110,
        "ampY": 24,
        "speed": 1,
        "phase": 1.9,
        "radius": 50
      }
    ],
    "currents": [],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 202,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 3,
    "ocean": 1,
    "sceneIndex": 2,
    "family": "sonar",
    "spawn": {
      "x": 235,
      "y": 450
    },
    "oxygenMax": 54,
    "oxygenDrain": 1.05,
    "hullMax": 3,
    "fogLevel": 0.44,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 850,
        "y": 580,
        "hidden": true
      },
      {
        "id": "c2",
        "x": 1320,
        "y": 310,
        "hidden": true
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 1140,
        "y": 600,
        "period": 5,
        "openRatio": 0.6,
        "phase": 1.1,
        "hidden": true
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 610,
        "y": 560,
        "r": 44
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 565,
        "y": 315,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 520,
        "y": 745,
        "r": 60
      },
      {
        "x": 1180,
        "y": 745,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 780,
        "y": 420,
        "pattern": "horizontal",
        "ampX": 130,
        "ampY": 22,
        "speed": 0.96,
        "phase": 0.2,
        "radius": 50
      },
      {
        "x": 1180,
        "y": 430,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 115,
        "speed": 1,
        "phase": 1.7,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 640,
        "y": 245,
        "w": 380,
        "h": 130,
        "vx": -155,
        "vy": 0,
        "thermal": true
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 303,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 4,
    "ocean": 1,
    "sceneIndex": 3,
    "family": "runes",
    "spawn": {
      "x": 240,
      "y": 455
    },
    "oxygenMax": 52,
    "oxygenDrain": 1.05,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 1315,
        "y": 455,
        "hidden": false,
        "shieldedBy": "runes"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 760,
        "y": 440,
        "r": 48
      },
      {
        "x": 1130,
        "y": 470,
        "r": 42
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [
      {
        "id": "rn1",
        "order": 1,
        "x": 590,
        "y": 260
      },
      {
        "id": "rn2",
        "order": 2,
        "x": 960,
        "y": 615
      },
      {
        "id": "rn3",
        "order": 3,
        "x": 1090,
        "y": 250
      }
    ],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 540,
        "y": 745,
        "r": 60
      },
      {
        "x": 1160,
        "y": 745,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 870,
        "y": 315,
        "pattern": "circle",
        "ampX": 85,
        "ampY": 75,
        "speed": 0.98,
        "phase": 0.5,
        "radius": 50
      },
      {
        "x": 1210,
        "y": 600,
        "pattern": "horizontal",
        "ampX": 100,
        "ampY": 25,
        "speed": 0.96,
        "phase": 2.2,
        "radius": 50
      }
    ],
    "currents": [],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 404,
    "starThresholds": {
      "s3": 23,
      "s2": 10
    }
  },
  {
    "id": 5,
    "ocean": 1,
    "sceneIndex": 4,
    "family": "keylock",
    "spawn": {
      "x": 235,
      "y": 460
    },
    "oxygenMax": 54,
    "oxygenDrain": 1.06,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "dolphin",
        "x": 960,
        "y": 615,
        "hidden": false
      }
    ],
    "chests": [
      {
        "id": "c1",
        "x": 1315,
        "y": 350,
        "hidden": false,
        "lockId": "lk1"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 640,
        "y": 500,
        "r": 46
      },
      {
        "x": 930,
        "y": 390,
        "r": 44
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [
      {
        "id": "k1",
        "x": 645,
        "y": 255,
        "lockId": "lk1",
        "hidden": false
      }
    ],
    "locks": [
      {
        "id": "lk1",
        "x": 1085,
        "y": 350
      }
    ],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 540,
        "y": 745,
        "r": 60
      },
      {
        "x": 1140,
        "y": 745,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 810,
        "y": 270,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 115,
        "speed": 0.98,
        "phase": 0.3,
        "radius": 50
      },
      {
        "x": 1185,
        "y": 540,
        "pattern": "figure8",
        "ampX": 95,
        "ampY": 80,
        "speed": 0.98,
        "phase": 1.8,
        "radius": 50
      }
    ],
    "currents": [],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 505,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 6,
    "ocean": 1,
    "sceneIndex": 5,
    "family": "valves",
    "spawn": {
      "x": 240,
      "y": 455
    },
    "oxygenMax": 54,
    "oxygenDrain": 1.06,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [
      {
        "id": "v1",
        "x": 785,
        "y": 275,
        "currentIdx": 0
      },
      {
        "id": "v2",
        "x": 1085,
        "y": 530,
        "currentIdx": 1
      },
      {
        "id": "v3",
        "x": 1325,
        "y": 300,
        "currentIdx": 2
      }
    ],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 660,
        "y": 500,
        "r": 44
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 430,
        "y": 310,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 520,
        "y": 745,
        "r": 60
      },
      {
        "x": 1120,
        "y": 745,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 920,
        "y": 370,
        "pattern": "figure8",
        "ampX": 110,
        "ampY": 90,
        "speed": 0.96,
        "phase": 1,
        "radius": 50
      },
      {
        "x": 1220,
        "y": 490,
        "pattern": "vertical",
        "ampX": 20,
        "ampY": 100,
        "speed": 1.02,
        "phase": 2.4,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 480,
        "y": 215,
        "w": 310,
        "h": 120,
        "vx": -155,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_1",
        "x": 770,
        "y": 470,
        "w": 320,
        "h": 120,
        "vx": -155,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_2",
        "x": 1030,
        "y": 240,
        "w": 300,
        "h": 120,
        "vx": -155,
        "vy": 0,
        "thermal": true
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 606,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 7,
    "ocean": 1,
    "sceneIndex": 6,
    "family": "mines",
    "spawn": {
      "x": 240,
      "y": 455
    },
    "oxygenMax": 48,
    "oxygenDrain": 1.06,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [
      {
        "id": "m1",
        "x": 685,
        "y": 325,
        "radius": 46,
        "phase": 0.2
      },
      {
        "id": "m2",
        "x": 1015,
        "y": 560,
        "radius": 46,
        "phase": 1.8
      },
      {
        "id": "m3",
        "x": 1300,
        "y": 315,
        "radius": 46,
        "phase": 3.1
      }
    ],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 560,
        "y": 530,
        "r": 45
      },
      {
        "x": 960,
        "y": 310,
        "r": 44
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 540,
        "y": 745,
        "r": 60
      },
      {
        "x": 1120,
        "y": 745,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 850,
        "y": 430,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 115,
        "speed": 0.98,
        "phase": 0.9,
        "radius": 50
      },
      {
        "x": 1170,
        "y": 440,
        "pattern": "circle",
        "ampX": 85,
        "ampY": 85,
        "speed": 1,
        "phase": 2.5,
        "radius": 50
      }
    ],
    "currents": [],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 707,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 8,
    "ocean": 1,
    "sceneIndex": 7,
    "family": "escort",
    "spawn": {
      "x": 230,
      "y": 480
    },
    "oxygenMax": 52,
    "oxygenDrain": 1.06,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [
      {
        "id": "e1",
        "species": "dolphin",
        "x": 430,
        "y": 385
      }
    ],
    "sanctuary": {
      "x": 1340,
      "y": 360,
      "r": 78
    },
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 740,
        "y": 520,
        "r": 48
      },
      {
        "x": 1040,
        "y": 290,
        "r": 46
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 580,
        "y": 745,
        "r": 60
      },
      {
        "x": 1080,
        "y": 745,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 820,
        "y": 350,
        "pattern": "vertical",
        "ampX": 30,
        "ampY": 130,
        "speed": 0.96,
        "phase": 0.3,
        "radius": 50
      },
      {
        "x": 1110,
        "y": 495,
        "pattern": "circle",
        "ampX": 90,
        "ampY": 85,
        "speed": 1,
        "phase": 2.1,
        "radius": 50
      }
    ],
    "currents": [],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 808,
    "starThresholds": {
      "s3": 23,
      "s2": 10
    }
  },
  {
    "id": 9,
    "ocean": 1,
    "sceneIndex": 8,
    "family": "scan",
    "spawn": {
      "x": 240,
      "y": 455
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.08,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [
      {
        "id": "r1",
        "species": "manta",
        "x": 740,
        "y": 270
      },
      {
        "id": "r2",
        "species": "lanternfish",
        "x": 1060,
        "y": 540
      },
      {
        "id": "r3",
        "species": "seahorse",
        "x": 1300,
        "y": 340
      }
    ],
    "rocks": [
      {
        "x": 640,
        "y": 460,
        "r": 44
      },
      {
        "x": 1050,
        "y": 340,
        "r": 44
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 560,
        "y": 745,
        "r": 60
      },
      {
        "x": 1140,
        "y": 745,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 880,
        "y": 420,
        "pattern": "horizontal",
        "ampX": 140,
        "ampY": 35,
        "speed": 0.98,
        "phase": 0.5,
        "radius": 50
      },
      {
        "x": 1210,
        "y": 490,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 110,
        "speed": 1.02,
        "phase": 2,
        "radius": 50
      }
    ],
    "currents": [],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 909,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 10,
    "ocean": 1,
    "sceneIndex": 9,
    "family": "boss",
    "spawn": {
      "x": 1385,
      "y": 336
    },
    "oxygenMax": 58,
    "oxygenDrain": 1.04,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 554,
        "y": 507,
        "hidden": false
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 976,
        "y": 588,
        "r": 40
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 453,
        "y": 748,
        "r": 60
      },
      {
        "x": 801,
        "y": 748,
        "r": 60
      },
      {
        "x": 1142,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 982,
        "y": 397,
        "pattern": "circle",
        "ampX": 148,
        "ampY": 137,
        "speed": 1.26,
        "phase": 1.64,
        "radius": 50
      },
      {
        "x": 1186,
        "y": 612,
        "pattern": "figure8",
        "ampX": 116,
        "ampY": 89,
        "speed": 1.1,
        "phase": 6.05,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 600,
        "y": 325,
        "w": 287,
        "h": 124,
        "vx": 114,
        "vy": -6
      }
    ],
    "boss": {
      "nameKey": "boss_medusa",
      "x": 820,
      "y": 380,
      "coresMax": 3,
      "ampX": 260,
      "ampY": 140,
      "speed": 0.81,
      "radius": 86
    },
    "fishCount": 7,
    "decorSeed": 1401,
    "starThresholds": {
      "s3": 26,
      "s2": 12
    }
  },
  {
    "id": 11,
    "ocean": 2,
    "sceneIndex": 10,
    "family": "sonar",
    "spawn": {
      "x": 245,
      "y": 455
    },
    "oxygenMax": 52,
    "oxygenDrain": 1.08,
    "hullMax": 3,
    "fogLevel": 0.48,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 790,
        "y": 310,
        "hidden": true
      },
      {
        "id": "c2",
        "x": 1280,
        "y": 540,
        "hidden": true
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 1060,
        "y": 300,
        "period": 5,
        "openRatio": 0.58,
        "phase": 0.7,
        "hidden": true
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 620,
        "y": 495,
        "r": 46
      },
      {
        "x": 1040,
        "y": 500,
        "r": 44
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 540,
        "y": 745,
        "r": 60
      },
      {
        "x": 1160,
        "y": 745,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 840,
        "y": 450,
        "pattern": "circle",
        "ampX": 90,
        "ampY": 85,
        "speed": 1,
        "phase": 0.4,
        "radius": 50
      },
      {
        "x": 1210,
        "y": 340,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 115,
        "speed": 1.04,
        "phase": 1.8,
        "radius": 50
      }
    ],
    "currents": [],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 1111,
    "starThresholds": {
      "s3": 23,
      "s2": 10
    }
  },
  {
    "id": 12,
    "ocean": 2,
    "sceneIndex": 11,
    "family": "runes",
    "spawn": {
      "x": 1385,
      "y": 358
    },
    "oxygenMax": 48,
    "oxygenDrain": 1.06,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 841,
        "y": 511,
        "hidden": false,
        "shieldedBy": "runes"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 516,
        "y": 496,
        "r": 42
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [
      {
        "id": "rn1",
        "order": 1,
        "x": 1128,
        "y": 308
      },
      {
        "id": "rn2",
        "order": 2,
        "x": 349,
        "y": 349
      },
      {
        "id": "rn3",
        "order": 3,
        "x": 1113,
        "y": 617
      }
    ],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 772,
        "y": 569,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 516,
        "y": 748,
        "r": 60
      },
      {
        "x": 978,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 893,
        "y": 453,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 149,
        "speed": 1.3,
        "phase": 1.58,
        "radius": 50
      },
      {
        "x": 780,
        "y": 318,
        "pattern": "horizontal",
        "ampX": 117,
        "ampY": 25,
        "speed": 1.34,
        "phase": 2.23,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 462,
        "y": 513,
        "w": 343,
        "h": 121,
        "vx": 138,
        "vy": -7
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 1706,
    "starThresholds": {
      "s3": 21,
      "s2": 10
    }
  },
  {
    "id": 13,
    "ocean": 2,
    "sceneIndex": 12,
    "family": "keylock",
    "spawn": {
      "x": 215,
      "y": 516
    },
    "oxygenMax": 48,
    "oxygenDrain": 1.06,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 1061,
        "y": 491,
        "hidden": false
      }
    ],
    "chests": [
      {
        "id": "c1",
        "x": 320,
        "y": 269,
        "hidden": false,
        "lockId": "lk1"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1020,
        "y": 290,
        "r": 43
      },
      {
        "x": 848,
        "y": 566,
        "r": 44
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [
      {
        "id": "k1",
        "x": 606,
        "y": 609,
        "lockId": "lk1",
        "hidden": false
      }
    ],
    "locks": [
      {
        "id": "lk1",
        "x": 516,
        "y": 286
      }
    ],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 600,
        "y": 748,
        "r": 60
      },
      {
        "x": 1004,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 564,
        "y": 546,
        "pattern": "horizontal",
        "ampX": 168,
        "ampY": 25,
        "speed": 1,
        "phase": 1.34,
        "radius": 50
      },
      {
        "x": 425,
        "y": 243,
        "pattern": "circle",
        "ampX": 105,
        "ampY": 88,
        "speed": 1.04,
        "phase": 4.29,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 544,
        "y": 438,
        "w": 365,
        "h": 123,
        "vx": -149,
        "vy": 5
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 1843,
    "starThresholds": {
      "s3": 21,
      "s2": 10
    }
  },
  {
    "id": 14,
    "ocean": 2,
    "sceneIndex": 13,
    "family": "valves",
    "spawn": {
      "x": 1385,
      "y": 437
    },
    "oxygenMax": 47,
    "oxygenDrain": 1.06,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [
      {
        "id": "v1",
        "x": 875,
        "y": 335,
        "currentIdx": 0
      },
      {
        "id": "v2",
        "x": 419,
        "y": 366,
        "currentIdx": 1
      },
      {
        "id": "v3",
        "x": 1250,
        "y": 222,
        "currentIdx": 2
      }
    ],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 831,
        "y": 540,
        "r": 44
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 560,
        "y": 335,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 521,
        "y": 748,
        "r": 60
      },
      {
        "x": 1036,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 555,
        "y": 517,
        "pattern": "circle",
        "ampX": 138,
        "ampY": 102,
        "speed": 1.35,
        "phase": 6.11,
        "radius": 50
      },
      {
        "x": 849,
        "y": 533,
        "pattern": "figure8",
        "ampX": 148,
        "ampY": 154,
        "speed": 1.24,
        "phase": 3.56,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 605,
        "y": 277,
        "w": 290,
        "h": 116,
        "vx": -151,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_1",
        "x": 389,
        "y": 308,
        "w": 290,
        "h": 116,
        "vx": 151,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_2",
        "x": 980,
        "y": 164,
        "w": 290,
        "h": 116,
        "vx": -151,
        "vy": 0,
        "thermal": true
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 1980,
    "starThresholds": {
      "s3": 21,
      "s2": 9
    }
  },
  {
    "id": 15,
    "ocean": 2,
    "sceneIndex": 14,
    "family": "mines",
    "spawn": {
      "x": 215,
      "y": 478
    },
    "oxygenMax": 47,
    "oxygenDrain": 1.06,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [
      {
        "id": "m1",
        "x": 374,
        "y": 277,
        "radius": 46,
        "phase": 2.77
      },
      {
        "id": "m2",
        "x": 836,
        "y": 299,
        "radius": 46,
        "phase": 3.23
      },
      {
        "id": "m3",
        "x": 1288,
        "y": 322,
        "radius": 46,
        "phase": 5.08
      }
    ],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 853,
        "y": 505,
        "r": 45
      },
      {
        "x": 461,
        "y": 609,
        "r": 46
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 490,
        "y": 400,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 605,
        "y": 748,
        "r": 60
      },
      {
        "x": 1026,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 434,
        "y": 335,
        "pattern": "figure8",
        "ampX": 170,
        "ampY": 120,
        "speed": 0.96,
        "phase": 4.26,
        "radius": 50
      },
      {
        "x": 745,
        "y": 357,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 124,
        "speed": 0.97,
        "phase": 1.28,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 535,
        "y": 344,
        "w": 371,
        "h": 114,
        "vx": -130,
        "vy": 9
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 2117,
    "starThresholds": {
      "s3": 21,
      "s2": 9
    }
  },
  {
    "id": 16,
    "ocean": 2,
    "sceneIndex": 15,
    "family": "escort",
    "spawn": {
      "x": 1385,
      "y": 424
    },
    "oxygenMax": 46,
    "oxygenDrain": 1.06,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [
      {
        "id": "e1",
        "species": "dolphin",
        "x": 1230,
        "y": 495
      }
    ],
    "sanctuary": {
      "x": 270,
      "y": 321,
      "r": 78
    },
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 650,
        "y": 605,
        "r": 46
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 624,
        "y": 748,
        "r": 60
      },
      {
        "x": 1064,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1170,
        "y": 556,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 106,
        "speed": 1.29,
        "phase": 0.25,
        "radius": 50
      },
      {
        "x": 468,
        "y": 473,
        "pattern": "horizontal",
        "ampX": 119,
        "ampY": 25,
        "speed": 0.96,
        "phase": 1.6,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 434,
        "y": 442,
        "w": 342,
        "h": 115,
        "vx": 130,
        "vy": 5
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 2254,
    "starThresholds": {
      "s3": 20,
      "s2": 9
    }
  },
  {
    "id": 17,
    "ocean": 2,
    "sceneIndex": 16,
    "family": "scan",
    "spawn": {
      "x": 215,
      "y": 348
    },
    "oxygenMax": 47,
    "oxygenDrain": 1.06,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [
      {
        "id": "r1",
        "species": "lanternfish",
        "x": 707,
        "y": 481
      },
      {
        "id": "r2",
        "species": "seahorse",
        "x": 1305,
        "y": 218
      },
      {
        "id": "r3",
        "species": "octopus",
        "x": 1318,
        "y": 604
      }
    ],
    "rocks": [
      {
        "x": 931,
        "y": 521,
        "r": 47
      },
      {
        "x": 619,
        "y": 255,
        "r": 48
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 591,
        "y": 748,
        "r": 60
      },
      {
        "x": 1078,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 400,
        "y": 549,
        "pattern": "horizontal",
        "ampX": 165,
        "ampY": 25,
        "speed": 1.16,
        "phase": 1.54,
        "radius": 50
      },
      {
        "x": 1228,
        "y": 485,
        "pattern": "circle",
        "ampX": 121,
        "ampY": 111,
        "speed": 1.1,
        "phase": 0.22,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 560,
        "y": 296,
        "w": 376,
        "h": 125,
        "vx": -124,
        "vy": 3
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 2391,
    "starThresholds": {
      "s3": 21,
      "s2": 9
    }
  },
  {
    "id": 18,
    "ocean": 2,
    "sceneIndex": 17,
    "family": "harvest",
    "spawn": {
      "x": 1385,
      "y": 471
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.06,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 821,
        "y": 312,
        "hidden": false
      },
      {
        "id": "c2",
        "x": 405,
        "y": 666,
        "hidden": false
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 1115,
        "y": 353,
        "period": 4.51,
        "openRatio": 0.59,
        "phase": 3.2,
        "hidden": false
      },
      {
        "id": "p2",
        "x": 506,
        "y": 447,
        "period": 4.95,
        "openRatio": 0.59,
        "phase": 5.38,
        "hidden": false
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 616,
        "y": 286,
        "r": 48
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 903,
        "y": 418,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 530,
        "y": 748,
        "r": 60
      },
      {
        "x": 1058,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 458,
        "y": 611,
        "pattern": "circle",
        "ampX": 105,
        "ampY": 114,
        "speed": 1.15,
        "phase": 5.06,
        "radius": 50
      },
      {
        "x": 805,
        "y": 555,
        "pattern": "figure8",
        "ampX": 116,
        "ampY": 112,
        "speed": 1.24,
        "phase": 3.37,
        "radius": 50
      },
      {
        "x": 1067,
        "y": 333,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 113,
        "speed": 0.99,
        "phase": 1.84,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 593,
        "y": 362,
        "w": 358,
        "h": 122,
        "vx": 144,
        "vy": -9
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 2528,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 19,
    "ocean": 2,
    "sceneIndex": 18,
    "family": "rescue",
    "spawn": {
      "x": 215,
      "y": 406
    },
    "oxygenMax": 47,
    "oxygenDrain": 1.06,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 407,
        "y": 577,
        "hidden": false
      },
      {
        "id": "t2",
        "species": "dolphin",
        "x": 743,
        "y": 319,
        "hidden": false,
        "gateId": "g1"
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 677,
        "y": 477,
        "r": 49
      },
      {
        "x": 874,
        "y": 500,
        "r": 40
      }
    ],
    "coralGates": [
      {
        "id": "g1",
        "x": 743,
        "y": 319,
        "r": 90
      }
    ],
    "gateValves": [
      {
        "id": "gv1",
        "x": 1301,
        "y": 531,
        "gateId": "g1",
        "timerMax": 0
      }
    ],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 578,
        "y": 748,
        "r": 60
      },
      {
        "x": 1020,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 938,
        "y": 357,
        "pattern": "figure8",
        "ampX": 129,
        "ampY": 143,
        "speed": 1.1,
        "phase": 3.93,
        "radius": 50
      },
      {
        "x": 1259,
        "y": 265,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 154,
        "speed": 1.14,
        "phase": 5.22,
        "radius": 50
      },
      {
        "x": 740,
        "y": 597,
        "pattern": "horizontal",
        "ampX": 182,
        "ampY": 25,
        "speed": 1.3,
        "phase": 1.24,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 545,
        "y": 224,
        "w": 303,
        "h": 117,
        "vx": -130,
        "vy": 2
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 2665,
    "starThresholds": {
      "s3": 21,
      "s2": 9
    }
  },
  {
    "id": 20,
    "ocean": 2,
    "sceneIndex": 19,
    "family": "boss",
    "spawn": {
      "x": 1385,
      "y": 427
    },
    "oxygenMax": 58,
    "oxygenDrain": 1.06,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 1151,
        "y": 396,
        "hidden": false
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 956,
        "y": 409,
        "r": 40
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 461,
        "y": 748,
        "r": 60
      },
      {
        "x": 759,
        "y": 748,
        "r": 60
      },
      {
        "x": 1060,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 450,
        "y": 558,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 143,
        "speed": 1.13,
        "phase": 5.18,
        "radius": 50
      },
      {
        "x": 947,
        "y": 512,
        "pattern": "horizontal",
        "ampX": 183,
        "ampY": 25,
        "speed": 1.28,
        "phase": 5.76,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 517,
        "y": 512,
        "w": 324,
        "h": 134,
        "vx": 132,
        "vy": 0
      }
    ],
    "boss": {
      "nameKey": "boss_medusa",
      "x": 820,
      "y": 380,
      "coresMax": 3,
      "ampX": 270,
      "ampY": 145,
      "speed": 0.85,
      "radius": 86
    },
    "fishCount": 5,
    "decorSeed": 2802,
    "starThresholds": {
      "s3": 26,
      "s2": 12
    }
  },
  {
    "id": 21,
    "ocean": 3,
    "sceneIndex": 20,
    "family": "keylock",
    "spawn": {
      "x": 215,
      "y": 391
    },
    "oxygenMax": 48,
    "oxygenDrain": 1.07,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 1201,
        "y": 268,
        "hidden": false
      }
    ],
    "chests": [
      {
        "id": "c1",
        "x": 1145,
        "y": 471,
        "hidden": false,
        "lockId": "lk1"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 901,
        "y": 500,
        "r": 41
      },
      {
        "x": 702,
        "y": 415,
        "r": 42
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [
      {
        "id": "k1",
        "x": 697,
        "y": 604,
        "lockId": "lk1",
        "hidden": false
      }
    ],
    "locks": [
      {
        "id": "lk1",
        "x": 532,
        "y": 333
      }
    ],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 411,
        "y": 534,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 571,
        "y": 748,
        "r": 60
      },
      {
        "x": 976,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 591,
        "y": 481,
        "pattern": "horizontal",
        "ampX": 117,
        "ampY": 25,
        "speed": 1.24,
        "phase": 2.62,
        "radius": 50
      },
      {
        "x": 1267,
        "y": 604,
        "pattern": "circle",
        "ampX": 137,
        "ampY": 113,
        "speed": 1.36,
        "phase": 2.52,
        "radius": 50
      },
      {
        "x": 777,
        "y": 625,
        "pattern": "figure8",
        "ampX": 153,
        "ampY": 140,
        "speed": 0.99,
        "phase": 5.14,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 456,
        "y": 478,
        "w": 377,
        "h": 138,
        "vx": -145,
        "vy": -8
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 2970,
    "starThresholds": {
      "s3": 21,
      "s2": 10
    }
  },
  {
    "id": 22,
    "ocean": 3,
    "sceneIndex": 21,
    "family": "valves",
    "spawn": {
      "x": 1385,
      "y": 508
    },
    "oxygenMax": 47,
    "oxygenDrain": 1.07,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [
      {
        "id": "v1",
        "x": 949,
        "y": 386,
        "currentIdx": 0
      },
      {
        "id": "v2",
        "x": 1241,
        "y": 326,
        "currentIdx": 1
      },
      {
        "id": "v3",
        "x": 1170,
        "y": 557,
        "currentIdx": 2
      }
    ],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 354,
        "y": 583,
        "r": 42
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 634,
        "y": 386,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 568,
        "y": 748,
        "r": 60
      },
      {
        "x": 1058,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1055,
        "y": 498,
        "pattern": "circle",
        "ampX": 150,
        "ampY": 104,
        "speed": 1.11,
        "phase": 4.97,
        "radius": 50
      },
      {
        "x": 500,
        "y": 536,
        "pattern": "figure8",
        "ampX": 97,
        "ampY": 145,
        "speed": 1.28,
        "phase": 1.53,
        "radius": 50
      },
      {
        "x": 751,
        "y": 251,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 106,
        "speed": 1.27,
        "phase": 0.46,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 679,
        "y": 328,
        "w": 290,
        "h": 116,
        "vx": -159,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_1",
        "x": 971,
        "y": 268,
        "w": 290,
        "h": 116,
        "vx": -159,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_2",
        "x": 900,
        "y": 499,
        "w": 290,
        "h": 116,
        "vx": -159,
        "vy": 0,
        "thermal": true
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 3107,
    "starThresholds": {
      "s3": 21,
      "s2": 9
    }
  },
  {
    "id": 23,
    "ocean": 3,
    "sceneIndex": 22,
    "family": "mines",
    "spawn": {
      "x": 215,
      "y": 499
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.07,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [
      {
        "id": "m1",
        "x": 801,
        "y": 580,
        "radius": 46,
        "phase": 3.43
      },
      {
        "id": "m2",
        "x": 985,
        "y": 440,
        "radius": 46,
        "phase": 1.18
      },
      {
        "id": "m3",
        "x": 489,
        "y": 424,
        "radius": 46,
        "phase": 0.59
      },
      {
        "id": "m4",
        "x": 1223,
        "y": 404,
        "radius": 46,
        "phase": 1.34
      }
    ],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 823,
        "y": 346,
        "r": 43
      },
      {
        "x": 1167,
        "y": 593,
        "r": 44
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 545,
        "y": 748,
        "r": 60
      },
      {
        "x": 998,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 719,
        "y": 439,
        "pattern": "figure8",
        "ampX": 139,
        "ampY": 114,
        "speed": 1.36,
        "phase": 0.85,
        "radius": 50
      },
      {
        "x": 735,
        "y": 543,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 135,
        "speed": 1.19,
        "phase": 1.49,
        "radius": 50
      },
      {
        "x": 1015,
        "y": 582,
        "pattern": "horizontal",
        "ampX": 133,
        "ampY": 25,
        "speed": 1.04,
        "phase": 3.01,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 524,
        "y": 482,
        "w": 356,
        "h": 121,
        "vx": -153,
        "vy": -12
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 3244,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 24,
    "ocean": 3,
    "sceneIndex": 23,
    "family": "escort",
    "spawn": {
      "x": 1385,
      "y": 339
    },
    "oxygenMax": 46,
    "oxygenDrain": 1.07,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [
      {
        "id": "e1",
        "species": "dolphin",
        "x": 1230,
        "y": 480
      }
    ],
    "sanctuary": {
      "x": 270,
      "y": 525,
      "r": 78
    },
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1073,
        "y": 408,
        "r": 44
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 783,
        "y": 465,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 568,
        "y": 748,
        "r": 60
      },
      {
        "x": 995,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 547,
        "y": 591,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 123,
        "speed": 1.37,
        "phase": 0.04,
        "radius": 50
      },
      {
        "x": 330,
        "y": 339,
        "pattern": "horizontal",
        "ampX": 181,
        "ampY": 25,
        "speed": 1.01,
        "phase": 5.41,
        "radius": 50
      },
      {
        "x": 802,
        "y": 276,
        "pattern": "circle",
        "ampX": 139,
        "ampY": 145,
        "speed": 1.16,
        "phase": 2.39,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 473,
        "y": 409,
        "w": 340,
        "h": 132,
        "vx": 129,
        "vy": 10
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 3381,
    "starThresholds": {
      "s3": 20,
      "s2": 9
    }
  },
  {
    "id": 25,
    "ocean": 3,
    "sceneIndex": 24,
    "family": "scan",
    "spawn": {
      "x": 215,
      "y": 428
    },
    "oxygenMax": 47,
    "oxygenDrain": 1.07,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [
      {
        "id": "r1",
        "species": "lanternfish",
        "x": 902,
        "y": 338
      },
      {
        "id": "r2",
        "species": "seahorse",
        "x": 386,
        "y": 548
      },
      {
        "id": "r3",
        "species": "octopus",
        "x": 1117,
        "y": 232
      }
    ],
    "rocks": [
      {
        "x": 710,
        "y": 591,
        "r": 45
      },
      {
        "x": 540,
        "y": 242,
        "r": 46
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 540,
        "y": 748,
        "r": 60
      },
      {
        "x": 1009,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 572,
        "y": 533,
        "pattern": "horizontal",
        "ampX": 119,
        "ampY": 25,
        "speed": 1.08,
        "phase": 5.65,
        "radius": 50
      },
      {
        "x": 1089,
        "y": 395,
        "pattern": "circle",
        "ampX": 108,
        "ampY": 163,
        "speed": 1.15,
        "phase": 4.65,
        "radius": 50
      },
      {
        "x": 615,
        "y": 221,
        "pattern": "figure8",
        "ampX": 168,
        "ampY": 99,
        "speed": 0.99,
        "phase": 6.05,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 479,
        "y": 282,
        "w": 367,
        "h": 135,
        "vx": -132,
        "vy": 0
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 3518,
    "starThresholds": {
      "s3": 21,
      "s2": 9
    }
  },
  {
    "id": 26,
    "ocean": 3,
    "sceneIndex": 25,
    "family": "harvest",
    "spawn": {
      "x": 1385,
      "y": 396
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.07,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 832,
        "y": 472,
        "hidden": false
      },
      {
        "id": "c2",
        "x": 320,
        "y": 404,
        "hidden": false
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 1060,
        "y": 482,
        "period": 4.27,
        "openRatio": 0.57,
        "phase": 0.55,
        "hidden": false
      },
      {
        "id": "p2",
        "x": 654,
        "y": 605,
        "period": 5.57,
        "openRatio": 0.57,
        "phase": 5.68,
        "hidden": false
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 912,
        "y": 280,
        "r": 46
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 573,
        "y": 748,
        "r": 60
      },
      {
        "x": 979,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 892,
        "y": 434,
        "pattern": "circle",
        "ampX": 153,
        "ampY": 109,
        "speed": 1.16,
        "phase": 5.06,
        "radius": 50
      },
      {
        "x": 412,
        "y": 296,
        "pattern": "figure8",
        "ampX": 117,
        "ampY": 116,
        "speed": 1.1,
        "phase": 4.61,
        "radius": 50
      },
      {
        "x": 1129,
        "y": 247,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 101,
        "speed": 1.14,
        "phase": 4.54,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 469,
        "y": 423,
        "w": 282,
        "h": 129,
        "vx": 141,
        "vy": -5
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 3655,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 27,
    "ocean": 3,
    "sceneIndex": 26,
    "family": "rescue",
    "spawn": {
      "x": 215,
      "y": 443
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.07,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 1178,
        "y": 298,
        "hidden": false
      },
      {
        "id": "t2",
        "species": "dolphin",
        "x": 536,
        "y": 321,
        "hidden": false
      },
      {
        "id": "t3",
        "species": "turtle",
        "x": 763,
        "y": 392,
        "hidden": false,
        "gateId": "g1"
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 394,
        "y": 579,
        "r": 47
      },
      {
        "x": 597,
        "y": 616,
        "r": 48
      }
    ],
    "coralGates": [
      {
        "id": "g1",
        "x": 763,
        "y": 392,
        "r": 90
      }
    ],
    "gateValves": [
      {
        "id": "gv1",
        "x": 300,
        "y": 259,
        "gateId": "g1",
        "timerMax": 0
      }
    ],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 460,
        "y": 368,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 580,
        "y": 748,
        "r": 60
      },
      {
        "x": 1002,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 456,
        "y": 523,
        "pattern": "figure8",
        "ampX": 157,
        "ampY": 105,
        "speed": 1.24,
        "phase": 3.51,
        "radius": 50
      },
      {
        "x": 707,
        "y": 233,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 109,
        "speed": 1.25,
        "phase": 5.85,
        "radius": 50
      },
      {
        "x": 1092,
        "y": 295,
        "pattern": "horizontal",
        "ampX": 123,
        "ampY": 25,
        "speed": 1.02,
        "phase": 3.42,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 505,
        "y": 312,
        "w": 316,
        "h": 138,
        "vx": -145,
        "vy": 3
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 3792,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 28,
    "ocean": 3,
    "sceneIndex": 27,
    "family": "sonar",
    "spawn": {
      "x": 1385,
      "y": 347
    },
    "oxygenMax": 47,
    "oxygenDrain": 1.07,
    "hullMax": 3,
    "fogLevel": 0.49,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 603,
        "y": 635,
        "hidden": true
      },
      {
        "id": "c2",
        "x": 639,
        "y": 432,
        "hidden": true
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 1268,
        "y": 494,
        "period": 5,
        "openRatio": 0.58,
        "phase": 0.9,
        "hidden": true
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 370,
        "y": 356,
        "r": 48
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 520,
        "y": 748,
        "r": 60
      },
      {
        "x": 1058,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 420,
        "y": 422,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 143,
        "speed": 1.28,
        "phase": 4.66,
        "radius": 50
      },
      {
        "x": 930,
        "y": 265,
        "pattern": "horizontal",
        "ampX": 177,
        "ampY": 25,
        "speed": 0.98,
        "phase": 1.29,
        "radius": 50
      },
      {
        "x": 1023,
        "y": 596,
        "pattern": "circle",
        "ampX": 97,
        "ampY": 88,
        "speed": 1.22,
        "phase": 3.22,
        "radius": 50
      },
      {
        "x": 715,
        "y": 492,
        "pattern": "figure8",
        "ampX": 185,
        "ampY": 96,
        "speed": 1.36,
        "phase": 2.24,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 516,
        "y": 311,
        "w": 329,
        "h": 120,
        "vx": 155,
        "vy": 6
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 3929,
    "starThresholds": {
      "s3": 21,
      "s2": 9
    }
  },
  {
    "id": 29,
    "ocean": 3,
    "sceneIndex": 28,
    "family": "runes",
    "spawn": {
      "x": 215,
      "y": 521
    },
    "oxygenMax": 48,
    "oxygenDrain": 1.07,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 1319,
        "y": 503,
        "hidden": false,
        "shieldedBy": "runes"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 711,
        "y": 265,
        "r": 49
      },
      {
        "x": 1156,
        "y": 247,
        "r": 40
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [
      {
        "id": "rn1",
        "order": 1,
        "x": 709,
        "y": 520
      },
      {
        "id": "rn2",
        "order": 2,
        "x": 324,
        "y": 350
      },
      {
        "id": "rn3",
        "order": 3,
        "x": 1105,
        "y": 626
      }
    ],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 564,
        "y": 748,
        "r": 60
      },
      {
        "x": 1069,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 580,
        "y": 254,
        "pattern": "horizontal",
        "ampX": 116,
        "ampY": 25,
        "speed": 1.33,
        "phase": 2.14,
        "radius": 50
      },
      {
        "x": 747,
        "y": 616,
        "pattern": "circle",
        "ampX": 167,
        "ampY": 158,
        "speed": 1.36,
        "phase": 6.08,
        "radius": 50
      },
      {
        "x": 1046,
        "y": 335,
        "pattern": "figure8",
        "ampX": 135,
        "ampY": 143,
        "speed": 1.29,
        "phase": 0.06,
        "radius": 50
      },
      {
        "x": 464,
        "y": 491,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 154,
        "speed": 1.21,
        "phase": 5.35,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 520,
        "y": 267,
        "w": 380,
        "h": 135,
        "vx": -149,
        "vy": -2
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 4066,
    "starThresholds": {
      "s3": 21,
      "s2": 10
    }
  },
  {
    "id": 30,
    "ocean": 3,
    "sceneIndex": 29,
    "family": "boss",
    "spawn": {
      "x": 1385,
      "y": 526
    },
    "oxygenMax": 58,
    "oxygenDrain": 1.07,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 808,
        "y": 461,
        "hidden": false
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 551,
        "y": 260,
        "r": 40
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 746,
        "y": 549,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 524,
        "y": 748,
        "r": 60
      },
      {
        "x": 833,
        "y": 748,
        "r": 60
      },
      {
        "x": 1108,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 453,
        "y": 569,
        "pattern": "circle",
        "ampX": 96,
        "ampY": 136,
        "speed": 1.19,
        "phase": 2.69,
        "radius": 50
      },
      {
        "x": 1091,
        "y": 399,
        "pattern": "figure8",
        "ampX": 176,
        "ampY": 87,
        "speed": 1.18,
        "phase": 1.93,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 436,
        "y": 493,
        "w": 361,
        "h": 136,
        "vx": 154,
        "vy": 6
      }
    ],
    "boss": {
      "nameKey": "boss_medusa",
      "x": 820,
      "y": 380,
      "coresMax": 3,
      "ampX": 280,
      "ampY": 150,
      "speed": 0.9,
      "radius": 86
    },
    "fishCount": 7,
    "decorSeed": 4203,
    "starThresholds": {
      "s3": 26,
      "s2": 12
    }
  },
  {
    "id": 31,
    "ocean": 4,
    "sceneIndex": 0,
    "family": "mines",
    "spawn": {
      "x": 215,
      "y": 536
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.09,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [
      {
        "id": "m1",
        "x": 1129,
        "y": 372,
        "radius": 46,
        "phase": 4.1
      },
      {
        "id": "m2",
        "x": 563,
        "y": 522,
        "radius": 46,
        "phase": 3.93
      },
      {
        "id": "m3",
        "x": 825,
        "y": 434,
        "radius": 46,
        "phase": 1.77
      },
      {
        "id": "m4",
        "x": 372,
        "y": 234,
        "radius": 46,
        "phase": 2.65
      }
    ],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1242,
        "y": 619,
        "r": 41
      },
      {
        "x": 582,
        "y": 305,
        "r": 42
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 516,
        "y": 748,
        "r": 60
      },
      {
        "x": 1011,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 865,
        "y": 572,
        "pattern": "figure8",
        "ampX": 144,
        "ampY": 108,
        "speed": 1.23,
        "phase": 5.26,
        "radius": 50
      },
      {
        "x": 554,
        "y": 546,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 139,
        "speed": 1.25,
        "phase": 6.26,
        "radius": 50
      },
      {
        "x": 1157,
        "y": 454,
        "pattern": "horizontal",
        "ampX": 105,
        "ampY": 25,
        "speed": 1.04,
        "phase": 5.34,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 550,
        "y": 222,
        "w": 345,
        "h": 113,
        "vx": -162,
        "vy": 0
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 4371,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 32,
    "ocean": 4,
    "sceneIndex": 1,
    "family": "escort",
    "spawn": {
      "x": 1385,
      "y": 440
    },
    "oxygenMax": 46,
    "oxygenDrain": 1.09,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [
      {
        "id": "e1",
        "species": "dolphin",
        "x": 1230,
        "y": 380
      }
    ],
    "sanctuary": {
      "x": 270,
      "y": 329,
      "r": 78
    },
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 862,
        "y": 243,
        "r": 42
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 541,
        "y": 748,
        "r": 60
      },
      {
        "x": 1051,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 804,
        "y": 542,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 133,
        "speed": 1.15,
        "phase": 1.32,
        "radius": 50
      },
      {
        "x": 1033,
        "y": 468,
        "pattern": "horizontal",
        "ampX": 159,
        "ampY": 25,
        "speed": 1.03,
        "phase": 2.11,
        "radius": 50
      },
      {
        "x": 475,
        "y": 421,
        "pattern": "circle",
        "ampX": 184,
        "ampY": 104,
        "speed": 1.14,
        "phase": 1.19,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 444,
        "y": 405,
        "w": 307,
        "h": 126,
        "vx": 139,
        "vy": 1
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 4508,
    "starThresholds": {
      "s3": 20,
      "s2": 9
    }
  },
  {
    "id": 33,
    "ocean": 4,
    "sceneIndex": 2,
    "family": "scan",
    "spawn": {
      "x": 215,
      "y": 402
    },
    "oxygenMax": 47,
    "oxygenDrain": 1.09,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [
      {
        "id": "r1",
        "species": "lanternfish",
        "x": 1301,
        "y": 576
      },
      {
        "id": "r2",
        "species": "seahorse",
        "x": 616,
        "y": 545
      },
      {
        "id": "r3",
        "species": "octopus",
        "x": 902,
        "y": 216
      }
    ],
    "rocks": [
      {
        "x": 798,
        "y": 617,
        "r": 43
      },
      {
        "x": 350,
        "y": 589,
        "r": 44
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 476,
        "y": 554,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 572,
        "y": 748,
        "r": 60
      },
      {
        "x": 1078,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 805,
        "y": 270,
        "pattern": "horizontal",
        "ampX": 166,
        "ampY": 25,
        "speed": 1.26,
        "phase": 4.18,
        "radius": 50
      },
      {
        "x": 964,
        "y": 443,
        "pattern": "circle",
        "ampX": 145,
        "ampY": 107,
        "speed": 1.02,
        "phase": 1.95,
        "radius": 50
      },
      {
        "x": 438,
        "y": 626,
        "pattern": "figure8",
        "ampX": 101,
        "ampY": 124,
        "speed": 1.2,
        "phase": 3.54,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 521,
        "y": 498,
        "w": 292,
        "h": 137,
        "vx": -151,
        "vy": 6
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 4645,
    "starThresholds": {
      "s3": 21,
      "s2": 9
    }
  },
  {
    "id": 34,
    "ocean": 4,
    "sceneIndex": 3,
    "family": "harvest",
    "spawn": {
      "x": 1385,
      "y": 439
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.09,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 1075,
        "y": 575,
        "hidden": false
      },
      {
        "id": "c2",
        "x": 534,
        "y": 435,
        "hidden": false
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 244,
        "y": 512,
        "period": 5.24,
        "openRatio": 0.56,
        "phase": 3.21,
        "hidden": false
      },
      {
        "id": "p2",
        "x": 659,
        "y": 647,
        "period": 4.85,
        "openRatio": 0.56,
        "phase": 4.81,
        "hidden": false
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 793,
        "y": 427,
        "r": 44
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 605,
        "y": 748,
        "r": 60
      },
      {
        "x": 1034,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 505,
        "y": 538,
        "pattern": "circle",
        "ampX": 120,
        "ampY": 144,
        "speed": 1.03,
        "phase": 0.19,
        "radius": 50
      },
      {
        "x": 1122,
        "y": 452,
        "pattern": "figure8",
        "ampX": 114,
        "ampY": 91,
        "speed": 1.19,
        "phase": 2.21,
        "radius": 50
      },
      {
        "x": 513,
        "y": 234,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 113,
        "speed": 1.4,
        "phase": 0.82,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 508,
        "y": 463,
        "w": 293,
        "h": 142,
        "vx": 158,
        "vy": 2
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 4782,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 35,
    "ocean": 4,
    "sceneIndex": 4,
    "family": "rescue",
    "spawn": {
      "x": 215,
      "y": 378
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.09,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 381,
        "y": 517,
        "hidden": false
      },
      {
        "id": "t2",
        "species": "dolphin",
        "x": 1204,
        "y": 344,
        "hidden": false
      },
      {
        "id": "t3",
        "species": "turtle",
        "x": 584,
        "y": 505,
        "hidden": false,
        "gateId": "g1"
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1125,
        "y": 613,
        "r": 45
      },
      {
        "x": 782,
        "y": 602,
        "r": 46
      }
    ],
    "coralGates": [
      {
        "id": "g1",
        "x": 584,
        "y": 505,
        "r": 90
      }
    ],
    "gateValves": [
      {
        "id": "gv1",
        "x": 782,
        "y": 349,
        "gateId": "g1",
        "timerMax": 0
      }
    ],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 560,
        "y": 748,
        "r": 60
      },
      {
        "x": 994,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 809,
        "y": 504,
        "pattern": "figure8",
        "ampX": 118,
        "ampY": 102,
        "speed": 1.28,
        "phase": 5.22,
        "radius": 50
      },
      {
        "x": 1214,
        "y": 427,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 115,
        "speed": 1.43,
        "phase": 5.15,
        "radius": 50
      },
      {
        "x": 732,
        "y": 230,
        "pattern": "horizontal",
        "ampX": 157,
        "ampY": 25,
        "speed": 1.19,
        "phase": 5.84,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 590,
        "y": 341,
        "w": 290,
        "h": 125,
        "vx": -142,
        "vy": -2
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 4919,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 36,
    "ocean": 4,
    "sceneIndex": 5,
    "family": "sonar",
    "spawn": {
      "x": 1385,
      "y": 370
    },
    "oxygenMax": 47,
    "oxygenDrain": 1.09,
    "hullMax": 3,
    "fogLevel": 0.51,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 386,
        "y": 557,
        "hidden": true
      },
      {
        "id": "c2",
        "x": 997,
        "y": 487,
        "hidden": true
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 466,
        "y": 350,
        "period": 5,
        "openRatio": 0.58,
        "phase": 0.9,
        "hidden": true
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 831,
        "y": 553,
        "r": 46
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 758,
        "y": 497,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 572,
        "y": 748,
        "r": 60
      },
      {
        "x": 1054,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 398,
        "y": 551,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 118,
        "speed": 1.23,
        "phase": 3.17,
        "radius": 50
      },
      {
        "x": 908,
        "y": 393,
        "pattern": "horizontal",
        "ampX": 153,
        "ampY": 25,
        "speed": 1.18,
        "phase": 1.49,
        "radius": 50
      },
      {
        "x": 680,
        "y": 581,
        "pattern": "circle",
        "ampX": 164,
        "ampY": 164,
        "speed": 1.35,
        "phase": 4.69,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 448,
        "y": 441,
        "w": 327,
        "h": 139,
        "vx": 150,
        "vy": 11
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 5056,
    "starThresholds": {
      "s3": 21,
      "s2": 9
    }
  },
  {
    "id": 37,
    "ocean": 4,
    "sceneIndex": 6,
    "family": "runes",
    "spawn": {
      "x": 215,
      "y": 365
    },
    "oxygenMax": 51,
    "oxygenDrain": 1.09,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 689,
        "y": 609,
        "hidden": false,
        "shieldedBy": "runes"
      },
      {
        "id": "c2",
        "x": 445,
        "y": 434,
        "hidden": false,
        "shieldedBy": "runes"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1213,
        "y": 540,
        "r": 47
      },
      {
        "x": 376,
        "y": 616,
        "r": 48
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [
      {
        "id": "rn1",
        "order": 1,
        "x": 703,
        "y": 372
      },
      {
        "id": "rn2",
        "order": 2,
        "x": 1168,
        "y": 251
      },
      {
        "id": "rn3",
        "order": 3,
        "x": 894,
        "y": 529
      }
    ],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 548,
        "y": 748,
        "r": 60
      },
      {
        "x": 993,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 875,
        "y": 555,
        "pattern": "horizontal",
        "ampX": 140,
        "ampY": 25,
        "speed": 1.33,
        "phase": 3.56,
        "radius": 50
      },
      {
        "x": 1000,
        "y": 310,
        "pattern": "circle",
        "ampX": 162,
        "ampY": 130,
        "speed": 1.16,
        "phase": 5.88,
        "radius": 50
      },
      {
        "x": 474,
        "y": 577,
        "pattern": "figure8",
        "ampX": 107,
        "ampY": 156,
        "speed": 1.15,
        "phase": 2.32,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 396,
        "y": 286,
        "w": 301,
        "h": 120,
        "vx": -161,
        "vy": -2
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 5193,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 38,
    "ocean": 4,
    "sceneIndex": 7,
    "family": "keylock",
    "spawn": {
      "x": 1385,
      "y": 418
    },
    "oxygenMax": 48,
    "oxygenDrain": 1.09,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "dolphin",
        "x": 624,
        "y": 418,
        "hidden": false
      }
    ],
    "chests": [
      {
        "id": "c1",
        "x": 1199,
        "y": 288,
        "hidden": false,
        "lockId": "lk1"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 988,
        "y": 363,
        "r": 48
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [
      {
        "id": "k1",
        "x": 460,
        "y": 322,
        "lockId": "lk1",
        "hidden": false
      }
    ],
    "locks": [
      {
        "id": "lk1",
        "x": 758,
        "y": 219
      }
    ],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 563,
        "y": 748,
        "r": 60
      },
      {
        "x": 1081,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 971,
        "y": 237,
        "pattern": "circle",
        "ampX": 172,
        "ampY": 124,
        "speed": 1.14,
        "phase": 3.34,
        "radius": 50
      },
      {
        "x": 503,
        "y": 604,
        "pattern": "figure8",
        "ampX": 121,
        "ampY": 150,
        "speed": 1.42,
        "phase": 3.15,
        "radius": 50
      },
      {
        "x": 587,
        "y": 380,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 93,
        "speed": 1.44,
        "phase": 1.05,
        "radius": 50
      },
      {
        "x": 773,
        "y": 608,
        "pattern": "horizontal",
        "ampX": 164,
        "ampY": 25,
        "speed": 1.03,
        "phase": 2.01,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 482,
        "y": 371,
        "w": 324,
        "h": 129,
        "vx": 139,
        "vy": -11
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 5330,
    "starThresholds": {
      "s3": 21,
      "s2": 10
    }
  },
  {
    "id": 39,
    "ocean": 4,
    "sceneIndex": 8,
    "family": "valves",
    "spawn": {
      "x": 215,
      "y": 503
    },
    "oxygenMax": 47,
    "oxygenDrain": 1.09,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [
      {
        "id": "v1",
        "x": 1047,
        "y": 237,
        "currentIdx": 0
      },
      {
        "id": "v2",
        "x": 451,
        "y": 425,
        "currentIdx": 1
      },
      {
        "id": "v3",
        "x": 1211,
        "y": 393,
        "currentIdx": 2
      }
    ],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 736,
        "y": 593,
        "r": 49
      },
      {
        "x": 1034,
        "y": 467,
        "r": 40
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 732,
        "y": 237,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 530,
        "y": 748,
        "r": 60
      },
      {
        "x": 1055,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 427,
        "y": 302,
        "pattern": "figure8",
        "ampX": 145,
        "ampY": 158,
        "speed": 1.06,
        "phase": 3.04,
        "radius": 50
      },
      {
        "x": 921,
        "y": 417,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 109,
        "speed": 1.08,
        "phase": 4.92,
        "radius": 50
      },
      {
        "x": 1245,
        "y": 317,
        "pattern": "horizontal",
        "ampX": 174,
        "ampY": 25,
        "speed": 1.3,
        "phase": 1.77,
        "radius": 50
      },
      {
        "x": 720,
        "y": 222,
        "pattern": "circle",
        "ampX": 153,
        "ampY": 111,
        "speed": 1.44,
        "phase": 0.75,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 777,
        "y": 179,
        "w": 290,
        "h": 116,
        "vx": -167,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_1",
        "x": 421,
        "y": 367,
        "w": 290,
        "h": 116,
        "vx": 167,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_2",
        "x": 941,
        "y": 335,
        "w": 290,
        "h": 116,
        "vx": -167,
        "vy": 0,
        "thermal": true
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 5467,
    "starThresholds": {
      "s3": 21,
      "s2": 9
    }
  },
  {
    "id": 40,
    "ocean": 4,
    "sceneIndex": 9,
    "family": "boss",
    "spawn": {
      "x": 1385,
      "y": 536
    },
    "oxygenMax": 58,
    "oxygenDrain": 1.09,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 954,
        "y": 216,
        "hidden": false
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 395,
        "y": 338,
        "r": 40
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 535,
        "y": 748,
        "r": 60
      },
      {
        "x": 811,
        "y": 748,
        "r": 60
      },
      {
        "x": 1102,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1029,
        "y": 337,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 101,
        "speed": 1.22,
        "phase": 5.19,
        "radius": 50
      },
      {
        "x": 413,
        "y": 270,
        "pattern": "horizontal",
        "ampX": 185,
        "ampY": 25,
        "speed": 1.4,
        "phase": 1.43,
        "radius": 50
      },
      {
        "x": 858,
        "y": 585,
        "pattern": "circle",
        "ampX": 118,
        "ampY": 138,
        "speed": 1.05,
        "phase": 2.62,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 584,
        "y": 411,
        "w": 376,
        "h": 136,
        "vx": 138,
        "vy": 10
      }
    ],
    "boss": {
      "nameKey": "boss_medusa",
      "x": 820,
      "y": 380,
      "coresMax": 3,
      "ampX": 290,
      "ampY": 155,
      "speed": 0.94,
      "radius": 86
    },
    "fishCount": 5,
    "decorSeed": 5604,
    "starThresholds": {
      "s3": 26,
      "s2": 12
    }
  },
  {
    "id": 41,
    "ocean": 5,
    "sceneIndex": 10,
    "family": "scan",
    "spawn": {
      "x": 215,
      "y": 410
    },
    "oxygenMax": 47,
    "oxygenDrain": 1.11,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [
      {
        "id": "r1",
        "species": "lanternfish",
        "x": 1166,
        "y": 276
      },
      {
        "id": "r2",
        "species": "seahorse",
        "x": 317,
        "y": 611
      },
      {
        "id": "r3",
        "species": "octopus",
        "x": 874,
        "y": 606
      }
    ],
    "rocks": [
      {
        "x": 461,
        "y": 339,
        "r": 41
      },
      {
        "x": 915,
        "y": 399,
        "r": 42
      },
      {
        "x": 506,
        "y": 572,
        "r": 43
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 588,
        "y": 748,
        "r": 60
      },
      {
        "x": 1075,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 470,
        "y": 374,
        "pattern": "horizontal",
        "ampX": 148,
        "ampY": 25,
        "speed": 1.14,
        "phase": 4.73,
        "radius": 50
      },
      {
        "x": 1220,
        "y": 358,
        "pattern": "circle",
        "ampX": 151,
        "ampY": 112,
        "speed": 1.07,
        "phase": 3.76,
        "radius": 50
      },
      {
        "x": 804,
        "y": 589,
        "pattern": "figure8",
        "ampX": 110,
        "ampY": 144,
        "speed": 1.34,
        "phase": 3.51,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 531,
        "y": 485,
        "w": 364,
        "h": 128,
        "vx": -148,
        "vy": 4
      },
      {
        "id": "cur_1",
        "x": 987,
        "y": 391,
        "w": 377,
        "h": 123,
        "vx": 159,
        "vy": -4
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 5772,
    "starThresholds": {
      "s3": 21,
      "s2": 9
    }
  },
  {
    "id": 42,
    "ocean": 5,
    "sceneIndex": 11,
    "family": "harvest",
    "spawn": {
      "x": 1385,
      "y": 536
    },
    "oxygenMax": 54,
    "oxygenDrain": 1.11,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 961,
        "y": 246,
        "hidden": false
      },
      {
        "id": "c2",
        "x": 510,
        "y": 364,
        "hidden": false
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 1147,
        "y": 442,
        "period": 4.36,
        "openRatio": 0.55,
        "phase": 0.2,
        "hidden": false
      },
      {
        "id": "p2",
        "x": 790,
        "y": 575,
        "period": 5.24,
        "openRatio": 0.55,
        "phase": 0.22,
        "hidden": false
      },
      {
        "id": "p3",
        "x": 1310,
        "y": 350,
        "period": 5.32,
        "openRatio": 0.55,
        "phase": 2.2,
        "hidden": false
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 997,
        "y": 524,
        "r": 42
      },
      {
        "x": 470,
        "y": 539,
        "r": 43
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 850,
        "y": 472,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 614,
        "y": 748,
        "r": 60
      },
      {
        "x": 988,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 631,
        "y": 238,
        "pattern": "circle",
        "ampX": 98,
        "ampY": 100,
        "speed": 1.43,
        "phase": 3.99,
        "radius": 50
      },
      {
        "x": 502,
        "y": 499,
        "pattern": "figure8",
        "ampX": 96,
        "ampY": 133,
        "speed": 1.19,
        "phase": 3.9,
        "radius": 50
      },
      {
        "x": 887,
        "y": 480,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 131,
        "speed": 1.16,
        "phase": 0.98,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 540,
        "y": 416,
        "w": 336,
        "h": 115,
        "vx": 148,
        "vy": -6
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 5909,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 43,
    "ocean": 5,
    "sceneIndex": 12,
    "family": "rescue",
    "spawn": {
      "x": 215,
      "y": 397
    },
    "oxygenMax": 52,
    "oxygenDrain": 1.11,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 775,
        "y": 465,
        "hidden": false
      },
      {
        "id": "t2",
        "species": "dolphin",
        "x": 1316,
        "y": 560,
        "hidden": false
      },
      {
        "id": "t3",
        "species": "turtle",
        "x": 1108,
        "y": 345,
        "hidden": false,
        "gateId": "g1"
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 449,
        "y": 581,
        "r": 43
      },
      {
        "x": 1108,
        "y": 592,
        "r": 44
      },
      {
        "x": 931,
        "y": 564,
        "r": 45
      }
    ],
    "coralGates": [
      {
        "id": "g1",
        "x": 1108,
        "y": 345,
        "r": 90
      }
    ],
    "gateValves": [
      {
        "id": "gv1",
        "x": 499,
        "y": 294,
        "gateId": "g1",
        "timerMax": 0
      },
      {
        "id": "gv2",
        "x": 808,
        "y": 242,
        "gateId": "g1",
        "timerMax": 0
      }
    ],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 557,
        "y": 748,
        "r": 60
      },
      {
        "x": 1021,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 993,
        "y": 339,
        "pattern": "figure8",
        "ampX": 108,
        "ampY": 94,
        "speed": 1.19,
        "phase": 0.57,
        "radius": 50
      },
      {
        "x": 416,
        "y": 604,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 153,
        "speed": 1.19,
        "phase": 2.02,
        "radius": 50
      },
      {
        "x": 1014,
        "y": 580,
        "pattern": "horizontal",
        "ampX": 114,
        "ampY": 25,
        "speed": 1.21,
        "phase": 0.93,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 439,
        "y": 392,
        "w": 370,
        "h": 127,
        "vx": -168,
        "vy": 6
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 6046,
    "starThresholds": {
      "s3": 23,
      "s2": 10
    }
  },
  {
    "id": 44,
    "ocean": 5,
    "sceneIndex": 13,
    "family": "sonar",
    "spawn": {
      "x": 1385,
      "y": 447
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.11,
    "hullMax": 3,
    "fogLevel": 0.53,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 1046,
        "y": 475,
        "hidden": true
      },
      {
        "id": "c2",
        "x": 371,
        "y": 433,
        "hidden": true
      },
      {
        "id": "c3",
        "x": 824,
        "y": 543,
        "hidden": true
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 593,
        "y": 426,
        "period": 5,
        "openRatio": 0.58,
        "phase": 0.9,
        "hidden": true
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 924,
        "y": 245,
        "r": 44
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 571,
        "y": 748,
        "r": 60
      },
      {
        "x": 989,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 538,
        "y": 291,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 133,
        "speed": 1.38,
        "phase": 1.55,
        "radius": 50
      },
      {
        "x": 481,
        "y": 583,
        "pattern": "horizontal",
        "ampX": 150,
        "ampY": 25,
        "speed": 1.28,
        "phase": 2.35,
        "radius": 50
      },
      {
        "x": 1069,
        "y": 402,
        "pattern": "circle",
        "ampX": 132,
        "ampY": 131,
        "speed": 1.33,
        "phase": 4.91,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 567,
        "y": 437,
        "w": 319,
        "h": 134,
        "vx": 172,
        "vy": -1
      },
      {
        "id": "cur_1",
        "x": 879,
        "y": 323,
        "w": 365,
        "h": 112,
        "vx": -148,
        "vy": 7
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 6183,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 45,
    "ocean": 5,
    "sceneIndex": 14,
    "family": "runes",
    "spawn": {
      "x": 215,
      "y": 509
    },
    "oxygenMax": 51,
    "oxygenDrain": 1.11,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 405,
        "y": 567,
        "hidden": false,
        "shieldedBy": "runes"
      },
      {
        "id": "c2",
        "x": 943,
        "y": 408,
        "hidden": false,
        "shieldedBy": "runes"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 493,
        "y": 335,
        "r": 45
      },
      {
        "x": 745,
        "y": 323,
        "r": 47
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [
      {
        "id": "rn1",
        "order": 1,
        "x": 1204,
        "y": 580
      },
      {
        "id": "rn2",
        "order": 2,
        "x": 613,
        "y": 481
      },
      {
        "id": "rn3",
        "order": 3,
        "x": 1284,
        "y": 294
      }
    ],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 387,
        "y": 363,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 592,
        "y": 748,
        "r": 60
      },
      {
        "x": 1006,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1277,
        "y": 418,
        "pattern": "horizontal",
        "ampX": 175,
        "ampY": 25,
        "speed": 1.27,
        "phase": 5.88,
        "radius": 50
      },
      {
        "x": 886,
        "y": 504,
        "pattern": "circle",
        "ampX": 99,
        "ampY": 149,
        "speed": 1.44,
        "phase": 2.15,
        "radius": 50
      },
      {
        "x": 564,
        "y": 466,
        "pattern": "figure8",
        "ampX": 143,
        "ampY": 118,
        "speed": 1.41,
        "phase": 0.12,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 432,
        "y": 307,
        "w": 291,
        "h": 121,
        "vx": -151,
        "vy": -12
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 6320,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 46,
    "ocean": 5,
    "sceneIndex": 15,
    "family": "keylock",
    "spawn": {
      "x": 1385,
      "y": 520
    },
    "oxygenMax": 48,
    "oxygenDrain": 1.11,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "dolphin",
        "x": 690,
        "y": 246,
        "hidden": false
      }
    ],
    "chests": [
      {
        "id": "c1",
        "x": 598,
        "y": 421,
        "hidden": false,
        "lockId": "lk1"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 339,
        "y": 360,
        "r": 46
      },
      {
        "x": 947,
        "y": 586,
        "r": 47
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [
      {
        "id": "k1",
        "x": 1145,
        "y": 578,
        "lockId": "lk1",
        "hidden": false
      }
    ],
    "locks": [
      {
        "id": "lk1",
        "x": 874,
        "y": 405
      }
    ],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 614,
        "y": 748,
        "r": 60
      },
      {
        "x": 977,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 385,
        "y": 440,
        "pattern": "circle",
        "ampX": 180,
        "ampY": 88,
        "speed": 1.31,
        "phase": 4.57,
        "radius": 50
      },
      {
        "x": 987,
        "y": 347,
        "pattern": "figure8",
        "ampX": 123,
        "ampY": 152,
        "speed": 1.38,
        "phase": 3.09,
        "radius": 50
      },
      {
        "x": 1216,
        "y": 231,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 164,
        "speed": 1.4,
        "phase": 0.03,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 495,
        "y": 477,
        "w": 328,
        "h": 132,
        "vx": 148,
        "vy": -3
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 6457,
    "starThresholds": {
      "s3": 21,
      "s2": 10
    }
  },
  {
    "id": 47,
    "ocean": 5,
    "sceneIndex": 16,
    "family": "valves",
    "spawn": {
      "x": 215,
      "y": 478
    },
    "oxygenMax": 47,
    "oxygenDrain": 1.11,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [
      {
        "id": "v1",
        "x": 541,
        "y": 281,
        "currentIdx": 0
      },
      {
        "id": "v2",
        "x": 1236,
        "y": 243,
        "currentIdx": 1
      },
      {
        "id": "v3",
        "x": 1051,
        "y": 418,
        "currentIdx": 2
      }
    ],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 663,
        "y": 404,
        "r": 47
      },
      {
        "x": 656,
        "y": 613,
        "r": 49
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 846,
        "y": 281,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 607,
        "y": 748,
        "r": 60
      },
      {
        "x": 1058,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 746,
        "y": 403,
        "pattern": "figure8",
        "ampX": 112,
        "ampY": 105,
        "speed": 1.29,
        "phase": 6.24,
        "radius": 50
      },
      {
        "x": 1023,
        "y": 302,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 103,
        "speed": 1.42,
        "phase": 0.27,
        "radius": 50
      },
      {
        "x": 932,
        "y": 605,
        "pattern": "horizontal",
        "ampX": 106,
        "ampY": 25,
        "speed": 1.29,
        "phase": 1.58,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 511,
        "y": 223,
        "w": 290,
        "h": 116,
        "vx": 175,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_1",
        "x": 966,
        "y": 185,
        "w": 290,
        "h": 116,
        "vx": -175,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_2",
        "x": 781,
        "y": 360,
        "w": 290,
        "h": 116,
        "vx": -175,
        "vy": 0,
        "thermal": true
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 6594,
    "starThresholds": {
      "s3": 21,
      "s2": 9
    }
  },
  {
    "id": 48,
    "ocean": 5,
    "sceneIndex": 17,
    "family": "mines",
    "spawn": {
      "x": 1385,
      "y": 397
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.11,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [
      {
        "id": "m1",
        "x": 761,
        "y": 374,
        "radius": 46,
        "phase": 2.12
      },
      {
        "id": "m2",
        "x": 376,
        "y": 308,
        "radius": 46,
        "phase": 5.26
      },
      {
        "id": "m3",
        "x": 943,
        "y": 573,
        "radius": 46,
        "phase": 1.36
      },
      {
        "id": "m4",
        "x": 470,
        "y": 595,
        "radius": 46,
        "phase": 0.13
      }
    ],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1141,
        "y": 337,
        "r": 48
      },
      {
        "x": 1279,
        "y": 604,
        "r": 49
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 788,
        "y": 526,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 575,
        "y": 748,
        "r": 60
      },
      {
        "x": 1011,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 875,
        "y": 416,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 146,
        "speed": 1.35,
        "phase": 3.57,
        "radius": 50
      },
      {
        "x": 473,
        "y": 325,
        "pattern": "horizontal",
        "ampX": 109,
        "ampY": 25,
        "speed": 1.47,
        "phase": 0.99,
        "radius": 50
      },
      {
        "x": 1058,
        "y": 247,
        "pattern": "circle",
        "ampX": 109,
        "ampY": 126,
        "speed": 1.44,
        "phase": 2.52,
        "radius": 50
      },
      {
        "x": 774,
        "y": 629,
        "pattern": "figure8",
        "ampX": 150,
        "ampY": 156,
        "speed": 1.2,
        "phase": 3.06,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 478,
        "y": 470,
        "w": 342,
        "h": 117,
        "vx": 149,
        "vy": -6
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 6731,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 49,
    "ocean": 5,
    "sceneIndex": 18,
    "family": "escort",
    "spawn": {
      "x": 215,
      "y": 525
    },
    "oxygenMax": 46,
    "oxygenDrain": 1.11,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [
      {
        "id": "e1",
        "species": "dolphin",
        "x": 370,
        "y": 519
      }
    ],
    "sanctuary": {
      "x": 1330,
      "y": 460,
      "r": 78
    },
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1037,
        "y": 597,
        "r": 49
      },
      {
        "x": 943,
        "y": 398,
        "r": 40
      },
      {
        "x": 718,
        "y": 567,
        "r": 41
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 546,
        "y": 748,
        "r": 60
      },
      {
        "x": 1048,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 518,
        "y": 497,
        "pattern": "horizontal",
        "ampX": 172,
        "ampY": 25,
        "speed": 1.28,
        "phase": 2.56,
        "radius": 50
      },
      {
        "x": 1204,
        "y": 388,
        "pattern": "circle",
        "ampX": 125,
        "ampY": 91,
        "speed": 1.4,
        "phase": 3.93,
        "radius": 50
      },
      {
        "x": 1053,
        "y": 600,
        "pattern": "figure8",
        "ampX": 126,
        "ampY": 102,
        "speed": 1.07,
        "phase": 3.77,
        "radius": 50
      },
      {
        "x": 743,
        "y": 574,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 151,
        "speed": 1.45,
        "phase": 0.67,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 409,
        "y": 398,
        "w": 355,
        "h": 131,
        "vx": -148,
        "vy": 7
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 6868,
    "starThresholds": {
      "s3": 20,
      "s2": 9
    }
  },
  {
    "id": 50,
    "ocean": 5,
    "sceneIndex": 19,
    "family": "boss",
    "spawn": {
      "x": 1385,
      "y": 521
    },
    "oxygenMax": 58,
    "oxygenDrain": 1.11,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 287,
        "y": 225,
        "hidden": false
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 666,
        "y": 480,
        "r": 40
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 534,
        "y": 748,
        "r": 60
      },
      {
        "x": 798,
        "y": 748,
        "r": 60
      },
      {
        "x": 1123,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 861,
        "y": 556,
        "pattern": "circle",
        "ampX": 169,
        "ampY": 129,
        "speed": 1.3,
        "phase": 0.2,
        "radius": 50
      },
      {
        "x": 797,
        "y": 383,
        "pattern": "figure8",
        "ampX": 107,
        "ampY": 138,
        "speed": 1.48,
        "phase": 3.75,
        "radius": 50
      },
      {
        "x": 496,
        "y": 238,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 114,
        "speed": 1.1,
        "phase": 0.02,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 470,
        "y": 344,
        "w": 370,
        "h": 117,
        "vx": 167,
        "vy": -10
      },
      {
        "id": "cur_1",
        "x": 993,
        "y": 341,
        "w": 291,
        "h": 132,
        "vx": -153,
        "vy": -5
      }
    ],
    "boss": {
      "nameKey": "boss_medusa",
      "x": 820,
      "y": 380,
      "coresMax": 3,
      "ampX": 300,
      "ampY": 160,
      "speed": 0.98,
      "radius": 86
    },
    "fishCount": 7,
    "decorSeed": 7005,
    "starThresholds": {
      "s3": 26,
      "s2": 12
    }
  },
  {
    "id": 51,
    "ocean": 6,
    "sceneIndex": 20,
    "family": "rescue",
    "spawn": {
      "x": 215,
      "y": 382
    },
    "oxygenMax": 52,
    "oxygenDrain": 1.13,
    "hullMax": 3,
    "fogLevel": 0.34,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 585,
        "y": 327,
        "hidden": false
      },
      {
        "id": "t2",
        "species": "dolphin",
        "x": 727,
        "y": 598,
        "hidden": false
      },
      {
        "id": "t3",
        "species": "turtle",
        "x": 503,
        "y": 506,
        "hidden": false,
        "gateId": "g1"
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 898,
        "y": 390,
        "r": 41
      },
      {
        "x": 989,
        "y": 243,
        "r": 43
      }
    ],
    "coralGates": [
      {
        "id": "g1",
        "x": 503,
        "y": 506,
        "r": 90
      }
    ],
    "gateValves": [
      {
        "id": "gv1",
        "x": 1099,
        "y": 461,
        "gateId": "g1",
        "timerMax": 16
      },
      {
        "id": "gv2",
        "x": 1333,
        "y": 405,
        "gateId": "g1",
        "timerMax": 16
      }
    ],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 561,
        "y": 394,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 547,
        "y": 748,
        "r": 60
      },
      {
        "x": 851,
        "y": 748,
        "r": 60
      },
      {
        "x": 1054,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1022,
        "y": 522,
        "pattern": "figure8",
        "ampX": 103,
        "ampY": 143,
        "speed": 1.3,
        "phase": 4.2,
        "radius": 50
      },
      {
        "x": 851,
        "y": 342,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 136,
        "speed": 1.44,
        "phase": 1.39,
        "radius": 50
      },
      {
        "x": 599,
        "y": 262,
        "pattern": "horizontal",
        "ampX": 172,
        "ampY": 25,
        "speed": 1.18,
        "phase": 1.46,
        "radius": 50
      },
      {
        "x": 621,
        "y": 524,
        "pattern": "circle",
        "ampX": 184,
        "ampY": 102,
        "speed": 1.13,
        "phase": 1.46,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 606,
        "y": 338,
        "w": 286,
        "h": 135,
        "vx": -163,
        "vy": -9
      },
      {
        "id": "cur_1",
        "x": 903,
        "y": 487,
        "w": 313,
        "h": 139,
        "vx": 167,
        "vy": 6
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 7173,
    "starThresholds": {
      "s3": 23,
      "s2": 10
    }
  },
  {
    "id": 52,
    "ocean": 6,
    "sceneIndex": 21,
    "family": "sonar",
    "spawn": {
      "x": 1385,
      "y": 406
    },
    "oxygenMax": 54,
    "oxygenDrain": 1.13,
    "hullMax": 3,
    "fogLevel": 0.55,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 652,
        "y": 308,
        "hidden": true
      },
      {
        "id": "c2",
        "x": 939,
        "y": 402,
        "hidden": true
      },
      {
        "id": "c3",
        "x": 857,
        "y": 666,
        "hidden": true
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 311,
        "y": 545,
        "period": 5,
        "openRatio": 0.58,
        "phase": 0.9,
        "hidden": true
      },
      {
        "id": "p2",
        "x": 1129,
        "y": 572,
        "period": 5,
        "openRatio": 0.58,
        "phase": 1.9,
        "hidden": true
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 563,
        "y": 550,
        "r": 42
      },
      {
        "x": 1161,
        "y": 339,
        "r": 43
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 509,
        "y": 748,
        "r": 60
      },
      {
        "x": 779,
        "y": 748,
        "r": 60
      },
      {
        "x": 1143,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 344,
        "y": 279,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 137,
        "speed": 1.11,
        "phase": 2.56,
        "radius": 50
      },
      {
        "x": 826,
        "y": 234,
        "pattern": "horizontal",
        "ampX": 176,
        "ampY": 25,
        "speed": 1.28,
        "phase": 3.27,
        "radius": 50
      },
      {
        "x": 446,
        "y": 605,
        "pattern": "circle",
        "ampX": 144,
        "ampY": 122,
        "speed": 1.49,
        "phase": 5.68,
        "radius": 50
      },
      {
        "x": 1048,
        "y": 313,
        "pattern": "figure8",
        "ampX": 146,
        "ampY": 115,
        "speed": 1.27,
        "phase": 0.93,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 397,
        "y": 385,
        "w": 339,
        "h": 120,
        "vx": 168,
        "vy": -2
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 7310,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 53,
    "ocean": 6,
    "sceneIndex": 22,
    "family": "runes",
    "spawn": {
      "x": 215,
      "y": 419
    },
    "oxygenMax": 53,
    "oxygenDrain": 1.13,
    "hullMax": 3,
    "fogLevel": 0.34,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 785,
        "y": 358,
        "hidden": false,
        "shieldedBy": "runes"
      },
      {
        "id": "c2",
        "x": 550,
        "y": 420,
        "hidden": false,
        "shieldedBy": "runes"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 852,
        "y": 590,
        "r": 44
      },
      {
        "x": 680,
        "y": 600,
        "r": 45
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [
      {
        "id": "rn1",
        "order": 1,
        "x": 469,
        "y": 602
      },
      {
        "id": "rn2",
        "order": 2,
        "x": 1236,
        "y": 320
      },
      {
        "id": "rn3",
        "order": 3,
        "x": 991,
        "y": 373
      },
      {
        "id": "rn4",
        "order": 4,
        "x": 569,
        "y": 223
      }
    ],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 478,
        "y": 748,
        "r": 60
      },
      {
        "x": 800,
        "y": 748,
        "r": 60
      },
      {
        "x": 1150,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1142,
        "y": 314,
        "pattern": "horizontal",
        "ampX": 123,
        "ampY": 25,
        "speed": 1.17,
        "phase": 5.16,
        "radius": 50
      },
      {
        "x": 1144,
        "y": 591,
        "pattern": "circle",
        "ampX": 112,
        "ampY": 151,
        "speed": 1.48,
        "phase": 0.75,
        "radius": 50
      },
      {
        "x": 524,
        "y": 364,
        "pattern": "figure8",
        "ampX": 135,
        "ampY": 106,
        "speed": 1.35,
        "phase": 6.06,
        "radius": 50
      },
      {
        "x": 884,
        "y": 491,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 128,
        "speed": 1.45,
        "phase": 0.78,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 468,
        "y": 483,
        "w": 316,
        "h": 126,
        "vx": -160,
        "vy": -7
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 7447,
    "starThresholds": {
      "s3": 23,
      "s2": 11
    }
  },
  {
    "id": 54,
    "ocean": 6,
    "sceneIndex": 23,
    "family": "keylock",
    "spawn": {
      "x": 1385,
      "y": 377
    },
    "oxygenMax": 48,
    "oxygenDrain": 1.13,
    "hullMax": 3,
    "fogLevel": 0.34,
    "turtles": [
      {
        "id": "t1",
        "species": "dolphin",
        "x": 767,
        "y": 447,
        "hidden": false
      }
    ],
    "chests": [
      {
        "id": "c1",
        "x": 1208,
        "y": 577,
        "hidden": false,
        "lockId": "lk1"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 507,
        "y": 596,
        "r": 44
      },
      {
        "x": 366,
        "y": 273,
        "r": 45
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [
      {
        "id": "k1",
        "x": 606,
        "y": 268,
        "lockId": "lk1",
        "hidden": false
      }
    ],
    "locks": [
      {
        "id": "lk1",
        "x": 1061,
        "y": 425
      }
    ],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 880,
        "y": 544,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 483,
        "y": 748,
        "r": 60
      },
      {
        "x": 769,
        "y": 748,
        "r": 60
      },
      {
        "x": 1070,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 848,
        "y": 480,
        "pattern": "circle",
        "ampX": 169,
        "ampY": 127,
        "speed": 1.32,
        "phase": 4.28,
        "radius": 50
      },
      {
        "x": 709,
        "y": 282,
        "pattern": "figure8",
        "ampX": 127,
        "ampY": 104,
        "speed": 1.17,
        "phase": 5.04,
        "radius": 50
      },
      {
        "x": 1158,
        "y": 232,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 111,
        "speed": 1.18,
        "phase": 0.97,
        "radius": 50
      },
      {
        "x": 327,
        "y": 579,
        "pattern": "horizontal",
        "ampX": 139,
        "ampY": 25,
        "speed": 1.12,
        "phase": 4.87,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 570,
        "y": 488,
        "w": 344,
        "h": 122,
        "vx": 158,
        "vy": 1
      },
      {
        "id": "cur_1",
        "x": 989,
        "y": 463,
        "w": 315,
        "h": 128,
        "vx": -162,
        "vy": 9
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 7584,
    "starThresholds": {
      "s3": 21,
      "s2": 10
    }
  },
  {
    "id": 55,
    "ocean": 6,
    "sceneIndex": 24,
    "family": "valves",
    "spawn": {
      "x": 215,
      "y": 415
    },
    "oxygenMax": 47,
    "oxygenDrain": 1.13,
    "hullMax": 3,
    "fogLevel": 0.34,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [
      {
        "id": "v1",
        "x": 919,
        "y": 496,
        "currentIdx": 0
      },
      {
        "id": "v2",
        "x": 817,
        "y": 256,
        "currentIdx": 1
      },
      {
        "id": "v3",
        "x": 697,
        "y": 612,
        "currentIdx": 2
      }
    ],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 468,
        "y": 250,
        "r": 45
      },
      {
        "x": 1136,
        "y": 392,
        "r": 46
      },
      {
        "x": 407,
        "y": 579,
        "r": 47
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 604,
        "y": 496,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 521,
        "y": 748,
        "r": 60
      },
      {
        "x": 821,
        "y": 748,
        "r": 60
      },
      {
        "x": 1148,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1038,
        "y": 408,
        "pattern": "figure8",
        "ampX": 117,
        "ampY": 128,
        "speed": 1.51,
        "phase": 0.93,
        "radius": 50
      },
      {
        "x": 1194,
        "y": 244,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 101,
        "speed": 1.17,
        "phase": 5.55,
        "radius": 50
      },
      {
        "x": 439,
        "y": 593,
        "pattern": "horizontal",
        "ampX": 118,
        "ampY": 25,
        "speed": 1.4,
        "phase": 2.65,
        "radius": 50
      },
      {
        "x": 681,
        "y": 224,
        "pattern": "circle",
        "ampX": 156,
        "ampY": 103,
        "speed": 1.28,
        "phase": 3.55,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 649,
        "y": 438,
        "w": 290,
        "h": 116,
        "vx": -183,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_1",
        "x": 547,
        "y": 198,
        "w": 290,
        "h": 116,
        "vx": -183,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_2",
        "x": 667,
        "y": 554,
        "w": 290,
        "h": 116,
        "vx": 183,
        "vy": 0,
        "thermal": true
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 7721,
    "starThresholds": {
      "s3": 21,
      "s2": 9
    }
  },
  {
    "id": 56,
    "ocean": 6,
    "sceneIndex": 25,
    "family": "mines",
    "spawn": {
      "x": 1385,
      "y": 458
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.13,
    "hullMax": 3,
    "fogLevel": 0.34,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [
      {
        "id": "m1",
        "x": 865,
        "y": 423,
        "radius": 46,
        "phase": 1.41
      },
      {
        "id": "m2",
        "x": 924,
        "y": 209,
        "radius": 46,
        "phase": 3.43
      },
      {
        "id": "m3",
        "x": 681,
        "y": 626,
        "radius": 46,
        "phase": 3
      },
      {
        "id": "m4",
        "x": 991,
        "y": 271,
        "radius": 46,
        "phase": 2.84
      }
    ],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1102,
        "y": 242,
        "r": 47
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 479,
        "y": 748,
        "r": 60
      },
      {
        "x": 826,
        "y": 748,
        "r": 60
      },
      {
        "x": 1097,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1141,
        "y": 260,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 156,
        "speed": 1.16,
        "phase": 4.77,
        "radius": 50
      },
      {
        "x": 697,
        "y": 312,
        "pattern": "horizontal",
        "ampX": 170,
        "ampY": 25,
        "speed": 1.38,
        "phase": 3.97,
        "radius": 50
      },
      {
        "x": 416,
        "y": 311,
        "pattern": "circle",
        "ampX": 135,
        "ampY": 136,
        "speed": 1.49,
        "phase": 4.81,
        "radius": 50
      },
      {
        "x": 776,
        "y": 590,
        "pattern": "figure8",
        "ampX": 166,
        "ampY": 125,
        "speed": 1.44,
        "phase": 1.97,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 599,
        "y": 374,
        "w": 368,
        "h": 127,
        "vx": 160,
        "vy": 10
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 7858,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 57,
    "ocean": 6,
    "sceneIndex": 26,
    "family": "escort",
    "spawn": {
      "x": 215,
      "y": 397
    },
    "oxygenMax": 49,
    "oxygenDrain": 1.13,
    "hullMax": 3,
    "fogLevel": 0.34,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [
      {
        "id": "e1",
        "species": "dolphin",
        "x": 370,
        "y": 312
      },
      {
        "id": "e2",
        "species": "turtle",
        "x": 535,
        "y": 370
      }
    ],
    "sanctuary": {
      "x": 1330,
      "y": 278,
      "r": 78
    },
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 426,
        "y": 602,
        "r": 47
      },
      {
        "x": 678,
        "y": 558,
        "r": 48
      },
      {
        "x": 841,
        "y": 503,
        "r": 49
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 404,
        "y": 317,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 490,
        "y": 748,
        "r": 60
      },
      {
        "x": 789,
        "y": 748,
        "r": 60
      },
      {
        "x": 1065,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 838,
        "y": 243,
        "pattern": "horizontal",
        "ampX": 133,
        "ampY": 25,
        "speed": 1.46,
        "phase": 2.9,
        "radius": 50
      },
      {
        "x": 1265,
        "y": 506,
        "pattern": "circle",
        "ampX": 160,
        "ampY": 149,
        "speed": 1.44,
        "phase": 4.3,
        "radius": 50
      },
      {
        "x": 514,
        "y": 492,
        "pattern": "figure8",
        "ampX": 107,
        "ampY": 124,
        "speed": 1.19,
        "phase": 0.64,
        "radius": 50
      },
      {
        "x": 1144,
        "y": 257,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 153,
        "speed": 1.47,
        "phase": 1.48,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 449,
        "y": 261,
        "w": 375,
        "h": 125,
        "vx": -156,
        "vy": 2
      },
      {
        "id": "cur_1",
        "x": 867,
        "y": 476,
        "w": 280,
        "h": 122,
        "vx": 171,
        "vy": 12
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 7995,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 58,
    "ocean": 6,
    "sceneIndex": 27,
    "family": "scan",
    "spawn": {
      "x": 1385,
      "y": 488
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.13,
    "hullMax": 3,
    "fogLevel": 0.34,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [
      {
        "id": "r1",
        "species": "seahorse",
        "x": 831,
        "y": 475
      },
      {
        "id": "r2",
        "species": "octopus",
        "x": 978,
        "y": 244
      },
      {
        "id": "r3",
        "species": "manta",
        "x": 391,
        "y": 425
      },
      {
        "id": "r4",
        "species": "lanternfish",
        "x": 523,
        "y": 611
      }
    ],
    "rocks": [
      {
        "x": 762,
        "y": 241,
        "r": 48
      },
      {
        "x": 590,
        "y": 412,
        "r": 49
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 475,
        "y": 748,
        "r": 60
      },
      {
        "x": 784,
        "y": 748,
        "r": 60
      },
      {
        "x": 1134,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 972,
        "y": 525,
        "pattern": "circle",
        "ampX": 149,
        "ampY": 110,
        "speed": 1.38,
        "phase": 4.23,
        "radius": 50
      },
      {
        "x": 945,
        "y": 232,
        "pattern": "figure8",
        "ampX": 99,
        "ampY": 110,
        "speed": 1.2,
        "phase": 5.55,
        "radius": 50
      },
      {
        "x": 552,
        "y": 244,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 94,
        "speed": 1.47,
        "phase": 2.02,
        "radius": 50
      },
      {
        "x": 514,
        "y": 515,
        "pattern": "horizontal",
        "ampX": 180,
        "ampY": 25,
        "speed": 1.47,
        "phase": 3.02,
        "radius": 50
      },
      {
        "x": 995,
        "y": 282,
        "pattern": "circle",
        "ampX": 148,
        "ampY": 118,
        "speed": 1.3,
        "phase": 3.31,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 470,
        "y": 215,
        "w": 322,
        "h": 113,
        "vx": 163,
        "vy": 1
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 8132,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 59,
    "ocean": 6,
    "sceneIndex": 28,
    "family": "harvest",
    "spawn": {
      "x": 215,
      "y": 525
    },
    "oxygenMax": 57,
    "oxygenDrain": 1.13,
    "hullMax": 3,
    "fogLevel": 0.34,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 1228,
        "y": 639,
        "hidden": false
      },
      {
        "id": "c2",
        "x": 833,
        "y": 371,
        "hidden": false
      },
      {
        "id": "c3",
        "x": 1019,
        "y": 606,
        "hidden": false
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 1161,
        "y": 306,
        "period": 4.42,
        "openRatio": 0.53,
        "phase": 4.92,
        "hidden": false
      },
      {
        "id": "p2",
        "x": 631,
        "y": 499,
        "period": 4.97,
        "openRatio": 0.53,
        "phase": 3.88,
        "hidden": false
      },
      {
        "id": "p3",
        "x": 526,
        "y": 282,
        "period": 5.43,
        "openRatio": 0.53,
        "phase": 0.96,
        "hidden": false
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1008,
        "y": 407,
        "r": 40
      },
      {
        "x": 845,
        "y": 573,
        "r": 41
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 525,
        "y": 748,
        "r": 60
      },
      {
        "x": 809,
        "y": 748,
        "r": 60
      },
      {
        "x": 1119,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1032,
        "y": 421,
        "pattern": "figure8",
        "ampX": 181,
        "ampY": 92,
        "speed": 1.41,
        "phase": 2.15,
        "radius": 50
      },
      {
        "x": 482,
        "y": 502,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 145,
        "speed": 1.38,
        "phase": 1.05,
        "radius": 50
      },
      {
        "x": 574,
        "y": 224,
        "pattern": "horizontal",
        "ampX": 132,
        "ampY": 25,
        "speed": 1.29,
        "phase": 2.73,
        "radius": 50
      },
      {
        "x": 910,
        "y": 231,
        "pattern": "circle",
        "ampX": 173,
        "ampY": 161,
        "speed": 1.18,
        "phase": 3.77,
        "radius": 50
      },
      {
        "x": 917,
        "y": 628,
        "pattern": "figure8",
        "ampX": 173,
        "ampY": 155,
        "speed": 1.19,
        "phase": 0.63,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 553,
        "y": 436,
        "w": 326,
        "h": 133,
        "vx": -177,
        "vy": -8
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 8269,
    "starThresholds": {
      "s3": 25,
      "s2": 11
    }
  },
  {
    "id": 60,
    "ocean": 6,
    "sceneIndex": 29,
    "family": "boss",
    "spawn": {
      "x": 1385,
      "y": 533
    },
    "oxygenMax": 58,
    "oxygenDrain": 1.13,
    "hullMax": 3,
    "fogLevel": 0.34,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 554,
        "y": 395,
        "hidden": false
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 930,
        "y": 603,
        "r": 40
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 797,
        "y": 534,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 439,
        "y": 748,
        "r": 60
      },
      {
        "x": 847,
        "y": 748,
        "r": 60
      },
      {
        "x": 1154,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 332,
        "y": 550,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 105,
        "speed": 1.49,
        "phase": 5.53,
        "radius": 50
      },
      {
        "x": 1034,
        "y": 340,
        "pattern": "horizontal",
        "ampX": 122,
        "ampY": 25,
        "speed": 1.14,
        "phase": 3.95,
        "radius": 50
      },
      {
        "x": 619,
        "y": 332,
        "pattern": "circle",
        "ampX": 142,
        "ampY": 89,
        "speed": 1.42,
        "phase": 4.68,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 487,
        "y": 478,
        "w": 318,
        "h": 134,
        "vx": 154,
        "vy": -6
      },
      {
        "id": "cur_1",
        "x": 976,
        "y": 276,
        "w": 342,
        "h": 130,
        "vx": -163,
        "vy": -3
      }
    ],
    "boss": {
      "nameKey": "boss_medusa",
      "x": 820,
      "y": 380,
      "coresMax": 4,
      "ampX": 310,
      "ampY": 165,
      "speed": 1.03,
      "radius": 86
    },
    "fishCount": 5,
    "decorSeed": 8406,
    "starThresholds": {
      "s3": 26,
      "s2": 12
    }
  },
  {
    "id": 61,
    "ocean": 7,
    "sceneIndex": 0,
    "family": "runes",
    "spawn": {
      "x": 215,
      "y": 412
    },
    "oxygenMax": 53,
    "oxygenDrain": 1.15,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 1214,
        "y": 561,
        "hidden": false,
        "shieldedBy": "runes"
      },
      {
        "id": "c2",
        "x": 702,
        "y": 618,
        "hidden": false,
        "shieldedBy": "runes"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 444,
        "y": 278,
        "r": 41
      },
      {
        "x": 965,
        "y": 246,
        "r": 42
      },
      {
        "x": 1040,
        "y": 604,
        "r": 43
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [
      {
        "id": "rn1",
        "order": 1,
        "x": 502,
        "y": 460
      },
      {
        "id": "rn2",
        "order": 2,
        "x": 906,
        "y": 436
      },
      {
        "id": "rn3",
        "order": 3,
        "x": 744,
        "y": 310
      },
      {
        "id": "rn4",
        "order": 4,
        "x": 1274,
        "y": 276
      }
    ],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 510,
        "y": 748,
        "r": 60
      },
      {
        "x": 854,
        "y": 748,
        "r": 60
      },
      {
        "x": 1082,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 579,
        "y": 376,
        "pattern": "horizontal",
        "ampX": 131,
        "ampY": 25,
        "speed": 1.43,
        "phase": 2.86,
        "radius": 50
      },
      {
        "x": 1190,
        "y": 272,
        "pattern": "circle",
        "ampX": 104,
        "ampY": 123,
        "speed": 1.21,
        "phase": 2.57,
        "radius": 50
      },
      {
        "x": 1176,
        "y": 592,
        "pattern": "figure8",
        "ampX": 170,
        "ampY": 101,
        "speed": 1.55,
        "phase": 6.05,
        "radius": 50
      },
      {
        "x": 855,
        "y": 492,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 164,
        "speed": 1.18,
        "phase": 0.13,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 565,
        "y": 477,
        "w": 347,
        "h": 115,
        "vx": -168,
        "vy": 0
      },
      {
        "id": "cur_1",
        "x": 825,
        "y": 225,
        "w": 348,
        "h": 140,
        "vx": 176,
        "vy": -3
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 8574,
    "starThresholds": {
      "s3": 23,
      "s2": 11
    }
  },
  {
    "id": 62,
    "ocean": 7,
    "sceneIndex": 1,
    "family": "keylock",
    "spawn": {
      "x": 1385,
      "y": 408
    },
    "oxygenMax": 48,
    "oxygenDrain": 1.15,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "dolphin",
        "x": 993,
        "y": 337,
        "hidden": false
      }
    ],
    "chests": [
      {
        "id": "c1",
        "x": 752,
        "y": 616,
        "hidden": false,
        "lockId": "lk1"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1168,
        "y": 442,
        "r": 42
      },
      {
        "x": 321,
        "y": 375,
        "r": 43
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [
      {
        "id": "k1",
        "x": 478,
        "y": 580,
        "lockId": "lk1",
        "hidden": false
      }
    ],
    "locks": [
      {
        "id": "lk1",
        "x": 675,
        "y": 251
      }
    ],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 442,
        "y": 748,
        "r": 60
      },
      {
        "x": 798,
        "y": 748,
        "r": 60
      },
      {
        "x": 1070,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 874,
        "y": 440,
        "pattern": "circle",
        "ampX": 104,
        "ampY": 158,
        "speed": 1.55,
        "phase": 0.48,
        "radius": 50
      },
      {
        "x": 428,
        "y": 353,
        "pattern": "figure8",
        "ampX": 111,
        "ampY": 92,
        "speed": 1.16,
        "phase": 1.56,
        "radius": 50
      },
      {
        "x": 916,
        "y": 441,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 117,
        "speed": 1.4,
        "phase": 1.78,
        "radius": 50
      },
      {
        "x": 711,
        "y": 289,
        "pattern": "horizontal",
        "ampX": 127,
        "ampY": 25,
        "speed": 1.22,
        "phase": 4.98,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 522,
        "y": 373,
        "w": 345,
        "h": 137,
        "vx": 164,
        "vy": 5
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 8711,
    "starThresholds": {
      "s3": 21,
      "s2": 10
    }
  },
  {
    "id": 63,
    "ocean": 7,
    "sceneIndex": 2,
    "family": "valves",
    "spawn": {
      "x": 215,
      "y": 524
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.15,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [
      {
        "id": "v1",
        "x": 371,
        "y": 306,
        "currentIdx": 0
      },
      {
        "id": "v2",
        "x": 1246,
        "y": 222,
        "currentIdx": 1
      },
      {
        "id": "v3",
        "x": 1147,
        "y": 616,
        "currentIdx": 2
      },
      {
        "id": "v4",
        "x": 696,
        "y": 535,
        "currentIdx": 3
      }
    ],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1037,
        "y": 350,
        "r": 43
      },
      {
        "x": 953,
        "y": 541,
        "r": 44
      },
      {
        "x": 445,
        "y": 497,
        "r": 45
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 676,
        "y": 306,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 539,
        "y": 748,
        "r": 60
      },
      {
        "x": 801,
        "y": 748,
        "r": 60
      },
      {
        "x": 1103,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 367,
        "y": 318,
        "pattern": "figure8",
        "ampX": 182,
        "ampY": 110,
        "speed": 1.53,
        "phase": 3.3,
        "radius": 50
      },
      {
        "x": 1121,
        "y": 308,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 164,
        "speed": 1.42,
        "phase": 5.6,
        "radius": 50
      },
      {
        "x": 891,
        "y": 304,
        "pattern": "horizontal",
        "ampX": 109,
        "ampY": 25,
        "speed": 1.51,
        "phase": 1.92,
        "radius": 50
      },
      {
        "x": 1023,
        "y": 518,
        "pattern": "circle",
        "ampX": 119,
        "ampY": 102,
        "speed": 1.14,
        "phase": 2.01,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 341,
        "y": 248,
        "w": 290,
        "h": 116,
        "vx": 191,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_1",
        "x": 976,
        "y": 164,
        "w": 290,
        "h": 116,
        "vx": -191,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_2",
        "x": 877,
        "y": 558,
        "w": 290,
        "h": 116,
        "vx": -191,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_3",
        "x": 666,
        "y": 477,
        "w": 290,
        "h": 116,
        "vx": 191,
        "vy": 0,
        "thermal": true
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 8848,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 64,
    "ocean": 7,
    "sceneIndex": 3,
    "family": "mines",
    "spawn": {
      "x": 1385,
      "y": 407
    },
    "oxygenMax": 54,
    "oxygenDrain": 1.15,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [
      {
        "id": "m1",
        "x": 363,
        "y": 537,
        "radius": 46,
        "phase": 3.78
      },
      {
        "id": "m2",
        "x": 1087,
        "y": 581,
        "radius": 46,
        "phase": 5.23
      },
      {
        "id": "m3",
        "x": 298,
        "y": 247,
        "radius": 46,
        "phase": 3
      },
      {
        "id": "m4",
        "x": 775,
        "y": 324,
        "radius": 46,
        "phase": 3.62
      },
      {
        "id": "m5",
        "x": 647,
        "y": 520,
        "radius": 46,
        "phase": 5.54
      }
    ],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 810,
        "y": 596,
        "r": 44
      },
      {
        "x": 1147,
        "y": 253,
        "r": 45
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 490,
        "y": 748,
        "r": 60
      },
      {
        "x": 828,
        "y": 748,
        "r": 60
      },
      {
        "x": 1112,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1026,
        "y": 401,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 160,
        "speed": 1.44,
        "phase": 6.19,
        "radius": 50
      },
      {
        "x": 556,
        "y": 532,
        "pattern": "horizontal",
        "ampX": 161,
        "ampY": 25,
        "speed": 1.37,
        "phase": 5.54,
        "radius": 50
      },
      {
        "x": 594,
        "y": 267,
        "pattern": "circle",
        "ampX": 127,
        "ampY": 126,
        "speed": 1.51,
        "phase": 2.96,
        "radius": 50
      },
      {
        "x": 1190,
        "y": 623,
        "pattern": "figure8",
        "ampX": 115,
        "ampY": 92,
        "speed": 1.45,
        "phase": 4.01,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 530,
        "y": 528,
        "w": 324,
        "h": 134,
        "vx": 185,
        "vy": -6
      },
      {
        "id": "cur_1",
        "x": 1008,
        "y": 520,
        "w": 323,
        "h": 140,
        "vx": -170,
        "vy": 8
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 8985,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 65,
    "ocean": 7,
    "sceneIndex": 4,
    "family": "escort",
    "spawn": {
      "x": 215,
      "y": 345
    },
    "oxygenMax": 49,
    "oxygenDrain": 1.15,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [
      {
        "id": "e1",
        "species": "dolphin",
        "x": 370,
        "y": 343
      },
      {
        "id": "e2",
        "species": "turtle",
        "x": 535,
        "y": 379
      }
    ],
    "sanctuary": {
      "x": 1330,
      "y": 475,
      "r": 78
    },
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1033,
        "y": 273,
        "r": 45
      },
      {
        "x": 1066,
        "y": 485,
        "r": 46
      },
      {
        "x": 744,
        "y": 466,
        "r": 47
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 483,
        "y": 748,
        "r": 60
      },
      {
        "x": 773,
        "y": 748,
        "r": 60
      },
      {
        "x": 1144,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 846,
        "y": 222,
        "pattern": "horizontal",
        "ampX": 123,
        "ampY": 25,
        "speed": 1.17,
        "phase": 2.45,
        "radius": 50
      },
      {
        "x": 471,
        "y": 539,
        "pattern": "circle",
        "ampX": 105,
        "ampY": 157,
        "speed": 1.23,
        "phase": 3.48,
        "radius": 50
      },
      {
        "x": 600,
        "y": 333,
        "pattern": "figure8",
        "ampX": 146,
        "ampY": 118,
        "speed": 1.27,
        "phase": 3.05,
        "radius": 50
      },
      {
        "x": 1290,
        "y": 533,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 93,
        "speed": 1.3,
        "phase": 5.5,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 431,
        "y": 316,
        "w": 337,
        "h": 131,
        "vx": -166,
        "vy": -10
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 9122,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 66,
    "ocean": 7,
    "sceneIndex": 5,
    "family": "scan",
    "spawn": {
      "x": 1385,
      "y": 341
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.15,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [
      {
        "id": "r1",
        "species": "seahorse",
        "x": 1136,
        "y": 294
      },
      {
        "id": "r2",
        "species": "octopus",
        "x": 892,
        "y": 375
      },
      {
        "id": "r3",
        "species": "manta",
        "x": 637,
        "y": 284
      },
      {
        "id": "r4",
        "species": "lanternfish",
        "x": 311,
        "y": 396
      }
    ],
    "rocks": [
      {
        "x": 470,
        "y": 472,
        "r": 46
      },
      {
        "x": 992,
        "y": 548,
        "r": 47
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 792,
        "y": 401,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 483,
        "y": 748,
        "r": 60
      },
      {
        "x": 855,
        "y": 748,
        "r": 60
      },
      {
        "x": 1078,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 536,
        "y": 267,
        "pattern": "circle",
        "ampX": 132,
        "ampY": 114,
        "speed": 1.22,
        "phase": 0.57,
        "radius": 50
      },
      {
        "x": 1019,
        "y": 240,
        "pattern": "figure8",
        "ampX": 108,
        "ampY": 129,
        "speed": 1.16,
        "phase": 5.18,
        "radius": 50
      },
      {
        "x": 781,
        "y": 434,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 163,
        "speed": 1.41,
        "phase": 3.37,
        "radius": 50
      },
      {
        "x": 1285,
        "y": 626,
        "pattern": "horizontal",
        "ampX": 142,
        "ampY": 25,
        "speed": 1.48,
        "phase": 1.13,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 482,
        "y": 345,
        "w": 283,
        "h": 139,
        "vx": 170,
        "vy": -2
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 9259,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 67,
    "ocean": 7,
    "sceneIndex": 6,
    "family": "harvest",
    "spawn": {
      "x": 215,
      "y": 430
    },
    "oxygenMax": 57,
    "oxygenDrain": 1.15,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 1276,
        "y": 618,
        "hidden": false
      },
      {
        "id": "c2",
        "x": 513,
        "y": 619,
        "hidden": false
      },
      {
        "id": "c3",
        "x": 1096,
        "y": 448,
        "hidden": false
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 757,
        "y": 372,
        "period": 5.37,
        "openRatio": 0.52,
        "phase": 2.84,
        "hidden": false
      },
      {
        "id": "p2",
        "x": 1359,
        "y": 437,
        "period": 4.79,
        "openRatio": 0.52,
        "phase": 3.89,
        "hidden": false
      },
      {
        "id": "p3",
        "x": 531,
        "y": 403,
        "period": 4.31,
        "openRatio": 0.52,
        "phase": 0.39,
        "hidden": false
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 917,
        "y": 566,
        "r": 47
      },
      {
        "x": 1228,
        "y": 276,
        "r": 49
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 461,
        "y": 748,
        "r": 60
      },
      {
        "x": 824,
        "y": 748,
        "r": 60
      },
      {
        "x": 1099,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1175,
        "y": 262,
        "pattern": "figure8",
        "ampX": 98,
        "ampY": 163,
        "speed": 1.45,
        "phase": 4,
        "radius": 50
      },
      {
        "x": 538,
        "y": 328,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 123,
        "speed": 1.37,
        "phase": 4.89,
        "radius": 50
      },
      {
        "x": 833,
        "y": 254,
        "pattern": "horizontal",
        "ampX": 161,
        "ampY": 25,
        "speed": 1.44,
        "phase": 2.94,
        "radius": 50
      },
      {
        "x": 962,
        "y": 603,
        "pattern": "circle",
        "ampX": 140,
        "ampY": 124,
        "speed": 1.47,
        "phase": 0.83,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 404,
        "y": 310,
        "w": 312,
        "h": 128,
        "vx": -167,
        "vy": 9
      },
      {
        "id": "cur_1",
        "x": 913,
        "y": 250,
        "w": 355,
        "h": 130,
        "vx": 177,
        "vy": 8
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 9396,
    "starThresholds": {
      "s3": 25,
      "s2": 11
    }
  },
  {
    "id": 68,
    "ocean": 7,
    "sceneIndex": 7,
    "family": "rescue",
    "spawn": {
      "x": 1385,
      "y": 523
    },
    "oxygenMax": 55,
    "oxygenDrain": 1.15,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 440,
        "y": 445,
        "hidden": false
      },
      {
        "id": "t2",
        "species": "dolphin",
        "x": 777,
        "y": 235,
        "hidden": false
      },
      {
        "id": "t3",
        "species": "turtle",
        "x": 1239,
        "y": 366,
        "hidden": false
      },
      {
        "id": "t4",
        "species": "dolphin",
        "x": 350,
        "y": 241,
        "hidden": false,
        "gateId": "g1"
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 487,
        "y": 610,
        "r": 48
      },
      {
        "x": 995,
        "y": 347,
        "r": 49
      }
    ],
    "coralGates": [
      {
        "id": "g1",
        "x": 350,
        "y": 241,
        "r": 90
      }
    ],
    "gateValves": [
      {
        "id": "gv1",
        "x": 1094,
        "y": 588,
        "gateId": "g1",
        "timerMax": 16
      },
      {
        "id": "gv2",
        "x": 901,
        "y": 530,
        "gateId": "g1",
        "timerMax": 16
      }
    ],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 509,
        "y": 748,
        "r": 60
      },
      {
        "x": 788,
        "y": 748,
        "r": 60
      },
      {
        "x": 1073,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 510,
        "y": 280,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 109,
        "speed": 1.48,
        "phase": 4.42,
        "radius": 50
      },
      {
        "x": 1115,
        "y": 385,
        "pattern": "horizontal",
        "ampX": 148,
        "ampY": 25,
        "speed": 1.15,
        "phase": 0.03,
        "radius": 50
      },
      {
        "x": 869,
        "y": 312,
        "pattern": "circle",
        "ampX": 97,
        "ampY": 111,
        "speed": 1.38,
        "phase": 1.69,
        "radius": 50
      },
      {
        "x": 888,
        "y": 610,
        "pattern": "figure8",
        "ampX": 153,
        "ampY": 155,
        "speed": 1.45,
        "phase": 4.38,
        "radius": 50
      },
      {
        "x": 469,
        "y": 589,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 126,
        "speed": 1.35,
        "phase": 0.97,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 528,
        "y": 395,
        "w": 339,
        "h": 140,
        "vx": 185,
        "vy": 2
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 9533,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 69,
    "ocean": 7,
    "sceneIndex": 8,
    "family": "sonar",
    "spawn": {
      "x": 215,
      "y": 359
    },
    "oxygenMax": 54,
    "oxygenDrain": 1.15,
    "hullMax": 3,
    "fogLevel": 0.57,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 672,
        "y": 327,
        "hidden": true
      },
      {
        "id": "c2",
        "x": 533,
        "y": 544,
        "hidden": true
      },
      {
        "id": "c3",
        "x": 982,
        "y": 304,
        "hidden": true
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 900,
        "y": 655,
        "period": 5,
        "openRatio": 0.58,
        "phase": 0.9,
        "hidden": true
      },
      {
        "id": "p2",
        "x": 1028,
        "y": 491,
        "period": 5,
        "openRatio": 0.58,
        "phase": 1.9,
        "hidden": true
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 469,
        "y": 242,
        "r": 49
      },
      {
        "x": 1219,
        "y": 406,
        "r": 40
      },
      {
        "x": 771,
        "y": 480,
        "r": 41
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 351,
        "y": 438,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 451,
        "y": 748,
        "r": 60
      },
      {
        "x": 754,
        "y": 748,
        "r": 60
      },
      {
        "x": 1135,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 417,
        "y": 596,
        "pattern": "horizontal",
        "ampX": 136,
        "ampY": 25,
        "speed": 1.44,
        "phase": 1.23,
        "radius": 50
      },
      {
        "x": 946,
        "y": 305,
        "pattern": "circle",
        "ampX": 136,
        "ampY": 163,
        "speed": 1.44,
        "phase": 1.1,
        "radius": 50
      },
      {
        "x": 539,
        "y": 315,
        "pattern": "figure8",
        "ampX": 185,
        "ampY": 155,
        "speed": 1.44,
        "phase": 1.18,
        "radius": 50
      },
      {
        "x": 1293,
        "y": 565,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 102,
        "speed": 1.19,
        "phase": 3.55,
        "radius": 50
      },
      {
        "x": 848,
        "y": 620,
        "pattern": "horizontal",
        "ampX": 179,
        "ampY": 25,
        "speed": 1.16,
        "phase": 4.06,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 396,
        "y": 382,
        "w": 323,
        "h": 119,
        "vx": -163,
        "vy": -10
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 9670,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 70,
    "ocean": 7,
    "sceneIndex": 9,
    "family": "boss",
    "spawn": {
      "x": 1385,
      "y": 507
    },
    "oxygenMax": 58,
    "oxygenDrain": 1.15,
    "hullMax": 3,
    "fogLevel": 0,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 788,
        "y": 365,
        "hidden": false
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 377,
        "y": 549,
        "r": 40
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 494,
        "y": 748,
        "r": 60
      },
      {
        "x": 758,
        "y": 748,
        "r": 60
      },
      {
        "x": 1095,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 573,
        "y": 407,
        "pattern": "circle",
        "ampX": 109,
        "ampY": 152,
        "speed": 1.51,
        "phase": 2.19,
        "radius": 50
      },
      {
        "x": 862,
        "y": 228,
        "pattern": "figure8",
        "ampX": 169,
        "ampY": 157,
        "speed": 1.47,
        "phase": 6.14,
        "radius": 50
      },
      {
        "x": 715,
        "y": 584,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 111,
        "speed": 1.43,
        "phase": 2.59,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 573,
        "y": 441,
        "w": 375,
        "h": 138,
        "vx": 185,
        "vy": -8
      },
      {
        "id": "cur_1",
        "x": 890,
        "y": 359,
        "w": 363,
        "h": 132,
        "vx": -166,
        "vy": 1
      }
    ],
    "boss": {
      "nameKey": "boss_medusa",
      "x": 820,
      "y": 380,
      "coresMax": 4,
      "ampX": 320,
      "ampY": 170,
      "speed": 1.07,
      "radius": 86
    },
    "fishCount": 7,
    "decorSeed": 9807,
    "starThresholds": {
      "s3": 26,
      "s2": 12
    }
  },
  {
    "id": 71,
    "ocean": 8,
    "sceneIndex": 10,
    "family": "valves",
    "spawn": {
      "x": 215,
      "y": 481
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.16,
    "hullMax": 3,
    "fogLevel": 0.38,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [
      {
        "id": "v1",
        "x": 870,
        "y": 618,
        "currentIdx": 0
      },
      {
        "id": "v2",
        "x": 1027,
        "y": 391,
        "currentIdx": 1
      },
      {
        "id": "v3",
        "x": 573,
        "y": 250,
        "currentIdx": 2
      },
      {
        "id": "v4",
        "x": 492,
        "y": 512,
        "currentIdx": 3
      }
    ],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 756,
        "y": 253,
        "r": 41
      },
      {
        "x": 324,
        "y": 260,
        "r": 42
      },
      {
        "x": 1073,
        "y": 577,
        "r": 43
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 555,
        "y": 618,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 439,
        "y": 748,
        "r": 60
      },
      {
        "x": 845,
        "y": 748,
        "r": 60
      },
      {
        "x": 1109,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 993,
        "y": 317,
        "pattern": "figure8",
        "ampX": 162,
        "ampY": 111,
        "speed": 1.3,
        "phase": 0.24,
        "radius": 50
      },
      {
        "x": 662,
        "y": 596,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 149,
        "speed": 1.35,
        "phase": 5.4,
        "radius": 50
      },
      {
        "x": 1126,
        "y": 501,
        "pattern": "horizontal",
        "ampX": 125,
        "ampY": 25,
        "speed": 1.6,
        "phase": 1.2,
        "radius": 50
      },
      {
        "x": 501,
        "y": 332,
        "pattern": "circle",
        "ampX": 102,
        "ampY": 146,
        "speed": 1.24,
        "phase": 1.24,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 600,
        "y": 560,
        "w": 290,
        "h": 116,
        "vx": -199,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_1",
        "x": 757,
        "y": 333,
        "w": 290,
        "h": 116,
        "vx": -199,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_2",
        "x": 543,
        "y": 192,
        "w": 290,
        "h": 116,
        "vx": 199,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_3",
        "x": 462,
        "y": 454,
        "w": 290,
        "h": 116,
        "vx": 199,
        "vy": 0,
        "thermal": true
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 9975,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 72,
    "ocean": 8,
    "sceneIndex": 11,
    "family": "mines",
    "spawn": {
      "x": 1385,
      "y": 424
    },
    "oxygenMax": 54,
    "oxygenDrain": 1.16,
    "hullMax": 3,
    "fogLevel": 0.38,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [
      {
        "id": "m1",
        "x": 1055,
        "y": 530,
        "radius": 46,
        "phase": 4.62
      },
      {
        "id": "m2",
        "x": 613,
        "y": 204,
        "radius": 46,
        "phase": 2.85
      },
      {
        "id": "m3",
        "x": 579,
        "y": 499,
        "radius": 46,
        "phase": 3.26
      },
      {
        "id": "m4",
        "x": 1101,
        "y": 220,
        "radius": 46,
        "phase": 5.49
      },
      {
        "id": "m5",
        "x": 373,
        "y": 210,
        "radius": 46,
        "phase": 3.5
      }
    ],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 791,
        "y": 353,
        "r": 42
      },
      {
        "x": 966,
        "y": 345,
        "r": 43
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 817,
        "y": 411,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 548,
        "y": 748,
        "r": 60
      },
      {
        "x": 786,
        "y": 748,
        "r": 60
      },
      {
        "x": 1103,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 837,
        "y": 472,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 94,
        "speed": 1.57,
        "phase": 1.3,
        "radius": 50
      },
      {
        "x": 575,
        "y": 303,
        "pattern": "horizontal",
        "ampX": 110,
        "ampY": 25,
        "speed": 1.41,
        "phase": 3.38,
        "radius": 50
      },
      {
        "x": 1070,
        "y": 256,
        "pattern": "circle",
        "ampX": 150,
        "ampY": 155,
        "speed": 1.52,
        "phase": 1.92,
        "radius": 50
      },
      {
        "x": 392,
        "y": 516,
        "pattern": "figure8",
        "ampX": 120,
        "ampY": 151,
        "speed": 1.56,
        "phase": 3.26,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 507,
        "y": 355,
        "w": 361,
        "h": 123,
        "vx": 184,
        "vy": -9
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 10112,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 73,
    "ocean": 8,
    "sceneIndex": 12,
    "family": "escort",
    "spawn": {
      "x": 215,
      "y": 345
    },
    "oxygenMax": 49,
    "oxygenDrain": 1.16,
    "hullMax": 3,
    "fogLevel": 0.38,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [
      {
        "id": "e1",
        "species": "dolphin",
        "x": 370,
        "y": 328
      },
      {
        "id": "e2",
        "species": "turtle",
        "x": 535,
        "y": 323
      }
    ],
    "sanctuary": {
      "x": 1330,
      "y": 373,
      "r": 78
    },
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 836,
        "y": 540,
        "r": 43
      },
      {
        "x": 383,
        "y": 589,
        "r": 44
      },
      {
        "x": 956,
        "y": 394,
        "r": 45
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 457,
        "y": 748,
        "r": 60
      },
      {
        "x": 810,
        "y": 748,
        "r": 60
      },
      {
        "x": 1053,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 516,
        "y": 237,
        "pattern": "horizontal",
        "ampX": 129,
        "ampY": 25,
        "speed": 1.38,
        "phase": 6.21,
        "radius": 50
      },
      {
        "x": 1287,
        "y": 547,
        "pattern": "circle",
        "ampX": 144,
        "ampY": 124,
        "speed": 1.48,
        "phase": 0.55,
        "radius": 50
      },
      {
        "x": 778,
        "y": 549,
        "pattern": "figure8",
        "ampX": 145,
        "ampY": 88,
        "speed": 1.44,
        "phase": 4.58,
        "radius": 50
      },
      {
        "x": 449,
        "y": 550,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 132,
        "speed": 1.48,
        "phase": 4.61,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 450,
        "y": 499,
        "w": 348,
        "h": 120,
        "vx": -173,
        "vy": -3
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 10249,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 74,
    "ocean": 8,
    "sceneIndex": 13,
    "family": "scan",
    "spawn": {
      "x": 1385,
      "y": 435
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.16,
    "hullMax": 3,
    "fogLevel": 0.38,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [
      {
        "id": "r1",
        "species": "seahorse",
        "x": 983,
        "y": 360
      },
      {
        "id": "r2",
        "species": "octopus",
        "x": 531,
        "y": 369
      },
      {
        "id": "r3",
        "species": "manta",
        "x": 1230,
        "y": 249
      },
      {
        "id": "r4",
        "species": "lanternfish",
        "x": 716,
        "y": 569
      }
    ],
    "rocks": [
      {
        "x": 341,
        "y": 475,
        "r": 44
      },
      {
        "x": 333,
        "y": 266,
        "r": 45
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 540,
        "y": 748,
        "r": 60
      },
      {
        "x": 769,
        "y": 748,
        "r": 60
      },
      {
        "x": 1081,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 707,
        "y": 584,
        "pattern": "circle",
        "ampX": 171,
        "ampY": 150,
        "speed": 1.54,
        "phase": 1.75,
        "radius": 50
      },
      {
        "x": 1027,
        "y": 246,
        "pattern": "figure8",
        "ampX": 184,
        "ampY": 113,
        "speed": 1.25,
        "phase": 4.27,
        "radius": 50
      },
      {
        "x": 785,
        "y": 249,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 108,
        "speed": 1.44,
        "phase": 1.2,
        "radius": 50
      },
      {
        "x": 512,
        "y": 426,
        "pattern": "horizontal",
        "ampX": 134,
        "ampY": 25,
        "speed": 1.31,
        "phase": 0.58,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 541,
        "y": 406,
        "w": 282,
        "h": 122,
        "vx": 171,
        "vy": 11
      },
      {
        "id": "cur_1",
        "x": 1005,
        "y": 231,
        "w": 316,
        "h": 125,
        "vx": -175,
        "vy": -7
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 10386,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 75,
    "ocean": 8,
    "sceneIndex": 14,
    "family": "harvest",
    "spawn": {
      "x": 215,
      "y": 444
    },
    "oxygenMax": 57,
    "oxygenDrain": 1.16,
    "hullMax": 3,
    "fogLevel": 0.38,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 893,
        "y": 449,
        "hidden": false
      },
      {
        "id": "c2",
        "x": 1151,
        "y": 484,
        "hidden": false
      },
      {
        "id": "c3",
        "x": 428,
        "y": 328,
        "hidden": true
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 676,
        "y": 602,
        "period": 4.24,
        "openRatio": 0.5,
        "phase": 2.97,
        "hidden": false
      },
      {
        "id": "p2",
        "x": 716,
        "y": 308,
        "period": 4.34,
        "openRatio": 0.5,
        "phase": 0.52,
        "hidden": false
      },
      {
        "id": "p3",
        "x": 395,
        "y": 616,
        "period": 4.17,
        "openRatio": 0.5,
        "phase": 3.46,
        "hidden": false
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1032,
        "y": 343,
        "r": 45
      },
      {
        "x": 1265,
        "y": 255,
        "r": 46
      },
      {
        "x": 883,
        "y": 254,
        "r": 47
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 481,
        "y": 311,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 454,
        "y": 748,
        "r": 60
      },
      {
        "x": 760,
        "y": 748,
        "r": 60
      },
      {
        "x": 1135,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 831,
        "y": 378,
        "pattern": "figure8",
        "ampX": 141,
        "ampY": 157,
        "speed": 1.59,
        "phase": 4.34,
        "radius": 50
      },
      {
        "x": 1096,
        "y": 241,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 159,
        "speed": 1.56,
        "phase": 1.15,
        "radius": 50
      },
      {
        "x": 471,
        "y": 277,
        "pattern": "horizontal",
        "ampX": 144,
        "ampY": 25,
        "speed": 1.25,
        "phase": 2.53,
        "radius": 50
      },
      {
        "x": 478,
        "y": 592,
        "pattern": "circle",
        "ampX": 168,
        "ampY": 118,
        "speed": 1.49,
        "phase": 3.57,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 526,
        "y": 255,
        "w": 377,
        "h": 121,
        "vx": -189,
        "vy": -4
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 10523,
    "starThresholds": {
      "s3": 25,
      "s2": 11
    }
  },
  {
    "id": 76,
    "ocean": 8,
    "sceneIndex": 15,
    "family": "rescue",
    "spawn": {
      "x": 1385,
      "y": 431
    },
    "oxygenMax": 55,
    "oxygenDrain": 1.16,
    "hullMax": 3,
    "fogLevel": 0.38,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 841,
        "y": 419,
        "hidden": false
      },
      {
        "id": "t2",
        "species": "dolphin",
        "x": 445,
        "y": 276,
        "hidden": false
      },
      {
        "id": "t3",
        "species": "turtle",
        "x": 495,
        "y": 585,
        "hidden": false
      },
      {
        "id": "t4",
        "species": "dolphin",
        "x": 1012,
        "y": 260,
        "hidden": false,
        "gateId": "g1"
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 913,
        "y": 604,
        "r": 46
      },
      {
        "x": 1249,
        "y": 262,
        "r": 47
      }
    ],
    "coralGates": [
      {
        "id": "g1",
        "x": 1012,
        "y": 260,
        "r": 90
      }
    ],
    "gateValves": [
      {
        "id": "gv1",
        "x": 630,
        "y": 401,
        "gateId": "g1",
        "timerMax": 16
      },
      {
        "id": "gv2",
        "x": 1036,
        "y": 478,
        "gateId": "g1",
        "timerMax": 16
      }
    ],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 478,
        "y": 748,
        "r": 60
      },
      {
        "x": 820,
        "y": 748,
        "r": 60
      },
      {
        "x": 1102,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 898,
        "y": 362,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 146,
        "speed": 1.2,
        "phase": 2.41,
        "radius": 50
      },
      {
        "x": 383,
        "y": 366,
        "pattern": "horizontal",
        "ampX": 180,
        "ampY": 25,
        "speed": 1.18,
        "phase": 0.84,
        "radius": 50
      },
      {
        "x": 958,
        "y": 582,
        "pattern": "circle",
        "ampX": 154,
        "ampY": 113,
        "speed": 1.3,
        "phase": 4.32,
        "radius": 50
      },
      {
        "x": 644,
        "y": 225,
        "pattern": "figure8",
        "ampX": 177,
        "ampY": 85,
        "speed": 1.42,
        "phase": 5.88,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 609,
        "y": 350,
        "w": 282,
        "h": 114,
        "vx": 195,
        "vy": 6
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 10660,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 77,
    "ocean": 8,
    "sceneIndex": 16,
    "family": "sonar",
    "spawn": {
      "x": 215,
      "y": 354
    },
    "oxygenMax": 54,
    "oxygenDrain": 1.16,
    "hullMax": 3,
    "fogLevel": 0.6,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 1099,
        "y": 507,
        "hidden": true
      },
      {
        "id": "c2",
        "x": 1021,
        "y": 217,
        "hidden": true
      },
      {
        "id": "c3",
        "x": 758,
        "y": 469,
        "hidden": true
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 1276,
        "y": 421,
        "period": 5,
        "openRatio": 0.58,
        "phase": 0.9,
        "hidden": true
      },
      {
        "id": "p2",
        "x": 327,
        "y": 562,
        "period": 5,
        "openRatio": 0.58,
        "phase": 1.9,
        "hidden": true
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 584,
        "y": 451,
        "r": 47
      },
      {
        "x": 551,
        "y": 269,
        "r": 48
      },
      {
        "x": 796,
        "y": 291,
        "r": 49
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 503,
        "y": 748,
        "r": 60
      },
      {
        "x": 815,
        "y": 748,
        "r": 60
      },
      {
        "x": 1052,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1061,
        "y": 372,
        "pattern": "horizontal",
        "ampX": 185,
        "ampY": 25,
        "speed": 1.51,
        "phase": 1.18,
        "radius": 50
      },
      {
        "x": 734,
        "y": 587,
        "pattern": "circle",
        "ampX": 180,
        "ampY": 111,
        "speed": 1.37,
        "phase": 2.04,
        "radius": 50
      },
      {
        "x": 1265,
        "y": 620,
        "pattern": "figure8",
        "ampX": 183,
        "ampY": 128,
        "speed": 1.54,
        "phase": 3.68,
        "radius": 50
      },
      {
        "x": 803,
        "y": 365,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 147,
        "speed": 1.54,
        "phase": 3.73,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 489,
        "y": 496,
        "w": 347,
        "h": 138,
        "vx": -190,
        "vy": 1
      },
      {
        "id": "cur_1",
        "x": 810,
        "y": 488,
        "w": 338,
        "h": 131,
        "vx": 176,
        "vy": 5
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 10797,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 78,
    "ocean": 8,
    "sceneIndex": 17,
    "family": "runes",
    "spawn": {
      "x": 1385,
      "y": 386
    },
    "oxygenMax": 53,
    "oxygenDrain": 1.16,
    "hullMax": 3,
    "fogLevel": 0.38,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 346,
        "y": 305,
        "hidden": false,
        "shieldedBy": "runes"
      },
      {
        "id": "c2",
        "x": 1243,
        "y": 558,
        "hidden": false,
        "shieldedBy": "runes"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 568,
        "y": 574,
        "r": 48
      },
      {
        "x": 800,
        "y": 282,
        "r": 49
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [
      {
        "id": "rn1",
        "order": 1,
        "x": 1081,
        "y": 280
      },
      {
        "id": "rn2",
        "order": 2,
        "x": 627,
        "y": 295
      },
      {
        "id": "rn3",
        "order": 3,
        "x": 728,
        "y": 470
      },
      {
        "id": "rn4",
        "order": 4,
        "x": 930,
        "y": 501
      }
    ],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 806,
        "y": 337,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 517,
        "y": 748,
        "r": 60
      },
      {
        "x": 848,
        "y": 748,
        "r": 60
      },
      {
        "x": 1129,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 481,
        "y": 319,
        "pattern": "circle",
        "ampX": 173,
        "ampY": 147,
        "speed": 1.37,
        "phase": 2.22,
        "radius": 50
      },
      {
        "x": 388,
        "y": 530,
        "pattern": "figure8",
        "ampX": 166,
        "ampY": 103,
        "speed": 1.53,
        "phase": 2.36,
        "radius": 50
      },
      {
        "x": 1152,
        "y": 486,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 164,
        "speed": 1.58,
        "phase": 0.13,
        "radius": 50
      },
      {
        "x": 744,
        "y": 589,
        "pattern": "horizontal",
        "ampX": 110,
        "ampY": 25,
        "speed": 1.39,
        "phase": 2.82,
        "radius": 50
      },
      {
        "x": 898,
        "y": 266,
        "pattern": "circle",
        "ampX": 96,
        "ampY": 96,
        "speed": 1.22,
        "phase": 0.03,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 496,
        "y": 281,
        "w": 288,
        "h": 140,
        "vx": 177,
        "vy": -8
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 10934,
    "starThresholds": {
      "s3": 23,
      "s2": 11
    }
  },
  {
    "id": 79,
    "ocean": 8,
    "sceneIndex": 18,
    "family": "keylock",
    "spawn": {
      "x": 215,
      "y": 455
    },
    "oxygenMax": 48,
    "oxygenDrain": 1.16,
    "hullMax": 3,
    "fogLevel": 0.38,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 1235,
        "y": 360,
        "hidden": false
      }
    ],
    "chests": [
      {
        "id": "c1",
        "x": 399,
        "y": 602,
        "hidden": false,
        "lockId": "lk1"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 617,
        "y": 519,
        "r": 49
      },
      {
        "x": 1019,
        "y": 348,
        "r": 40
      },
      {
        "x": 937,
        "y": 497,
        "r": 41
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [
      {
        "id": "k1",
        "x": 505,
        "y": 360,
        "lockId": "lk1",
        "hidden": true
      }
    ],
    "locks": [
      {
        "id": "lk1",
        "x": 724,
        "y": 252
      }
    ],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 502,
        "y": 748,
        "r": 60
      },
      {
        "x": 817,
        "y": 748,
        "r": 60
      },
      {
        "x": 1140,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 818,
        "y": 350,
        "pattern": "figure8",
        "ampX": 118,
        "ampY": 158,
        "speed": 1.18,
        "phase": 2.97,
        "radius": 50
      },
      {
        "x": 1237,
        "y": 407,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 115,
        "speed": 1.41,
        "phase": 4.55,
        "radius": 50
      },
      {
        "x": 914,
        "y": 564,
        "pattern": "horizontal",
        "ampX": 176,
        "ampY": 25,
        "speed": 1.52,
        "phase": 5.19,
        "radius": 50
      },
      {
        "x": 586,
        "y": 260,
        "pattern": "circle",
        "ampX": 106,
        "ampY": 157,
        "speed": 1.24,
        "phase": 1.45,
        "radius": 50
      },
      {
        "x": 640,
        "y": 598,
        "pattern": "figure8",
        "ampX": 103,
        "ampY": 149,
        "speed": 1.4,
        "phase": 2.68,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 451,
        "y": 430,
        "w": 337,
        "h": 137,
        "vx": -182,
        "vy": -11
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 11071,
    "starThresholds": {
      "s3": 21,
      "s2": 10
    }
  },
  {
    "id": 80,
    "ocean": 8,
    "sceneIndex": 19,
    "family": "boss",
    "spawn": {
      "x": 1385,
      "y": 416
    },
    "oxygenMax": 58,
    "oxygenDrain": 1.16,
    "hullMax": 3,
    "fogLevel": 0.38,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 947,
        "y": 321,
        "hidden": false
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 420,
        "y": 519,
        "r": 40
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 538,
        "y": 748,
        "r": 60
      },
      {
        "x": 848,
        "y": 748,
        "r": 60
      },
      {
        "x": 1111,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 945,
        "y": 391,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 122,
        "speed": 1.2,
        "phase": 4.35,
        "radius": 50
      },
      {
        "x": 398,
        "y": 309,
        "pattern": "horizontal",
        "ampX": 176,
        "ampY": 25,
        "speed": 1.33,
        "phase": 0.24,
        "radius": 50
      },
      {
        "x": 1031,
        "y": 629,
        "pattern": "circle",
        "ampX": 112,
        "ampY": 162,
        "speed": 1.33,
        "phase": 3.72,
        "radius": 50
      },
      {
        "x": 580,
        "y": 583,
        "pattern": "figure8",
        "ampX": 183,
        "ampY": 133,
        "speed": 1.3,
        "phase": 1.34,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 424,
        "y": 492,
        "w": 331,
        "h": 115,
        "vx": 178,
        "vy": 0
      },
      {
        "id": "cur_1",
        "x": 984,
        "y": 491,
        "w": 341,
        "h": 132,
        "vx": -186,
        "vy": -1
      }
    ],
    "boss": {
      "nameKey": "boss_medusa",
      "x": 820,
      "y": 380,
      "coresMax": 4,
      "ampX": 330,
      "ampY": 175,
      "speed": 1.12,
      "radius": 86
    },
    "fishCount": 5,
    "decorSeed": 11208,
    "starThresholds": {
      "s3": 26,
      "s2": 12
    }
  },
  {
    "id": 81,
    "ocean": 9,
    "sceneIndex": 20,
    "family": "escort",
    "spawn": {
      "x": 215,
      "y": 348
    },
    "oxygenMax": 49,
    "oxygenDrain": 1.18,
    "hullMax": 3,
    "fogLevel": 0.4,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [
      {
        "id": "e1",
        "species": "dolphin",
        "x": 370,
        "y": 296
      },
      {
        "id": "e2",
        "species": "turtle",
        "x": 535,
        "y": 466
      }
    ],
    "sanctuary": {
      "x": 1330,
      "y": 351,
      "r": 78
    },
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 800,
        "y": 466,
        "r": 41
      },
      {
        "x": 367,
        "y": 510,
        "r": 42
      },
      {
        "x": 1166,
        "y": 485,
        "r": 43
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 560,
        "y": 430,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 544,
        "y": 748,
        "r": 60
      },
      {
        "x": 820,
        "y": 748,
        "r": 60
      },
      {
        "x": 1066,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 767,
        "y": 595,
        "pattern": "horizontal",
        "ampX": 139,
        "ampY": 25,
        "speed": 1.52,
        "phase": 0.81,
        "radius": 50
      },
      {
        "x": 653,
        "y": 349,
        "pattern": "circle",
        "ampX": 168,
        "ampY": 141,
        "speed": 1.38,
        "phase": 4.28,
        "radius": 50
      },
      {
        "x": 1075,
        "y": 541,
        "pattern": "figure8",
        "ampX": 97,
        "ampY": 104,
        "speed": 1.44,
        "phase": 6.18,
        "radius": 50
      },
      {
        "x": 447,
        "y": 518,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 140,
        "speed": 1.61,
        "phase": 4.54,
        "radius": 50
      },
      {
        "x": 1129,
        "y": 310,
        "pattern": "horizontal",
        "ampX": 134,
        "ampY": 25,
        "speed": 1.36,
        "phase": 3.59,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 605,
        "y": 374,
        "w": 299,
        "h": 140,
        "vx": -201,
        "vy": -2
      },
      {
        "id": "cur_1",
        "x": 983,
        "y": 463,
        "w": 308,
        "h": 128,
        "vx": 198,
        "vy": -12
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 11376,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 82,
    "ocean": 9,
    "sceneIndex": 21,
    "family": "scan",
    "spawn": {
      "x": 1385,
      "y": 370
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.18,
    "hullMax": 3,
    "fogLevel": 0.4,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [
      {
        "id": "r1",
        "species": "seahorse",
        "x": 783,
        "y": 602
      },
      {
        "id": "r2",
        "species": "octopus",
        "x": 546,
        "y": 455
      },
      {
        "id": "r3",
        "species": "manta",
        "x": 1305,
        "y": 580
      },
      {
        "id": "r4",
        "species": "lanternfish",
        "x": 1018,
        "y": 571
      }
    ],
    "rocks": [
      {
        "x": 786,
        "y": 284,
        "r": 42
      },
      {
        "x": 574,
        "y": 267,
        "r": 43
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 531,
        "y": 748,
        "r": 60
      },
      {
        "x": 800,
        "y": 748,
        "r": 60
      },
      {
        "x": 1094,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 524,
        "y": 271,
        "pattern": "circle",
        "ampX": 151,
        "ampY": 134,
        "speed": 1.36,
        "phase": 1.63,
        "radius": 50
      },
      {
        "x": 1083,
        "y": 250,
        "pattern": "figure8",
        "ampX": 121,
        "ampY": 151,
        "speed": 1.32,
        "phase": 1.12,
        "radius": 50
      },
      {
        "x": 805,
        "y": 569,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 128,
        "speed": 1.64,
        "phase": 3.96,
        "radius": 50
      },
      {
        "x": 809,
        "y": 306,
        "pattern": "horizontal",
        "ampX": 181,
        "ampY": 25,
        "speed": 1.57,
        "phase": 1.66,
        "radius": 50
      },
      {
        "x": 326,
        "y": 407,
        "pattern": "circle",
        "ampX": 118,
        "ampY": 153,
        "speed": 1.46,
        "phase": 5.18,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 472,
        "y": 432,
        "w": 344,
        "h": 133,
        "vx": 190,
        "vy": 7
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 11513,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 83,
    "ocean": 9,
    "sceneIndex": 22,
    "family": "harvest",
    "spawn": {
      "x": 215,
      "y": 448
    },
    "oxygenMax": 57,
    "oxygenDrain": 1.18,
    "hullMax": 3,
    "fogLevel": 0.4,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 855,
        "y": 251,
        "hidden": false
      },
      {
        "id": "c2",
        "x": 543,
        "y": 602,
        "hidden": false
      },
      {
        "id": "c3",
        "x": 1060,
        "y": 595,
        "hidden": true
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 667,
        "y": 326,
        "period": 4.03,
        "openRatio": 0.48,
        "phase": 1.36,
        "hidden": false
      },
      {
        "id": "p2",
        "x": 1249,
        "y": 506,
        "period": 4.01,
        "openRatio": 0.48,
        "phase": 1.66,
        "hidden": false
      },
      {
        "id": "p3",
        "x": 1166,
        "y": 311,
        "period": 3.91,
        "openRatio": 0.48,
        "phase": 4.61,
        "hidden": false
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 431,
        "y": 274,
        "r": 43
      },
      {
        "x": 1020,
        "y": 418,
        "r": 44
      },
      {
        "x": 765,
        "y": 505,
        "r": 45
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 548,
        "y": 748,
        "r": 60
      },
      {
        "x": 790,
        "y": 748,
        "r": 60
      },
      {
        "x": 1073,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1273,
        "y": 443,
        "pattern": "figure8",
        "ampX": 127,
        "ampY": 128,
        "speed": 1.6,
        "phase": 4.03,
        "radius": 50
      },
      {
        "x": 584,
        "y": 253,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 150,
        "speed": 1.23,
        "phase": 3.42,
        "radius": 50
      },
      {
        "x": 488,
        "y": 544,
        "pattern": "horizontal",
        "ampX": 107,
        "ampY": 25,
        "speed": 1.27,
        "phase": 0.87,
        "radius": 50
      },
      {
        "x": 813,
        "y": 271,
        "pattern": "circle",
        "ampX": 144,
        "ampY": 142,
        "speed": 1.53,
        "phase": 2.01,
        "radius": 50
      },
      {
        "x": 730,
        "y": 481,
        "pattern": "figure8",
        "ampX": 116,
        "ampY": 151,
        "speed": 1.41,
        "phase": 0.07,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 476,
        "y": 408,
        "w": 359,
        "h": 127,
        "vx": -186,
        "vy": 3
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 11650,
    "starThresholds": {
      "s3": 25,
      "s2": 11
    }
  },
  {
    "id": 84,
    "ocean": 9,
    "sceneIndex": 23,
    "family": "rescue",
    "spawn": {
      "x": 1385,
      "y": 493
    },
    "oxygenMax": 55,
    "oxygenDrain": 1.18,
    "hullMax": 3,
    "fogLevel": 0.4,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 793,
        "y": 508,
        "hidden": false
      },
      {
        "id": "t2",
        "species": "dolphin",
        "x": 546,
        "y": 411,
        "hidden": false
      },
      {
        "id": "t3",
        "species": "turtle",
        "x": 895,
        "y": 270,
        "hidden": false
      },
      {
        "id": "t4",
        "species": "dolphin",
        "x": 1113,
        "y": 298,
        "hidden": false,
        "gateId": "g1"
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1159,
        "y": 593,
        "r": 44
      },
      {
        "x": 345,
        "y": 497,
        "r": 45
      }
    ],
    "coralGates": [
      {
        "id": "g1",
        "x": 1113,
        "y": 298,
        "r": 90
      }
    ],
    "gateValves": [
      {
        "id": "gv1",
        "x": 475,
        "y": 622,
        "gateId": "g1",
        "timerMax": 16
      },
      {
        "id": "gv2",
        "x": 997,
        "y": 498,
        "gateId": "g1",
        "timerMax": 16
      }
    ],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 809,
        "y": 580,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 523,
        "y": 748,
        "r": 60
      },
      {
        "x": 822,
        "y": 748,
        "r": 60
      },
      {
        "x": 1076,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1124,
        "y": 586,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 108,
        "speed": 1.52,
        "phase": 0.47,
        "radius": 50
      },
      {
        "x": 948,
        "y": 401,
        "pattern": "horizontal",
        "ampX": 182,
        "ampY": 25,
        "speed": 1.38,
        "phase": 4.88,
        "radius": 50
      },
      {
        "x": 534,
        "y": 626,
        "pattern": "circle",
        "ampX": 173,
        "ampY": 157,
        "speed": 1.3,
        "phase": 4.76,
        "radius": 50
      },
      {
        "x": 397,
        "y": 263,
        "pattern": "figure8",
        "ampX": 137,
        "ampY": 120,
        "speed": 1.45,
        "phase": 1.17,
        "radius": 50
      },
      {
        "x": 768,
        "y": 605,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 101,
        "speed": 1.25,
        "phase": 5.62,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 499,
        "y": 524,
        "w": 340,
        "h": 137,
        "vx": 204,
        "vy": 4
      },
      {
        "id": "cur_1",
        "x": 822,
        "y": 348,
        "w": 332,
        "h": 139,
        "vx": -184,
        "vy": 6
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 11787,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 85,
    "ocean": 9,
    "sceneIndex": 24,
    "family": "sonar",
    "spawn": {
      "x": 215,
      "y": 442
    },
    "oxygenMax": 54,
    "oxygenDrain": 1.18,
    "hullMax": 3,
    "fogLevel": 0.62,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 1015,
        "y": 647,
        "hidden": true
      },
      {
        "id": "c2",
        "x": 1327,
        "y": 369,
        "hidden": true
      },
      {
        "id": "c3",
        "x": 1121,
        "y": 449,
        "hidden": true
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 477,
        "y": 516,
        "period": 5,
        "openRatio": 0.58,
        "phase": 0.9,
        "hidden": true
      },
      {
        "id": "p2",
        "x": 775,
        "y": 657,
        "period": 5,
        "openRatio": 0.58,
        "phase": 1.9,
        "hidden": true
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 490,
        "y": 249,
        "r": 45
      },
      {
        "x": 796,
        "y": 284,
        "r": 46
      },
      {
        "x": 726,
        "y": 475,
        "r": 47
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 495,
        "y": 748,
        "r": 60
      },
      {
        "x": 751,
        "y": 748,
        "r": 60
      },
      {
        "x": 1091,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 788,
        "y": 364,
        "pattern": "horizontal",
        "ampX": 154,
        "ampY": 25,
        "speed": 1.46,
        "phase": 1.57,
        "radius": 50
      },
      {
        "x": 976,
        "y": 536,
        "pattern": "circle",
        "ampX": 107,
        "ampY": 147,
        "speed": 1.47,
        "phase": 1.82,
        "radius": 50
      },
      {
        "x": 1242,
        "y": 321,
        "pattern": "figure8",
        "ampX": 163,
        "ampY": 136,
        "speed": 1.59,
        "phase": 0.67,
        "radius": 50
      },
      {
        "x": 1248,
        "y": 560,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 142,
        "speed": 1.29,
        "phase": 4.79,
        "radius": 50
      },
      {
        "x": 547,
        "y": 608,
        "pattern": "horizontal",
        "ampX": 123,
        "ampY": 25,
        "speed": 1.61,
        "phase": 2.13,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 563,
        "y": 509,
        "w": 319,
        "h": 127,
        "vx": -178,
        "vy": 8
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 11924,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 86,
    "ocean": 9,
    "sceneIndex": 25,
    "family": "runes",
    "spawn": {
      "x": 1385,
      "y": 419
    },
    "oxygenMax": 53,
    "oxygenDrain": 1.18,
    "hullMax": 3,
    "fogLevel": 0.4,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 1096,
        "y": 508,
        "hidden": false,
        "shieldedBy": "runes"
      },
      {
        "id": "c2",
        "x": 1249,
        "y": 615,
        "hidden": false,
        "shieldedBy": "runes"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 474,
        "y": 616,
        "r": 46
      },
      {
        "x": 351,
        "y": 247,
        "r": 47
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [
      {
        "id": "rn1",
        "order": 1,
        "x": 846,
        "y": 267
      },
      {
        "id": "rn2",
        "order": 2,
        "x": 1112,
        "y": 236
      },
      {
        "id": "rn3",
        "order": 3,
        "x": 819,
        "y": 552
      },
      {
        "id": "rn4",
        "order": 4,
        "x": 514,
        "y": 344
      }
    ],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 515,
        "y": 748,
        "r": 60
      },
      {
        "x": 819,
        "y": 748,
        "r": 60
      },
      {
        "x": 1069,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 778,
        "y": 445,
        "pattern": "circle",
        "ampX": 182,
        "ampY": 160,
        "speed": 1.61,
        "phase": 5.45,
        "radius": 50
      },
      {
        "x": 1050,
        "y": 555,
        "pattern": "figure8",
        "ampX": 184,
        "ampY": 130,
        "speed": 1.56,
        "phase": 0.07,
        "radius": 50
      },
      {
        "x": 543,
        "y": 304,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 135,
        "speed": 1.52,
        "phase": 3.79,
        "radius": 50
      },
      {
        "x": 1135,
        "y": 245,
        "pattern": "horizontal",
        "ampX": 158,
        "ampY": 25,
        "speed": 1.39,
        "phase": 1.67,
        "radius": 50
      },
      {
        "x": 853,
        "y": 230,
        "pattern": "circle",
        "ampX": 155,
        "ampY": 128,
        "speed": 1.34,
        "phase": 5.66,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 468,
        "y": 456,
        "w": 350,
        "h": 135,
        "vx": 184,
        "vy": 9
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 12061,
    "starThresholds": {
      "s3": 23,
      "s2": 11
    }
  },
  {
    "id": 87,
    "ocean": 9,
    "sceneIndex": 26,
    "family": "keylock",
    "spawn": {
      "x": 215,
      "y": 447
    },
    "oxygenMax": 48,
    "oxygenDrain": 1.18,
    "hullMax": 3,
    "fogLevel": 0.4,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 387,
        "y": 329,
        "hidden": false
      }
    ],
    "chests": [
      {
        "id": "c1",
        "x": 1206,
        "y": 336,
        "hidden": false,
        "lockId": "lk1"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 946,
        "y": 398,
        "r": 47
      },
      {
        "x": 631,
        "y": 589,
        "r": 48
      },
      {
        "x": 562,
        "y": 244,
        "r": 49
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [
      {
        "id": "k1",
        "x": 712,
        "y": 346,
        "lockId": "lk1",
        "hidden": true
      }
    ],
    "locks": [
      {
        "id": "lk1",
        "x": 868,
        "y": 575
      }
    ],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 481,
        "y": 392,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 472,
        "y": 748,
        "r": 60
      },
      {
        "x": 745,
        "y": 748,
        "r": 60
      },
      {
        "x": 1076,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 935,
        "y": 436,
        "pattern": "figure8",
        "ampX": 168,
        "ampY": 105,
        "speed": 1.51,
        "phase": 1.17,
        "radius": 50
      },
      {
        "x": 657,
        "y": 355,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 89,
        "speed": 1.32,
        "phase": 4.42,
        "radius": 50
      },
      {
        "x": 1141,
        "y": 613,
        "pattern": "horizontal",
        "ampX": 102,
        "ampY": 25,
        "speed": 1.34,
        "phase": 1.24,
        "radius": 50
      },
      {
        "x": 1281,
        "y": 295,
        "pattern": "circle",
        "ampX": 180,
        "ampY": 153,
        "speed": 1.37,
        "phase": 3,
        "radius": 50
      },
      {
        "x": 425,
        "y": 241,
        "pattern": "figure8",
        "ampX": 113,
        "ampY": 158,
        "speed": 1.33,
        "phase": 1.82,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 526,
        "y": 336,
        "w": 323,
        "h": 130,
        "vx": -191,
        "vy": 6
      },
      {
        "id": "cur_1",
        "x": 981,
        "y": 414,
        "w": 281,
        "h": 121,
        "vx": 201,
        "vy": -9
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 12198,
    "starThresholds": {
      "s3": 21,
      "s2": 10
    }
  },
  {
    "id": 88,
    "ocean": 9,
    "sceneIndex": 27,
    "family": "valves",
    "spawn": {
      "x": 1385,
      "y": 535
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.18,
    "hullMax": 3,
    "fogLevel": 0.4,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [
      {
        "id": "v1",
        "x": 632,
        "y": 490,
        "currentIdx": 0
      },
      {
        "id": "v2",
        "x": 366,
        "y": 437,
        "currentIdx": 1
      },
      {
        "id": "v3",
        "x": 342,
        "y": 216,
        "currentIdx": 2
      },
      {
        "id": "v4",
        "x": 1319,
        "y": 218,
        "currentIdx": 3
      }
    ],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1112,
        "y": 563,
        "r": 48
      },
      {
        "x": 1025,
        "y": 317,
        "r": 49
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 937,
        "y": 490,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 495,
        "y": 748,
        "r": 60
      },
      {
        "x": 750,
        "y": 748,
        "r": 60
      },
      {
        "x": 1058,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 672,
        "y": 497,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 150,
        "speed": 1.63,
        "phase": 5.33,
        "radius": 50
      },
      {
        "x": 858,
        "y": 567,
        "pattern": "horizontal",
        "ampX": 168,
        "ampY": 25,
        "speed": 1.42,
        "phase": 4.83,
        "radius": 50
      },
      {
        "x": 1218,
        "y": 244,
        "pattern": "circle",
        "ampX": 166,
        "ampY": 160,
        "speed": 1.35,
        "phase": 5.45,
        "radius": 50
      },
      {
        "x": 415,
        "y": 365,
        "pattern": "figure8",
        "ampX": 100,
        "ampY": 137,
        "speed": 1.59,
        "phase": 2.89,
        "radius": 50
      },
      {
        "x": 882,
        "y": 595,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 88,
        "speed": 1.35,
        "phase": 2.11,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 602,
        "y": 432,
        "w": 290,
        "h": 116,
        "vx": 207,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_1",
        "x": 336,
        "y": 379,
        "w": 290,
        "h": 116,
        "vx": 207,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_2",
        "x": 312,
        "y": 158,
        "w": 290,
        "h": 116,
        "vx": 207,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_3",
        "x": 1049,
        "y": 160,
        "w": 290,
        "h": 116,
        "vx": -207,
        "vy": 0,
        "thermal": true
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 12335,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 89,
    "ocean": 9,
    "sceneIndex": 28,
    "family": "mines",
    "spawn": {
      "x": 215,
      "y": 504
    },
    "oxygenMax": 54,
    "oxygenDrain": 1.18,
    "hullMax": 3,
    "fogLevel": 0.4,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [
      {
        "id": "m1",
        "x": 1289,
        "y": 421,
        "radius": 46,
        "phase": 0.39
      },
      {
        "id": "m2",
        "x": 929,
        "y": 549,
        "radius": 46,
        "phase": 5.4
      },
      {
        "id": "m3",
        "x": 353,
        "y": 247,
        "radius": 46,
        "phase": 5.91
      },
      {
        "id": "m4",
        "x": 698,
        "y": 634,
        "radius": 46,
        "phase": 1.52
      },
      {
        "id": "m5",
        "x": 649,
        "y": 570,
        "radius": 46,
        "phase": 0.78
      }
    ],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 859,
        "y": 352,
        "r": 49
      },
      {
        "x": 542,
        "y": 369,
        "r": 40
      },
      {
        "x": 1049,
        "y": 416,
        "r": 41
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 494,
        "y": 748,
        "r": 60
      },
      {
        "x": 853,
        "y": 748,
        "r": 60
      },
      {
        "x": 1120,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 609,
        "y": 422,
        "pattern": "horizontal",
        "ampX": 103,
        "ampY": 25,
        "speed": 1.42,
        "phase": 0.86,
        "radius": 50
      },
      {
        "x": 459,
        "y": 248,
        "pattern": "circle",
        "ampX": 182,
        "ampY": 96,
        "speed": 1.38,
        "phase": 3.45,
        "radius": 50
      },
      {
        "x": 1049,
        "y": 248,
        "pattern": "figure8",
        "ampX": 165,
        "ampY": 132,
        "speed": 1.59,
        "phase": 1.39,
        "radius": 50
      },
      {
        "x": 863,
        "y": 450,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 123,
        "speed": 1.54,
        "phase": 4.83,
        "radius": 50
      },
      {
        "x": 1192,
        "y": 492,
        "pattern": "horizontal",
        "ampX": 117,
        "ampY": 25,
        "speed": 1.39,
        "phase": 4.14,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 400,
        "y": 354,
        "w": 360,
        "h": 126,
        "vx": -198,
        "vy": -10
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 12472,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 90,
    "ocean": 9,
    "sceneIndex": 29,
    "family": "boss",
    "spawn": {
      "x": 1385,
      "y": 466
    },
    "oxygenMax": 58,
    "oxygenDrain": 1.18,
    "hullMax": 3,
    "fogLevel": 0.4,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 486,
        "y": 506,
        "hidden": false
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 844,
        "y": 388,
        "r": 40
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 800,
        "y": 285,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 519,
        "y": 748,
        "r": 60
      },
      {
        "x": 850,
        "y": 748,
        "r": 60
      },
      {
        "x": 1058,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 400,
        "y": 410,
        "pattern": "circle",
        "ampX": 161,
        "ampY": 115,
        "speed": 1.57,
        "phase": 5.98,
        "radius": 50
      },
      {
        "x": 727,
        "y": 489,
        "pattern": "figure8",
        "ampX": 125,
        "ampY": 106,
        "speed": 1.45,
        "phase": 0.46,
        "radius": 50
      },
      {
        "x": 1077,
        "y": 505,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 160,
        "speed": 1.34,
        "phase": 0.98,
        "radius": 50
      },
      {
        "x": 889,
        "y": 229,
        "pattern": "horizontal",
        "ampX": 149,
        "ampY": 25,
        "speed": 1.32,
        "phase": 2.84,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 490,
        "y": 229,
        "w": 312,
        "h": 120,
        "vx": 185,
        "vy": -3
      },
      {
        "id": "cur_1",
        "x": 806,
        "y": 238,
        "w": 281,
        "h": 115,
        "vx": -201,
        "vy": 9
      }
    ],
    "boss": {
      "nameKey": "boss_medusa",
      "x": 820,
      "y": 380,
      "coresMax": 4,
      "ampX": 340,
      "ampY": 180,
      "speed": 1.17,
      "radius": 86
    },
    "fishCount": 7,
    "decorSeed": 12609,
    "starThresholds": {
      "s3": 26,
      "s2": 12
    }
  },
  {
    "id": 91,
    "ocean": 10,
    "sceneIndex": 0,
    "family": "harvest",
    "spawn": {
      "x": 215,
      "y": 372
    },
    "oxygenMax": 57,
    "oxygenDrain": 1.2,
    "hullMax": 3,
    "fogLevel": 0.42,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 377,
        "y": 502,
        "hidden": false
      },
      {
        "id": "c2",
        "x": 1064,
        "y": 437,
        "hidden": false
      },
      {
        "id": "c3",
        "x": 1316,
        "y": 366,
        "hidden": true
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 1119,
        "y": 628,
        "period": 4.25,
        "openRatio": 0.47,
        "phase": 3.54,
        "hidden": false
      },
      {
        "id": "p2",
        "x": 595,
        "y": 640,
        "period": 4.47,
        "openRatio": 0.47,
        "phase": 0.46,
        "hidden": false
      },
      {
        "id": "p3",
        "x": 890,
        "y": 326,
        "period": 4.22,
        "openRatio": 0.47,
        "phase": 2.13,
        "hidden": false
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 777,
        "y": 609,
        "r": 41
      },
      {
        "x": 594,
        "y": 442,
        "r": 42
      },
      {
        "x": 408,
        "y": 252,
        "r": 43
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 540,
        "y": 748,
        "r": 60
      },
      {
        "x": 837,
        "y": 748,
        "r": 60
      },
      {
        "x": 1063,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1095,
        "y": 358,
        "pattern": "figure8",
        "ampX": 140,
        "ampY": 140,
        "speed": 1.39,
        "phase": 2.16,
        "radius": 50
      },
      {
        "x": 1158,
        "y": 582,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 108,
        "speed": 1.51,
        "phase": 3.67,
        "radius": 50
      },
      {
        "x": 658,
        "y": 330,
        "pattern": "horizontal",
        "ampX": 119,
        "ampY": 25,
        "speed": 1.48,
        "phase": 0.42,
        "radius": 50
      },
      {
        "x": 712,
        "y": 277,
        "pattern": "circle",
        "ampX": 124,
        "ampY": 128,
        "speed": 1.6,
        "phase": 2.18,
        "radius": 50
      },
      {
        "x": 859,
        "y": 536,
        "pattern": "figure8",
        "ampX": 158,
        "ampY": 95,
        "speed": 1.57,
        "phase": 3.52,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 609,
        "y": 354,
        "w": 299,
        "h": 125,
        "vx": -191,
        "vy": 0
      },
      {
        "id": "cur_1",
        "x": 877,
        "y": 528,
        "w": 289,
        "h": 112,
        "vx": 194,
        "vy": -10
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 12777,
    "starThresholds": {
      "s3": 25,
      "s2": 11
    }
  },
  {
    "id": 92,
    "ocean": 10,
    "sceneIndex": 1,
    "family": "rescue",
    "spawn": {
      "x": 1385,
      "y": 435
    },
    "oxygenMax": 55,
    "oxygenDrain": 1.2,
    "hullMax": 3,
    "fogLevel": 0.42,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 1064,
        "y": 348,
        "hidden": false
      },
      {
        "id": "t2",
        "species": "dolphin",
        "x": 810,
        "y": 430,
        "hidden": false
      },
      {
        "id": "t3",
        "species": "turtle",
        "x": 541,
        "y": 283,
        "hidden": false
      },
      {
        "id": "t4",
        "species": "dolphin",
        "x": 956,
        "y": 577,
        "hidden": false,
        "gateId": "g1"
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1235,
        "y": 277,
        "r": 42
      },
      {
        "x": 1211,
        "y": 585,
        "r": 43
      }
    ],
    "coralGates": [
      {
        "id": "g1",
        "x": 956,
        "y": 577,
        "r": 90
      }
    ],
    "gateValves": [
      {
        "id": "gv1",
        "x": 331,
        "y": 524,
        "gateId": "g1",
        "timerMax": 16
      },
      {
        "id": "gv2",
        "x": 867,
        "y": 220,
        "gateId": "g1",
        "timerMax": 16
      }
    ],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 514,
        "y": 748,
        "r": 60
      },
      {
        "x": 815,
        "y": 748,
        "r": 60
      },
      {
        "x": 1143,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 939,
        "y": 223,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 151,
        "speed": 1.34,
        "phase": 2.72,
        "radius": 50
      },
      {
        "x": 394,
        "y": 528,
        "pattern": "horizontal",
        "ampX": 155,
        "ampY": 25,
        "speed": 1.46,
        "phase": 3.7,
        "radius": 50
      },
      {
        "x": 511,
        "y": 308,
        "pattern": "circle",
        "ampX": 96,
        "ampY": 148,
        "speed": 1.36,
        "phase": 4.99,
        "radius": 50
      },
      {
        "x": 723,
        "y": 429,
        "pattern": "figure8",
        "ampX": 121,
        "ampY": 135,
        "speed": 1.35,
        "phase": 2.47,
        "radius": 50
      },
      {
        "x": 951,
        "y": 263,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 161,
        "speed": 1.4,
        "phase": 1.26,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 439,
        "y": 264,
        "w": 336,
        "h": 133,
        "vx": 195,
        "vy": -5
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 12914,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 93,
    "ocean": 10,
    "sceneIndex": 2,
    "family": "sonar",
    "spawn": {
      "x": 215,
      "y": 389
    },
    "oxygenMax": 54,
    "oxygenDrain": 1.2,
    "hullMax": 3,
    "fogLevel": 0.64,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 1006,
        "y": 267,
        "hidden": true
      },
      {
        "id": "c2",
        "x": 1319,
        "y": 255,
        "hidden": true
      },
      {
        "id": "c3",
        "x": 712,
        "y": 298,
        "hidden": true
      }
    ],
    "clams": [
      {
        "id": "p1",
        "x": 1058,
        "y": 631,
        "period": 5,
        "openRatio": 0.58,
        "phase": 0.9,
        "hidden": true
      },
      {
        "id": "p2",
        "x": 794,
        "y": 464,
        "period": 5,
        "openRatio": 0.58,
        "phase": 1.9,
        "hidden": true
      }
    ],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 561,
        "y": 533,
        "r": 43
      },
      {
        "x": 491,
        "y": 353,
        "r": 44
      },
      {
        "x": 389,
        "y": 599,
        "r": 45
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 449,
        "y": 344,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 444,
        "y": 748,
        "r": 60
      },
      {
        "x": 824,
        "y": 748,
        "r": 60
      },
      {
        "x": 1095,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1215,
        "y": 573,
        "pattern": "horizontal",
        "ampX": 160,
        "ampY": 25,
        "speed": 1.62,
        "phase": 1.51,
        "radius": 50
      },
      {
        "x": 708,
        "y": 232,
        "pattern": "circle",
        "ampX": 165,
        "ampY": 107,
        "speed": 1.51,
        "phase": 2.39,
        "radius": 50
      },
      {
        "x": 529,
        "y": 542,
        "pattern": "figure8",
        "ampX": 133,
        "ampY": 115,
        "speed": 1.6,
        "phase": 2.53,
        "radius": 50
      },
      {
        "x": 445,
        "y": 246,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 109,
        "speed": 1.62,
        "phase": 3.37,
        "radius": 50
      },
      {
        "x": 1188,
        "y": 303,
        "pattern": "horizontal",
        "ampX": 135,
        "ampY": 25,
        "speed": 1.28,
        "phase": 4.68,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 494,
        "y": 288,
        "w": 312,
        "h": 121,
        "vx": -189,
        "vy": -2
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 13051,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 94,
    "ocean": 10,
    "sceneIndex": 3,
    "family": "runes",
    "spawn": {
      "x": 1385,
      "y": 445
    },
    "oxygenMax": 53,
    "oxygenDrain": 1.2,
    "hullMax": 3,
    "fogLevel": 0.42,
    "turtles": [],
    "chests": [
      {
        "id": "c1",
        "x": 665,
        "y": 287,
        "hidden": false,
        "shieldedBy": "runes"
      },
      {
        "id": "c2",
        "x": 1266,
        "y": 299,
        "hidden": false,
        "shieldedBy": "runes"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 846,
        "y": 475,
        "r": 44
      },
      {
        "x": 547,
        "y": 537,
        "r": 45
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [
      {
        "id": "rn1",
        "order": 1,
        "x": 1039,
        "y": 570
      },
      {
        "id": "rn2",
        "order": 2,
        "x": 1001,
        "y": 362
      },
      {
        "id": "rn3",
        "order": 3,
        "x": 389,
        "y": 623
      },
      {
        "id": "rn4",
        "order": 4,
        "x": 361,
        "y": 413
      }
    ],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 490,
        "y": 748,
        "r": 60
      },
      {
        "x": 816,
        "y": 748,
        "r": 60
      },
      {
        "x": 1078,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 892,
        "y": 376,
        "pattern": "circle",
        "ampX": 163,
        "ampY": 142,
        "speed": 1.59,
        "phase": 2,
        "radius": 50
      },
      {
        "x": 988,
        "y": 243,
        "pattern": "figure8",
        "ampX": 150,
        "ampY": 118,
        "speed": 1.3,
        "phase": 3.97,
        "radius": 50
      },
      {
        "x": 605,
        "y": 549,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 153,
        "speed": 1.54,
        "phase": 0.06,
        "radius": 50
      },
      {
        "x": 399,
        "y": 383,
        "pattern": "horizontal",
        "ampX": 103,
        "ampY": 25,
        "speed": 1.63,
        "phase": 5.62,
        "radius": 50
      },
      {
        "x": 1151,
        "y": 538,
        "pattern": "circle",
        "ampX": 119,
        "ampY": 153,
        "speed": 1.57,
        "phase": 5.09,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 395,
        "y": 275,
        "w": 356,
        "h": 127,
        "vx": 202,
        "vy": 1
      },
      {
        "id": "cur_1",
        "x": 886,
        "y": 456,
        "w": 304,
        "h": 128,
        "vx": -195,
        "vy": 1
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 13188,
    "starThresholds": {
      "s3": 23,
      "s2": 11
    }
  },
  {
    "id": 95,
    "ocean": 10,
    "sceneIndex": 4,
    "family": "keylock",
    "spawn": {
      "x": 215,
      "y": 343
    },
    "oxygenMax": 48,
    "oxygenDrain": 1.2,
    "hullMax": 3,
    "fogLevel": 0.42,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 441,
        "y": 249,
        "hidden": false
      }
    ],
    "chests": [
      {
        "id": "c1",
        "x": 741,
        "y": 308,
        "hidden": false,
        "lockId": "lk1"
      }
    ],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 417,
        "y": 478,
        "r": 45
      },
      {
        "x": 687,
        "y": 581,
        "r": 46
      },
      {
        "x": 883,
        "y": 415,
        "r": 47
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [
      {
        "id": "k1",
        "x": 1014,
        "y": 538,
        "lockId": "lk1",
        "hidden": true
      }
    ],
    "locks": [
      {
        "id": "lk1",
        "x": 1271,
        "y": 416
      }
    ],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 509,
        "y": 748,
        "r": 60
      },
      {
        "x": 814,
        "y": 748,
        "r": 60
      },
      {
        "x": 1114,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 513,
        "y": 260,
        "pattern": "figure8",
        "ampX": 106,
        "ampY": 92,
        "speed": 1.36,
        "phase": 3.52,
        "radius": 50
      },
      {
        "x": 1109,
        "y": 605,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 121,
        "speed": 1.51,
        "phase": 5,
        "radius": 50
      },
      {
        "x": 643,
        "y": 626,
        "pattern": "horizontal",
        "ampX": 105,
        "ampY": 25,
        "speed": 1.57,
        "phase": 5.88,
        "radius": 50
      },
      {
        "x": 900,
        "y": 518,
        "pattern": "circle",
        "ampX": 147,
        "ampY": 153,
        "speed": 1.59,
        "phase": 4.19,
        "radius": 50
      },
      {
        "x": 1260,
        "y": 407,
        "pattern": "figure8",
        "ampX": 162,
        "ampY": 156,
        "speed": 1.56,
        "phase": 5.76,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 512,
        "y": 240,
        "w": 373,
        "h": 129,
        "vx": -193,
        "vy": 9
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 13325,
    "starThresholds": {
      "s3": 21,
      "s2": 10
    }
  },
  {
    "id": 96,
    "ocean": 10,
    "sceneIndex": 5,
    "family": "valves",
    "spawn": {
      "x": 1385,
      "y": 334
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.2,
    "hullMax": 3,
    "fogLevel": 0.42,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [
      {
        "id": "v1",
        "x": 949,
        "y": 258,
        "currentIdx": 0
      },
      {
        "id": "v2",
        "x": 580,
        "y": 269,
        "currentIdx": 1
      },
      {
        "id": "v3",
        "x": 932,
        "y": 512,
        "currentIdx": 2
      },
      {
        "id": "v4",
        "x": 1281,
        "y": 534,
        "currentIdx": 3
      }
    ],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 732,
        "y": 492,
        "r": 46
      },
      {
        "x": 354,
        "y": 539,
        "r": 47
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 634,
        "y": 258,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 521,
        "y": 748,
        "r": 60
      },
      {
        "x": 748,
        "y": 748,
        "r": 60
      },
      {
        "x": 1139,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 662,
        "y": 376,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 157,
        "speed": 1.28,
        "phase": 1.98,
        "radius": 50
      },
      {
        "x": 1195,
        "y": 620,
        "pattern": "horizontal",
        "ampX": 175,
        "ampY": 25,
        "speed": 1.35,
        "phase": 3,
        "radius": 50
      },
      {
        "x": 372,
        "y": 412,
        "pattern": "circle",
        "ampX": 150,
        "ampY": 143,
        "speed": 1.32,
        "phase": 0.34,
        "radius": 50
      },
      {
        "x": 907,
        "y": 382,
        "pattern": "figure8",
        "ampX": 171,
        "ampY": 161,
        "speed": 1.37,
        "phase": 2.78,
        "radius": 50
      },
      {
        "x": 881,
        "y": 232,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 133,
        "speed": 1.32,
        "phase": 5.4,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 679,
        "y": 200,
        "w": 290,
        "h": 116,
        "vx": -215,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_1",
        "x": 550,
        "y": 211,
        "w": 290,
        "h": 116,
        "vx": 215,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_2",
        "x": 662,
        "y": 454,
        "w": 290,
        "h": 116,
        "vx": -215,
        "vy": 0,
        "thermal": true
      },
      {
        "id": "cur_3",
        "x": 1011,
        "y": 476,
        "w": 290,
        "h": 116,
        "vx": -215,
        "vy": 0,
        "thermal": true
      }
    ],
    "boss": null,
    "fishCount": 5,
    "decorSeed": 13462,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 97,
    "ocean": 10,
    "sceneIndex": 6,
    "family": "mines",
    "spawn": {
      "x": 215,
      "y": 330
    },
    "oxygenMax": 54,
    "oxygenDrain": 1.2,
    "hullMax": 3,
    "fogLevel": 0.42,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [
      {
        "id": "m1",
        "x": 818,
        "y": 314,
        "radius": 46,
        "phase": 3.54
      },
      {
        "id": "m2",
        "x": 1088,
        "y": 521,
        "radius": 46,
        "phase": 2.05
      },
      {
        "id": "m3",
        "x": 1267,
        "y": 318,
        "radius": 46,
        "phase": 3.33
      },
      {
        "id": "m4",
        "x": 449,
        "y": 437,
        "radius": 46,
        "phase": 0.16
      },
      {
        "id": "m5",
        "x": 651,
        "y": 597,
        "radius": 46,
        "phase": 2.19
      }
    ],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 1097,
        "y": 266,
        "r": 47
      },
      {
        "x": 665,
        "y": 426,
        "r": 48
      },
      {
        "x": 511,
        "y": 267,
        "r": 49
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 455,
        "y": 748,
        "r": 60
      },
      {
        "x": 749,
        "y": 748,
        "r": 60
      },
      {
        "x": 1125,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 681,
        "y": 450,
        "pattern": "horizontal",
        "ampX": 104,
        "ampY": 25,
        "speed": 1.48,
        "phase": 5.63,
        "radius": 50
      },
      {
        "x": 714,
        "y": 424,
        "pattern": "circle",
        "ampX": 166,
        "ampY": 99,
        "speed": 1.38,
        "phase": 2.8,
        "radius": 50
      },
      {
        "x": 995,
        "y": 300,
        "pattern": "figure8",
        "ampX": 184,
        "ampY": 156,
        "speed": 1.6,
        "phase": 3.02,
        "radius": 50
      },
      {
        "x": 1299,
        "y": 316,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 110,
        "speed": 1.3,
        "phase": 3.29,
        "radius": 50
      },
      {
        "x": 1088,
        "y": 570,
        "pattern": "horizontal",
        "ampX": 137,
        "ampY": 25,
        "speed": 1.51,
        "phase": 2.16,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 512,
        "y": 223,
        "w": 302,
        "h": 119,
        "vx": -203,
        "vy": 10
      },
      {
        "id": "cur_1",
        "x": 968,
        "y": 252,
        "w": 342,
        "h": 122,
        "vx": 193,
        "vy": -4
      }
    ],
    "boss": null,
    "fishCount": 6,
    "decorSeed": 13599,
    "starThresholds": {
      "s3": 24,
      "s2": 11
    }
  },
  {
    "id": 98,
    "ocean": 10,
    "sceneIndex": 7,
    "family": "escort",
    "spawn": {
      "x": 1385,
      "y": 444
    },
    "oxygenMax": 49,
    "oxygenDrain": 1.2,
    "hullMax": 3,
    "fogLevel": 0.42,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [
      {
        "id": "e1",
        "species": "dolphin",
        "x": 1230,
        "y": 326
      },
      {
        "id": "e2",
        "species": "turtle",
        "x": 1065,
        "y": 384
      }
    ],
    "sanctuary": {
      "x": 270,
      "y": 446,
      "r": 78
    },
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 867,
        "y": 329,
        "r": 48
      },
      {
        "x": 549,
        "y": 338,
        "r": 49
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 482,
        "y": 748,
        "r": 60
      },
      {
        "x": 814,
        "y": 748,
        "r": 60
      },
      {
        "x": 1113,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1113,
        "y": 390,
        "pattern": "circle",
        "ampX": 108,
        "ampY": 139,
        "speed": 1.31,
        "phase": 0.84,
        "radius": 50
      },
      {
        "x": 468,
        "y": 292,
        "pattern": "figure8",
        "ampX": 183,
        "ampY": 150,
        "speed": 1.28,
        "phase": 5.72,
        "radius": 50
      },
      {
        "x": 541,
        "y": 565,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 149,
        "speed": 1.44,
        "phase": 0.18,
        "radius": 50
      },
      {
        "x": 803,
        "y": 377,
        "pattern": "horizontal",
        "ampX": 114,
        "ampY": 25,
        "speed": 1.5,
        "phase": 6.17,
        "radius": 50
      },
      {
        "x": 952,
        "y": 620,
        "pattern": "circle",
        "ampX": 113,
        "ampY": 100,
        "speed": 1.51,
        "phase": 1.07,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 458,
        "y": 474,
        "w": 340,
        "h": 137,
        "vx": 213,
        "vy": -12
      }
    ],
    "boss": null,
    "fishCount": 7,
    "decorSeed": 13736,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 99,
    "ocean": 10,
    "sceneIndex": 8,
    "family": "scan",
    "spawn": {
      "x": 215,
      "y": 468
    },
    "oxygenMax": 50,
    "oxygenDrain": 1.2,
    "hullMax": 3,
    "fogLevel": 0.42,
    "turtles": [],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [
      {
        "id": "r1",
        "species": "octopus",
        "x": 798,
        "y": 346
      },
      {
        "id": "r2",
        "species": "manta",
        "x": 491,
        "y": 571
      },
      {
        "id": "r3",
        "species": "lanternfish",
        "x": 846,
        "y": 591
      },
      {
        "id": "r4",
        "species": "seahorse",
        "x": 1340,
        "y": 440
      }
    ],
    "rocks": [
      {
        "x": 1147,
        "y": 428,
        "r": 49
      },
      {
        "x": 345,
        "y": 252,
        "r": 40
      },
      {
        "x": 484,
        "y": 350,
        "r": 41
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [
      {
        "id": "ic1",
        "x": 435,
        "y": 387,
        "currentIdx": 0,
        "duration": 8
      }
    ],
    "geysers": [
      {
        "x": 512,
        "y": 748,
        "r": 60
      },
      {
        "x": 798,
        "y": 748,
        "r": 60
      },
      {
        "x": 1066,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 1179,
        "y": 516,
        "pattern": "figure8",
        "ampX": 140,
        "ampY": 151,
        "speed": 1.57,
        "phase": 2.63,
        "radius": 50
      },
      {
        "x": 1250,
        "y": 222,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 117,
        "speed": 1.3,
        "phase": 1.36,
        "radius": 50
      },
      {
        "x": 777,
        "y": 621,
        "pattern": "horizontal",
        "ampX": 138,
        "ampY": 25,
        "speed": 1.48,
        "phase": 3.17,
        "radius": 50
      },
      {
        "x": 805,
        "y": 222,
        "pattern": "circle",
        "ampX": 97,
        "ampY": 100,
        "speed": 1.65,
        "phase": 6.1,
        "radius": 50
      },
      {
        "x": 527,
        "y": 486,
        "pattern": "figure8",
        "ampX": 119,
        "ampY": 114,
        "speed": 1.44,
        "phase": 4.62,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 480,
        "y": 331,
        "w": 336,
        "h": 136,
        "vx": -207,
        "vy": -6
      }
    ],
    "boss": null,
    "fishCount": 8,
    "decorSeed": 13873,
    "starThresholds": {
      "s3": 22,
      "s2": 10
    }
  },
  {
    "id": 100,
    "ocean": 10,
    "sceneIndex": 9,
    "family": "boss",
    "spawn": {
      "x": 1385,
      "y": 354
    },
    "oxygenMax": 58,
    "oxygenDrain": 1.2,
    "hullMax": 3,
    "fogLevel": 0.42,
    "turtles": [
      {
        "id": "t1",
        "species": "turtle",
        "x": 893,
        "y": 492,
        "hidden": false
      }
    ],
    "chests": [],
    "clams": [],
    "mines": [],
    "escorts": [],
    "sanctuary": null,
    "valves": [],
    "rareCreatures": [],
    "rocks": [
      {
        "x": 604,
        "y": 352,
        "r": 40
      }
    ],
    "coralGates": [],
    "gateValves": [],
    "runes": [],
    "puzzleKeys": [],
    "locks": [],
    "inverterCrystals": [],
    "geysers": [
      {
        "x": 453,
        "y": 748,
        "r": 60
      },
      {
        "x": 773,
        "y": 748,
        "r": 60
      },
      {
        "x": 1124,
        "y": 748,
        "r": 60
      }
    ],
    "jellyfish": [
      {
        "x": 855,
        "y": 612,
        "pattern": "vertical",
        "ampX": 25,
        "ampY": 160,
        "speed": 1.3,
        "phase": 2.73,
        "radius": 50
      },
      {
        "x": 841,
        "y": 379,
        "pattern": "horizontal",
        "ampX": 152,
        "ampY": 25,
        "speed": 1.65,
        "phase": 4.97,
        "radius": 50
      },
      {
        "x": 483,
        "y": 564,
        "pattern": "circle",
        "ampX": 100,
        "ampY": 134,
        "speed": 1.3,
        "phase": 4.6,
        "radius": 50
      },
      {
        "x": 455,
        "y": 226,
        "pattern": "figure8",
        "ampX": 131,
        "ampY": 95,
        "speed": 1.35,
        "phase": 2.87,
        "radius": 50
      }
    ],
    "currents": [
      {
        "id": "cur_0",
        "x": 518,
        "y": 486,
        "w": 334,
        "h": 136,
        "vx": 200,
        "vy": -7
      },
      {
        "id": "cur_1",
        "x": 1016,
        "y": 244,
        "w": 335,
        "h": 140,
        "vx": -199,
        "vy": -12
      }
    ],
    "boss": {
      "nameKey": "boss_supreme",
      "x": 820,
      "y": 380,
      "coresMax": 4,
      "ampX": 350,
      "ampY": 185,
      "speed": 1.21,
      "radius": 86
    },
    "fishCount": 5,
    "decorSeed": 14010,
    "starThresholds": {
      "s3": 26,
      "s2": 12
    }
  }
];
