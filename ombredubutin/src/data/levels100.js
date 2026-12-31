// Catalogue complet des 100 Niveaux & 7 Défis Quotidiens — L'Ombre du Butin (CONTE GAMES STUDIO)
// Généré et prouvé 100 % solvable aller-retour par tools/generate_100_levels.mjs

export const LEVELS_100 = [
  {
    "id": 1,
    "worldId": 1,
    "archetype": "manor_ref_1",
    "shape": "courtyard_wings",
    "width": 11,
    "height": 16,
    "grid": [
      "###W#W#W###",
      "#...,,,...#",
      "#...,,,...#",
      "#.........#",
      "##.####..##",
      "#.........#",
      "#..#......W",
      "#,,..#....W",
      "#,,#,#....#",
      "#..#,##.###",
      "#.,.,#....#",
      "#.,#,#....#",
      "#.,#.#....#",
      "##D########",
      "           ",
      "           "
    ],
    "entry": {
      "x": 2,
      "y": 13
    },
    "relic": {
      "x": 5,
      "y": 1,
      "lockTime": 0.85
    },
    "bonusLoots": [
      {
        "id": "b1_1",
        "x": 1,
        "y": 7,
        "kind": "purse"
      },
      {
        "id": "b1_2",
        "x": 9,
        "y": 11,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h1_1",
        "x": 1,
        "y": 11,
        "kind": "curtain"
      },
      {
        "id": "h1_2",
        "x": 9,
        "y": 5,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 2,
    "showPatrolHints": true,
    "decor": [
      {
        "x": 1,
        "y": 8,
        "kind": "desk",
        "solid": true
      },
      {
        "x": 8,
        "y": 11,
        "kind": "round_table",
        "solid": true
      },
      {
        "x": 7,
        "y": 7,
        "kind": "display_case",
        "solid": true
      },
      {
        "x": 3,
        "y": 1,
        "kind": "bust",
        "solid": true
      },
      {
        "x": 7,
        "y": 1,
        "kind": "bust",
        "solid": true
      },
      {
        "x": 1,
        "y": 5,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 3,
        "y": 13,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g1_1",
        "archetype": "patrol",
        "speed": 1.55,
        "fovDeg": 60,
        "viewDist": 3.4,
        "waypoints": [
          {
            "x": 4,
            "y": 12,
            "waitSec": 0.7
          },
          {
            "x": 4,
            "y": 7,
            "waitSec": 0.7
          }
        ]
      },
      {
        "id": "g1_2",
        "archetype": "patrol",
        "speed": 1.65,
        "fovDeg": 62,
        "viewDist": 3.7,
        "waypoints": [
          {
            "x": 2,
            "y": 5,
            "waitSec": 0.6
          },
          {
            "x": 8,
            "y": 5,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "timeLimit": 82,
    "parTime": 40,
    "tutorialId": "manor"
  },
  {
    "id": 2,
    "worldId": 1,
    "archetype": "circular_rotunda",
    "shape": "circular_rotunda",
    "isRotunda": true,
    "isBreather": false,
    "isFinale": false,
    "width": 11,
    "height": 15,
    "grid": [
      "##W##W##W##",
      "##.......##",
      "#...,,,...#",
      "#...,,,...#",
      "W...,,,...W",
      "#...,,,...#",
      "#...,,,...#",
      "#~..,,,...#",
      "#...,,,..~#",
      "#...,,,...#",
      "#...,,,...#",
      "##.......##",
      "#####D#####",
      "           ",
      "           "
    ],
    "entry": {
      "x": 5,
      "y": 12
    },
    "relic": {
      "x": 8,
      "y": 2,
      "lockTime": 0.9
    },
    "bonusLoots": [
      {
        "id": "bl_2_0",
        "x": 8,
        "y": 5,
        "kind": "gem"
      },
      {
        "id": "bl_2_1",
        "x": 4,
        "y": 9,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_2_0",
        "x": 2,
        "y": 11,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": true,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 4,
        "y": 12,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 12,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_2_0",
        "archetype": "patrol",
        "speed": 1.56,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 2,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "none",
    "returnGuard": null,
    "timeLimit": 70,
    "parTime": 34,
    "tutorialId": "crouch"
  },
  {
    "id": 3,
    "worldId": 1,
    "archetype": "mezzanine_balconies",
    "shape": "mezzanine_balconies",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 11,
    "height": 15,
    "grid": [
      "##W##W##W##",
      "#.........#",
      "#...,,,...#",
      "#...,,,...#",
      "W..#,,,#..W",
      "#..~,,,...#",
      "#.#.,#,.#.#",
      "#...,,,...#",
      "#...,,,...#",
      "#.~#,,,#..#",
      "#...,,,...#",
      "#.........#",
      "##D########",
      "           ",
      "           "
    ],
    "entry": {
      "x": 2,
      "y": 12
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 0.9
    },
    "bonusLoots": [
      {
        "id": "bl_3_0",
        "x": 2,
        "y": 9,
        "kind": "statuette"
      },
      {
        "id": "bl_3_1",
        "x": 4,
        "y": 7,
        "kind": "scroll"
      },
      {
        "id": "bl_3_2",
        "x": 6,
        "y": 4,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_3_0",
        "x": 9,
        "y": 11,
        "kind": "curtain"
      },
      {
        "id": "h_3_1",
        "x": 1,
        "y": 3,
        "kind": "alcove"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": true,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 12,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 12,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_3_0",
        "archetype": "sentry",
        "speed": 1.33,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 1,
            "y": 1,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_3_1",
        "archetype": "patrol",
        "speed": 1.56,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 3,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "none",
    "returnGuard": null,
    "timeLimit": 76,
    "parTime": 37,
    "tutorialId": "hide"
  },
  {
    "id": 4,
    "worldId": 1,
    "archetype": "u_gallery_courtyard",
    "shape": "u_gallery_courtyard",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 11,
    "height": 15,
    "grid": [
      "##W##W##W##",
      "#.........#",
      "#...,,,...#",
      "#...,,,...#",
      "W..##,##..W",
      "#~.#,,,#.~#",
      "#...,,,...#",
      "#..#,,,#..#",
      "#..#,,,#..#",
      "#..##,##..#",
      "#...,,,...#",
      "#.........#",
      "########D##",
      "           ",
      "           "
    ],
    "entry": {
      "x": 8,
      "y": 12
    },
    "relic": {
      "x": 5,
      "y": 2,
      "lockTime": 0.9
    },
    "bonusLoots": [
      {
        "id": "bl_4_0",
        "x": 6,
        "y": 3,
        "kind": "scroll"
      },
      {
        "id": "bl_4_1",
        "x": 9,
        "y": 4,
        "kind": "purse"
      },
      {
        "id": "bl_4_2",
        "x": 9,
        "y": 8,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_4_0",
        "x": 1,
        "y": 7,
        "kind": "alcove"
      },
      {
        "id": "h_4_1",
        "x": 8,
        "y": 4,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_4",
        "x": 8,
        "y": 5,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 12,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 9,
        "y": 12,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_4_0",
        "archetype": "patrol",
        "speed": 1.56,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 8,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_4_1",
        "archetype": "sentry",
        "speed": 1.33,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 8,
            "y": 4,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 8,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_4_ret",
      "archetype": "inspector",
      "speed": 1.64,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 7,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 78,
    "parTime": 38,
    "tutorialId": "lure"
  },
  {
    "id": 5,
    "worldId": 1,
    "archetype": "grand_cross_pavilion",
    "shape": "grand_cross_pavilion",
    "isRotunda": false,
    "isBreather": true,
    "isFinale": false,
    "width": 11,
    "height": 15,
    "grid": [
      "##W##W##W##",
      "#.........#",
      "#...,,,...#",
      "#..~,,,...#",
      "W...,,,...W",
      "#..#,,,#..#",
      "#..#,,,#..#",
      "#..#,,,#..#",
      "#...,,,..~#",
      "#...,,,...#",
      "#...,,,...#",
      "#.........#",
      "#####D#####",
      "           ",
      "           "
    ],
    "entry": {
      "x": 5,
      "y": 12
    },
    "relic": {
      "x": 8,
      "y": 2,
      "lockTime": 0.9
    },
    "bonusLoots": [
      {
        "id": "bl_5_0",
        "x": 4,
        "y": 2,
        "kind": "purse"
      },
      {
        "id": "bl_5_1",
        "x": 9,
        "y": 11,
        "kind": "chalice"
      },
      {
        "id": "bl_5_2",
        "x": 8,
        "y": 1,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_5_0",
        "x": 9,
        "y": 5,
        "kind": "wardrobe"
      },
      {
        "id": "h_5_1",
        "x": 3,
        "y": 8,
        "kind": "curtain"
      },
      {
        "id": "h_5_2",
        "x": 9,
        "y": 9,
        "kind": "alcove"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 4,
        "y": 12,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 12,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_5_0",
        "archetype": "sentry",
        "speed": 1.2,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 1,
            "y": 8,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_5_1",
        "archetype": "patrol",
        "speed": 1.42,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 3,
            "y": 8,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 2,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 78,
    "parTime": 38,
    "tutorialId": "bag"
  },
  {
    "id": 6,
    "worldId": 1,
    "archetype": "circular_rotunda",
    "shape": "circular_rotunda",
    "isRotunda": true,
    "isBreather": false,
    "isFinale": false,
    "width": 11,
    "height": 15,
    "grid": [
      "##W##W##W##",
      "##.......##",
      "#...,,,...#",
      "#...,,,...#",
      "W...,,,...W",
      "#...,,,...#",
      "#...,,,...#",
      "#..~,,,...#",
      "#.~.,,,...#",
      "#...,,,...#",
      "#...,,,...#",
      "##.......##",
      "##D########",
      "           ",
      "           "
    ],
    "entry": {
      "x": 2,
      "y": 12
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 0.9
    },
    "bonusLoots": [
      {
        "id": "bl_6_0",
        "x": 8,
        "y": 1,
        "kind": "chalice"
      },
      {
        "id": "bl_6_1",
        "x": 3,
        "y": 3,
        "kind": "gem"
      },
      {
        "id": "bl_6_2",
        "x": 7,
        "y": 7,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_6_0",
        "x": 9,
        "y": 3,
        "kind": "curtain"
      },
      {
        "id": "h_6_1",
        "x": 4,
        "y": 1,
        "kind": "alcove"
      }
    ],
    "lureProps": [
      {
        "id": "lp_6",
        "x": 8,
        "y": 5,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 12,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 12,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_6_0",
        "archetype": "patrol",
        "speed": 1.56,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 8,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_6_1",
        "archetype": "sentry",
        "speed": 1.33,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 5,
            "y": 3,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 72,
    "parTime": 35,
    "tutorialId": null
  },
  {
    "id": 7,
    "worldId": 1,
    "archetype": "mezzanine_balconies",
    "shape": "mezzanine_balconies",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 11,
    "height": 15,
    "grid": [
      "##W##W##W##",
      "#.........#",
      "#...,,,...#",
      "#.~.,,,...#",
      "W..#,,,#~.W",
      "#...,,,...#",
      "#.#.,#,.#.#",
      "#...,,,...#",
      "#...,,,...#",
      "#..#,,,#..#",
      "#...,,,...#",
      "#.........#",
      "########D##",
      "           ",
      "           "
    ],
    "entry": {
      "x": 8,
      "y": 12
    },
    "relic": {
      "x": 5,
      "y": 2,
      "lockTime": 0.9
    },
    "bonusLoots": [
      {
        "id": "bl_7_0",
        "x": 6,
        "y": 6,
        "kind": "gem"
      },
      {
        "id": "bl_7_1",
        "x": 1,
        "y": 3,
        "kind": "statuette"
      },
      {
        "id": "bl_7_2",
        "x": 4,
        "y": 11,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_7_0",
        "x": 1,
        "y": 6,
        "kind": "alcove"
      },
      {
        "id": "h_7_1",
        "x": 4,
        "y": 1,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 12,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 9,
        "y": 12,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_7_0",
        "archetype": "sentry",
        "speed": 1.33,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 1,
            "y": 4,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_7_1",
        "archetype": "patrol",
        "speed": 1.56,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 3,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 78,
    "parTime": 38,
    "tutorialId": null
  },
  {
    "id": 8,
    "worldId": 1,
    "archetype": "u_gallery_courtyard",
    "shape": "u_gallery_courtyard",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 11,
    "height": 15,
    "grid": [
      "##W##W##W##",
      "#.........#",
      "#...,,,...#",
      "#...,,,...#",
      "W..##,##..W",
      "#..#,,,#..#",
      "#...,,,...#",
      "#~.#,,,#~.#",
      "#..#,,,#..#",
      "#..##,##..#",
      "#...,,,...#",
      "#.........#",
      "#####D#####",
      "           ",
      "           "
    ],
    "entry": {
      "x": 5,
      "y": 12
    },
    "relic": {
      "x": 8,
      "y": 2,
      "lockTime": 0.9
    },
    "bonusLoots": [
      {
        "id": "bl_8_0",
        "x": 8,
        "y": 9,
        "kind": "statuette"
      },
      {
        "id": "bl_8_1",
        "x": 7,
        "y": 11,
        "kind": "scroll"
      },
      {
        "id": "bl_8_2",
        "x": 9,
        "y": 1,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_8_0",
        "x": 1,
        "y": 7,
        "kind": "wardrobe"
      },
      {
        "id": "h_8_1",
        "x": 8,
        "y": 7,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_8",
        "x": 8,
        "y": 5,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 4,
        "y": 12,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 12,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_8_0",
        "archetype": "patrol",
        "speed": 1.56,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_8_1",
        "archetype": "sentry",
        "speed": 1.33,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 3,
            "y": 3,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 6,
            "y": 3,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_8_ret",
      "archetype": "inspector",
      "speed": 1.64,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 78,
    "parTime": 38,
    "tutorialId": null
  },
  {
    "id": 9,
    "worldId": 1,
    "archetype": "grand_cross_pavilion",
    "shape": "grand_cross_pavilion",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 11,
    "height": 15,
    "grid": [
      "##W##W##W##",
      "#.........#",
      "#...,,,...#",
      "#...,,,...#",
      "W~..,,,...W",
      "#..#,,,#..#",
      "#..#,,,#..#",
      "#..#,,,#..#",
      "#...,,,..~#",
      "#...,,,...#",
      "#...,,,...#",
      "#.........#",
      "##D########",
      "           ",
      "           "
    ],
    "entry": {
      "x": 2,
      "y": 12
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 0.9
    },
    "bonusLoots": [
      {
        "id": "bl_9_0",
        "x": 8,
        "y": 2,
        "kind": "scroll"
      },
      {
        "id": "bl_9_1",
        "x": 1,
        "y": 2,
        "kind": "purse"
      },
      {
        "id": "bl_9_2",
        "x": 8,
        "y": 6,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_9_0",
        "x": 7,
        "y": 8,
        "kind": "curtain"
      },
      {
        "id": "h_9_1",
        "x": 4,
        "y": 6,
        "kind": "alcove"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 12,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 12,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_9_0",
        "archetype": "sentry",
        "speed": 1.33,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 5,
            "y": 10,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 5,
            "y": 4,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_9_1",
        "archetype": "patrol",
        "speed": 1.56,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 5,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 4,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 72,
    "parTime": 35,
    "tutorialId": null
  },
  {
    "id": 10,
    "worldId": 1,
    "archetype": "circular_rotunda",
    "shape": "circular_rotunda",
    "isRotunda": true,
    "isBreather": false,
    "isFinale": true,
    "width": 11,
    "height": 15,
    "grid": [
      "##W##W##W##",
      "##.......##",
      "#...,,,...#",
      "#...,,,...#",
      "W...,,,...W",
      "#...,,,...#",
      "#~..,,,...#",
      "#...,,,...#",
      "#.~.,,,...#",
      "#...,,,...#",
      "#...,,,...#",
      "##.......##",
      "########D##",
      "           ",
      "           "
    ],
    "entry": {
      "x": 8,
      "y": 12
    },
    "relic": {
      "x": 5,
      "y": 2,
      "lockTime": 0.9
    },
    "bonusLoots": [
      {
        "id": "bl_10_0",
        "x": 4,
        "y": 8,
        "kind": "purse"
      },
      {
        "id": "bl_10_1",
        "x": 2,
        "y": 2,
        "kind": "chalice"
      },
      {
        "id": "bl_10_2",
        "x": 7,
        "y": 7,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_10_0",
        "x": 1,
        "y": 5,
        "kind": "alcove"
      },
      {
        "id": "h_10_1",
        "x": 9,
        "y": 10,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_10",
        "x": 8,
        "y": 5,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 12,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 9,
        "y": 12,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_10_0",
        "archetype": "patrol",
        "speed": 1.69,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 9,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 9,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_10_1",
        "archetype": "sentry",
        "speed": 1.43,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 6,
            "y": 9,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 6,
            "y": 3,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_10_2",
        "archetype": "patrol",
        "speed": 1.69,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 9,
            "y": 8,
            "waitSec": 0.65
          },
          {
            "x": 9,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_10_ret",
      "archetype": "inspector",
      "speed": 1.77,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 2,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 8,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 86,
    "parTime": 42,
    "tutorialId": null
  },
  {
    "id": 11,
    "worldId": 2,
    "archetype": "library_alcoves",
    "shape": "library_alcoves",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "W..#.,,,.#..W",
      "#..#.,,,.#..#",
      "#..#.,,,.#..#",
      "#..#~,,,.#..#",
      "#....,,,....#",
      "#....,,,..~.#",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 13
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 0.95
    },
    "bonusLoots": [
      {
        "id": "bl_11_0",
        "x": 9,
        "y": 4,
        "kind": "chalice"
      },
      {
        "id": "bl_11_1",
        "x": 11,
        "y": 11,
        "kind": "gem"
      },
      {
        "id": "bl_11_2",
        "x": 3,
        "y": 1,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_11_0",
        "x": 11,
        "y": 6,
        "kind": "wardrobe"
      },
      {
        "id": "h_11_1",
        "x": 4,
        "y": 7,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_11_0",
        "archetype": "sentry",
        "speed": 1.39,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 6,
            "y": 10,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 6,
            "y": 4,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_11_1",
        "archetype": "patrol",
        "speed": 1.63,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 5,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 4,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_11_2",
        "archetype": "inspector",
        "speed": 1.63,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 5,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 96,
    "parTime": 47,
    "tutorialId": "return"
  },
  {
    "id": 12,
    "worldId": 2,
    "archetype": "gallery_ref_12",
    "shape": "grand_hall_alcoves",
    "width": 12,
    "height": 16,
    "grid": [
      "#####WW#####",
      "#..........#",
      "#.......#..#",
      "#.......#,,#",
      "#........,,#",
      "#.,,,,,~#,,#",
      "#.,,,,,~.,,#",
      "#.,,,,,,.,,#",
      "#........,,#",
      "#..........#",
      "####...#.###",
      "#..........#",
      "#..........#",
      "##D#########",
      "            ",
      "            "
    ],
    "entry": {
      "x": 2,
      "y": 13
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1
    },
    "bonusLoots": [
      {
        "id": "b12_1",
        "x": 1,
        "y": 9,
        "kind": "statuette"
      },
      {
        "id": "b12_2",
        "x": 10,
        "y": 12,
        "kind": "gem"
      },
      {
        "id": "b12_3",
        "x": 5,
        "y": 2,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h12_1",
        "x": 9,
        "y": 7,
        "kind": "curtain"
      },
      {
        "id": "h12_2",
        "x": 2,
        "y": 11,
        "kind": "alcove"
      }
    ],
    "lureProps": [
      {
        "id": "lp12_1",
        "x": 7,
        "y": 7,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 5,
        "y": 4,
        "kind": "statue",
        "solid": true
      },
      {
        "x": 3,
        "y": 11,
        "kind": "statue",
        "solid": true
      },
      {
        "x": 6,
        "y": 1,
        "kind": "wall_clock",
        "solid": false
      },
      {
        "x": 2,
        "y": 3,
        "kind": "bench",
        "solid": true
      },
      {
        "x": 1,
        "y": 5,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 5,
        "kind": "candelabra",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g12_1",
        "archetype": "patrol",
        "speed": 1.75,
        "fovDeg": 64,
        "viewDist": 3.9,
        "waypoints": [
          {
            "x": 2,
            "y": 6,
            "waitSec": 0.7
          },
          {
            "x": 7,
            "y": 6,
            "waitSec": 0.8
          },
          {
            "x": 7,
            "y": 8,
            "waitSec": 0.5
          },
          {
            "x": 2,
            "y": 8,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g12_2",
        "archetype": "sentry",
        "speed": 1.5,
        "fovDeg": 65,
        "viewDist": 4,
        "waypoints": [
          {
            "x": 9,
            "y": 3,
            "waitSec": 1.4,
            "lookAngles": [
              180,
              90,
              240
            ]
          },
          {
            "x": 9,
            "y": 5,
            "waitSec": 1.1,
            "lookAngles": [
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 13,
    "worldId": 2,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "#############",
      "#...........#",
      "W....,,,....W",
      "#.#..,,,..#.#",
      "######,######",
      "W....,,,....W",
      "#....,,,..~.#",
      "#.#..,,,..#.#",
      "######,######",
      "#....,,,...~#",
      "#....,,,....#",
      "W....,,,....W",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 13
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 0.95
    },
    "bonusLoots": [
      {
        "id": "bl_13_0",
        "x": 6,
        "y": 8,
        "kind": "statuette"
      },
      {
        "id": "bl_13_1",
        "x": 9,
        "y": 3,
        "kind": "scroll"
      },
      {
        "id": "bl_13_2",
        "x": 2,
        "y": 2,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_13_0",
        "x": 4,
        "y": 1,
        "kind": "alcove"
      },
      {
        "id": "h_13_1",
        "x": 11,
        "y": 6,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_13_0",
        "archetype": "inspector",
        "speed": 1.63,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 8,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_13_1",
        "archetype": "sentry",
        "speed": 1.39,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 2,
            "y": 2,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 5,
            "y": 2,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_13_2",
        "archetype": "patrol",
        "speed": 1.63,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 9,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 82,
    "parTime": 40,
    "tutorialId": null
  },
  {
    "id": 14,
    "worldId": 2,
    "archetype": "zigzag_suites",
    "shape": "zigzag_suites",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 12,
    "height": 16,
    "grid": [
      "###W##W##W##",
      "#..........#",
      "#....,,,...#",
      "#....,,,...#",
      "#..###,###.#",
      "W....,#,...W",
      "#....,,,~..#",
      "#..~.,#,.~.#",
      "#..###,###.#",
      "#....,,,...#",
      "#....,,,...#",
      "#....,,,...#",
      "#..........#",
      "##D#########",
      "            ",
      "            "
    ],
    "entry": {
      "x": 2,
      "y": 13
    },
    "relic": {
      "x": 9,
      "y": 2,
      "lockTime": 0.95
    },
    "bonusLoots": [
      {
        "id": "bl_14_0",
        "x": 7,
        "y": 9,
        "kind": "scroll"
      },
      {
        "id": "bl_14_1",
        "x": 10,
        "y": 12,
        "kind": "purse"
      },
      {
        "id": "bl_14_2",
        "x": 4,
        "y": 5,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_14_0",
        "x": 1,
        "y": 3,
        "kind": "wardrobe"
      },
      {
        "id": "h_14_1",
        "x": 10,
        "y": 8,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_14",
        "x": 4,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_14_0",
        "archetype": "sentry",
        "speed": 1.39,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 8,
            "y": 1,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_14_1",
        "archetype": "patrol",
        "speed": 1.63,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 2,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 86,
    "parTime": 42,
    "tutorialId": null
  },
  {
    "id": 15,
    "worldId": 2,
    "archetype": "library_alcoves",
    "shape": "library_alcoves",
    "isRotunda": false,
    "isBreather": true,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "W..#.,,,.#..W",
      "#..#.,,,.#..#",
      "#..#.,,,.#..#",
      "#..#.,,,.#..#",
      "#...~,,,....#",
      "#....,,,~...#",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 13
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 0.95
    },
    "bonusLoots": [
      {
        "id": "bl_15_0",
        "x": 3,
        "y": 3,
        "kind": "purse"
      },
      {
        "id": "bl_15_1",
        "x": 5,
        "y": 2,
        "kind": "chalice"
      },
      {
        "id": "bl_15_2",
        "x": 2,
        "y": 12,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_15_0",
        "x": 4,
        "y": 8,
        "kind": "curtain"
      },
      {
        "id": "h_15_1",
        "x": 11,
        "y": 7,
        "kind": "alcove"
      },
      {
        "id": "h_15_2",
        "x": 11,
        "y": 2,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_15_0",
        "archetype": "patrol",
        "speed": 1.48,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 11,
            "y": 8,
            "waitSec": 0.65
          },
          {
            "x": 11,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_15_1",
        "archetype": "inspector",
        "speed": 1.48,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 6,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 16,
    "worldId": 2,
    "archetype": "spiral_salon",
    "shape": "spiral_salon",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 12,
    "height": 16,
    "grid": [
      "###W##W##W##",
      "#..........#",
      "#....,,,...#",
      "#....,,,...#",
      "#..#####...#",
      "W....,,,..~W",
      "#....,,,...#",
      "#~...,,,...#",
      "#....,,,~..#",
      "#...######.#",
      "#....,,,...#",
      "#....,,,...#",
      "#..........#",
      "######D#####",
      "            ",
      "            "
    ],
    "entry": {
      "x": 6,
      "y": 13
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 0.95
    },
    "bonusLoots": [
      {
        "id": "bl_16_0",
        "x": 1,
        "y": 12,
        "kind": "chalice"
      },
      {
        "id": "bl_16_1",
        "x": 4,
        "y": 7,
        "kind": "gem"
      },
      {
        "id": "bl_16_2",
        "x": 6,
        "y": 5,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_16_0",
        "x": 1,
        "y": 7,
        "kind": "alcove"
      },
      {
        "id": "h_16_1",
        "x": 3,
        "y": 5,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_16",
        "x": 3,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_16_0",
        "archetype": "inspector",
        "speed": 1.63,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_16_1",
        "archetype": "sentry",
        "speed": 1.39,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 3,
            "y": 6,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_16_ret",
      "archetype": "inspector",
      "speed": 1.71,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 17,
    "worldId": 2,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "#############",
      "#...........#",
      "W....,,,....W",
      "#~#..,,,..#.#",
      "######,######",
      "W....,,,....W",
      "#....,,,..~.#",
      "#.#..,,,..#.#",
      "W....,,,....W",
      "######,######",
      "#....,,,....#",
      "W....,,,.~..W",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 0.95
    },
    "bonusLoots": [
      {
        "id": "bl_17_0",
        "x": 8,
        "y": 8,
        "kind": "gem"
      },
      {
        "id": "bl_17_1",
        "x": 1,
        "y": 6,
        "kind": "statuette"
      },
      {
        "id": "bl_17_2",
        "x": 11,
        "y": 3,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_17_0",
        "x": 5,
        "y": 1,
        "kind": "wardrobe"
      },
      {
        "id": "h_17_1",
        "x": 1,
        "y": 10,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_17_0",
        "archetype": "sentry",
        "speed": 1.39,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 11,
            "y": 8,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 11,
            "y": 2,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_17_1",
        "archetype": "patrol",
        "speed": 1.63,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 8,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_17_2",
        "archetype": "inspector",
        "speed": 1.63,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 7,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 84,
    "parTime": 41,
    "tutorialId": null
  },
  {
    "id": 18,
    "worldId": 2,
    "archetype": "zigzag_suites",
    "shape": "zigzag_suites",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 12,
    "height": 17,
    "grid": [
      "###W##W##W##",
      "#..........#",
      "#....,,,...#",
      "#....,,,.~.#",
      "#..###,###.#",
      "W....,#,..~W",
      "#....,,,...#",
      "#....,#,...#",
      "#....,#,...#",
      "#..###,###.#",
      "#....,,,...#",
      "#~...,,,...#",
      "#....,,,...#",
      "#..........#",
      "#########D##",
      "            ",
      "            "
    ],
    "entry": {
      "x": 9,
      "y": 14
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 0.95
    },
    "bonusLoots": [
      {
        "id": "bl_18_0",
        "x": 2,
        "y": 1,
        "kind": "statuette"
      },
      {
        "id": "bl_18_1",
        "x": 3,
        "y": 8,
        "kind": "scroll"
      },
      {
        "id": "bl_18_2",
        "x": 10,
        "y": 1,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_18_0",
        "x": 6,
        "y": 4,
        "kind": "curtain"
      },
      {
        "id": "h_18_1",
        "x": 4,
        "y": 10,
        "kind": "alcove"
      }
    ],
    "lureProps": [
      {
        "id": "lp_18",
        "x": 8,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 8,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 10,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_18_0",
        "archetype": "patrol",
        "speed": 1.63,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 1,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_18_1",
        "archetype": "inspector",
        "speed": 1.63,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 1,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 19,
    "worldId": 2,
    "archetype": "library_alcoves",
    "shape": "library_alcoves",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,.~..#",
      "#....,,,~...#",
      "W....,,,.~..W",
      "#..#.,,,.#..#",
      "#..#.,,,.#..#",
      "#..#.,,,.#..#",
      "#....,,,....#",
      "#..#.,,,.#..#",
      "#....,,,....#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 0.95
    },
    "bonusLoots": [
      {
        "id": "bl_19_0",
        "x": 6,
        "y": 7,
        "kind": "scroll"
      },
      {
        "id": "bl_19_1",
        "x": 6,
        "y": 10,
        "kind": "purse"
      },
      {
        "id": "bl_19_2",
        "x": 9,
        "y": 12,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_19_0",
        "x": 4,
        "y": 8,
        "kind": "alcove"
      },
      {
        "id": "h_19_1",
        "x": 1,
        "y": 2,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_19_0",
        "archetype": "inspector",
        "speed": 1.63,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 1,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_19_1",
        "archetype": "sentry",
        "speed": 1.39,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 4,
            "y": 11,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 4,
            "y": 5,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_19_2",
        "archetype": "patrol",
        "speed": 1.63,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 11,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 84,
    "parTime": 41,
    "tutorialId": null
  },
  {
    "id": 20,
    "worldId": 2,
    "archetype": "spiral_salon",
    "shape": "spiral_salon",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": true,
    "width": 12,
    "height": 17,
    "grid": [
      "###W##W##W##",
      "#..........#",
      "#....,,,...#",
      "#....,,,...#",
      "#..#####...#",
      "W....,,,.~.W",
      "#....,,,...#",
      "#....,,,~..#",
      "#....,,,...#",
      "#....,,,..~#",
      "#...######.#",
      "#....,,,...#",
      "#....,,,...#",
      "#..........#",
      "##D#########",
      "            ",
      "            "
    ],
    "entry": {
      "x": 2,
      "y": 14
    },
    "relic": {
      "x": 9,
      "y": 2,
      "lockTime": 0.95
    },
    "bonusLoots": [
      {
        "id": "bl_20_0",
        "x": 4,
        "y": 8,
        "kind": "purse"
      },
      {
        "id": "bl_20_1",
        "x": 6,
        "y": 7,
        "kind": "chalice"
      },
      {
        "id": "bl_20_2",
        "x": 2,
        "y": 4,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_20_0",
        "x": 1,
        "y": 12,
        "kind": "wardrobe"
      },
      {
        "id": "h_20_1",
        "x": 10,
        "y": 9,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_20",
        "x": 8,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_20_0",
        "archetype": "sentry",
        "speed": 1.49,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 4,
            "y": 5,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_20_1",
        "archetype": "patrol",
        "speed": 1.75,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_20_2",
        "archetype": "inspector",
        "speed": 1.75,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 4,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_20_ret",
      "archetype": "inspector",
      "speed": 1.84,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 96,
    "parTime": 47,
    "tutorialId": null
  },
  {
    "id": 21,
    "worldId": 3,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W....,,,~...W",
      "#....,,,....#",
      "#..###,###..#",
      "W....,,,...~W",
      "#....,,,....#",
      "#....,,,....#",
      "W....,,,.~..W",
      "#....,,,....#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 13
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1
    },
    "bonusLoots": [
      {
        "id": "bl_21_0",
        "x": 6,
        "y": 1,
        "kind": "chalice"
      },
      {
        "id": "bl_21_1",
        "x": 1,
        "y": 6,
        "kind": "gem"
      },
      {
        "id": "bl_21_2",
        "x": 3,
        "y": 1,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_21_0",
        "x": 10,
        "y": 5,
        "kind": "curtain"
      },
      {
        "id": "h_21_1",
        "x": 7,
        "y": 1,
        "kind": "alcove"
      },
      {
        "id": "h_21_2",
        "x": 10,
        "y": 2,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_21_0",
        "archetype": "patrol",
        "speed": 1.7,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 8,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_21_1",
        "archetype": "inspector",
        "speed": 1.7,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 5,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_21_2",
        "archetype": "sentry",
        "speed": 1.44,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 4,
            "y": 9,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 4,
            "y": 3,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 90,
    "parTime": 44,
    "tutorialId": "lever"
  },
  {
    "id": 22,
    "worldId": 3,
    "archetype": "vault_antechamber",
    "shape": "vault_antechamber",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 12,
    "height": 16,
    "grid": [
      "###W##W##W##",
      "#..........#",
      "#....,,,...#",
      "#~...,,,...#",
      "#..###,##..#",
      "W..#.,,,#..W",
      "#..#.,,,#..#",
      "#....,,,...#",
      "#~.#.,,,#..#",
      "#..#.,,,#.~#",
      "#..###,##..#",
      "#....,,,...#",
      "#..........#",
      "##D#########",
      "            ",
      "            "
    ],
    "entry": {
      "x": 2,
      "y": 13
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1
    },
    "bonusLoots": [
      {
        "id": "bl_22_0",
        "x": 7,
        "y": 7,
        "kind": "gem"
      },
      {
        "id": "bl_22_1",
        "x": 7,
        "y": 1,
        "kind": "statuette"
      },
      {
        "id": "bl_22_2",
        "x": 10,
        "y": 5,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_22_0",
        "x": 1,
        "y": 3,
        "kind": "alcove"
      },
      {
        "id": "h_22_1",
        "x": 2,
        "y": 8,
        "kind": "wardrobe"
      },
      {
        "id": "h_22_2",
        "x": 10,
        "y": 4,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_22",
        "x": 2,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_22_0",
        "archetype": "inspector",
        "speed": 1.7,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 9,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 9,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_22_1",
        "archetype": "sentry",
        "speed": 1.44,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 9,
            "y": 2,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 3,
            "y": 2,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 82,
    "parTime": 40,
    "tutorialId": null
  },
  {
    "id": 23,
    "worldId": 3,
    "archetype": "double_wing_corridor",
    "shape": "double_wing_corridor",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#..#######..#",
      "W....,,,....W",
      "#~...,,,....#",
      "#....,,,....#",
      "#..###,####.#",
      "#....,,,.~..#",
      "#....,,,~...#",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 13
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1
    },
    "bonusLoots": [
      {
        "id": "bl_23_0",
        "x": 3,
        "y": 9,
        "kind": "statuette"
      },
      {
        "id": "bl_23_1",
        "x": 1,
        "y": 11,
        "kind": "scroll"
      },
      {
        "id": "bl_23_2",
        "x": 2,
        "y": 1,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_23_0",
        "x": 11,
        "y": 2,
        "kind": "wardrobe"
      },
      {
        "id": "h_23_1",
        "x": 10,
        "y": 9,
        "kind": "curtain"
      },
      {
        "id": "h_23_2",
        "x": 1,
        "y": 10,
        "kind": "alcove"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_23_0",
        "archetype": "sentry",
        "speed": 1.44,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 4,
            "y": 12,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 4,
            "y": 6,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_23_1",
        "archetype": "patrol",
        "speed": 1.7,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 4,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 6,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_23_2",
        "archetype": "inspector",
        "speed": 1.7,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 5,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 86,
    "parTime": 42,
    "tutorialId": null
  },
  {
    "id": 24,
    "worldId": 3,
    "archetype": "twin_atrium_pillars",
    "shape": "twin_atrium_pillars",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 12,
    "height": 16,
    "grid": [
      "###W##W##W##",
      "#..........#",
      "#....,,,...#",
      "#....,,,...#",
      "#..#.,,,#..#",
      "W....,,,..~W",
      "#.#..,#,.#.#",
      "#....,,,...#",
      "#....,,,...#",
      "#~~..,,,...#",
      "#..#.,,,#..#",
      "#....,,,...#",
      "#..........#",
      "######D#####",
      "            ",
      "            "
    ],
    "entry": {
      "x": 6,
      "y": 13
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1
    },
    "bonusLoots": [
      {
        "id": "bl_24_0",
        "x": 7,
        "y": 7,
        "kind": "scroll"
      },
      {
        "id": "bl_24_1",
        "x": 9,
        "y": 8,
        "kind": "purse"
      },
      {
        "id": "bl_24_2",
        "x": 10,
        "y": 3,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_24_0",
        "x": 1,
        "y": 11,
        "kind": "curtain"
      },
      {
        "id": "h_24_1",
        "x": 9,
        "y": 10,
        "kind": "alcove"
      },
      {
        "id": "h_24_2",
        "x": 1,
        "y": 7,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_24",
        "x": 3,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_24_0",
        "archetype": "patrol",
        "speed": 1.7,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 6,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_24_1",
        "archetype": "inspector",
        "speed": 1.7,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_24_ret",
      "archetype": "inspector",
      "speed": 1.78,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 7,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 82,
    "parTime": 40,
    "tutorialId": null
  },
  {
    "id": 25,
    "worldId": 3,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": true,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W....,,,....W",
      "#....,,,....#",
      "#..###,###~.#",
      "W....,,,....W",
      "#...~,,,....#",
      "#....,,,....#",
      "W....,,,....W",
      "#....,,,....#",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 13
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1
    },
    "bonusLoots": [
      {
        "id": "bl_25_0",
        "x": 8,
        "y": 3,
        "kind": "purse"
      },
      {
        "id": "bl_25_1",
        "x": 5,
        "y": 8,
        "kind": "chalice"
      },
      {
        "id": "bl_25_2",
        "x": 4,
        "y": 3,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_25_0",
        "x": 1,
        "y": 8,
        "kind": "alcove"
      },
      {
        "id": "h_25_1",
        "x": 11,
        "y": 10,
        "kind": "wardrobe"
      },
      {
        "id": "h_25_2",
        "x": 6,
        "y": 5,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_25_0",
        "archetype": "inspector",
        "speed": 1.55,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 9,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 9,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_25_1",
        "archetype": "sentry",
        "speed": 1.31,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 5,
            "y": 4,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 82,
    "parTime": 40,
    "tutorialId": null
  },
  {
    "id": 26,
    "worldId": 3,
    "archetype": "vault_antechamber",
    "shape": "vault_antechamber",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 12,
    "height": 16,
    "grid": [
      "###W##W##W##",
      "#..........#",
      "#....,,,...#",
      "#....,,,.~.#",
      "#..###,##..#",
      "W..#.,,,#..W",
      "#..#~,,,#..#",
      "#....,,,...#",
      "#..#.,,,#..#",
      "#~.#.,,,#..#",
      "#..###,##..#",
      "#....,,,...#",
      "#..........#",
      "#########D##",
      "            ",
      "            "
    ],
    "entry": {
      "x": 9,
      "y": 13
    },
    "relic": {
      "x": 9,
      "y": 2,
      "lockTime": 1
    },
    "bonusLoots": [
      {
        "id": "bl_26_0",
        "x": 2,
        "y": 5,
        "kind": "chalice"
      },
      {
        "id": "bl_26_1",
        "x": 2,
        "y": 11,
        "kind": "gem"
      },
      {
        "id": "bl_26_2",
        "x": 8,
        "y": 7,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_26_0",
        "x": 1,
        "y": 11,
        "kind": "wardrobe"
      },
      {
        "id": "h_26_1",
        "x": 7,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_26_2",
        "x": 4,
        "y": 5,
        "kind": "alcove"
      }
    ],
    "lureProps": [
      {
        "id": "lp_26",
        "x": 2,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 8,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 10,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_26_0",
        "archetype": "sentry",
        "speed": 1.44,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 1,
            "y": 10,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 1,
            "y": 4,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_26_1",
        "archetype": "patrol",
        "speed": 1.7,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 1,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 74,
    "parTime": 36,
    "tutorialId": null
  },
  {
    "id": 27,
    "worldId": 3,
    "archetype": "double_wing_corridor",
    "shape": "double_wing_corridor",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#..#######..#",
      "W...~,,,....W",
      "#....,,,..~.#",
      "#....,,,....#",
      "#....,,,....#",
      "#..###,####.#",
      "#....,,,....#",
      "#~...,,,....#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1
    },
    "bonusLoots": [
      {
        "id": "bl_27_0",
        "x": 10,
        "y": 3,
        "kind": "gem"
      },
      {
        "id": "bl_27_1",
        "x": 7,
        "y": 6,
        "kind": "statuette"
      },
      {
        "id": "bl_27_2",
        "x": 7,
        "y": 12,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_27_0",
        "x": 11,
        "y": 11,
        "kind": "curtain"
      },
      {
        "id": "h_27_1",
        "x": 2,
        "y": 9,
        "kind": "alcove"
      },
      {
        "id": "h_27_2",
        "x": 8,
        "y": 10,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_27_0",
        "archetype": "patrol",
        "speed": 1.7,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 11,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 11,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_27_1",
        "archetype": "inspector",
        "speed": 1.7,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 1,
            "y": 13,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 7,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_27_2",
        "archetype": "sentry",
        "speed": 1.44,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 10,
            "y": 4,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 10,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 28,
    "worldId": 3,
    "archetype": "twin_atrium_pillars",
    "shape": "twin_atrium_pillars",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 12,
    "height": 17,
    "grid": [
      "###W##W##W##",
      "#..........#",
      "#....,,,...#",
      "#.~..,,,...#",
      "#~.#.,,,#..#",
      "W....,,,...W",
      "#....,,,...#",
      "#.#..,#,.#.#",
      "#....,,,~..#",
      "#....,,,...#",
      "#....,,,...#",
      "#..#~,,,#..#",
      "#....,,,...#",
      "#..........#",
      "##D#########",
      "            ",
      "            "
    ],
    "entry": {
      "x": 2,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1
    },
    "bonusLoots": [
      {
        "id": "bl_28_0",
        "x": 3,
        "y": 1,
        "kind": "statuette"
      },
      {
        "id": "bl_28_1",
        "x": 10,
        "y": 10,
        "kind": "scroll"
      },
      {
        "id": "bl_28_2",
        "x": 6,
        "y": 6,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_28_0",
        "x": 2,
        "y": 4,
        "kind": "alcove"
      },
      {
        "id": "h_28_1",
        "x": 10,
        "y": 6,
        "kind": "wardrobe"
      },
      {
        "id": "h_28_2",
        "x": 7,
        "y": 4,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_28",
        "x": 7,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_28_0",
        "archetype": "inspector",
        "speed": 1.7,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 8,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_28_1",
        "archetype": "sentry",
        "speed": 1.44,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 8,
            "y": 3,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 2,
            "y": 3,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_28_ret",
      "archetype": "inspector",
      "speed": 1.78,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 84,
    "parTime": 41,
    "tutorialId": null
  },
  {
    "id": 29,
    "worldId": 3,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W....,,,....W",
      "#....,,,....#",
      "#..###,###..#",
      "W~~..,,,....W",
      "#...~,,,....#",
      "#....,,,....#",
      "W....,,,~...W",
      "#....,,,....#",
      "#....,,,....#",
      "W....,,,....W",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 14
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1
    },
    "bonusLoots": [
      {
        "id": "bl_29_0",
        "x": 8,
        "y": 13,
        "kind": "scroll"
      },
      {
        "id": "bl_29_1",
        "x": 6,
        "y": 3,
        "kind": "purse"
      },
      {
        "id": "bl_29_2",
        "x": 4,
        "y": 2,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_29_0",
        "x": 11,
        "y": 5,
        "kind": "wardrobe"
      },
      {
        "id": "h_29_1",
        "x": 8,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_29_2",
        "x": 4,
        "y": 6,
        "kind": "alcove"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_29_0",
        "archetype": "sentry",
        "speed": 1.44,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 10,
            "y": 6,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 10,
            "y": 3,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_29_1",
        "archetype": "patrol",
        "speed": 1.7,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 5,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_29_2",
        "archetype": "inspector",
        "speed": 1.7,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 5,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 84,
    "parTime": 41,
    "tutorialId": null
  },
  {
    "id": 30,
    "worldId": 3,
    "archetype": "vault_antechamber",
    "shape": "vault_antechamber",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": true,
    "width": 12,
    "height": 17,
    "grid": [
      "###W##W##W##",
      "#..........#",
      "#....,,,...#",
      "#....,,,...#",
      "#~.###,##..#",
      "W..#.,,,#..W",
      "#..#.,,,#..#",
      "#....,,,~..#",
      "#..#.,,,#..#",
      "#..#~,,,#..#",
      "#~.#.,,,#..#",
      "#..###,##..#",
      "#....,,,...#",
      "#..........#",
      "######D#####",
      "            ",
      "            "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1
    },
    "bonusLoots": [
      {
        "id": "bl_30_0",
        "x": 1,
        "y": 13,
        "kind": "purse"
      },
      {
        "id": "bl_30_1",
        "x": 9,
        "y": 7,
        "kind": "chalice"
      },
      {
        "id": "bl_30_2",
        "x": 4,
        "y": 12,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_30_0",
        "x": 10,
        "y": 6,
        "kind": "curtain"
      },
      {
        "id": "h_30_1",
        "x": 5,
        "y": 12,
        "kind": "alcove"
      },
      {
        "id": "h_30_2",
        "x": 3,
        "y": 7,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_30",
        "x": 7,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_30_0",
        "archetype": "patrol",
        "speed": 1.81,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 10,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_30_1",
        "archetype": "inspector",
        "speed": 1.81,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 1,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 5,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_30_2",
        "archetype": "sentry",
        "speed": 1.54,
        "fovDeg": 62,
        "viewDist": 3.73,
        "waypoints": [
          {
            "x": 10,
            "y": 11,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 10,
            "y": 5,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_30_ret",
      "archetype": "inspector",
      "speed": 1.91,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 7,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 31,
    "worldId": 4,
    "archetype": "circular_rotunda",
    "shape": "circular_rotunda",
    "isRotunda": true,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "##.........##",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,~...#",
      "W....,,,...~W",
      "#....,,,....#",
      "#....,,,..~.#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,..~.#",
      "#....,,,....#",
      "##.........##",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 13
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.05
    },
    "bonusLoots": [
      {
        "id": "bl_31_0",
        "x": 6,
        "y": 5,
        "kind": "chalice"
      },
      {
        "id": "bl_31_1",
        "x": 3,
        "y": 4,
        "kind": "gem"
      },
      {
        "id": "bl_31_2",
        "x": 5,
        "y": 3,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_31_0",
        "x": 7,
        "y": 1,
        "kind": "alcove"
      },
      {
        "id": "h_31_1",
        "x": 1,
        "y": 10,
        "kind": "wardrobe"
      },
      {
        "id": "h_31_2",
        "x": 11,
        "y": 3,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 6,
        "kind": "compass_floor",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_31_0",
        "archetype": "inspector",
        "speed": 1.76,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 3,
            "y": 8,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_31_1",
        "archetype": "sentry",
        "speed": 1.5,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 5,
            "y": 4,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_31_2",
        "archetype": "patrol",
        "speed": 1.76,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 1,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 90,
    "parTime": 44,
    "tutorialId": null
  },
  {
    "id": 32,
    "worldId": 4,
    "archetype": "grand_cross_pavilion",
    "shape": "grand_cross_pavilion",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#.~..,,,~...#",
      "W..#.,,,.#..W",
      "#..#.,,,.#~.#",
      "#..#.,,,.#..#",
      "#..#.,,,.#..#",
      "#....,,,....#",
      "#..~.,,,....#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 13
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.05
    },
    "bonusLoots": [
      {
        "id": "bl_32_0",
        "x": 5,
        "y": 9,
        "kind": "gem"
      },
      {
        "id": "bl_32_1",
        "x": 8,
        "y": 3,
        "kind": "statuette"
      },
      {
        "id": "bl_32_2",
        "x": 10,
        "y": 11,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_32_0",
        "x": 4,
        "y": 6,
        "kind": "wardrobe"
      },
      {
        "id": "h_32_1",
        "x": 8,
        "y": 7,
        "kind": "curtain"
      },
      {
        "id": "h_32_2",
        "x": 11,
        "y": 6,
        "kind": "alcove"
      }
    ],
    "lureProps": [
      {
        "id": "lp_32",
        "x": 2,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 6,
        "kind": "compass_floor",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_32_0",
        "archetype": "sentry",
        "speed": 1.5,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 1,
            "y": 4,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_32_1",
        "archetype": "patrol",
        "speed": 1.76,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 1,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_32_ret",
      "archetype": "inspector",
      "speed": 1.85,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 82,
    "parTime": 40,
    "tutorialId": null
  },
  {
    "id": 33,
    "worldId": 4,
    "archetype": "circular_rotunda",
    "shape": "circular_rotunda",
    "isRotunda": true,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "##.........##",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "W...~,,,.~..W",
      "#....,,,....#",
      "#....,,,....#",
      "#...~,,,.~..#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "##.........##",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 13
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.05
    },
    "bonusLoots": [
      {
        "id": "bl_33_0",
        "x": 4,
        "y": 8,
        "kind": "statuette"
      },
      {
        "id": "bl_33_1",
        "x": 11,
        "y": 4,
        "kind": "scroll"
      },
      {
        "id": "bl_33_2",
        "x": 7,
        "y": 5,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_33_0",
        "x": 11,
        "y": 2,
        "kind": "curtain"
      },
      {
        "id": "h_33_1",
        "x": 4,
        "y": 1,
        "kind": "alcove"
      },
      {
        "id": "h_33_2",
        "x": 1,
        "y": 4,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 6,
        "kind": "compass_floor",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_33_0",
        "archetype": "patrol",
        "speed": 1.76,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 11,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 11,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_33_1",
        "archetype": "inspector",
        "speed": 1.76,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 5,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 6,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_33_2",
        "archetype": "sentry",
        "speed": 1.5,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 8,
            "y": 1,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 82,
    "parTime": 40,
    "tutorialId": null
  },
  {
    "id": 34,
    "worldId": 4,
    "archetype": "mezzanine_balconies",
    "shape": "mezzanine_balconies",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,~...#",
      "#..#.,,,.#~.#",
      "W....,,,....W",
      "#.#..,#,..#~#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "#..#.,,,~#..#",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 13
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.05
    },
    "bonusLoots": [
      {
        "id": "bl_34_0",
        "x": 4,
        "y": 5,
        "kind": "scroll"
      },
      {
        "id": "bl_34_1",
        "x": 2,
        "y": 4,
        "kind": "purse"
      },
      {
        "id": "bl_34_2",
        "x": 8,
        "y": 7,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_34_0",
        "x": 11,
        "y": 8,
        "kind": "alcove"
      },
      {
        "id": "h_34_1",
        "x": 9,
        "y": 11,
        "kind": "wardrobe"
      },
      {
        "id": "h_34_2",
        "x": 10,
        "y": 1,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_34",
        "x": 4,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 6,
        "kind": "compass_floor",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_34_0",
        "archetype": "inspector",
        "speed": 1.76,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 1,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_34_1",
        "archetype": "sentry",
        "speed": 1.5,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 2,
            "y": 7,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 82,
    "parTime": 40,
    "tutorialId": null
  },
  {
    "id": 35,
    "worldId": 4,
    "archetype": "circular_rotunda",
    "shape": "circular_rotunda",
    "isRotunda": true,
    "isBreather": true,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "##.........##",
      "#....,,,....#",
      "#...~,,,....#",
      "#....,,,....#",
      "W....,,,....W",
      "#....,,,....#",
      "#.~..,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "##.........##",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 13
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.05
    },
    "bonusLoots": [
      {
        "id": "bl_35_0",
        "x": 9,
        "y": 11,
        "kind": "purse"
      },
      {
        "id": "bl_35_1",
        "x": 4,
        "y": 1,
        "kind": "chalice"
      },
      {
        "id": "bl_35_2",
        "x": 9,
        "y": 3,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_35_0",
        "x": 11,
        "y": 7,
        "kind": "wardrobe"
      },
      {
        "id": "h_35_1",
        "x": 1,
        "y": 11,
        "kind": "curtain"
      },
      {
        "id": "h_35_2",
        "x": 1,
        "y": 2,
        "kind": "alcove"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 6,
        "kind": "compass_floor",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_35_0",
        "archetype": "sentry",
        "speed": 1.37,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 3,
            "y": 9,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 3,
            "y": 3,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_35_1",
        "archetype": "patrol",
        "speed": 1.61,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 6,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 82,
    "parTime": 40,
    "tutorialId": null
  },
  {
    "id": 36,
    "worldId": 4,
    "archetype": "grand_cross_pavilion",
    "shape": "grand_cross_pavilion",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "W..#.,,,.#..W",
      "#..#.,,,.#..#",
      "#..#~,,,.#..#",
      "#..#~,,,~#~.#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 13
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.05
    },
    "bonusLoots": [
      {
        "id": "bl_36_0",
        "x": 11,
        "y": 2,
        "kind": "chalice"
      },
      {
        "id": "bl_36_1",
        "x": 1,
        "y": 6,
        "kind": "gem"
      },
      {
        "id": "bl_36_2",
        "x": 5,
        "y": 11,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_36_0",
        "x": 5,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_36_1",
        "x": 1,
        "y": 8,
        "kind": "alcove"
      },
      {
        "id": "h_36_2",
        "x": 10,
        "y": 5,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_36",
        "x": 2,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 6,
        "kind": "compass_floor",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_36_0",
        "archetype": "patrol",
        "speed": 1.76,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 2,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_36_1",
        "archetype": "inspector",
        "speed": 1.76,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 5,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_36_ret",
      "archetype": "inspector",
      "speed": 1.85,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 7,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 74,
    "parTime": 36,
    "tutorialId": null
  },
  {
    "id": 37,
    "worldId": 4,
    "archetype": "observatory_ref_37",
    "shape": "circular_rotunda",
    "isRotunda": true,
    "width": 13,
    "height": 17,
    "grid": [
      "####W#W#W####",
      "##.........##",
      "##.........##",
      "#...........#",
      "#...........#",
      "#..#.....#..#",
      "#...........#",
      "#.....~.....#",
      "#.....~.....#",
      "#..#.....#..#",
      "#...........#",
      "#....,,,....#",
      "##...,,,...##",
      "#####,D,#####",
      "             ",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 13
    },
    "relic": {
      "x": 8,
      "y": 6,
      "lockTime": 1.1
    },
    "bonusLoots": [
      {
        "id": "b37_1",
        "x": 2,
        "y": 5,
        "kind": "astrolabe"
      },
      {
        "id": "b37_2",
        "x": 10,
        "y": 9,
        "kind": "purse"
      },
      {
        "id": "b37_3",
        "x": 2,
        "y": 10,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h37_1",
        "x": 2,
        "y": 8,
        "kind": "alcove"
      },
      {
        "id": "h37_2",
        "x": 10,
        "y": 4,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp37_1",
        "x": 4,
        "y": 9,
        "kind": "clock"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 6,
        "y": 3,
        "kind": "telescope",
        "solid": true
      },
      {
        "x": 10,
        "y": 3,
        "kind": "globe",
        "solid": true
      },
      {
        "x": 2,
        "y": 4,
        "kind": "desk",
        "solid": true
      },
      {
        "x": 6,
        "y": 7,
        "kind": "compass_floor",
        "solid": false
      },
      {
        "x": 2,
        "y": 2,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 2,
        "kind": "candelabra",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g37_1",
        "archetype": "inspector",
        "speed": 1.85,
        "fovDeg": 66,
        "viewDist": 4.1,
        "waypoints": [
          {
            "x": 4,
            "y": 5,
            "waitSec": 0.6
          },
          {
            "x": 4,
            "y": 8,
            "waitSec": 0.6
          },
          {
            "x": 7,
            "y": 9,
            "waitSec": 0.5
          },
          {
            "x": 7,
            "y": 4,
            "waitSec": 0.7
          }
        ]
      },
      {
        "id": "g37_2",
        "archetype": "patrol",
        "speed": 1.9,
        "fovDeg": 64,
        "viewDist": 4,
        "waypoints": [
          {
            "x": 9,
            "y": 4,
            "waitSec": 0.5
          },
          {
            "x": 10,
            "y": 7,
            "waitSec": 0.7
          },
          {
            "x": 9,
            "y": 10,
            "waitSec": 0.6
          },
          {
            "x": 7,
            "y": 10,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "timeLimit": 70,
    "parTime": 34,
    "tutorialId": null
  },
  {
    "id": 38,
    "worldId": 4,
    "archetype": "mezzanine_balconies",
    "shape": "mezzanine_balconies",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#.~#.,,,.#..#",
      "W~...,,,.~..W",
      "#.#..,#,..#.#",
      "#....,,,....#",
      "#....,,,....#",
      "#..~.,,,....#",
      "#..#.,,,.#..#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 13
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.05
    },
    "bonusLoots": [
      {
        "id": "bl_38_0",
        "x": 11,
        "y": 10,
        "kind": "statuette"
      },
      {
        "id": "bl_38_1",
        "x": 6,
        "y": 10,
        "kind": "scroll"
      },
      {
        "id": "bl_38_2",
        "x": 8,
        "y": 9,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_38_0",
        "x": 11,
        "y": 2,
        "kind": "wardrobe"
      },
      {
        "id": "h_38_1",
        "x": 11,
        "y": 9,
        "kind": "curtain"
      },
      {
        "id": "h_38_2",
        "x": 8,
        "y": 1,
        "kind": "alcove"
      }
    ],
    "lureProps": [
      {
        "id": "lp_38",
        "x": 4,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 6,
        "kind": "compass_floor",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_38_0",
        "archetype": "sentry",
        "speed": 1.5,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 8,
            "y": 3,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 2,
            "y": 3,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_38_1",
        "archetype": "patrol",
        "speed": 1.76,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 1,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 6,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 82,
    "parTime": 40,
    "tutorialId": null
  },
  {
    "id": 39,
    "worldId": 4,
    "archetype": "circular_rotunda",
    "shape": "circular_rotunda",
    "isRotunda": true,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "##.........##",
      "#....,,,....#",
      "#....,,,...~#",
      "#....,,,..~.#",
      "W....,,,....W",
      "#~...,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "#~...,,,....#",
      "#....,,,....#",
      "##.........##",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 13
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.05
    },
    "bonusLoots": [
      {
        "id": "bl_39_0",
        "x": 9,
        "y": 9,
        "kind": "scroll"
      },
      {
        "id": "bl_39_1",
        "x": 2,
        "y": 8,
        "kind": "purse"
      },
      {
        "id": "bl_39_2",
        "x": 5,
        "y": 1,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_39_0",
        "x": 11,
        "y": 10,
        "kind": "curtain"
      },
      {
        "id": "h_39_1",
        "x": 1,
        "y": 3,
        "kind": "alcove"
      },
      {
        "id": "h_39_2",
        "x": 7,
        "y": 1,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 6,
        "kind": "compass_floor",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_39_0",
        "archetype": "patrol",
        "speed": 1.76,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 7,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_39_1",
        "archetype": "inspector",
        "speed": 1.76,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_39_2",
        "archetype": "sentry",
        "speed": 1.5,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 3,
            "y": 5,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 82,
    "parTime": 40,
    "tutorialId": null
  },
  {
    "id": 40,
    "worldId": 4,
    "archetype": "grand_cross_pavilion",
    "shape": "grand_cross_pavilion",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": true,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "W..#.,,,.#.~W",
      "#..#.,,,.#..#",
      "#..#.,,,.#~.#",
      "#..#.,,,.#..#",
      "#....,,,~..~#",
      "#....,,,....#",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 13
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.05
    },
    "bonusLoots": [
      {
        "id": "bl_40_0",
        "x": 5,
        "y": 7,
        "kind": "purse"
      },
      {
        "id": "bl_40_1",
        "x": 9,
        "y": 4,
        "kind": "chalice"
      },
      {
        "id": "bl_40_2",
        "x": 3,
        "y": 12,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_40_0",
        "x": 4,
        "y": 5,
        "kind": "alcove"
      },
      {
        "id": "h_40_1",
        "x": 9,
        "y": 9,
        "kind": "wardrobe"
      },
      {
        "id": "h_40_2",
        "x": 8,
        "y": 6,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_40",
        "x": 2,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 6,
        "kind": "compass_floor",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_40_0",
        "archetype": "inspector",
        "speed": 1.88,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 1,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_40_1",
        "archetype": "sentry",
        "speed": 1.6,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 2,
            "y": 5,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_40_2",
        "archetype": "patrol",
        "speed": 1.88,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 6,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_40_ret",
      "archetype": "inspector",
      "speed": 1.97,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 90,
    "parTime": 44,
    "tutorialId": null
  },
  {
    "id": 41,
    "worldId": 5,
    "archetype": "zigzag_suites",
    "shape": "zigzag_suites",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,..~.#",
      "#..###,####.#",
      "W~...,#,~...W",
      "#....,,,....#",
      "#....,#,....#",
      "#..###,####.#",
      "#....,,,....#",
      "#....,,,~...#",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 13
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.1
    },
    "bonusLoots": [
      {
        "id": "bl_41_0",
        "x": 3,
        "y": 3,
        "kind": "chalice"
      },
      {
        "id": "bl_41_1",
        "x": 8,
        "y": 11,
        "kind": "gem"
      },
      {
        "id": "bl_41_2",
        "x": 9,
        "y": 2,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_41_0",
        "x": 4,
        "y": 9,
        "kind": "pillar"
      },
      {
        "id": "h_41_1",
        "x": 1,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_41_2",
        "x": 4,
        "y": 5,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_41_0",
        "archetype": "inspector",
        "speed": 1.82,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 8,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_41_1",
        "archetype": "captain",
        "speed": 1.82,
        "fovDeg": 68,
        "viewDist": 4.3,
        "waypoints": [
          {
            "x": 10,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_41_2",
        "archetype": "sentry",
        "speed": 1.55,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 5,
            "y": 3,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 96,
    "parTime": 47,
    "tutorialId": null
  },
  {
    "id": 42,
    "worldId": 5,
    "archetype": "library_alcoves",
    "shape": "library_alcoves",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 12,
    "height": 16,
    "grid": [
      "###W##W##W##",
      "#..........#",
      "#....,,,...#",
      "#....,,,~..#",
      "#.~.~,,,...#",
      "W..#.,,,#..W",
      "#..#.,,,#..#",
      "#..#.,,,#..#",
      "#~.#.,,,#..#",
      "#....,,,...#",
      "#..~.,,,...#",
      "#....,,,...#",
      "#..........#",
      "#########D##",
      "            ",
      "            "
    ],
    "entry": {
      "x": 9,
      "y": 13
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.1
    },
    "bonusLoots": [
      {
        "id": "bl_42_0",
        "x": 3,
        "y": 10,
        "kind": "gem"
      },
      {
        "id": "bl_42_1",
        "x": 9,
        "y": 9,
        "kind": "statuette"
      },
      {
        "id": "bl_42_2",
        "x": 7,
        "y": 3,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_42_0",
        "x": 10,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_42_1",
        "x": 4,
        "y": 6,
        "kind": "wardrobe"
      },
      {
        "id": "h_42_2",
        "x": 5,
        "y": 1,
        "kind": "pillar"
      }
    ],
    "lureProps": [
      {
        "id": "lp_42",
        "x": 2,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 8,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 10,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_42_0",
        "archetype": "captain",
        "speed": 1.82,
        "fovDeg": 68,
        "viewDist": 4.3,
        "waypoints": [
          {
            "x": 10,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_42_1",
        "archetype": "sentry",
        "speed": 1.55,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 1,
            "y": 3,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 4,
            "y": 3,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_42_2",
        "archetype": "patrol",
        "speed": 1.82,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 2,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 94,
    "parTime": 46,
    "tutorialId": null
  },
  {
    "id": 43,
    "worldId": 5,
    "archetype": "spiral_salon",
    "shape": "spiral_salon",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#..~.,,,....#",
      "#~.######...#",
      "W....,,,..~.W",
      "#....,,,....#",
      "#.~..,,,...~#",
      "#....,,,....#",
      "#...#######.#",
      "#....,,,....#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 13
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.1
    },
    "bonusLoots": [
      {
        "id": "bl_43_0",
        "x": 10,
        "y": 10,
        "kind": "statuette"
      },
      {
        "id": "bl_43_1",
        "x": 1,
        "y": 12,
        "kind": "scroll"
      },
      {
        "id": "bl_43_2",
        "x": 7,
        "y": 7,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_43_0",
        "x": 8,
        "y": 1,
        "kind": "wardrobe"
      },
      {
        "id": "h_43_1",
        "x": 5,
        "y": 5,
        "kind": "pillar"
      },
      {
        "id": "h_43_2",
        "x": 3,
        "y": 9,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_43_0",
        "archetype": "sentry",
        "speed": 1.55,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 4,
            "y": 1,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_43_1",
        "archetype": "patrol",
        "speed": 1.82,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_43_2",
        "archetype": "inspector",
        "speed": 1.82,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 11,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 11,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 96,
    "parTime": 47,
    "tutorialId": null
  },
  {
    "id": 44,
    "worldId": 5,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 12,
    "height": 16,
    "grid": [
      "############",
      "#..........#",
      "W....,,,...W",
      "#.#..,,,.#.#",
      "######,#####",
      "W.~~.,,,...W",
      "#....,,,...#",
      "#.#..,,,.#.#",
      "######,#####",
      "#~~..,,,...#",
      "#~...,,,...#",
      "W....,,,...W",
      "#..........#",
      "######D#####",
      "            ",
      "            "
    ],
    "entry": {
      "x": 6,
      "y": 13
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.1
    },
    "bonusLoots": [
      {
        "id": "bl_44_0",
        "x": 6,
        "y": 4,
        "kind": "scroll"
      },
      {
        "id": "bl_44_1",
        "x": 9,
        "y": 10,
        "kind": "purse"
      },
      {
        "id": "bl_44_2",
        "x": 10,
        "y": 7,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_44_0",
        "x": 7,
        "y": 1,
        "kind": "pillar"
      },
      {
        "id": "h_44_1",
        "x": 7,
        "y": 9,
        "kind": "curtain"
      },
      {
        "id": "h_44_2",
        "x": 3,
        "y": 5,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_44",
        "x": 4,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_44_0",
        "archetype": "patrol",
        "speed": 1.82,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 3,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_44_1",
        "archetype": "inspector",
        "speed": 1.82,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 1,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 6,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_44_2",
        "archetype": "captain",
        "speed": 1.82,
        "fovDeg": 68,
        "viewDist": 4.3,
        "waypoints": [
          {
            "x": 4,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_44_ret",
      "archetype": "inspector",
      "speed": 1.92,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 82,
    "parTime": 40,
    "tutorialId": null
  },
  {
    "id": 45,
    "worldId": 5,
    "archetype": "zigzag_suites",
    "shape": "zigzag_suites",
    "isRotunda": false,
    "isBreather": true,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#..###,####.#",
      "W....,#,....W",
      "#....,,,..~.#",
      "#....,#,....#",
      "#..###,####.#",
      "#....,,,..~.#",
      "#....,,,....#",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 13
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.1
    },
    "bonusLoots": [
      {
        "id": "bl_45_0",
        "x": 8,
        "y": 3,
        "kind": "purse"
      },
      {
        "id": "bl_45_1",
        "x": 1,
        "y": 10,
        "kind": "chalice"
      },
      {
        "id": "bl_45_2",
        "x": 1,
        "y": 2,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_45_0",
        "x": 5,
        "y": 7,
        "kind": "curtain"
      },
      {
        "id": "h_45_1",
        "x": 1,
        "y": 4,
        "kind": "wardrobe"
      },
      {
        "id": "h_45_2",
        "x": 3,
        "y": 9,
        "kind": "pillar"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_45_0",
        "archetype": "inspector",
        "speed": 1.68,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 4,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_45_1",
        "archetype": "captain",
        "speed": 1.68,
        "fovDeg": 68,
        "viewDist": 4.3,
        "waypoints": [
          {
            "x": 9,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 9,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 46,
    "worldId": 5,
    "archetype": "library_alcoves",
    "shape": "library_alcoves",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 12,
    "height": 16,
    "grid": [
      "###W##W##W##",
      "#..........#",
      "#....,,,...#",
      "#~...,,,...#",
      "#.~..,,,...#",
      "W.~#.,,,#..W",
      "#..#.,,,#..#",
      "#..#.,,,#..#",
      "#..#.,,,#..#",
      "#..~.,,,...#",
      "#~...,,,...#",
      "#....,,,...#",
      "#..........#",
      "######D#####",
      "            ",
      "            "
    ],
    "entry": {
      "x": 6,
      "y": 13
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.1
    },
    "bonusLoots": [
      {
        "id": "bl_46_0",
        "x": 3,
        "y": 4,
        "kind": "chalice"
      },
      {
        "id": "bl_46_1",
        "x": 1,
        "y": 10,
        "kind": "gem"
      },
      {
        "id": "bl_46_2",
        "x": 1,
        "y": 6,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_46_0",
        "x": 1,
        "y": 7,
        "kind": "wardrobe"
      },
      {
        "id": "h_46_1",
        "x": 10,
        "y": 9,
        "kind": "pillar"
      },
      {
        "id": "h_46_2",
        "x": 3,
        "y": 9,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_46",
        "x": 2,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_46_0",
        "archetype": "captain",
        "speed": 1.82,
        "fovDeg": 68,
        "viewDist": 4.3,
        "waypoints": [
          {
            "x": 5,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_46_1",
        "archetype": "sentry",
        "speed": 1.55,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 8,
            "y": 4,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 8,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_46_2",
        "archetype": "patrol",
        "speed": 1.82,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 5,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 82,
    "parTime": 40,
    "tutorialId": null
  },
  {
    "id": 47,
    "worldId": 5,
    "archetype": "spiral_salon",
    "shape": "spiral_salon",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#~...,,,....#",
      "#..######...#",
      "W....,,,....W",
      "#....,,,.~..#",
      "#....,,,..~.#",
      "#....,,,~...#",
      "#....,,,..~.#",
      "#...#######.#",
      "#....,,,....#",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 14
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.1
    },
    "bonusLoots": [
      {
        "id": "bl_47_0",
        "x": 3,
        "y": 5,
        "kind": "gem"
      },
      {
        "id": "bl_47_1",
        "x": 10,
        "y": 4,
        "kind": "statuette"
      },
      {
        "id": "bl_47_2",
        "x": 3,
        "y": 9,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_47_0",
        "x": 3,
        "y": 10,
        "kind": "pillar"
      },
      {
        "id": "h_47_1",
        "x": 4,
        "y": 5,
        "kind": "curtain"
      },
      {
        "id": "h_47_2",
        "x": 1,
        "y": 1,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_47_0",
        "archetype": "sentry",
        "speed": 1.55,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 7,
            "y": 3,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_47_1",
        "archetype": "patrol",
        "speed": 1.82,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 11,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 11,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_47_2",
        "archetype": "inspector",
        "speed": 1.82,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 9,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 9,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 98,
    "parTime": 48,
    "tutorialId": null
  },
  {
    "id": 48,
    "worldId": 5,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 12,
    "height": 17,
    "grid": [
      "############",
      "#..........#",
      "W....,,,...W",
      "#.#..,,,.#.#",
      "######,#####",
      "W...~,,,...W",
      "#....,,,...#",
      "#.#..,,,.#.#",
      "W....,,,...W",
      "######,#####",
      "#~~..,,,...#",
      "W.~.~,,,...W",
      "#....,,,...#",
      "#..........#",
      "######D#####",
      "            ",
      "            "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.1
    },
    "bonusLoots": [
      {
        "id": "bl_48_0",
        "x": 7,
        "y": 1,
        "kind": "statuette"
      },
      {
        "id": "bl_48_1",
        "x": 8,
        "y": 12,
        "kind": "scroll"
      },
      {
        "id": "bl_48_2",
        "x": 9,
        "y": 8,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_48_0",
        "x": 10,
        "y": 3,
        "kind": "curtain"
      },
      {
        "id": "h_48_1",
        "x": 4,
        "y": 5,
        "kind": "wardrobe"
      },
      {
        "id": "h_48_2",
        "x": 3,
        "y": 10,
        "kind": "pillar"
      }
    ],
    "lureProps": [
      {
        "id": "lp_48",
        "x": 9,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_48_0",
        "archetype": "patrol",
        "speed": 1.82,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 8,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_48_1",
        "archetype": "inspector",
        "speed": 1.82,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 1,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_48_2",
        "archetype": "captain",
        "speed": 1.82,
        "fovDeg": 68,
        "viewDist": 4.3,
        "waypoints": [
          {
            "x": 7,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_48_ret",
      "archetype": "inspector",
      "speed": 1.92,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 84,
    "parTime": 41,
    "tutorialId": null
  },
  {
    "id": 49,
    "worldId": 5,
    "archetype": "zigzag_suites",
    "shape": "zigzag_suites",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,..~.#",
      "#..###,####~#",
      "W~...,#,....W",
      "#....,,,....#",
      "#....,#,~...#",
      "#....,#,....#",
      "#.~###,####.#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.1
    },
    "bonusLoots": [
      {
        "id": "bl_49_0",
        "x": 1,
        "y": 7,
        "kind": "scroll"
      },
      {
        "id": "bl_49_1",
        "x": 9,
        "y": 8,
        "kind": "purse"
      },
      {
        "id": "bl_49_2",
        "x": 3,
        "y": 12,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_49_0",
        "x": 11,
        "y": 2,
        "kind": "wardrobe"
      },
      {
        "id": "h_49_1",
        "x": 11,
        "y": 6,
        "kind": "pillar"
      },
      {
        "id": "h_49_2",
        "x": 10,
        "y": 10,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_49_0",
        "archetype": "inspector",
        "speed": 1.82,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 4,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_49_1",
        "archetype": "captain",
        "speed": 1.82,
        "fovDeg": 68,
        "viewDist": 4.3,
        "waypoints": [
          {
            "x": 7,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_49_2",
        "archetype": "sentry",
        "speed": 1.55,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 9,
            "y": 3,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 3,
            "y": 3,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 98,
    "parTime": 48,
    "tutorialId": null
  },
  {
    "id": 50,
    "worldId": 5,
    "archetype": "library_alcoves",
    "shape": "library_alcoves",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": true,
    "width": 12,
    "height": 17,
    "grid": [
      "###W##W##W##",
      "#..........#",
      "#....,,,...#",
      "#....,,,...#",
      "#....,,,...#",
      "W....,,,~..W",
      "#..#.,,,#..#",
      "#..#.,,,#~.#",
      "#~.#.,,,#..#",
      "#....,,,...#",
      "#..#.,,,#.~#",
      "#....,,,~..#",
      "#....,,,...#",
      "#..........#",
      "##D#########",
      "            ",
      "            "
    ],
    "entry": {
      "x": 2,
      "y": 14
    },
    "relic": {
      "x": 9,
      "y": 2,
      "lockTime": 1.1
    },
    "bonusLoots": [
      {
        "id": "bl_50_0",
        "x": 1,
        "y": 12,
        "kind": "purse"
      },
      {
        "id": "bl_50_1",
        "x": 4,
        "y": 2,
        "kind": "chalice"
      },
      {
        "id": "bl_50_2",
        "x": 9,
        "y": 5,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_50_0",
        "x": 10,
        "y": 8,
        "kind": "pillar"
      },
      {
        "id": "h_50_1",
        "x": 8,
        "y": 11,
        "kind": "curtain"
      },
      {
        "id": "h_50_2",
        "x": 7,
        "y": 6,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_50",
        "x": 5,
        "y": 6,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 10,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_50_0",
        "archetype": "captain",
        "speed": 1.94,
        "fovDeg": 68,
        "viewDist": 4.3,
        "waypoints": [
          {
            "x": 10,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_50_1",
        "archetype": "sentry",
        "speed": 1.65,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 8,
            "y": 13,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 8,
            "y": 9,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_50_2",
        "archetype": "patrol",
        "speed": 1.94,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 2,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_50_3",
        "archetype": "inspector",
        "speed": 1.94,
        "fovDeg": 62,
        "viewDist": 3.95,
        "waypoints": [
          {
            "x": 1,
            "y": 8,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_50_ret",
      "archetype": "inspector",
      "speed": 2.04,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 105,
    "parTime": 51,
    "tutorialId": null
  },
  {
    "id": 51,
    "worldId": 6,
    "archetype": "twin_atrium_pillars",
    "shape": "twin_atrium_pillars",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#..#.,,,.#~.#",
      "W..~.,,,....W",
      "#~...,,,....#",
      "#.#..,#,..#~#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "#..#.,,,.#~.#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.15
    },
    "bonusLoots": [
      {
        "id": "bl_51_0",
        "x": 6,
        "y": 2,
        "kind": "chalice"
      },
      {
        "id": "bl_51_1",
        "x": 5,
        "y": 6,
        "kind": "gem"
      },
      {
        "id": "bl_51_2",
        "x": 8,
        "y": 11,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_51_0",
        "x": 11,
        "y": 7,
        "kind": "curtain"
      },
      {
        "id": "h_51_1",
        "x": 11,
        "y": 2,
        "kind": "wardrobe"
      },
      {
        "id": "h_51_2",
        "x": 1,
        "y": 2,
        "kind": "pillar"
      },
      {
        "id": "h_51_3",
        "x": 6,
        "y": 8,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_51_0",
        "archetype": "sentry",
        "speed": 1.61,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 9,
            "y": 8,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 9,
            "y": 2,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_51_1",
        "archetype": "patrol",
        "speed": 1.89,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 7,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_51_2",
        "archetype": "inspector",
        "speed": 1.89,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 1,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 52,
    "worldId": 6,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W....,,,....W",
      "#~...,,,....#",
      "#..###,###..#",
      "W....,,,....W",
      "#.L..L,,L...#",
      "#....,,,....#",
      "W....,,,....W",
      "#~.~~,,,....#",
      "#....,,,...~#",
      "W....,,,....W",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.15
    },
    "bonusLoots": [
      {
        "id": "bl_52_0",
        "x": 1,
        "y": 3,
        "kind": "gem"
      },
      {
        "id": "bl_52_1",
        "x": 5,
        "y": 3,
        "kind": "statuette"
      },
      {
        "id": "bl_52_2",
        "x": 8,
        "y": 2,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_52_0",
        "x": 10,
        "y": 2,
        "kind": "wardrobe"
      },
      {
        "id": "h_52_1",
        "x": 2,
        "y": 2,
        "kind": "pillar"
      },
      {
        "id": "h_52_2",
        "x": 4,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_52_3",
        "x": 11,
        "y": 13,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_52",
        "x": 3,
        "y": 7,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_52_0",
        "archetype": "patrol",
        "speed": 1.89,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 10,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_52_1",
        "archetype": "inspector",
        "speed": 1.89,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 2,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 2,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_52_2",
        "archetype": "captain",
        "speed": 1.89,
        "fovDeg": 68,
        "viewDist": 4.41,
        "waypoints": [
          {
            "x": 10,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_52_ret",
      "archetype": "captain",
      "speed": 1.98,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 3,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 9,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 53,
    "worldId": 6,
    "archetype": "vault_antechamber",
    "shape": "vault_antechamber",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#.~###,###..#",
      "W..#.,,,~#..W",
      "#..#~,,,.#~.#",
      "#....,,,....#",
      "#..#.,,,.#..#",
      "#..#.,,,.#..#",
      "#..#~,,,.#..#",
      "#..###,###..#",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 14
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.15
    },
    "bonusLoots": [
      {
        "id": "bl_53_0",
        "x": 3,
        "y": 3,
        "kind": "statuette"
      },
      {
        "id": "bl_53_1",
        "x": 5,
        "y": 13,
        "kind": "scroll"
      },
      {
        "id": "bl_53_2",
        "x": 8,
        "y": 12,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_53_0",
        "x": 11,
        "y": 4,
        "kind": "pillar"
      },
      {
        "id": "h_53_1",
        "x": 10,
        "y": 9,
        "kind": "curtain"
      },
      {
        "id": "h_53_2",
        "x": 4,
        "y": 5,
        "kind": "wardrobe"
      },
      {
        "id": "h_53_3",
        "x": 1,
        "y": 11,
        "kind": "pillar"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_53_0",
        "archetype": "inspector",
        "speed": 1.89,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 1,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_53_1",
        "archetype": "captain",
        "speed": 1.89,
        "fovDeg": 68,
        "viewDist": 4.41,
        "waypoints": [
          {
            "x": 2,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_53_2",
        "archetype": "sentry",
        "speed": 1.61,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 2,
            "y": 10,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 2,
            "y": 4,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 84,
    "parTime": 41,
    "tutorialId": null
  },
  {
    "id": 54,
    "worldId": 6,
    "archetype": "double_wing_corridor",
    "shape": "double_wing_corridor",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#..#######..#",
      "W~...,,,...~W",
      "#.~..,,,....#",
      "#.L..L,,L...#",
      "#....,,,....#",
      "#~.###,####.#",
      "#....,,,..~.#",
      "#....,,,....#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.15
    },
    "bonusLoots": [
      {
        "id": "bl_54_0",
        "x": 5,
        "y": 10,
        "kind": "scroll"
      },
      {
        "id": "bl_54_1",
        "x": 8,
        "y": 12,
        "kind": "purse"
      },
      {
        "id": "bl_54_2",
        "x": 4,
        "y": 1,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_54_0",
        "x": 10,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_54_1",
        "x": 1,
        "y": 9,
        "kind": "wardrobe"
      },
      {
        "id": "h_54_2",
        "x": 11,
        "y": 13,
        "kind": "pillar"
      },
      {
        "id": "h_54_3",
        "x": 5,
        "y": 1,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_54",
        "x": 8,
        "y": 6,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_54_0",
        "archetype": "captain",
        "speed": 1.89,
        "fovDeg": 68,
        "viewDist": 4.41,
        "waypoints": [
          {
            "x": 11,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 11,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_54_1",
        "archetype": "sentry",
        "speed": 1.61,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 10,
            "y": 2,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 4,
            "y": 2,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_54_2",
        "archetype": "patrol",
        "speed": 1.89,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 4,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 55,
    "worldId": 6,
    "archetype": "twin_atrium_pillars",
    "shape": "twin_atrium_pillars",
    "isRotunda": false,
    "isBreather": true,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#..#.,,,.#..#",
      "W....,,,....W",
      "#....,,,....#",
      "#.#..,#,..#.#",
      "#.~..,,,....#",
      "#....,,,....#",
      "#....,,,~...#",
      "#..#.,,,.#..#",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.15
    },
    "bonusLoots": [
      {
        "id": "bl_55_0",
        "x": 4,
        "y": 6,
        "kind": "purse"
      },
      {
        "id": "bl_55_1",
        "x": 8,
        "y": 2,
        "kind": "chalice"
      },
      {
        "id": "bl_55_2",
        "x": 7,
        "y": 12,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_55_0",
        "x": 10,
        "y": 1,
        "kind": "wardrobe"
      },
      {
        "id": "h_55_1",
        "x": 1,
        "y": 1,
        "kind": "pillar"
      },
      {
        "id": "h_55_2",
        "x": 11,
        "y": 8,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_55_0",
        "archetype": "sentry",
        "speed": 1.48,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 4,
            "y": 6,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_55_1",
        "archetype": "patrol",
        "speed": 1.74,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 9,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 9,
            "y": 6,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 84,
    "parTime": 41,
    "tutorialId": null
  },
  {
    "id": 56,
    "worldId": 6,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W....,,,....W",
      "#....,,,....#",
      "#..###,###..#",
      "W~...,,,.~..W",
      "#.L..L,,L..~#",
      "#..~.,,,~...#",
      "W....,,,....W",
      "#....,,,....#",
      "#..~.,,,....#",
      "W....,,,....W",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 14
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.15
    },
    "bonusLoots": [
      {
        "id": "bl_56_0",
        "x": 1,
        "y": 2,
        "kind": "chalice"
      },
      {
        "id": "bl_56_1",
        "x": 6,
        "y": 3,
        "kind": "gem"
      },
      {
        "id": "bl_56_2",
        "x": 6,
        "y": 8,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_56_0",
        "x": 1,
        "y": 5,
        "kind": "pillar"
      },
      {
        "id": "h_56_1",
        "x": 1,
        "y": 13,
        "kind": "curtain"
      },
      {
        "id": "h_56_2",
        "x": 11,
        "y": 4,
        "kind": "wardrobe"
      },
      {
        "id": "h_56_3",
        "x": 1,
        "y": 10,
        "kind": "pillar"
      }
    ],
    "lureProps": [
      {
        "id": "lp_56",
        "x": 3,
        "y": 7,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_56_0",
        "archetype": "patrol",
        "speed": 1.89,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 3,
            "y": 13,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_56_1",
        "archetype": "inspector",
        "speed": 1.89,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 4,
            "y": 13,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 7,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_56_2",
        "archetype": "captain",
        "speed": 1.89,
        "fovDeg": 68,
        "viewDist": 4.41,
        "waypoints": [
          {
            "x": 3,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_56_ret",
      "archetype": "captain",
      "speed": 1.98,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 3,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 6,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 84,
    "parTime": 41,
    "tutorialId": null
  },
  {
    "id": 57,
    "worldId": 6,
    "archetype": "vault_antechamber",
    "shape": "vault_antechamber",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#..###,###..#",
      "W..#.,,,~#..W",
      "#.~#.,,,.#..#",
      "#....,,,~...#",
      "#..#~,,,.#..#",
      "#..#.,,,.#..#",
      "#..#.,,,.#..#",
      "#.~###,###.~#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.15
    },
    "bonusLoots": [
      {
        "id": "bl_57_0",
        "x": 4,
        "y": 2,
        "kind": "gem"
      },
      {
        "id": "bl_57_1",
        "x": 4,
        "y": 6,
        "kind": "statuette"
      },
      {
        "id": "bl_57_2",
        "x": 10,
        "y": 10,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_57_0",
        "x": 3,
        "y": 12,
        "kind": "curtain"
      },
      {
        "id": "h_57_1",
        "x": 11,
        "y": 11,
        "kind": "wardrobe"
      },
      {
        "id": "h_57_2",
        "x": 2,
        "y": 8,
        "kind": "pillar"
      },
      {
        "id": "h_57_3",
        "x": 8,
        "y": 10,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_57_0",
        "archetype": "inspector",
        "speed": 1.89,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 11,
            "y": 13,
            "waitSec": 0.65
          },
          {
            "x": 11,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 11,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_57_1",
        "archetype": "captain",
        "speed": 1.89,
        "fovDeg": 68,
        "viewDist": 4.41,
        "waypoints": [
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_57_2",
        "archetype": "sentry",
        "speed": 1.61,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 6,
            "y": 2,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 58,
    "worldId": 6,
    "archetype": "double_wing_corridor",
    "shape": "double_wing_corridor",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#.~..,,,....#",
      "#.~#######..#",
      "W....,,,....W",
      "#....,,,~...#",
      "#.L..L,,L...#",
      "#....,,,..~.#",
      "#..###,####.#",
      "#....,,,~...#",
      "#....,,,~...#",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.15
    },
    "bonusLoots": [
      {
        "id": "bl_58_0",
        "x": 11,
        "y": 3,
        "kind": "statuette"
      },
      {
        "id": "bl_58_1",
        "x": 9,
        "y": 13,
        "kind": "scroll"
      },
      {
        "id": "bl_58_2",
        "x": 9,
        "y": 1,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_58_0",
        "x": 5,
        "y": 5,
        "kind": "wardrobe"
      },
      {
        "id": "h_58_1",
        "x": 1,
        "y": 7,
        "kind": "pillar"
      },
      {
        "id": "h_58_2",
        "x": 10,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_58_3",
        "x": 3,
        "y": 10,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_58",
        "x": 8,
        "y": 6,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_58_0",
        "archetype": "captain",
        "speed": 1.89,
        "fovDeg": 68,
        "viewDist": 4.41,
        "waypoints": [
          {
            "x": 11,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_58_1",
        "archetype": "sentry",
        "speed": 1.61,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 5,
            "y": 6,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_58_2",
        "archetype": "patrol",
        "speed": 1.89,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 6,
            "y": 13,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 59,
    "worldId": 6,
    "archetype": "twin_atrium_pillars",
    "shape": "twin_atrium_pillars",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,..~.#",
      "#..#.,,,.#~.#",
      "W....,,,....W",
      "#....,,,...~#",
      "#.#.~,#,..#.#",
      "#....,,,....#",
      "#....,,,..~.#",
      "#....,,,..~.#",
      "#..#.,,,.#..#",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 14
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.15
    },
    "bonusLoots": [
      {
        "id": "bl_59_0",
        "x": 6,
        "y": 9,
        "kind": "scroll"
      },
      {
        "id": "bl_59_1",
        "x": 6,
        "y": 4,
        "kind": "purse"
      },
      {
        "id": "bl_59_2",
        "x": 4,
        "y": 1,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_59_0",
        "x": 10,
        "y": 8,
        "kind": "pillar"
      },
      {
        "id": "h_59_1",
        "x": 1,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_59_2",
        "x": 11,
        "y": 2,
        "kind": "wardrobe"
      },
      {
        "id": "h_59_3",
        "x": 1,
        "y": 6,
        "kind": "pillar"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_59_0",
        "archetype": "sentry",
        "speed": 1.61,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 5,
            "y": 12,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 5,
            "y": 6,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_59_1",
        "archetype": "patrol",
        "speed": 1.89,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 2,
            "y": 13,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 8,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_59_2",
        "archetype": "inspector",
        "speed": 1.89,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 8,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 60,
    "worldId": 6,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": true,
    "width": 15,
    "height": 19,
    "grid": [
      " ############# ",
      "# #.........# #",
      "#.....,,,.....#",
      "W.....,,,.....W",
      "#.~...,,,.~...#",
      "#..####,####..#",
      "W.....,,,.....W",
      "#.....,,,.....#",
      "#.L..L,,L..L..#",
      "W.....,,,.....W",
      "#.~..~,,,.....#",
      "#.....,,,.....#",
      "W.....,,,.....W",
      "#....~,,,..~..#",
      "#.....,,,.....#",
      "#.............#",
      "#######D#######",
      "               ",
      "               "
    ],
    "entry": {
      "x": 7,
      "y": 16
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.15
    },
    "bonusLoots": [
      {
        "id": "bl_60_0",
        "x": 7,
        "y": 8,
        "kind": "purse"
      },
      {
        "id": "bl_60_1",
        "x": 6,
        "y": 2,
        "kind": "chalice"
      },
      {
        "id": "bl_60_2",
        "x": 2,
        "y": 13,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_60_0",
        "x": 5,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_60_1",
        "x": 13,
        "y": 15,
        "kind": "wardrobe"
      },
      {
        "id": "h_60_2",
        "x": 9,
        "y": 6,
        "kind": "pillar"
      },
      {
        "id": "h_60_3",
        "x": 1,
        "y": 14,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_60",
        "x": 1,
        "y": 8,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 8,
        "period": 4.2,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 8,
        "period": 4.2,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 8,
        "period": 4.2,
        "duty": 0.45,
        "phase": 2.5999999999999996
      },
      {
        "x": 11,
        "y": 8,
        "period": 4.2,
        "duty": 0.45,
        "phase": 1.6999999999999993
      }
    ],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 13,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 6,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 8,
        "y": 16,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_60_0",
        "archetype": "patrol",
        "speed": 2.01,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 1,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_60_1",
        "archetype": "inspector",
        "speed": 2.01,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 12,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 12,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_60_2",
        "archetype": "captain",
        "speed": 2.01,
        "fovDeg": 68,
        "viewDist": 4.41,
        "waypoints": [
          {
            "x": 5,
            "y": 13,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_60_3",
        "archetype": "sentry",
        "speed": 1.71,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 5,
            "y": 10,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 5,
            "y": 4,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_60_ret",
      "archetype": "captain",
      "speed": 2.11,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 7,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 105,
    "parTime": 51,
    "tutorialId": null
  },
  {
    "id": 61,
    "worldId": 7,
    "archetype": "mezzanine_balconies",
    "shape": "mezzanine_balconies",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#..~.,,,....#",
      "#.~#.,,,.#..#",
      "W....,,,....W",
      "#....,,,....#",
      "#~#..,#,.~#.#",
      "#....,,,....#",
      "#....,,,...~#",
      "#....,,,....#",
      "#..#.,,,.#~.#",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.2
    },
    "bonusLoots": [
      {
        "id": "bl_61_0",
        "x": 7,
        "y": 12,
        "kind": "chalice"
      },
      {
        "id": "bl_61_1",
        "x": 1,
        "y": 7,
        "kind": "gem"
      },
      {
        "id": "bl_61_2",
        "x": 2,
        "y": 12,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_61_0",
        "x": 1,
        "y": 13,
        "kind": "wardrobe"
      },
      {
        "id": "h_61_1",
        "x": 11,
        "y": 7,
        "kind": "pillar"
      },
      {
        "id": "h_61_2",
        "x": 2,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_61_3",
        "x": 8,
        "y": 4,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_61_0",
        "archetype": "inspector",
        "speed": 1.96,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 2,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_61_1",
        "archetype": "captain",
        "speed": 1.96,
        "fovDeg": 68,
        "viewDist": 4.52,
        "waypoints": [
          {
            "x": 5,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 4,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_61_2",
        "archetype": "sentry",
        "speed": 1.66,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 10,
            "y": 10,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 10,
            "y": 4,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 62,
    "worldId": 7,
    "archetype": "u_gallery_courtyard",
    "shape": "u_gallery_courtyard",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#..~.,,,~..~#",
      "#..###,###..#",
      "W..#~,,,~#..W",
      "#..#.,,,.#..#",
      "#.L..L,,~...#",
      "#..#.,,,.#..#",
      "#..#.,,,.#..#",
      "#..#.,,,.#..#",
      "#..###,###..#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.2
    },
    "bonusLoots": [
      {
        "id": "bl_62_0",
        "x": 11,
        "y": 9,
        "kind": "gem"
      },
      {
        "id": "bl_62_1",
        "x": 11,
        "y": 6,
        "kind": "statuette"
      },
      {
        "id": "bl_62_2",
        "x": 8,
        "y": 5,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_62_0",
        "x": 8,
        "y": 10,
        "kind": "pillar"
      },
      {
        "id": "h_62_1",
        "x": 11,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_62_2",
        "x": 6,
        "y": 11,
        "kind": "wardrobe"
      },
      {
        "id": "h_62_3",
        "x": 1,
        "y": 3,
        "kind": "pillar"
      }
    ],
    "lureProps": [
      {
        "id": "lp_62",
        "x": 7,
        "y": 6,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 0.5
      }
    ],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_62_0",
        "archetype": "captain",
        "speed": 1.96,
        "fovDeg": 68,
        "viewDist": 4.52,
        "waypoints": [
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_62_1",
        "archetype": "sentry",
        "speed": 1.66,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 9,
            "y": 13,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 9,
            "y": 7,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_62_2",
        "archetype": "patrol",
        "speed": 1.96,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 1,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 63,
    "worldId": 7,
    "archetype": "grand_cross_pavilion",
    "shape": "grand_cross_pavilion",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,~.~.#",
      "#....,,,....#",
      "W....,,,....W",
      "#..#.,,,.#..#",
      "#..#.,,,~#..#",
      "#..#~,,,.#..#",
      "#~...,,,....#",
      "#..#.,,,.#~.#",
      "#....,,,....#",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 14
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.2
    },
    "bonusLoots": [
      {
        "id": "bl_63_0",
        "x": 7,
        "y": 9,
        "kind": "statuette"
      },
      {
        "id": "bl_63_1",
        "x": 11,
        "y": 10,
        "kind": "scroll"
      },
      {
        "id": "bl_63_2",
        "x": 4,
        "y": 10,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_63_0",
        "x": 8,
        "y": 7,
        "kind": "curtain"
      },
      {
        "id": "h_63_1",
        "x": 11,
        "y": 2,
        "kind": "wardrobe"
      },
      {
        "id": "h_63_2",
        "x": 4,
        "y": 7,
        "kind": "pillar"
      },
      {
        "id": "h_63_3",
        "x": 11,
        "y": 12,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_63_0",
        "archetype": "sentry",
        "speed": 1.66,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 4,
            "y": 11,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 4,
            "y": 5,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_63_1",
        "archetype": "patrol",
        "speed": 1.96,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 8,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 4,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_63_2",
        "archetype": "inspector",
        "speed": 1.96,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 7,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 84,
    "parTime": 41,
    "tutorialId": null
  },
  {
    "id": 64,
    "worldId": 7,
    "archetype": "circular_rotunda",
    "shape": "circular_rotunda",
    "isRotunda": true,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "##.........##",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "W....,,,....W",
      "#....,,,....#",
      "#.L..L,,L...#",
      "#~...,,,..~.#",
      "#.~~.,,,....#",
      "#....,,,....#",
      "#...~,,,...~#",
      "#....,,,....#",
      "##.........##",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.2
    },
    "bonusLoots": [
      {
        "id": "bl_64_0",
        "x": 1,
        "y": 4,
        "kind": "scroll"
      },
      {
        "id": "bl_64_1",
        "x": 6,
        "y": 1,
        "kind": "purse"
      },
      {
        "id": "bl_64_2",
        "x": 7,
        "y": 5,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_64_0",
        "x": 11,
        "y": 9,
        "kind": "wardrobe"
      },
      {
        "id": "h_64_1",
        "x": 1,
        "y": 7,
        "kind": "pillar"
      },
      {
        "id": "h_64_2",
        "x": 8,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_64_3",
        "x": 1,
        "y": 12,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_64",
        "x": 8,
        "y": 6,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_64_0",
        "archetype": "patrol",
        "speed": 1.96,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 10,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_64_1",
        "archetype": "inspector",
        "speed": 1.96,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 11,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 11,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_64_2",
        "archetype": "captain",
        "speed": 1.96,
        "fovDeg": 68,
        "viewDist": 4.52,
        "waypoints": [
          {
            "x": 6,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_64_ret",
      "archetype": "captain",
      "speed": 2.05,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 2,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 8,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 65,
    "worldId": 7,
    "archetype": "mezzanine_balconies",
    "shape": "mezzanine_balconies",
    "isRotunda": false,
    "isBreather": true,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#..#.,,,.#..#",
      "W....,,,....W",
      "#....,,,....#",
      "#.#~.,#,..#.#",
      "#....,,,....#",
      "#....,,,...~#",
      "#....,,,....#",
      "#..#.,,,.#..#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.2
    },
    "bonusLoots": [
      {
        "id": "bl_65_0",
        "x": 5,
        "y": 8,
        "kind": "purse"
      },
      {
        "id": "bl_65_1",
        "x": 2,
        "y": 2,
        "kind": "chalice"
      },
      {
        "id": "bl_65_2",
        "x": 1,
        "y": 8,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_65_0",
        "x": 1,
        "y": 2,
        "kind": "pillar"
      },
      {
        "id": "h_65_1",
        "x": 10,
        "y": 11,
        "kind": "curtain"
      },
      {
        "id": "h_65_2",
        "x": 8,
        "y": 4,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_65_0",
        "archetype": "inspector",
        "speed": 1.81,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 3,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_65_1",
        "archetype": "captain",
        "speed": 1.81,
        "fovDeg": 68,
        "viewDist": 4.52,
        "waypoints": [
          {
            "x": 1,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 84,
    "parTime": 41,
    "tutorialId": null
  },
  {
    "id": 66,
    "worldId": 7,
    "archetype": "u_gallery_courtyard",
    "shape": "u_gallery_courtyard",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#..~.,,,~...#",
      "#..###,###..#",
      "W..#.,,,~#..W",
      "#..#.,,,.#..#",
      "#.L..L,,L...#",
      "#..#~,,,.#..#",
      "#..#.,,,~#..#",
      "#..#~,,,.#..#",
      "#..###,###..#",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 14
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.2
    },
    "bonusLoots": [
      {
        "id": "bl_66_0",
        "x": 7,
        "y": 7,
        "kind": "chalice"
      },
      {
        "id": "bl_66_1",
        "x": 1,
        "y": 7,
        "kind": "gem"
      },
      {
        "id": "bl_66_2",
        "x": 4,
        "y": 8,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_66_0",
        "x": 4,
        "y": 12,
        "kind": "curtain"
      },
      {
        "id": "h_66_1",
        "x": 11,
        "y": 13,
        "kind": "wardrobe"
      },
      {
        "id": "h_66_2",
        "x": 11,
        "y": 4,
        "kind": "pillar"
      },
      {
        "id": "h_66_3",
        "x": 1,
        "y": 6,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_66",
        "x": 6,
        "y": 6,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 7,
        "period": 4.2,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_66_0",
        "archetype": "captain",
        "speed": 1.96,
        "fovDeg": 68,
        "viewDist": 4.52,
        "waypoints": [
          {
            "x": 2,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_66_1",
        "archetype": "sentry",
        "speed": 1.66,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 2,
            "y": 4,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_66_2",
        "archetype": "patrol",
        "speed": 1.96,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 11,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 11,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 84,
    "parTime": 41,
    "tutorialId": null
  },
  {
    "id": 67,
    "worldId": 7,
    "archetype": "grand_cross_pavilion",
    "shape": "grand_cross_pavilion",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,..~.#",
      "W....,,,.~..W",
      "#.~#.,,,.#..#",
      "#..#.,,,.#~.#",
      "#.~#.,,,.#~.#",
      "#....,,,....#",
      "#..#.,,,.#..#",
      "#....,,,....#",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.2
    },
    "bonusLoots": [
      {
        "id": "bl_67_0",
        "x": 8,
        "y": 2,
        "kind": "gem"
      },
      {
        "id": "bl_67_1",
        "x": 10,
        "y": 5,
        "kind": "statuette"
      },
      {
        "id": "bl_67_2",
        "x": 8,
        "y": 13,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_67_0",
        "x": 1,
        "y": 1,
        "kind": "wardrobe"
      },
      {
        "id": "h_67_1",
        "x": 11,
        "y": 4,
        "kind": "pillar"
      },
      {
        "id": "h_67_2",
        "x": 10,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_67_3",
        "x": 5,
        "y": 1,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_67_0",
        "archetype": "sentry",
        "speed": 1.66,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 7,
            "y": 4,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 7,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_67_1",
        "archetype": "patrol",
        "speed": 1.96,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 11,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_67_2",
        "archetype": "inspector",
        "speed": 1.96,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 3,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 68,
    "worldId": 7,
    "archetype": "opera_ref_68",
    "shape": "opera_auditorium",
    "width": 13,
    "height": 18,
    "grid": [
      "###W##D##W###",
      "#....,,,....#",
      "#.,,,,,,,,,.#",
      "#....,,,....#",
      "##...,,,...##",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "##...,,,...##",
      "#....,,,....#",
      "#....~,~....#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "#############",
      "             ",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 0
    },
    "relic": {
      "x": 6,
      "y": 6,
      "lockTime": 1.2
    },
    "bonusLoots": [
      {
        "id": "b68_1",
        "x": 2,
        "y": 12,
        "kind": "mask"
      },
      {
        "id": "b68_2",
        "x": 10,
        "y": 12,
        "kind": "purse"
      },
      {
        "id": "b68_3",
        "x": 11,
        "y": 6,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h68_1",
        "x": 2,
        "y": 3,
        "kind": "curtain"
      },
      {
        "id": "h68_2",
        "x": 10,
        "y": 3,
        "kind": "curtain"
      },
      {
        "id": "h68_3",
        "x": 2,
        "y": 9,
        "kind": "alcove"
      }
    ],
    "lureProps": [
      {
        "id": "lp68_1",
        "x": 9,
        "y": 10,
        "kind": "bell"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 4,
        "y": 5,
        "kind": "seats_row",
        "solid": true
      },
      {
        "x": 4,
        "y": 7,
        "kind": "seats_row",
        "solid": true
      },
      {
        "x": 8,
        "y": 5,
        "kind": "seats_row",
        "solid": true
      },
      {
        "x": 8,
        "y": 7,
        "kind": "seats_row",
        "solid": true
      },
      {
        "x": 4,
        "y": 11,
        "kind": "desk",
        "solid": true
      },
      {
        "x": 8,
        "y": 11,
        "kind": "desk",
        "solid": true
      },
      {
        "x": 2,
        "y": 7,
        "kind": "bust",
        "solid": true
      },
      {
        "x": 10,
        "y": 9,
        "kind": "display_case",
        "solid": true
      },
      {
        "x": 6,
        "y": 2,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g68_1",
        "archetype": "patrol",
        "speed": 1.95,
        "fovDeg": 65,
        "viewDist": 4.1,
        "waypoints": [
          {
            "x": 3,
            "y": 3,
            "waitSec": 0.5
          },
          {
            "x": 3,
            "y": 8,
            "waitSec": 0.6
          },
          {
            "x": 2,
            "y": 8,
            "waitSec": 0.5
          },
          {
            "x": 3,
            "y": 4,
            "waitSec": 0.5
          }
        ]
      },
      {
        "id": "g68_2",
        "archetype": "captain",
        "speed": 2.05,
        "fovDeg": 68,
        "viewDist": 4.3,
        "waypoints": [
          {
            "x": 9,
            "y": 2,
            "waitSec": 0.6
          },
          {
            "x": 10,
            "y": 6,
            "waitSec": 0.5
          },
          {
            "x": 9,
            "y": 9,
            "waitSec": 0.6
          },
          {
            "x": 7,
            "y": 9,
            "waitSec": 0.5
          }
        ]
      },
      {
        "id": "g68_3",
        "archetype": "inspector",
        "speed": 1.9,
        "fovDeg": 64,
        "viewDist": 4,
        "waypoints": [
          {
            "x": 6,
            "y": 10,
            "waitSec": 0.7
          },
          {
            "x": 9,
            "y": 12,
            "waitSec": 0.6
          },
          {
            "x": 3,
            "y": 12,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g68_ret",
      "archetype": "captain",
      "speed": 2,
      "fovDeg": 66,
      "viewDist": 4,
      "waypoints": [
        {
          "x": 5,
          "y": 3,
          "waitSec": 0.5
        },
        {
          "x": 7,
          "y": 3,
          "waitSec": 0.5
        },
        {
          "x": 7,
          "y": 9,
          "waitSec": 0.5
        },
        {
          "x": 5,
          "y": 9,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 72,
    "parTime": 35,
    "tutorialId": null
  },
  {
    "id": 69,
    "worldId": 7,
    "archetype": "mezzanine_balconies",
    "shape": "mezzanine_balconies",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#..#.,,,.#..#",
      "W....,,,....W",
      "#....,,,....#",
      "#.#..,#,..#.#",
      "#..~.,,,....#",
      "#....,,,~~..#",
      "#..~.,,,...~#",
      "#~.#.,,,.#..#",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 14
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.2
    },
    "bonusLoots": [
      {
        "id": "bl_69_0",
        "x": 1,
        "y": 1,
        "kind": "scroll"
      },
      {
        "id": "bl_69_1",
        "x": 11,
        "y": 8,
        "kind": "purse"
      },
      {
        "id": "bl_69_2",
        "x": 7,
        "y": 13,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_69_0",
        "x": 9,
        "y": 5,
        "kind": "curtain"
      },
      {
        "id": "h_69_1",
        "x": 1,
        "y": 7,
        "kind": "wardrobe"
      },
      {
        "id": "h_69_2",
        "x": 2,
        "y": 11,
        "kind": "pillar"
      },
      {
        "id": "h_69_3",
        "x": 11,
        "y": 13,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_69_0",
        "archetype": "inspector",
        "speed": 1.96,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 8,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_69_1",
        "archetype": "captain",
        "speed": 1.96,
        "fovDeg": 68,
        "viewDist": 4.52,
        "waypoints": [
          {
            "x": 8,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_69_2",
        "archetype": "sentry",
        "speed": 1.66,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 1,
            "y": 9,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 70,
    "worldId": 7,
    "archetype": "u_gallery_courtyard",
    "shape": "u_gallery_courtyard",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": true,
    "width": 15,
    "height": 19,
    "grid": [
      "###W###W###W###",
      "#.............#",
      "#.....,,,.....#",
      "#.....,,,..~~~#",
      "#..####,####..#",
      "#..#..,,,..#..#",
      "W..#..,,,.~#..W",
      "#..#..,,,..#..#",
      "#.L..L,,L..~..#",
      "#..#..,,,.~#..#",
      "#..#..,,,..#..#",
      "#..#..,,,..#..#",
      "#..#..,,,..#..#",
      "#..####,####~.#",
      "#.....,,,.....#",
      "#.............#",
      "############D##",
      "               ",
      "               "
    ],
    "entry": {
      "x": 12,
      "y": 16
    },
    "relic": {
      "x": 7,
      "y": 2,
      "lockTime": 1.2
    },
    "bonusLoots": [
      {
        "id": "bl_70_0",
        "x": 13,
        "y": 1,
        "kind": "purse"
      },
      {
        "id": "bl_70_1",
        "x": 5,
        "y": 7,
        "kind": "chalice"
      },
      {
        "id": "bl_70_2",
        "x": 4,
        "y": 1,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_70_0",
        "x": 4,
        "y": 9,
        "kind": "wardrobe"
      },
      {
        "id": "h_70_1",
        "x": 12,
        "y": 7,
        "kind": "pillar"
      },
      {
        "id": "h_70_2",
        "x": 4,
        "y": 5,
        "kind": "curtain"
      },
      {
        "id": "h_70_3",
        "x": 10,
        "y": 6,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_70",
        "x": 7,
        "y": 7,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 8,
        "period": 4.2,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 8,
        "period": 4.2,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 8,
        "period": 4.2,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 13,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 13,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_70_0",
        "archetype": "captain",
        "speed": 2.08,
        "fovDeg": 68,
        "viewDist": 4.52,
        "waypoints": [
          {
            "x": 4,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_70_1",
        "archetype": "sentry",
        "speed": 1.76,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 5,
            "y": 12,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 5,
            "y": 6,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_70_2",
        "archetype": "patrol",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 5,
            "y": 15,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 3,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_70_3",
        "archetype": "inspector",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 10,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 2,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_70_ret",
      "archetype": "captain",
      "speed": 2.18,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 105,
    "parTime": 51,
    "tutorialId": null
  },
  {
    "id": 71,
    "worldId": 8,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 9,
    "height": 19,
    "grid": [
      "#########",
      "#.......#",
      "W..,,,..W",
      "#.#,,,#.#",
      "#..,,,~.#",
      "####,####",
      "#.~,,,..#",
      "#.~,,,..#",
      "W.#,,,#.W",
      "#..,,,~.#",
      "####,####",
      "W.~,,,..W",
      "#~.,,,..#",
      "#~.,,,..#",
      "W..,,,..W",
      "#.......#",
      "####D####",
      "         ",
      "         "
    ],
    "entry": {
      "x": 4,
      "y": 16
    },
    "relic": {
      "x": 4,
      "y": 2,
      "lockTime": 1.25
    },
    "bonusLoots": [
      {
        "id": "bl_71_0",
        "x": 3,
        "y": 11,
        "kind": "chalice"
      },
      {
        "id": "bl_71_1",
        "x": 3,
        "y": 4,
        "kind": "gem"
      },
      {
        "id": "bl_71_2",
        "x": 7,
        "y": 8,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_71_0",
        "x": 6,
        "y": 4,
        "kind": "curtain"
      },
      {
        "id": "h_71_1",
        "x": 1,
        "y": 4,
        "kind": "alcove"
      },
      {
        "id": "h_71_2",
        "x": 3,
        "y": 6,
        "kind": "curtain"
      },
      {
        "id": "h_71_3",
        "x": 5,
        "y": 11,
        "kind": "alcove"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 3,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 5,
        "y": 16,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_71_0",
        "archetype": "sentry",
        "speed": 1.72,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 5,
            "y": 13,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 5,
            "y": 7,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_71_1",
        "archetype": "patrol",
        "speed": 2.02,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 3,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 6,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_71_2",
        "archetype": "inspector",
        "speed": 2.02,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 4,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 72,
    "worldId": 8,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 9,
    "height": 19,
    "grid": [
      "#########",
      "#.......#",
      "W..,,,..W",
      "#.#,,,#~#",
      "#..,,,~.#",
      "####,####",
      "#.~,,,..#",
      "#..,,,..#",
      "W.#,,L#.W",
      "#..,,,..#",
      "####,####",
      "W..,,,~~W",
      "#.~,,,..#",
      "#..,,,~.#",
      "W..,,,..W",
      "#.......#",
      "####D####",
      "         ",
      "         "
    ],
    "entry": {
      "x": 4,
      "y": 16
    },
    "relic": {
      "x": 4,
      "y": 2,
      "lockTime": 1.25
    },
    "bonusLoots": [
      {
        "id": "bl_72_0",
        "x": 2,
        "y": 6,
        "kind": "gem"
      },
      {
        "id": "bl_72_1",
        "x": 2,
        "y": 2,
        "kind": "statuette"
      },
      {
        "id": "bl_72_2",
        "x": 7,
        "y": 6,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_72_0",
        "x": 1,
        "y": 3,
        "kind": "alcove"
      },
      {
        "id": "h_72_1",
        "x": 2,
        "y": 9,
        "kind": "curtain"
      },
      {
        "id": "h_72_2",
        "x": 7,
        "y": 8,
        "kind": "alcove"
      },
      {
        "id": "h_72_3",
        "x": 7,
        "y": 4,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_72",
        "x": 5,
        "y": 7,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 5,
        "y": 8,
        "period": 4.2,
        "duty": 0.45,
        "phase": 0.5
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 3,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 5,
        "y": 16,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_72_0",
        "archetype": "patrol",
        "speed": 2.02,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 1,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_72_1",
        "archetype": "inspector",
        "speed": 2.02,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 3,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 6,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_72_2",
        "archetype": "captain",
        "speed": 2.02,
        "fovDeg": 68,
        "viewDist": 4.63,
        "waypoints": [
          {
            "x": 7,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_72_ret",
      "archetype": "captain",
      "speed": 2.12,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 7,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 73,
    "worldId": 8,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 9,
    "height": 19,
    "grid": [
      "#########",
      "#.......#",
      "W..,,,..W",
      "#.#,,,#.#",
      "#~.,,,~.#",
      "####,####",
      "#~~,,,.~#",
      "#~.,,,..#",
      "W.#,,,#.W",
      "#..,,,..#",
      "####,####",
      "W.~,,,..W",
      "#..,,,..#",
      "#..,,,..#",
      "W..,,,..W",
      "#.......#",
      "####D####",
      "         ",
      "         "
    ],
    "entry": {
      "x": 4,
      "y": 16
    },
    "relic": {
      "x": 4,
      "y": 2,
      "lockTime": 1.25
    },
    "bonusLoots": [
      {
        "id": "bl_73_0",
        "x": 7,
        "y": 13,
        "kind": "statuette"
      },
      {
        "id": "bl_73_1",
        "x": 4,
        "y": 4,
        "kind": "scroll"
      },
      {
        "id": "bl_73_2",
        "x": 7,
        "y": 3,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_73_0",
        "x": 3,
        "y": 3,
        "kind": "curtain"
      },
      {
        "id": "h_73_1",
        "x": 7,
        "y": 1,
        "kind": "alcove"
      },
      {
        "id": "h_73_2",
        "x": 7,
        "y": 4,
        "kind": "curtain"
      },
      {
        "id": "h_73_3",
        "x": 7,
        "y": 8,
        "kind": "alcove"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 3,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 5,
        "y": 16,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_73_0",
        "archetype": "inspector",
        "speed": 2.02,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 5,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_73_1",
        "archetype": "captain",
        "speed": 2.02,
        "fovDeg": 68,
        "viewDist": 4.63,
        "waypoints": [
          {
            "x": 2,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 2,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_73_2",
        "archetype": "sentry",
        "speed": 1.72,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 7,
            "y": 6,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 7,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 74,
    "worldId": 8,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 9,
    "height": 19,
    "grid": [
      "#########",
      "#.......#",
      "W..,,,..W",
      "#~#,,,#.#",
      "#.~,,,..#",
      "####,####",
      "#~.,,,..#",
      "#.~,,,..#",
      "W.#,,L#.W",
      "#..,,,~.#",
      "####,####",
      "W..,,,..W",
      "#..,,,~.#",
      "#..,,,~.#",
      "W..,,,..W",
      "#.......#",
      "####D####",
      "         ",
      "         "
    ],
    "entry": {
      "x": 4,
      "y": 16
    },
    "relic": {
      "x": 4,
      "y": 2,
      "lockTime": 1.25
    },
    "bonusLoots": [
      {
        "id": "bl_74_0",
        "x": 2,
        "y": 12,
        "kind": "scroll"
      },
      {
        "id": "bl_74_1",
        "x": 5,
        "y": 2,
        "kind": "purse"
      },
      {
        "id": "bl_74_2",
        "x": 3,
        "y": 8,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_74_0",
        "x": 3,
        "y": 6,
        "kind": "alcove"
      },
      {
        "id": "h_74_1",
        "x": 1,
        "y": 13,
        "kind": "curtain"
      },
      {
        "id": "h_74_2",
        "x": 5,
        "y": 11,
        "kind": "alcove"
      },
      {
        "id": "h_74_3",
        "x": 2,
        "y": 11,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_74",
        "x": 5,
        "y": 7,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 5,
        "y": 8,
        "period": 4.2,
        "duty": 0.45,
        "phase": 0.5
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 3,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 5,
        "y": 16,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_74_0",
        "archetype": "captain",
        "speed": 2.02,
        "fovDeg": 68,
        "viewDist": 4.63,
        "waypoints": [
          {
            "x": 6,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_74_1",
        "archetype": "sentry",
        "speed": 1.72,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 2,
            "y": 13,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 2,
            "y": 7,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_74_2",
        "archetype": "patrol",
        "speed": 2.02,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 3,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 75,
    "worldId": 8,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": true,
    "isFinale": false,
    "width": 9,
    "height": 19,
    "grid": [
      "#########",
      "#.......#",
      "W..,,,..W",
      "#.#,,,#.#",
      "#..,,,..#",
      "####,####",
      "#..,,,..#",
      "#..,,,~.#",
      "W.#,,,#.W",
      "#..,,,..#",
      "####,####",
      "W..,,,..W",
      "#..,,,.~#",
      "#..,,,..#",
      "W..,,,..W",
      "#.......#",
      "####D####",
      "         ",
      "         "
    ],
    "entry": {
      "x": 4,
      "y": 16
    },
    "relic": {
      "x": 4,
      "y": 2,
      "lockTime": 1.25
    },
    "bonusLoots": [
      {
        "id": "bl_75_0",
        "x": 5,
        "y": 14,
        "kind": "purse"
      },
      {
        "id": "bl_75_1",
        "x": 6,
        "y": 4,
        "kind": "chalice"
      },
      {
        "id": "bl_75_2",
        "x": 2,
        "y": 13,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_75_0",
        "x": 1,
        "y": 4,
        "kind": "curtain"
      },
      {
        "id": "h_75_1",
        "x": 7,
        "y": 4,
        "kind": "alcove"
      },
      {
        "id": "h_75_2",
        "x": 6,
        "y": 1,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 3,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 5,
        "y": 16,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_75_0",
        "archetype": "sentry",
        "speed": 1.59,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 6,
            "y": 1,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_75_1",
        "archetype": "patrol",
        "speed": 1.87,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 2,
            "y": 13,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 7,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 80,
    "parTime": 39,
    "tutorialId": null
  },
  {
    "id": 76,
    "worldId": 8,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 9,
    "height": 19,
    "grid": [
      "#########",
      "#.......#",
      "W..,,,..W",
      "#.#,,,#~#",
      "#..,,,..#",
      "####,####",
      "#~.,,,..#",
      "#.~,,,..#",
      "W.#,,L#.W",
      "#..,,,..#",
      "####,####",
      "W..,,,..W",
      "#.~,,,~.#",
      "#.~,,,~.#",
      "W..,,,..W",
      "#.......#",
      "####D####",
      "         ",
      "         "
    ],
    "entry": {
      "x": 4,
      "y": 16
    },
    "relic": {
      "x": 4,
      "y": 2,
      "lockTime": 1.25
    },
    "bonusLoots": [
      {
        "id": "bl_76_0",
        "x": 5,
        "y": 13,
        "kind": "chalice"
      },
      {
        "id": "bl_76_1",
        "x": 3,
        "y": 7,
        "kind": "gem"
      },
      {
        "id": "bl_76_2",
        "x": 2,
        "y": 4,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_76_0",
        "x": 4,
        "y": 5,
        "kind": "alcove"
      },
      {
        "id": "h_76_1",
        "x": 1,
        "y": 12,
        "kind": "curtain"
      },
      {
        "id": "h_76_2",
        "x": 4,
        "y": 1,
        "kind": "alcove"
      },
      {
        "id": "h_76_3",
        "x": 6,
        "y": 11,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_76",
        "x": 5,
        "y": 7,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 5,
        "y": 8,
        "period": 4.2,
        "duty": 0.45,
        "phase": 0.5
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 3,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 5,
        "y": 16,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_76_0",
        "archetype": "patrol",
        "speed": 2.02,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 1,
            "y": 13,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_76_1",
        "archetype": "inspector",
        "speed": 2.02,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 2,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_76_2",
        "archetype": "captain",
        "speed": 2.02,
        "fovDeg": 68,
        "viewDist": 4.63,
        "waypoints": [
          {
            "x": 4,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_76_ret",
      "archetype": "captain",
      "speed": 2.12,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 7,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 77,
    "worldId": 8,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 9,
    "height": 19,
    "grid": [
      "#########",
      "#.......#",
      "W..,,,..W",
      "#.#,,,#.#",
      "#~.,,,~.#",
      "####,####",
      "#..,,,..#",
      "#..,,,..#",
      "W.#,,,#~W",
      "#..,,,..#",
      "####,####",
      "W.~,,,..W",
      "#..,,,.~#",
      "#.~,,,.~#",
      "W..,,,..W",
      "#.......#",
      "####D####",
      "         ",
      "         "
    ],
    "entry": {
      "x": 4,
      "y": 16
    },
    "relic": {
      "x": 4,
      "y": 2,
      "lockTime": 1.25
    },
    "bonusLoots": [
      {
        "id": "bl_77_0",
        "x": 7,
        "y": 2,
        "kind": "gem"
      },
      {
        "id": "bl_77_1",
        "x": 3,
        "y": 11,
        "kind": "statuette"
      },
      {
        "id": "bl_77_2",
        "x": 4,
        "y": 7,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_77_0",
        "x": 5,
        "y": 6,
        "kind": "curtain"
      },
      {
        "id": "h_77_1",
        "x": 1,
        "y": 15,
        "kind": "alcove"
      },
      {
        "id": "h_77_2",
        "x": 4,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_77_3",
        "x": 6,
        "y": 4,
        "kind": "alcove"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 3,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 5,
        "y": 16,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_77_0",
        "archetype": "inspector",
        "speed": 2.02,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 2,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_77_1",
        "archetype": "captain",
        "speed": 2.02,
        "fovDeg": 68,
        "viewDist": 4.63,
        "waypoints": [
          {
            "x": 5,
            "y": 8,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 2,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_77_2",
        "archetype": "sentry",
        "speed": 1.72,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 2,
            "y": 7,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 78,
    "worldId": 8,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 9,
    "height": 19,
    "grid": [
      "#########",
      "#.......#",
      "W..,,,..W",
      "#~#,,,#.#",
      "#..,,,..#",
      "####,####",
      "#..,,,.~#",
      "#..,,,..#",
      "W.#,,L#~W",
      "#.~,,,.~#",
      "####,####",
      "W..,,,..W",
      "#.~,,,~.#",
      "#..,,,..#",
      "W..,,,..W",
      "#.......#",
      "####D####",
      "         ",
      "         "
    ],
    "entry": {
      "x": 4,
      "y": 16
    },
    "relic": {
      "x": 4,
      "y": 2,
      "lockTime": 1.25
    },
    "bonusLoots": [
      {
        "id": "bl_78_0",
        "x": 3,
        "y": 12,
        "kind": "statuette"
      },
      {
        "id": "bl_78_1",
        "x": 4,
        "y": 8,
        "kind": "scroll"
      },
      {
        "id": "bl_78_2",
        "x": 7,
        "y": 2,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_78_0",
        "x": 6,
        "y": 11,
        "kind": "alcove"
      },
      {
        "id": "h_78_1",
        "x": 1,
        "y": 6,
        "kind": "curtain"
      },
      {
        "id": "h_78_2",
        "x": 5,
        "y": 3,
        "kind": "alcove"
      },
      {
        "id": "h_78_3",
        "x": 2,
        "y": 9,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_78",
        "x": 5,
        "y": 7,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 5,
        "y": 8,
        "period": 4.2,
        "duty": 0.45,
        "phase": 0.5
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 3,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 5,
        "y": 16,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_78_0",
        "archetype": "captain",
        "speed": 2.02,
        "fovDeg": 68,
        "viewDist": 4.63,
        "waypoints": [
          {
            "x": 6,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_78_1",
        "archetype": "sentry",
        "speed": 1.72,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 6,
            "y": 6,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_78_2",
        "archetype": "patrol",
        "speed": 2.02,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 4,
            "y": 8,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 79,
    "worldId": 8,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 9,
    "height": 19,
    "grid": [
      "#########",
      "#.......#",
      "W..,,,..W",
      "#.#,,,#.#",
      "#~~,,,~.#",
      "####,####",
      "#..,,,.~#",
      "#..,,,..#",
      "W.#,,,#.W",
      "#..,,,~.#",
      "####,####",
      "W..,,,..W",
      "#~.,,,..#",
      "#~.,,,..#",
      "W..,,,..W",
      "#.......#",
      "####D####",
      "         ",
      "         "
    ],
    "entry": {
      "x": 4,
      "y": 16
    },
    "relic": {
      "x": 4,
      "y": 2,
      "lockTime": 1.25
    },
    "bonusLoots": [
      {
        "id": "bl_79_0",
        "x": 5,
        "y": 13,
        "kind": "scroll"
      },
      {
        "id": "bl_79_1",
        "x": 2,
        "y": 7,
        "kind": "purse"
      },
      {
        "id": "bl_79_2",
        "x": 3,
        "y": 12,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_79_0",
        "x": 7,
        "y": 11,
        "kind": "curtain"
      },
      {
        "id": "h_79_1",
        "x": 2,
        "y": 6,
        "kind": "alcove"
      },
      {
        "id": "h_79_2",
        "x": 1,
        "y": 3,
        "kind": "curtain"
      },
      {
        "id": "h_79_3",
        "x": 2,
        "y": 11,
        "kind": "alcove"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 3,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 5,
        "y": 16,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_79_0",
        "archetype": "sentry",
        "speed": 1.72,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 1,
            "y": 7,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_79_1",
        "archetype": "patrol",
        "speed": 2.02,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 5,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_79_2",
        "archetype": "inspector",
        "speed": 2.02,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 7,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 88,
    "parTime": 43,
    "tutorialId": null
  },
  {
    "id": 80,
    "worldId": 8,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": true,
    "width": 9,
    "height": 19,
    "grid": [
      "#########",
      "#.......#",
      "W..,,,..W",
      "#.#,,,#.#",
      "#..,,,..#",
      "####,####",
      "#.~,,,..#",
      "#..,,,.~#",
      "W.#,,L#~W",
      "#..,,,..#",
      "####,####",
      "W.~,,,~.W",
      "#~.,,,..#",
      "#..,,,.~#",
      "W..,,,..W",
      "#.......#",
      "####D####",
      "         ",
      "         "
    ],
    "entry": {
      "x": 4,
      "y": 16
    },
    "relic": {
      "x": 4,
      "y": 2,
      "lockTime": 1.25
    },
    "bonusLoots": [
      {
        "id": "bl_80_0",
        "x": 1,
        "y": 2,
        "kind": "purse"
      },
      {
        "id": "bl_80_1",
        "x": 3,
        "y": 7,
        "kind": "chalice"
      },
      {
        "id": "bl_80_2",
        "x": 7,
        "y": 15,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_80_0",
        "x": 6,
        "y": 1,
        "kind": "alcove"
      },
      {
        "id": "h_80_1",
        "x": 2,
        "y": 6,
        "kind": "curtain"
      },
      {
        "id": "h_80_2",
        "x": 1,
        "y": 15,
        "kind": "alcove"
      },
      {
        "id": "h_80_3",
        "x": 3,
        "y": 3,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_80",
        "x": 5,
        "y": 7,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 5,
        "y": 8,
        "period": 4.2,
        "duty": 0.45,
        "phase": 0.5
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 3,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 5,
        "y": 16,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_80_0",
        "archetype": "patrol",
        "speed": 2.14,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 4,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_80_1",
        "archetype": "inspector",
        "speed": 2.14,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 3,
            "y": 8,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 2,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_80_2",
        "archetype": "captain",
        "speed": 2.14,
        "fovDeg": 68,
        "viewDist": 4.63,
        "waypoints": [
          {
            "x": 3,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_80_3",
        "archetype": "sentry",
        "speed": 1.82,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 3,
            "y": 6,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_80_ret",
      "archetype": "captain",
      "speed": 2.25,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 7,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 96,
    "parTime": 47,
    "tutorialId": null
  },
  {
    "id": 81,
    "worldId": 9,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 18,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W....,,,~.~.W",
      "#....,,,~...#",
      "#..###,###.~#",
      "W....,,,....W",
      "#....,,,....#",
      "#....,,,..~.#",
      "W....,,,....W",
      "#....,,,....#",
      "#..~~,,,....#",
      "W....,,,....W",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 15
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.3
    },
    "bonusLoots": [
      {
        "id": "bl_81_0",
        "x": 6,
        "y": 12,
        "kind": "chalice"
      },
      {
        "id": "bl_81_1",
        "x": 4,
        "y": 4,
        "kind": "gem"
      },
      {
        "id": "bl_81_2",
        "x": 4,
        "y": 10,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_81_0",
        "x": 10,
        "y": 2,
        "kind": "curtain"
      },
      {
        "id": "h_81_1",
        "x": 4,
        "y": 6,
        "kind": "wardrobe"
      },
      {
        "id": "h_81_2",
        "x": 1,
        "y": 8,
        "kind": "pillar"
      },
      {
        "id": "h_81_3",
        "x": 1,
        "y": 14,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 15,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 15,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_81_0",
        "archetype": "inspector",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 10,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_81_1",
        "archetype": "captain",
        "speed": 2.08,
        "fovDeg": 68,
        "viewDist": 4.74,
        "waypoints": [
          {
            "x": 2,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_81_2",
        "archetype": "hound",
        "speed": 2.4,
        "fovDeg": 54,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 10,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 9,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_81_3",
        "archetype": "patrol",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 1,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 6,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 100,
    "parTime": 49,
    "tutorialId": null
  },
  {
    "id": 82,
    "worldId": 9,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 18,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W...~,,,....W",
      "#....,,,....#",
      "#.~###,###..#",
      "W.~..,,,.~..W",
      "#.L..L,,L...#",
      "#....,,,...~#",
      "W~...,,,....W",
      "#~...,,,....#",
      "#....,,,....#",
      "W....,,,....W",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 15
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.3
    },
    "bonusLoots": [
      {
        "id": "bl_82_0",
        "x": 11,
        "y": 14,
        "kind": "gem"
      },
      {
        "id": "bl_82_1",
        "x": 1,
        "y": 9,
        "kind": "statuette"
      },
      {
        "id": "bl_82_2",
        "x": 11,
        "y": 10,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_82_0",
        "x": 1,
        "y": 2,
        "kind": "wardrobe"
      },
      {
        "id": "h_82_1",
        "x": 10,
        "y": 2,
        "kind": "pillar"
      },
      {
        "id": "h_82_2",
        "x": 7,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_82_3",
        "x": 4,
        "y": 1,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_82",
        "x": 10,
        "y": 7,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 15,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 15,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_82_0",
        "archetype": "captain",
        "speed": 2.08,
        "fovDeg": 68,
        "viewDist": 4.74,
        "waypoints": [
          {
            "x": 9,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_82_1",
        "archetype": "hound",
        "speed": 2.4,
        "fovDeg": 54,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 8,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 6,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_82_2",
        "archetype": "patrol",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 4,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_82_3",
        "archetype": "inspector",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 4,
            "y": 8,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 2,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 100,
    "parTime": 49,
    "tutorialId": null
  },
  {
    "id": 83,
    "worldId": 9,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 18,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W~.~.,,,..~.W",
      "#....,,,....#",
      "#..###,###..#",
      "W..~.,,,....W",
      "#....,,,....#",
      "#..~~,,,....#",
      "W....,,,....W",
      "#....,,,....#",
      "#....,,,....#",
      "W..~.,,,....W",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 15
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.3
    },
    "bonusLoots": [
      {
        "id": "bl_83_0",
        "x": 1,
        "y": 13,
        "kind": "statuette"
      },
      {
        "id": "bl_83_1",
        "x": 4,
        "y": 6,
        "kind": "scroll"
      },
      {
        "id": "bl_83_2",
        "x": 7,
        "y": 13,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_83_0",
        "x": 11,
        "y": 13,
        "kind": "pillar"
      },
      {
        "id": "h_83_1",
        "x": 9,
        "y": 6,
        "kind": "curtain"
      },
      {
        "id": "h_83_2",
        "x": 6,
        "y": 1,
        "kind": "wardrobe"
      },
      {
        "id": "h_83_3",
        "x": 6,
        "y": 5,
        "kind": "pillar"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 15,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 15,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_83_0",
        "archetype": "hound",
        "speed": 2.4,
        "fovDeg": 54,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 7,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_83_1",
        "archetype": "patrol",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 7,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 4,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_83_2",
        "archetype": "inspector",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 4,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_83_3",
        "archetype": "captain",
        "speed": 2.08,
        "fovDeg": 68,
        "viewDist": 4.74,
        "waypoints": [
          {
            "x": 1,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 94,
    "parTime": 46,
    "tutorialId": null
  },
  {
    "id": 84,
    "worldId": 9,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 18,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W....,,,....W",
      "#~...,,,....#",
      "#..###,###..#",
      "W....,,,....W",
      "#.~..L,,~...#",
      "#..~.,,,....#",
      "W....,,,....W",
      "#..~.,,,....#",
      "#....,,,.~~.#",
      "W...~,,,....W",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 15
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.3
    },
    "bonusLoots": [
      {
        "id": "bl_84_0",
        "x": 1,
        "y": 8,
        "kind": "scroll"
      },
      {
        "id": "bl_84_1",
        "x": 8,
        "y": 7,
        "kind": "purse"
      },
      {
        "id": "bl_84_2",
        "x": 11,
        "y": 2,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_84_0",
        "x": 3,
        "y": 6,
        "kind": "curtain"
      },
      {
        "id": "h_84_1",
        "x": 11,
        "y": 4,
        "kind": "wardrobe"
      },
      {
        "id": "h_84_2",
        "x": 6,
        "y": 1,
        "kind": "pillar"
      },
      {
        "id": "h_84_3",
        "x": 6,
        "y": 5,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_84",
        "x": 9,
        "y": 7,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 5,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 0.5
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 15,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 15,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_84_0",
        "archetype": "patrol",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 4,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_84_1",
        "archetype": "inspector",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 3,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_84_2",
        "archetype": "captain",
        "speed": 2.08,
        "fovDeg": 68,
        "viewDist": 4.74,
        "waypoints": [
          {
            "x": 1,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_84_3",
        "archetype": "hound",
        "speed": 2.4,
        "fovDeg": 54,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_84_ret",
      "archetype": "captain",
      "speed": 2.19,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 7,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 100,
    "parTime": 49,
    "tutorialId": null
  },
  {
    "id": 85,
    "worldId": 9,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": true,
    "isFinale": false,
    "width": 13,
    "height": 18,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W....,,,....W",
      "#....,,,....#",
      "#..###,###..#",
      "W....,,,....W",
      "#.~..,,,....#",
      "#....,,,....#",
      "W....,,,....W",
      "#....,,,....#",
      "#....,,,....#",
      "W....,,,..~.W",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 15
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.3
    },
    "bonusLoots": [
      {
        "id": "bl_85_0",
        "x": 8,
        "y": 2,
        "kind": "purse"
      },
      {
        "id": "bl_85_1",
        "x": 7,
        "y": 6,
        "kind": "chalice"
      },
      {
        "id": "bl_85_2",
        "x": 7,
        "y": 13,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_85_0",
        "x": 4,
        "y": 1,
        "kind": "wardrobe"
      },
      {
        "id": "h_85_1",
        "x": 11,
        "y": 8,
        "kind": "pillar"
      },
      {
        "id": "h_85_2",
        "x": 3,
        "y": 6,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 15,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 15,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_85_0",
        "archetype": "inspector",
        "speed": 1.94,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 10,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_85_1",
        "archetype": "captain",
        "speed": 1.94,
        "fovDeg": 68,
        "viewDist": 4.74,
        "waypoints": [
          {
            "x": 5,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_85_2",
        "archetype": "hound",
        "speed": 2.23,
        "fovDeg": 54,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 6,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 86,
    "worldId": 9,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 18,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W...~,,,...~W",
      "#....,,,.~..#",
      "#..###,###..#",
      "W....,,,....W",
      "#.L~.L,,L...#",
      "#....,,,....#",
      "W~...,,,....W",
      "#.~..,,,....#",
      "#....,,,....#",
      "W~...,,,...~W",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 15
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.3
    },
    "bonusLoots": [
      {
        "id": "bl_86_0",
        "x": 6,
        "y": 3,
        "kind": "chalice"
      },
      {
        "id": "bl_86_1",
        "x": 9,
        "y": 2,
        "kind": "gem"
      },
      {
        "id": "bl_86_2",
        "x": 10,
        "y": 11,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_86_0",
        "x": 1,
        "y": 10,
        "kind": "pillar"
      },
      {
        "id": "h_86_1",
        "x": 8,
        "y": 6,
        "kind": "curtain"
      },
      {
        "id": "h_86_2",
        "x": 1,
        "y": 13,
        "kind": "wardrobe"
      },
      {
        "id": "h_86_3",
        "x": 3,
        "y": 6,
        "kind": "pillar"
      }
    ],
    "lureProps": [
      {
        "id": "lp_86",
        "x": 10,
        "y": 7,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 15,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 15,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_86_0",
        "archetype": "captain",
        "speed": 2.08,
        "fovDeg": 68,
        "viewDist": 4.74,
        "waypoints": [
          {
            "x": 7,
            "y": 14,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 8,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 2,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_86_1",
        "archetype": "hound",
        "speed": 2.4,
        "fovDeg": 54,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 8,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 6,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_86_2",
        "archetype": "patrol",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 1,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_86_3",
        "archetype": "inspector",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 6,
            "y": 14,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 8,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 94,
    "parTime": 46,
    "tutorialId": null
  },
  {
    "id": 87,
    "worldId": 9,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 18,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W..~~,,,....W",
      "#.~..,,,....#",
      "#..###,###..#",
      "W....,,,~...W",
      "#....,,,....#",
      "#....,,,....#",
      "W.~..,,,....W",
      "#.~..,,,....#",
      "#....,,,....#",
      "W~...,,,.~..W",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 15
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.3
    },
    "bonusLoots": [
      {
        "id": "bl_87_0",
        "x": 10,
        "y": 9,
        "kind": "gem"
      },
      {
        "id": "bl_87_1",
        "x": 5,
        "y": 3,
        "kind": "statuette"
      },
      {
        "id": "bl_87_2",
        "x": 6,
        "y": 11,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_87_0",
        "x": 11,
        "y": 8,
        "kind": "curtain"
      },
      {
        "id": "h_87_1",
        "x": 8,
        "y": 1,
        "kind": "wardrobe"
      },
      {
        "id": "h_87_2",
        "x": 7,
        "y": 6,
        "kind": "pillar"
      },
      {
        "id": "h_87_3",
        "x": 11,
        "y": 11,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 15,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 15,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_87_0",
        "archetype": "hound",
        "speed": 2.4,
        "fovDeg": 54,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 9,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 9,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_87_1",
        "archetype": "patrol",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 3,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 4,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_87_2",
        "archetype": "inspector",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 5,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_87_3",
        "archetype": "captain",
        "speed": 2.08,
        "fovDeg": 68,
        "viewDist": 4.74,
        "waypoints": [
          {
            "x": 1,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 5,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 100,
    "parTime": 49,
    "tutorialId": null
  },
  {
    "id": 88,
    "worldId": 9,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 18,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W....,,,....W",
      "#..~.,,,....#",
      "#..###,###~.#",
      "W....,,,..~.W",
      "#.L~.L,,L...#",
      "#....,,,....#",
      "W~~..,,,....W",
      "#....,,,....#",
      "#.~..,,,..~.#",
      "W....,,,....W",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 15
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.3
    },
    "bonusLoots": [
      {
        "id": "bl_88_0",
        "x": 10,
        "y": 10,
        "kind": "statuette"
      },
      {
        "id": "bl_88_1",
        "x": 3,
        "y": 4,
        "kind": "scroll"
      },
      {
        "id": "bl_88_2",
        "x": 5,
        "y": 8,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_88_0",
        "x": 2,
        "y": 5,
        "kind": "wardrobe"
      },
      {
        "id": "h_88_1",
        "x": 1,
        "y": 11,
        "kind": "pillar"
      },
      {
        "id": "h_88_2",
        "x": 4,
        "y": 6,
        "kind": "curtain"
      },
      {
        "id": "h_88_3",
        "x": 8,
        "y": 1,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_88",
        "x": 10,
        "y": 7,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 15,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 15,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_88_0",
        "archetype": "patrol",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 1,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_88_1",
        "archetype": "inspector",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 10,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_88_2",
        "archetype": "captain",
        "speed": 2.08,
        "fovDeg": 68,
        "viewDist": 4.74,
        "waypoints": [
          {
            "x": 1,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_88_3",
        "archetype": "hound",
        "speed": 2.4,
        "fovDeg": 54,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 10,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_88_ret",
      "archetype": "captain",
      "speed": 2.19,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 3,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 9,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 100,
    "parTime": 49,
    "tutorialId": null
  },
  {
    "id": 89,
    "worldId": 9,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 18,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W....,,,....W",
      "#....,,,....#",
      "#~.###,###..#",
      "W~...,,,...~W",
      "#....,,,....#",
      "#~...,,,...~#",
      "W..~.,,,....W",
      "#....,,,.~..#",
      "#....,,,....#",
      "W....,,,~...W",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 15
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.3
    },
    "bonusLoots": [
      {
        "id": "bl_89_0",
        "x": 9,
        "y": 8,
        "kind": "scroll"
      },
      {
        "id": "bl_89_1",
        "x": 11,
        "y": 12,
        "kind": "purse"
      },
      {
        "id": "bl_89_2",
        "x": 4,
        "y": 4,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_89_0",
        "x": 4,
        "y": 6,
        "kind": "pillar"
      },
      {
        "id": "h_89_1",
        "x": 1,
        "y": 7,
        "kind": "curtain"
      },
      {
        "id": "h_89_2",
        "x": 8,
        "y": 6,
        "kind": "wardrobe"
      },
      {
        "id": "h_89_3",
        "x": 1,
        "y": 11,
        "kind": "pillar"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 15,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 15,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_89_0",
        "archetype": "inspector",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 4,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_89_1",
        "archetype": "captain",
        "speed": 2.08,
        "fovDeg": 68,
        "viewDist": 4.74,
        "waypoints": [
          {
            "x": 7,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_89_2",
        "archetype": "hound",
        "speed": 2.4,
        "fovDeg": 54,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 4,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_89_3",
        "archetype": "patrol",
        "speed": 2.08,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 4,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 4,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 94,
    "parTime": 46,
    "tutorialId": null
  },
  {
    "id": 90,
    "worldId": 9,
    "archetype": "ship_decks",
    "shape": "ship_decks",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": true,
    "width": 13,
    "height": 18,
    "grid": [
      " ########### ",
      "# #.......# #",
      "#....,,,....#",
      "W....,,,....W",
      "#~...,,,...~#",
      "#..###,###..#",
      "W....,,,....W",
      "#.L..L,,L...#",
      "#....,,,..~.#",
      "W....,,,~...W",
      "#....,,,.~..#",
      "#~...,,,~...#",
      "W....,,,~...W",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 15
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.3
    },
    "bonusLoots": [
      {
        "id": "bl_90_0",
        "x": 2,
        "y": 12,
        "kind": "purse"
      },
      {
        "id": "bl_90_1",
        "x": 1,
        "y": 6,
        "kind": "chalice"
      },
      {
        "id": "bl_90_2",
        "x": 1,
        "y": 2,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_90_0",
        "x": 1,
        "y": 14,
        "kind": "curtain"
      },
      {
        "id": "h_90_1",
        "x": 10,
        "y": 2,
        "kind": "wardrobe"
      },
      {
        "id": "h_90_2",
        "x": 8,
        "y": 1,
        "kind": "pillar"
      },
      {
        "id": "h_90_3",
        "x": 10,
        "y": 5,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_90",
        "x": 10,
        "y": 7,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 15,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 15,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_90_0",
        "archetype": "captain",
        "speed": 2.21,
        "fovDeg": 68,
        "viewDist": 4.74,
        "waypoints": [
          {
            "x": 10,
            "y": 13,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 9,
            "y": 2,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_90_1",
        "archetype": "hound",
        "speed": 2.54,
        "fovDeg": 54,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 2,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_90_2",
        "archetype": "patrol",
        "speed": 2.21,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 1,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_90_3",
        "archetype": "inspector",
        "speed": 2.21,
        "fovDeg": 62,
        "viewDist": 4.39,
        "waypoints": [
          {
            "x": 1,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 5,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_90_ret",
      "archetype": "captain",
      "speed": 2.32,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 7,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 100,
    "parTime": 49,
    "tutorialId": null
  },
  {
    "id": 91,
    "worldId": 10,
    "archetype": "circular_rotunda",
    "shape": "circular_rotunda",
    "isRotunda": true,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "##.........##",
      "#....,,,....#",
      "#...~,,,....#",
      "#~...,,,....#",
      "W...~,,,....W",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "#.~..,,,....#",
      "#....,,,.~~.#",
      "#~...,,,.~..#",
      "#....,,,....#",
      "##.........##",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.35
    },
    "bonusLoots": [
      {
        "id": "bl_91_0",
        "x": 3,
        "y": 12,
        "kind": "chalice"
      },
      {
        "id": "bl_91_1",
        "x": 1,
        "y": 9,
        "kind": "gem"
      },
      {
        "id": "bl_91_2",
        "x": 6,
        "y": 5,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_91_0",
        "x": 4,
        "y": 1,
        "kind": "wardrobe"
      },
      {
        "id": "h_91_1",
        "x": 1,
        "y": 10,
        "kind": "pillar"
      },
      {
        "id": "h_91_2",
        "x": 10,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_91_3",
        "x": 11,
        "y": 7,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_91_0",
        "archetype": "hound",
        "speed": 2.47,
        "fovDeg": 54,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 1,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_91_1",
        "archetype": "patrol",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 4,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_91_2",
        "archetype": "inspector",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 9,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_91_3",
        "archetype": "captain",
        "speed": 2.15,
        "fovDeg": 68,
        "viewDist": 4.85,
        "waypoints": [
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 2,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 100,
    "parTime": 49,
    "tutorialId": null
  },
  {
    "id": 92,
    "worldId": 10,
    "archetype": "mezzanine_balconies",
    "shape": "mezzanine_balconies",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#..#~,,,.#..#",
      "W....,,,.~..W",
      "#....,,,....#",
      "#.#..L#,L.#.#",
      "#....,,,.~..#",
      "#~...,,,~~..#",
      "#.~..,,,...~#",
      "#..#.,,,.#..#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.35
    },
    "bonusLoots": [
      {
        "id": "bl_92_0",
        "x": 8,
        "y": 1,
        "kind": "gem"
      },
      {
        "id": "bl_92_1",
        "x": 3,
        "y": 3,
        "kind": "statuette"
      },
      {
        "id": "bl_92_2",
        "x": 3,
        "y": 10,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_92_0",
        "x": 3,
        "y": 12,
        "kind": "pillar"
      },
      {
        "id": "h_92_1",
        "x": 1,
        "y": 9,
        "kind": "curtain"
      },
      {
        "id": "h_92_2",
        "x": 4,
        "y": 4,
        "kind": "wardrobe"
      },
      {
        "id": "h_92_3",
        "x": 11,
        "y": 10,
        "kind": "pillar"
      }
    ],
    "lureProps": [
      {
        "id": "lp_92",
        "x": 7,
        "y": 6,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 5,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_92_0",
        "archetype": "patrol",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 7,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_92_1",
        "archetype": "inspector",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 10,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 6,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_92_2",
        "archetype": "captain",
        "speed": 2.15,
        "fovDeg": 68,
        "viewDist": 4.85,
        "waypoints": [
          {
            "x": 4,
            "y": 8,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_92_3",
        "archetype": "hound",
        "speed": 2.47,
        "fovDeg": 54,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 9,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 9,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_92_ret",
      "archetype": "captain",
      "speed": 2.26,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 100,
    "parTime": 49,
    "tutorialId": null
  },
  {
    "id": 93,
    "worldId": 10,
    "archetype": "u_gallery_courtyard",
    "shape": "u_gallery_courtyard",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#..~.,,,..~.#",
      "#~.###,###.~#",
      "W..#.,,,.#.~W",
      "#..#.,,,.#..#",
      "#....,,,..~.#",
      "#..#.,,,.#..#",
      "#..#.,,,.#..#",
      "#..#.,,,.#.~#",
      "#..###,###.~#",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 14
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.35
    },
    "bonusLoots": [
      {
        "id": "bl_93_0",
        "x": 6,
        "y": 6,
        "kind": "statuette"
      },
      {
        "id": "bl_93_1",
        "x": 7,
        "y": 10,
        "kind": "scroll"
      },
      {
        "id": "bl_93_2",
        "x": 4,
        "y": 13,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_93_0",
        "x": 5,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_93_1",
        "x": 6,
        "y": 11,
        "kind": "wardrobe"
      },
      {
        "id": "h_93_2",
        "x": 1,
        "y": 4,
        "kind": "pillar"
      },
      {
        "id": "h_93_3",
        "x": 10,
        "y": 9,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_93_0",
        "archetype": "inspector",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 7,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_93_1",
        "archetype": "captain",
        "speed": 2.15,
        "fovDeg": 68,
        "viewDist": 4.85,
        "waypoints": [
          {
            "x": 2,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_93_2",
        "archetype": "hound",
        "speed": 2.47,
        "fovDeg": 54,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 7,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_93_3",
        "archetype": "patrol",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 94,
    "worldId": 10,
    "archetype": "grand_cross_pavilion",
    "shape": "grand_cross_pavilion",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#..~~,,,....#",
      "W....,,,...~W",
      "#..#.,,,.#..#",
      "#.L#.L,,L#.~#",
      "#..#.,,,.#..#",
      "#....,,,~...#",
      "#.~#~,,,.#.~#",
      "#....,,,....#",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.35
    },
    "bonusLoots": [
      {
        "id": "bl_94_0",
        "x": 3,
        "y": 12,
        "kind": "scroll"
      },
      {
        "id": "bl_94_1",
        "x": 5,
        "y": 4,
        "kind": "purse"
      },
      {
        "id": "bl_94_2",
        "x": 9,
        "y": 1,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_94_0",
        "x": 1,
        "y": 7,
        "kind": "wardrobe"
      },
      {
        "id": "h_94_1",
        "x": 11,
        "y": 7,
        "kind": "pillar"
      },
      {
        "id": "h_94_2",
        "x": 3,
        "y": 9,
        "kind": "curtain"
      },
      {
        "id": "h_94_3",
        "x": 11,
        "y": 4,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_94",
        "x": 5,
        "y": 6,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_94_0",
        "archetype": "captain",
        "speed": 2.15,
        "fovDeg": 68,
        "viewDist": 4.85,
        "waypoints": [
          {
            "x": 10,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_94_1",
        "archetype": "hound",
        "speed": 2.47,
        "fovDeg": 54,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 10,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 4,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_94_2",
        "archetype": "patrol",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 3,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_94_3",
        "archetype": "inspector",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 5,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 100,
    "parTime": 49,
    "tutorialId": null
  },
  {
    "id": 95,
    "worldId": 10,
    "archetype": "circular_rotunda",
    "shape": "circular_rotunda",
    "isRotunda": true,
    "isBreather": true,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "##.........##",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "W....,,,....W",
      "#....,,,....#",
      "#....,,,.~..#",
      "#....,,,....#",
      "#....,,,..~.#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "##.........##",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.35
    },
    "bonusLoots": [
      {
        "id": "bl_95_0",
        "x": 3,
        "y": 7,
        "kind": "purse"
      },
      {
        "id": "bl_95_1",
        "x": 6,
        "y": 2,
        "kind": "chalice"
      },
      {
        "id": "bl_95_2",
        "x": 4,
        "y": 3,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_95_0",
        "x": 4,
        "y": 1,
        "kind": "pillar"
      },
      {
        "id": "h_95_1",
        "x": 1,
        "y": 12,
        "kind": "curtain"
      },
      {
        "id": "h_95_2",
        "x": 1,
        "y": 7,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 4,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_95_0",
        "archetype": "hound",
        "speed": 2.3,
        "fovDeg": 54,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 6,
            "y": 8,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_95_1",
        "archetype": "patrol",
        "speed": 2,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 4,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 6,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_95_2",
        "archetype": "inspector",
        "speed": 2,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 4,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 96,
    "worldId": 10,
    "archetype": "mezzanine_balconies",
    "shape": "mezzanine_balconies",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#~...,,,....#",
      "#..#.,,,.#..#",
      "W~...,,,~...W",
      "#.~..,,,..~.#",
      "#~#..L#,L.#.#",
      "#....,,,....#",
      "#....,,,....#",
      "#~...,,,....#",
      "#..#.,,,~#..#",
      "#....,,,....#",
      "#...........#",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 14
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.35
    },
    "bonusLoots": [
      {
        "id": "bl_96_0",
        "x": 1,
        "y": 9,
        "kind": "chalice"
      },
      {
        "id": "bl_96_1",
        "x": 8,
        "y": 9,
        "kind": "gem"
      },
      {
        "id": "bl_96_2",
        "x": 7,
        "y": 5,
        "kind": "statuette"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_96_0",
        "x": 11,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_96_1",
        "x": 5,
        "y": 1,
        "kind": "wardrobe"
      },
      {
        "id": "h_96_2",
        "x": 11,
        "y": 10,
        "kind": "pillar"
      },
      {
        "id": "h_96_3",
        "x": 11,
        "y": 13,
        "kind": "curtain"
      }
    ],
    "lureProps": [
      {
        "id": "lp_96",
        "x": 7,
        "y": 6,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 5,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_96_0",
        "archetype": "patrol",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 2,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_96_1",
        "archetype": "inspector",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 8,
            "y": 13,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 8,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_96_2",
        "archetype": "captain",
        "speed": 2.15,
        "fovDeg": 68,
        "viewDist": 4.85,
        "waypoints": [
          {
            "x": 3,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_96_3",
        "archetype": "hound",
        "speed": 2.47,
        "fovDeg": 54,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 4,
            "y": 11,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 5,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_96_ret",
      "archetype": "captain",
      "speed": 2.26,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 7,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 96,
    "parTime": 47,
    "tutorialId": null
  },
  {
    "id": 97,
    "worldId": 10,
    "archetype": "u_gallery_courtyard",
    "shape": "u_gallery_courtyard",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#...~,,,....#",
      "#..###,###..#",
      "W~.#.,,,.#..W",
      "#~.#.,,,.#..#",
      "#~..~,,,.~..#",
      "#..#.,,,.#..#",
      "#..#.,,,.#~.#",
      "#..#.,,,~#..#",
      "#..###,###..#",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.35
    },
    "bonusLoots": [
      {
        "id": "bl_97_0",
        "x": 2,
        "y": 13,
        "kind": "gem"
      },
      {
        "id": "bl_97_1",
        "x": 6,
        "y": 7,
        "kind": "statuette"
      },
      {
        "id": "bl_97_2",
        "x": 9,
        "y": 7,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_97_0",
        "x": 4,
        "y": 1,
        "kind": "wardrobe"
      },
      {
        "id": "h_97_1",
        "x": 10,
        "y": 9,
        "kind": "pillar"
      },
      {
        "id": "h_97_2",
        "x": 1,
        "y": 6,
        "kind": "curtain"
      },
      {
        "id": "h_97_3",
        "x": 1,
        "y": 1,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_97_0",
        "archetype": "inspector",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 5,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_97_1",
        "archetype": "captain",
        "speed": 2.15,
        "fovDeg": 68,
        "viewDist": 4.85,
        "waypoints": [
          {
            "x": 10,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_97_2",
        "archetype": "hound",
        "speed": 2.47,
        "fovDeg": 54,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 7,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_97_3",
        "archetype": "patrol",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 1,
            "y": 13,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 7,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 100,
    "parTime": 49,
    "tutorialId": null
  },
  {
    "id": 98,
    "worldId": 10,
    "archetype": "grand_cross_pavilion",
    "shape": "grand_cross_pavilion",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,.~..#",
      "#....,,,...~#",
      "W....,,,.~..W",
      "#..#.,,,.#..#",
      "#.L#.L,,L#..#",
      "#.~#.,,,.#..#",
      "#..~.,,,....#",
      "#..#.,,,.#..#",
      "#~...,,,~..~#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 10,
      "y": 2,
      "lockTime": 1.35
    },
    "bonusLoots": [
      {
        "id": "bl_98_0",
        "x": 7,
        "y": 2,
        "kind": "statuette"
      },
      {
        "id": "bl_98_1",
        "x": 2,
        "y": 12,
        "kind": "scroll"
      },
      {
        "id": "bl_98_2",
        "x": 7,
        "y": 5,
        "kind": "purse"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_98_0",
        "x": 1,
        "y": 6,
        "kind": "pillar"
      },
      {
        "id": "h_98_1",
        "x": 11,
        "y": 8,
        "kind": "curtain"
      },
      {
        "id": "h_98_2",
        "x": 11,
        "y": 11,
        "kind": "wardrobe"
      },
      {
        "id": "h_98_3",
        "x": 4,
        "y": 7,
        "kind": "pillar"
      }
    ],
    "lureProps": [
      {
        "id": "lp_98",
        "x": 5,
        "y": 6,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 2,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 1.4
      },
      {
        "x": 5,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 7,
        "period": 3.6,
        "duty": 0.45,
        "phase": 2.5999999999999996
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_98_0",
        "archetype": "captain",
        "speed": 2.15,
        "fovDeg": 68,
        "viewDist": 4.85,
        "waypoints": [
          {
            "x": 5,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_98_1",
        "archetype": "hound",
        "speed": 2.47,
        "fovDeg": 54,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 5,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_98_2",
        "archetype": "patrol",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_98_3",
        "archetype": "inspector",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 6,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 100,
    "parTime": 49,
    "tutorialId": null
  },
  {
    "id": 99,
    "worldId": 10,
    "archetype": "circular_rotunda",
    "shape": "circular_rotunda",
    "isRotunda": true,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "##.........##",
      "#....,,,....#",
      "#~...,,,..~.#",
      "#....,,,....#",
      "W....,,,...~W",
      "#....,,,....#",
      "#...~,,,....#",
      "#....,,,.~..#",
      "#.~..,,,~..~#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "##.........##",
      "##D##########",
      "             ",
      "             "
    ],
    "entry": {
      "x": 2,
      "y": 14
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.35
    },
    "bonusLoots": [
      {
        "id": "bl_99_0",
        "x": 9,
        "y": 13,
        "kind": "scroll"
      },
      {
        "id": "bl_99_1",
        "x": 9,
        "y": 4,
        "kind": "purse"
      },
      {
        "id": "bl_99_2",
        "x": 5,
        "y": 12,
        "kind": "chalice"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_99_0",
        "x": 11,
        "y": 11,
        "kind": "curtain"
      },
      {
        "id": "h_99_1",
        "x": 11,
        "y": 8,
        "kind": "wardrobe"
      },
      {
        "id": "h_99_2",
        "x": 10,
        "y": 1,
        "kind": "pillar"
      },
      {
        "id": "h_99_3",
        "x": 1,
        "y": 7,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 1,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 3,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_99_0",
        "archetype": "hound",
        "speed": 2.47,
        "fovDeg": 54,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 6,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_99_1",
        "archetype": "patrol",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_99_2",
        "archetype": "inspector",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 10,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_99_3",
        "archetype": "captain",
        "speed": 2.15,
        "fovDeg": 68,
        "viewDist": 4.85,
        "waypoints": [
          {
            "x": 1,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 92,
    "parTime": 45,
    "tutorialId": null
  },
  {
    "id": 100,
    "worldId": 10,
    "archetype": "mezzanine_balconies",
    "shape": "mezzanine_balconies",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": true,
    "width": 15,
    "height": 19,
    "grid": [
      "###W###W###W###",
      "#.............#",
      "#.....,,,.....#",
      "#..~..,,,.....#",
      "#~.#..,,,..#..#",
      "#~....,,,.....#",
      "W.....,,,.....W",
      "#.....,,,.....#",
      "#.#..L,#L..L#.#",
      "#...~.,,,.....#",
      "#~....,,,.....#",
      "#..~..,,,.....#",
      "#..~..,,,.~...#",
      "#..#..,,,..#..#",
      "#.....,,,.....#",
      "#.............#",
      "############D##",
      "               ",
      "               "
    ],
    "entry": {
      "x": 12,
      "y": 16
    },
    "relic": {
      "x": 7,
      "y": 2,
      "lockTime": 1.35
    },
    "bonusLoots": [
      {
        "id": "bl_100_0",
        "x": 12,
        "y": 6,
        "kind": "purse"
      },
      {
        "id": "bl_100_1",
        "x": 11,
        "y": 1,
        "kind": "chalice"
      },
      {
        "id": "bl_100_2",
        "x": 2,
        "y": 10,
        "kind": "gem"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_100_0",
        "x": 3,
        "y": 14,
        "kind": "wardrobe"
      },
      {
        "id": "h_100_1",
        "x": 6,
        "y": 8,
        "kind": "pillar"
      },
      {
        "id": "h_100_2",
        "x": 13,
        "y": 8,
        "kind": "curtain"
      },
      {
        "id": "h_100_3",
        "x": 1,
        "y": 12,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [
      {
        "id": "lp_100",
        "x": 7,
        "y": 7,
        "kind": "gramophone"
      }
    ],
    "switches": [],
    "gates": [],
    "lasers": [
      {
        "x": 5,
        "y": 8,
        "period": 3.6,
        "duty": 0.45,
        "phase": 0.5
      },
      {
        "x": 8,
        "y": 8,
        "period": 3.6,
        "duty": 0.45,
        "phase": 2.5999999999999996
      },
      {
        "x": 11,
        "y": 8,
        "period": 3.6,
        "duty": 0.45,
        "phase": 1.6999999999999993
      }
    ],
    "lureCharges": 2,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 13,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 13,
        "y": 16,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_100_0",
        "archetype": "patrol",
        "speed": 2.27,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 10,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 4,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_100_1",
        "archetype": "inspector",
        "speed": 2.27,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 7,
            "y": 14,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 9,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_100_2",
        "archetype": "captain",
        "speed": 2.27,
        "fovDeg": 68,
        "viewDist": 4.85,
        "waypoints": [
          {
            "x": 3,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_100_3",
        "archetype": "hound",
        "speed": 2.61,
        "fovDeg": 54,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 9,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 9,
            "y": 4,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "spawn_guard",
    "returnGuard": {
      "id": "g_100_ret",
      "archetype": "captain",
      "speed": 2.38,
      "fovDeg": 64,
      "viewDist": 3.9,
      "waypoints": [
        {
          "x": 1,
          "y": 1,
          "waitSec": 0.5
        },
        {
          "x": 4,
          "y": 1,
          "waitSec": 0.5
        }
      ]
    },
    "timeLimit": 105,
    "parTime": 51,
    "tutorialId": null
  }
];

export const DAILY_CHALLENGES_7 = [
  {
    "id": 1001,
    "worldId": 1,
    "archetype": "mezzanine_balconies",
    "shape": "mezzanine_balconies",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 11,
    "height": 15,
    "grid": [
      "##W##W##W##",
      "#.........#",
      "#...,,,...#",
      "#.~.,,,...#",
      "W..#,,,#~.W",
      "#...,,,...#",
      "#.#.,#,.#.#",
      "#...,,,...#",
      "#...,,,...#",
      "#..#,,,#..#",
      "#...,,,...#",
      "#.........#",
      "########D##",
      "           ",
      "           "
    ],
    "entry": {
      "x": 8,
      "y": 12
    },
    "relic": {
      "x": 5,
      "y": 2,
      "lockTime": 0.9
    },
    "bonusLoots": [
      {
        "id": "bl_7_0",
        "x": 6,
        "y": 6,
        "kind": "gem"
      },
      {
        "id": "bl_7_1",
        "x": 1,
        "y": 3,
        "kind": "statuette"
      },
      {
        "id": "bl_7_2",
        "x": 4,
        "y": 11,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_7_0",
        "x": 1,
        "y": 6,
        "kind": "alcove"
      },
      {
        "id": "h_7_1",
        "x": 4,
        "y": 1,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 12,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 9,
        "y": 12,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_7_0",
        "archetype": "sentry",
        "speed": 1.33,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 1,
            "y": 4,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_7_1",
        "archetype": "patrol",
        "speed": 1.56,
        "fovDeg": 62,
        "viewDist": 3.51,
        "waypoints": [
          {
            "x": 3,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 88,
    "parTime": 52,
    "tutorialId": null,
    "isDaily": true,
    "dailyIndex": 0
  },
  {
    "id": 1002,
    "worldId": 2,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "#############",
      "#...........#",
      "W....,,,....W",
      "#~#..,,,..#.#",
      "######,######",
      "W....,,,....W",
      "#....,,,..~.#",
      "#.#..,,,..#.#",
      "W....,,,....W",
      "######,######",
      "#....,,,....#",
      "W....,,,.~..W",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 0.95
    },
    "bonusLoots": [
      {
        "id": "bl_17_0",
        "x": 8,
        "y": 8,
        "kind": "gem"
      },
      {
        "id": "bl_17_1",
        "x": 1,
        "y": 6,
        "kind": "statuette"
      },
      {
        "id": "bl_17_2",
        "x": 11,
        "y": 3,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_17_0",
        "x": 5,
        "y": 1,
        "kind": "wardrobe"
      },
      {
        "id": "h_17_1",
        "x": 1,
        "y": 10,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 0,
        "kind": "wall_clock",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_17_0",
        "archetype": "sentry",
        "speed": 1.39,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 11,
            "y": 8,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 11,
            "y": 2,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_17_1",
        "archetype": "patrol",
        "speed": 1.63,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 8,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 8,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_17_2",
        "archetype": "inspector",
        "speed": 1.63,
        "fovDeg": 62,
        "viewDist": 3.62,
        "waypoints": [
          {
            "x": 7,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 94,
    "parTime": 56,
    "tutorialId": null,
    "isDaily": true,
    "dailyIndex": 1
  },
  {
    "id": 1003,
    "worldId": 4,
    "archetype": "circular_rotunda",
    "shape": "circular_rotunda",
    "isRotunda": true,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 16,
    "grid": [
      "###W##W##W###",
      "##.........##",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "W...~,,,.~.~W",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,...~#",
      "#....,,,....#",
      "##.........##",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 13
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.05
    },
    "bonusLoots": [
      {
        "id": "bl_37_0",
        "x": 11,
        "y": 11,
        "kind": "gem"
      },
      {
        "id": "bl_37_1",
        "x": 1,
        "y": 4,
        "kind": "statuette"
      },
      {
        "id": "bl_37_2",
        "x": 6,
        "y": 10,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_37_0",
        "x": 11,
        "y": 8,
        "kind": "alcove"
      },
      {
        "id": "h_37_1",
        "x": 5,
        "y": 1,
        "kind": "wardrobe"
      },
      {
        "id": "h_37_2",
        "x": 11,
        "y": 3,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 13,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 6,
        "kind": "compass_floor",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_37_0",
        "archetype": "inspector",
        "speed": 1.76,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 7,
            "y": 8,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 2,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_37_1",
        "archetype": "sentry",
        "speed": 1.5,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 3,
            "y": 5,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_37_2",
        "archetype": "patrol",
        "speed": 1.76,
        "fovDeg": 62,
        "viewDist": 3.84,
        "waypoints": [
          {
            "x": 9,
            "y": 10,
            "waitSec": 0.65
          },
          {
            "x": 9,
            "y": 4,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 105,
    "parTime": 64,
    "tutorialId": null,
    "isDaily": true,
    "dailyIndex": 2
  },
  {
    "id": 1004,
    "worldId": 6,
    "archetype": "vault_antechamber",
    "shape": "vault_antechamber",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#..###,###..#",
      "W..#.,,,~#..W",
      "#.~#.,,,.#..#",
      "#....,,,~...#",
      "#..#~,,,.#..#",
      "#..#.,,,.#..#",
      "#..#.,,,.#..#",
      "#.~###,###.~#",
      "#....,,,....#",
      "#...........#",
      "######D######",
      "             ",
      "             "
    ],
    "entry": {
      "x": 6,
      "y": 14
    },
    "relic": {
      "x": 2,
      "y": 2,
      "lockTime": 1.15
    },
    "bonusLoots": [
      {
        "id": "bl_57_0",
        "x": 4,
        "y": 2,
        "kind": "gem"
      },
      {
        "id": "bl_57_1",
        "x": 4,
        "y": 6,
        "kind": "statuette"
      },
      {
        "id": "bl_57_2",
        "x": 10,
        "y": 10,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_57_0",
        "x": 3,
        "y": 12,
        "kind": "curtain"
      },
      {
        "id": "h_57_1",
        "x": 11,
        "y": 11,
        "kind": "wardrobe"
      },
      {
        "id": "h_57_2",
        "x": 2,
        "y": 8,
        "kind": "pillar"
      },
      {
        "id": "h_57_3",
        "x": 8,
        "y": 10,
        "kind": "curtain"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 5,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 7,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_57_0",
        "archetype": "inspector",
        "speed": 1.89,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 11,
            "y": 13,
            "waitSec": 0.65
          },
          {
            "x": 11,
            "y": 7,
            "waitSec": 0.65
          },
          {
            "x": 11,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_57_1",
        "archetype": "captain",
        "speed": 1.89,
        "fovDeg": 68,
        "viewDist": 4.41,
        "waypoints": [
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_57_2",
        "archetype": "sentry",
        "speed": 1.61,
        "fovDeg": 62,
        "viewDist": 4.06,
        "waypoints": [
          {
            "x": 6,
            "y": 2,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 1,
            "y": 2,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 116,
    "parTime": 72,
    "tutorialId": null,
    "isDaily": true,
    "dailyIndex": 3
  },
  {
    "id": 1005,
    "worldId": 7,
    "archetype": "grand_cross_pavilion",
    "shape": "grand_cross_pavilion",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#....,,,....#",
      "#....,,,..~.#",
      "W....,,,.~..W",
      "#.~#.,,,.#..#",
      "#..#.,,,.#~.#",
      "#.~#.,,,.#~.#",
      "#....,,,....#",
      "#..#.,,,.#..#",
      "#....,,,....#",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.2
    },
    "bonusLoots": [
      {
        "id": "bl_67_0",
        "x": 8,
        "y": 2,
        "kind": "gem"
      },
      {
        "id": "bl_67_1",
        "x": 10,
        "y": 5,
        "kind": "statuette"
      },
      {
        "id": "bl_67_2",
        "x": 8,
        "y": 13,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_67_0",
        "x": 1,
        "y": 1,
        "kind": "wardrobe"
      },
      {
        "id": "h_67_1",
        "x": 11,
        "y": 4,
        "kind": "pillar"
      },
      {
        "id": "h_67_2",
        "x": 10,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_67_3",
        "x": 5,
        "y": 1,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 6,
        "y": 3,
        "kind": "chandelier",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_67_0",
        "archetype": "sentry",
        "speed": 1.66,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 7,
            "y": 4,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 7,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      },
      {
        "id": "g_67_1",
        "archetype": "patrol",
        "speed": 1.96,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 11,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_67_2",
        "archetype": "inspector",
        "speed": 1.96,
        "fovDeg": 62,
        "viewDist": 4.17,
        "waypoints": [
          {
            "x": 3,
            "y": 5,
            "waitSec": 0.65
          },
          {
            "x": 3,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 121,
    "parTime": 76,
    "tutorialId": null,
    "isDaily": true,
    "dailyIndex": 4
  },
  {
    "id": 1006,
    "worldId": 8,
    "archetype": "train_carriages",
    "shape": "train_carriages",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 9,
    "height": 19,
    "grid": [
      "#########",
      "#.......#",
      "W..,,,..W",
      "#.#,,,#.#",
      "#~.,,,~.#",
      "####,####",
      "#..,,,..#",
      "#..,,,..#",
      "W.#,,,#~W",
      "#..,,,..#",
      "####,####",
      "W.~,,,..W",
      "#..,,,.~#",
      "#.~,,,.~#",
      "W..,,,..W",
      "#.......#",
      "####D####",
      "         ",
      "         "
    ],
    "entry": {
      "x": 4,
      "y": 16
    },
    "relic": {
      "x": 4,
      "y": 2,
      "lockTime": 1.25
    },
    "bonusLoots": [
      {
        "id": "bl_77_0",
        "x": 7,
        "y": 2,
        "kind": "gem"
      },
      {
        "id": "bl_77_1",
        "x": 3,
        "y": 11,
        "kind": "statuette"
      },
      {
        "id": "bl_77_2",
        "x": 4,
        "y": 7,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_77_0",
        "x": 5,
        "y": 6,
        "kind": "curtain"
      },
      {
        "id": "h_77_1",
        "x": 1,
        "y": 15,
        "kind": "alcove"
      },
      {
        "id": "h_77_2",
        "x": 4,
        "y": 1,
        "kind": "curtain"
      },
      {
        "id": "h_77_3",
        "x": 6,
        "y": 4,
        "kind": "alcove"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 7,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 3,
        "y": 16,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 5,
        "y": 16,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_77_0",
        "archetype": "inspector",
        "speed": 2.02,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 2,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_77_1",
        "archetype": "captain",
        "speed": 2.02,
        "fovDeg": 68,
        "viewDist": 4.63,
        "waypoints": [
          {
            "x": 5,
            "y": 8,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 2,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_77_2",
        "archetype": "sentry",
        "speed": 1.72,
        "fovDeg": 62,
        "viewDist": 4.28,
        "waypoints": [
          {
            "x": 2,
            "y": 7,
            "waitSec": 1.4,
            "lookAngles": [
              0,
              90,
              180
            ]
          },
          {
            "x": 2,
            "y": 1,
            "waitSec": 1.2,
            "lookAngles": [
              90,
              180,
              270
            ]
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 127,
    "parTime": 80,
    "tutorialId": null,
    "isDaily": true,
    "dailyIndex": 5
  },
  {
    "id": 1007,
    "worldId": 10,
    "archetype": "u_gallery_courtyard",
    "shape": "u_gallery_courtyard",
    "isRotunda": false,
    "isBreather": false,
    "isFinale": false,
    "width": 13,
    "height": 17,
    "grid": [
      "###W##W##W###",
      "#...........#",
      "#....,,,....#",
      "#...~,,,....#",
      "#..###,###..#",
      "W~.#.,,,.#..W",
      "#~.#.,,,.#..#",
      "#~..~,,,.~..#",
      "#..#.,,,.#..#",
      "#..#.,,,.#~.#",
      "#..#.,,,~#..#",
      "#..###,###..#",
      "#....,,,....#",
      "#...........#",
      "##########D##",
      "             ",
      "             "
    ],
    "entry": {
      "x": 10,
      "y": 14
    },
    "relic": {
      "x": 6,
      "y": 2,
      "lockTime": 1.35
    },
    "bonusLoots": [
      {
        "id": "bl_97_0",
        "x": 2,
        "y": 13,
        "kind": "gem"
      },
      {
        "id": "bl_97_1",
        "x": 6,
        "y": 7,
        "kind": "statuette"
      },
      {
        "id": "bl_97_2",
        "x": 9,
        "y": 7,
        "kind": "scroll"
      }
    ],
    "hidingSpots": [
      {
        "id": "h_97_0",
        "x": 4,
        "y": 1,
        "kind": "wardrobe"
      },
      {
        "id": "h_97_1",
        "x": 10,
        "y": 9,
        "kind": "pillar"
      },
      {
        "id": "h_97_2",
        "x": 1,
        "y": 6,
        "kind": "curtain"
      },
      {
        "id": "h_97_3",
        "x": 1,
        "y": 1,
        "kind": "wardrobe"
      }
    ],
    "lureProps": [],
    "switches": [],
    "gates": [],
    "lasers": [],
    "lureCharges": 3,
    "showPatrolHints": false,
    "decor": [
      {
        "x": 1,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 11,
        "y": 1,
        "kind": "candelabra",
        "solid": false
      },
      {
        "x": 9,
        "y": 14,
        "kind": "lantern",
        "solid": false
      },
      {
        "x": 11,
        "y": 14,
        "kind": "lantern",
        "solid": false
      }
    ],
    "guards": [
      {
        "id": "g_97_0",
        "archetype": "inspector",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 5,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 5,
            "y": 3,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_97_1",
        "archetype": "captain",
        "speed": 2.15,
        "fovDeg": 68,
        "viewDist": 4.85,
        "waypoints": [
          {
            "x": 10,
            "y": 9,
            "waitSec": 0.65
          },
          {
            "x": 10,
            "y": 3,
            "waitSec": 0.65
          }
        ]
      },
      {
        "id": "g_97_2",
        "archetype": "hound",
        "speed": 2.47,
        "fovDeg": 54,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 7,
            "y": 12,
            "waitSec": 0.65
          },
          {
            "x": 7,
            "y": 6,
            "waitSec": 0.65
          },
          {
            "x": 6,
            "y": 1,
            "waitSec": 0.6
          }
        ]
      },
      {
        "id": "g_97_3",
        "archetype": "patrol",
        "speed": 2.15,
        "fovDeg": 62,
        "viewDist": 4.5,
        "waypoints": [
          {
            "x": 1,
            "y": 13,
            "waitSec": 0.65
          },
          {
            "x": 1,
            "y": 7,
            "waitSec": 0.65
          }
        ]
      }
    ],
    "onRelicStolen": "speed_boost",
    "returnGuard": null,
    "timeLimit": 138,
    "parTime": 88,
    "tutorialId": null,
    "isDaily": true,
    "dailyIndex": 6
  }
];

export function getLevelById(id) {
  return LEVELS_100.find((l) => l.id === Number(id)) || LEVELS_100[0];
}

export function getDailyChallengeForDate(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = dateObj.getMonth() + 1;
  const d = dateObj.getDate();
  const key = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const idx = (y * 372 + m * 31 + d) % DAILY_CHALLENGES_7.length;
  return { dateKey: key, level: { ...DAILY_CHALLENGES_7[idx], dailyDateKey: key } };
}
