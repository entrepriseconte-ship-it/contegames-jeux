// Le Bracelet de Jade — 100 Très Longs Serpents Uniques Pré-calculés & Vérifiés (5 Mondes × 20 Niveaux)
// Le bracelet est enfilé DIRECTEMENT autour du serpent (contrôle libre 2D gauche/droite/haut/bas).
// 100 % vérifiés par tools/verify_100_levels.mjs (0 niveau impossible, 0 doublon, 0 répétition consécutive de décor).

export const LEVELS = [
  {
    "id": 1,
    "world": 1,
    "indexInWorld": 1,
    "bg": "assets/bg/bg_w1_a.webp",
    "archetype": "Initiation-S-Doux-M1-1",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.066,
    "checkpoints": [
      0.5
    ],
    "snakeControlPts": [
      [
        0.18,
        0.98
      ],
      [
        0.5,
        0.94
      ],
      [
        0.8,
        0.88
      ],
      [
        0.85,
        0.77
      ],
      [
        0.77,
        0.67
      ],
      [
        0.48,
        0.59
      ],
      [
        0.2,
        0.52
      ],
      [
        0.15,
        0.41
      ],
      [
        0.23,
        0.3
      ],
      [
        0.52,
        0.22
      ],
      [
        0.78,
        0.16
      ]
    ],
    "breathZones": [
      {
        "u": 0.52,
        "width": 0.055,
        "period": 5,
        "phase": 0.35,
        "swellRadius": 0.036
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.4,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.1,
      "bodyWaveFreq": 3,
      "windGustAmp": 0,
      "windGustSpeed": 0.7,
      "tonguePeriod": 4.6,
      "tonguePhase": 0.4
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 2,
    "world": 1,
    "indexInWorld": 2,
    "bg": "assets/bg/bg_w1_b.webp",
    "archetype": "Vague-Douce-M1-2",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.065,
    "checkpoints": [
      0.5
    ],
    "snakeControlPts": [
      [
        0.82,
        1.12
      ],
      [
        0.56,
        1.07
      ],
      [
        0.24,
        1.02
      ],
      [
        0.15,
        0.91
      ],
      [
        0.24,
        0.8
      ],
      [
        0.54,
        0.72
      ],
      [
        0.8,
        0.65
      ],
      [
        0.85,
        0.53
      ],
      [
        0.76,
        0.42
      ],
      [
        0.46,
        0.35
      ],
      [
        0.22,
        0.27
      ],
      [
        0.32,
        0.16
      ]
    ],
    "breathZones": [
      {
        "u": 0.34,
        "width": 0.055,
        "period": 4.9,
        "phase": 0.5,
        "swellRadius": 0.036
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.45,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.05,
      "bodyWaveFreq": 3,
      "windGustAmp": 0,
      "windGustSpeed": 0.72,
      "tonguePeriod": 4.1,
      "tonguePhase": 1.1
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 3,
    "world": 1,
    "indexInWorld": 3,
    "bg": "assets/bg/bg_w1_c.webp",
    "archetype": "Arche-Maya-M1-3",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.064,
    "checkpoints": [
      0.42
    ],
    "snakeControlPts": [
      [
        0.16,
        1.24
      ],
      [
        0.48,
        1.2
      ],
      [
        0.78,
        1.14
      ],
      [
        0.86,
        1.03
      ],
      [
        0.76,
        0.92
      ],
      [
        0.44,
        0.86
      ],
      [
        0.18,
        0.79
      ],
      [
        0.14,
        0.67
      ],
      [
        0.25,
        0.56
      ],
      [
        0.56,
        0.5
      ],
      [
        0.82,
        0.42
      ],
      [
        0.84,
        0.29
      ],
      [
        0.64,
        0.19
      ],
      [
        0.34,
        0.15
      ]
    ],
    "breathZones": [
      {
        "u": 0.24,
        "width": 0.055,
        "period": 4.8,
        "phase": 0.3,
        "swellRadius": 0.036
      }
    ],
    "arches": [
      {
        "u": 0.64,
        "period": 4.8,
        "phase": 0.6
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.48,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.15,
      "bodyWaveFreq": 3.5,
      "windGustAmp": 0,
      "windGustSpeed": 0.72,
      "tonguePeriod": 3.9,
      "tonguePhase": 0.7
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 4,
    "world": 1,
    "indexInWorld": 4,
    "bg": "assets/bg/bg_w1_a.webp",
    "archetype": "Lacets-Respiration-M1-4",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.064,
    "checkpoints": [
      0.52
    ],
    "snakeControlPts": [
      [
        0.82,
        1.32
      ],
      [
        0.52,
        1.27
      ],
      [
        0.2,
        1.23
      ],
      [
        0.14,
        1.12
      ],
      [
        0.22,
        1.01
      ],
      [
        0.52,
        0.94
      ],
      [
        0.8,
        0.89
      ],
      [
        0.86,
        0.78
      ],
      [
        0.78,
        0.67
      ],
      [
        0.48,
        0.6
      ],
      [
        0.2,
        0.54
      ],
      [
        0.14,
        0.42
      ],
      [
        0.24,
        0.31
      ],
      [
        0.54,
        0.24
      ],
      [
        0.8,
        0.16
      ]
    ],
    "breathZones": [
      {
        "u": 0.3,
        "width": 0.055,
        "period": 4.6,
        "phase": 0.25,
        "swellRadius": 0.036
      },
      {
        "u": 0.74,
        "width": 0.055,
        "period": 4.9,
        "phase": 2.55,
        "swellRadius": 0.036
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.012,
      "tailSwaySpeed": 1.45,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.15,
      "bodyWaveFreq": 3.8,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 3.8,
      "tonguePhase": 1.4
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 5,
    "world": 1,
    "indexInWorld": 5,
    "bg": "assets/bg/bg_w1_b.webp",
    "archetype": "Epreuve-Vague-Arche-M1-5",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.064,
    "checkpoints": [
      0.46
    ],
    "snakeControlPts": [
      [
        0.18,
        1.4
      ],
      [
        0.48,
        1.35
      ],
      [
        0.8,
        1.31
      ],
      [
        0.86,
        1.19
      ],
      [
        0.78,
        1.07
      ],
      [
        0.48,
        0.99
      ],
      [
        0.2,
        0.93
      ],
      [
        0.14,
        0.81
      ],
      [
        0.22,
        0.69
      ],
      [
        0.52,
        0.62
      ],
      [
        0.8,
        0.56
      ],
      [
        0.86,
        0.44
      ],
      [
        0.78,
        0.33
      ],
      [
        0.48,
        0.25
      ],
      [
        0.22,
        0.16
      ]
    ],
    "breathZones": [
      {
        "u": 0.28,
        "width": 0.055,
        "period": 4.7,
        "phase": 0.4,
        "swellRadius": 0.036
      }
    ],
    "arches": [
      {
        "u": 0.68,
        "period": 4.6,
        "phase": 1.2
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.5,
      "bodyWaveAmp": 0.012,
      "bodyWaveSpeed": 1.15,
      "bodyWaveFreq": 3.6,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 3.6,
      "tonguePhase": 0.5
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 6,
    "world": 1,
    "indexInWorld": 6,
    "bg": "assets/bg/bg_w1_c.webp",
    "archetype": "Grand-Serpent-Brise-M1-6",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.063,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        1.515
      ],
      [
        0.61,
        1.46
      ],
      [
        0.5,
        1.499
      ],
      [
        0.19,
        1.455
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.279
      ],
      [
        0.39,
        1.185
      ],
      [
        0.5,
        1.224
      ],
      [
        0.81,
        1.18
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.004
      ],
      [
        0.61,
        0.91
      ],
      [
        0.5,
        0.949
      ],
      [
        0.19,
        0.905
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.729
      ],
      [
        0.39,
        0.635
      ],
      [
        0.5,
        0.674
      ],
      [
        0.81,
        0.63
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.454
      ],
      [
        0.61,
        0.36
      ],
      [
        0.5,
        0.399
      ],
      [
        0.19,
        0.355
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.179
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.22,
        "width": 0.055,
        "period": 4.6,
        "phase": 0.3,
        "swellRadius": 0.036
      },
      {
        "u": 0.8,
        "width": 0.055,
        "period": 5,
        "phase": 2.1,
        "swellRadius": 0.036
      }
    ],
    "arches": [
      {
        "u": 0.5,
        "period": 4.5,
        "phase": 0.9
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.01,
      "tailSwaySpeed": 1.5,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.01,
      "windGustSpeed": 0.7,
      "tonguePeriod": 3.5,
      "tonguePhase": 1.2
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 7,
    "world": 1,
    "indexInWorld": 7,
    "bg": "assets/bg/bg_w1_a.webp",
    "archetype": "SerpentLong-S9-M1-7",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.063,
    "checkpoints": [
      0.5
    ],
    "snakeControlPts": [
      [
        0.16,
        1.515
      ],
      [
        0.5,
        1.482
      ],
      [
        0.81,
        1.455
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.281
      ],
      [
        0.54,
        1.207
      ],
      [
        0.27,
        1.18
      ],
      [
        0.21,
        1.097
      ],
      [
        0.27,
        1.006
      ],
      [
        0.5,
        0.932
      ],
      [
        0.81,
        0.905
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.731
      ],
      [
        0.54,
        0.657
      ],
      [
        0.27,
        0.63
      ],
      [
        0.21,
        0.547
      ],
      [
        0.27,
        0.456
      ],
      [
        0.5,
        0.382
      ],
      [
        0.81,
        0.355
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.181
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.26,
        "width": 0.055,
        "period": 4.62,
        "phase": 0.7,
        "swellRadius": 0.035
      },
      {
        "u": 0.74,
        "width": 0.055,
        "period": 5.07,
        "phase": 2.15,
        "swellRadius": 0.035
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.49,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 0,
      "tonguePhase": 0
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 8,
    "world": 1,
    "indexInWorld": 8,
    "bg": "assets/bg/bg_w1_b.webp",
    "archetype": "SerpentLong-S0-M1-8",
    "isBoss": false,
    "isBreather": true,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.068,
    "checkpoints": [
      0.5
    ],
    "snakeControlPts": [
      [
        0.84,
        1.24
      ],
      [
        0.434,
        1.196
      ],
      [
        0.19,
        1.191
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.015
      ],
      [
        0.426,
        0.949
      ],
      [
        0.81,
        0.916
      ],
      [
        0.87,
        0.828
      ],
      [
        0.81,
        0.74
      ],
      [
        0.487,
        0.688
      ],
      [
        0.19,
        0.641
      ],
      [
        0.13,
        0.553
      ],
      [
        0.19,
        0.465
      ],
      [
        0.559,
        0.382
      ],
      [
        0.81,
        0.366
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.19
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.26,
        "width": 0.055,
        "period": 5.11,
        "phase": 1.05,
        "swellRadius": 0.028
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.49,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 0,
      "tonguePhase": 0.45
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 9,
    "world": 1,
    "indexInWorld": 9,
    "bg": "assets/bg/bg_w1_c.webp",
    "archetype": "SerpentLong-S1-M1-9",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.063,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        1.515
      ],
      [
        0.5,
        1.515
      ],
      [
        0.81,
        1.477
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.279
      ],
      [
        0.5,
        1.24
      ],
      [
        0.19,
        1.202
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.004
      ],
      [
        0.5,
        0.965
      ],
      [
        0.81,
        0.927
      ],
      [
        0.87,
        0.828
      ],
      [
        0.81,
        0.729
      ],
      [
        0.5,
        0.69
      ],
      [
        0.19,
        0.652
      ],
      [
        0.13,
        0.552
      ],
      [
        0.19,
        0.454
      ],
      [
        0.5,
        0.415
      ],
      [
        0.81,
        0.377
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.179
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.59,
        "phase": 1.4,
        "swellRadius": 0.035
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 5.04,
        "phase": 2.85,
        "swellRadius": 0.035
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.49,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 0,
      "tonguePhase": 0.9
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 10,
    "world": 1,
    "indexInWorld": 10,
    "bg": "assets/bg/bg_w1_a.webp",
    "archetype": "SerpentLong-S2-M1-10",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.063,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        1.515
      ],
      [
        0.61,
        1.455
      ],
      [
        0.39,
        1.523
      ],
      [
        0.19,
        1.466
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.284
      ],
      [
        0.39,
        1.18
      ],
      [
        0.61,
        1.248
      ],
      [
        0.81,
        1.191
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.009
      ],
      [
        0.61,
        0.905
      ],
      [
        0.39,
        0.973
      ],
      [
        0.19,
        0.916
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.734
      ],
      [
        0.39,
        0.63
      ],
      [
        0.61,
        0.698
      ],
      [
        0.81,
        0.641
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.459
      ],
      [
        0.61,
        0.355
      ],
      [
        0.39,
        0.423
      ],
      [
        0.19,
        0.366
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.58,
        "phase": 0,
        "swellRadius": 0.035
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 5.03,
        "phase": 1.45,
        "swellRadius": 0.035
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.49,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 0,
      "tonguePhase": 1.35
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 11,
    "world": 1,
    "indexInWorld": 11,
    "bg": "assets/bg/bg_w1_b.webp",
    "archetype": "SerpentLong-S3-M1-11",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.063,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        1.79
      ],
      [
        0.49,
        1.74
      ],
      [
        0.81,
        1.713
      ],
      [
        0.87,
        1.636
      ],
      [
        0.81,
        1.559
      ],
      [
        0.51,
        1.466
      ],
      [
        0.19,
        1.438
      ],
      [
        0.13,
        1.361
      ],
      [
        0.19,
        1.284
      ],
      [
        0.49,
        1.19
      ],
      [
        0.81,
        1.163
      ],
      [
        0.87,
        1.086
      ],
      [
        0.81,
        1.009
      ],
      [
        0.51,
        0.915
      ],
      [
        0.19,
        0.888
      ],
      [
        0.13,
        0.811
      ],
      [
        0.19,
        0.734
      ],
      [
        0.49,
        0.64
      ],
      [
        0.81,
        0.613
      ],
      [
        0.87,
        0.536
      ],
      [
        0.81,
        0.459
      ],
      [
        0.51,
        0.366
      ],
      [
        0.19,
        0.338
      ],
      [
        0.13,
        0.261
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.57,
        "phase": 0.35,
        "swellRadius": 0.035
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 5.02,
        "phase": 1.8,
        "swellRadius": 0.035
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.47,
        "phase": 3.25,
        "swellRadius": 0.035
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.49,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 0,
      "tonguePhase": 1.8
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 12,
    "world": 1,
    "indexInWorld": 12,
    "bg": "assets/bg/bg_w1_c.webp",
    "archetype": "SerpentLong-S4-M1-12",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.063,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        1.79
      ],
      [
        0.65,
        1.776
      ],
      [
        0.5,
        1.713
      ],
      [
        0.19,
        1.752
      ],
      [
        0.13,
        1.653
      ],
      [
        0.19,
        1.556
      ],
      [
        0.35,
        1.501
      ],
      [
        0.5,
        1.438
      ],
      [
        0.81,
        1.477
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.281
      ],
      [
        0.65,
        1.226
      ],
      [
        0.5,
        1.163
      ],
      [
        0.19,
        1.202
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.006
      ],
      [
        0.35,
        0.951
      ],
      [
        0.5,
        0.888
      ],
      [
        0.81,
        0.926
      ],
      [
        0.87,
        0.827
      ],
      [
        0.81,
        0.731
      ],
      [
        0.65,
        0.676
      ],
      [
        0.5,
        0.613
      ],
      [
        0.19,
        0.651
      ],
      [
        0.13,
        0.552
      ],
      [
        0.19,
        0.456
      ],
      [
        0.35,
        0.401
      ],
      [
        0.5,
        0.338
      ],
      [
        0.81,
        0.377
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.181
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.56,
        "phase": 0.7,
        "swellRadius": 0.035
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 5.01,
        "phase": 2.15,
        "swellRadius": 0.035
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.46,
        "phase": 3.6,
        "swellRadius": 0.035
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.49,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 0,
      "tonguePhase": 2.25
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 13,
    "world": 1,
    "indexInWorld": 13,
    "bg": "assets/bg/bg_w1_a.webp",
    "archetype": "SerpentLong-S5-M1-13",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.063,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        1.79
      ],
      [
        0.39,
        1.762
      ],
      [
        0.57,
        1.713
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.559
      ],
      [
        0.43,
        1.488
      ],
      [
        0.25,
        1.438
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.284
      ],
      [
        0.39,
        1.212
      ],
      [
        0.57,
        1.163
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.009
      ],
      [
        0.43,
        0.938
      ],
      [
        0.25,
        0.888
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.734
      ],
      [
        0.39,
        0.662
      ],
      [
        0.57,
        0.613
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.459
      ],
      [
        0.43,
        0.388
      ],
      [
        0.25,
        0.338
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.54,
        "phase": 1.05,
        "swellRadius": 0.035
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.99,
        "phase": 2.5,
        "swellRadius": 0.035
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.44,
        "phase": 3.95,
        "swellRadius": 0.035
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.49,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 0,
      "tonguePhase": 2.7
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 14,
    "world": 1,
    "indexInWorld": 14,
    "bg": "assets/bg/bg_w1_b.webp",
    "archetype": "SerpentLong-S6-M1-14",
    "isBoss": false,
    "isBreather": true,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.068,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        1.515
      ],
      [
        0.59,
        1.515
      ],
      [
        0.49,
        1.444
      ],
      [
        0.19,
        1.455
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.281
      ],
      [
        0.41,
        1.24
      ],
      [
        0.51,
        1.169
      ],
      [
        0.81,
        1.18
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.006
      ],
      [
        0.59,
        0.965
      ],
      [
        0.49,
        0.894
      ],
      [
        0.19,
        0.905
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.731
      ],
      [
        0.41,
        0.69
      ],
      [
        0.51,
        0.619
      ],
      [
        0.81,
        0.63
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.456
      ],
      [
        0.59,
        0.415
      ],
      [
        0.49,
        0.344
      ],
      [
        0.19,
        0.355
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.181
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 5.03,
        "phase": 1.4,
        "swellRadius": 0.028
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.49,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 0,
      "tonguePhase": 0
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 15,
    "world": 1,
    "indexInWorld": 15,
    "bg": "assets/bg/bg_w1_c.webp",
    "archetype": "SerpentLong-S7-M1-15",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.062,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        1.79
      ],
      [
        0.5,
        1.768
      ],
      [
        0.87,
        1.658
      ],
      [
        0.81,
        1.559
      ],
      [
        0.5,
        1.493
      ],
      [
        0.13,
        1.383
      ],
      [
        0.19,
        1.284
      ],
      [
        0.5,
        1.218
      ],
      [
        0.87,
        1.108
      ],
      [
        0.81,
        1.009
      ],
      [
        0.5,
        0.943
      ],
      [
        0.13,
        0.833
      ],
      [
        0.19,
        0.734
      ],
      [
        0.5,
        0.668
      ],
      [
        0.87,
        0.558
      ],
      [
        0.81,
        0.459
      ],
      [
        0.5,
        0.393
      ],
      [
        0.13,
        0.283
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.52,
        "phase": 0,
        "swellRadius": 0.034
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.97,
        "phase": 1.45,
        "swellRadius": 0.034
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.42,
        "phase": 2.9,
        "swellRadius": 0.034
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.49,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 0,
      "tonguePhase": 0.45
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 16,
    "world": 1,
    "indexInWorld": 16,
    "bg": "assets/bg/bg_w1_a.webp",
    "archetype": "SerpentLong-S8-M1-16",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.062,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.065
      ],
      [
        0.61,
        2.01
      ],
      [
        0.5,
        2.049
      ],
      [
        0.19,
        2.005
      ],
      [
        0.13,
        1.922
      ],
      [
        0.19,
        1.829
      ],
      [
        0.39,
        1.735
      ],
      [
        0.5,
        1.774
      ],
      [
        0.81,
        1.73
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.554
      ],
      [
        0.61,
        1.46
      ],
      [
        0.5,
        1.499
      ],
      [
        0.19,
        1.455
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.279
      ],
      [
        0.39,
        1.185
      ],
      [
        0.5,
        1.224
      ],
      [
        0.81,
        1.18
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.004
      ],
      [
        0.61,
        0.91
      ],
      [
        0.5,
        0.949
      ],
      [
        0.19,
        0.905
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.729
      ],
      [
        0.39,
        0.635
      ],
      [
        0.5,
        0.674
      ],
      [
        0.81,
        0.63
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.454
      ],
      [
        0.61,
        0.36
      ],
      [
        0.5,
        0.399
      ],
      [
        0.19,
        0.355
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.179
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.5,
        "phase": 0.35,
        "swellRadius": 0.034
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.95,
        "phase": 1.8,
        "swellRadius": 0.034
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.4,
        "phase": 3.25,
        "swellRadius": 0.034
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.49,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 0,
      "tonguePhase": 0.9
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 17,
    "world": 1,
    "indexInWorld": 17,
    "bg": "assets/bg/bg_w1_b.webp",
    "archetype": "SerpentLong-S9-M1-17",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.062,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.065
      ],
      [
        0.5,
        2.032
      ],
      [
        0.81,
        2.005
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.831
      ],
      [
        0.54,
        1.757
      ],
      [
        0.27,
        1.73
      ],
      [
        0.21,
        1.647
      ],
      [
        0.27,
        1.556
      ],
      [
        0.5,
        1.482
      ],
      [
        0.81,
        1.455
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.281
      ],
      [
        0.54,
        1.207
      ],
      [
        0.27,
        1.18
      ],
      [
        0.21,
        1.097
      ],
      [
        0.27,
        1.006
      ],
      [
        0.5,
        0.932
      ],
      [
        0.81,
        0.905
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.731
      ],
      [
        0.54,
        0.657
      ],
      [
        0.27,
        0.63
      ],
      [
        0.21,
        0.547
      ],
      [
        0.27,
        0.456
      ],
      [
        0.5,
        0.382
      ],
      [
        0.81,
        0.355
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.181
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.49,
        "phase": 0.7,
        "swellRadius": 0.034
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.94,
        "phase": 2.15,
        "swellRadius": 0.034
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.39,
        "phase": 3.6,
        "swellRadius": 0.034
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.49,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 0,
      "tonguePhase": 1.35
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 18,
    "world": 1,
    "indexInWorld": 18,
    "bg": "assets/bg/bg_w1_c.webp",
    "archetype": "SerpentLong-S0-M1-18",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.062,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.065
      ],
      [
        0.421,
        2.06
      ],
      [
        0.19,
        2.016
      ],
      [
        0.13,
        1.928
      ],
      [
        0.19,
        1.84
      ],
      [
        0.446,
        1.751
      ],
      [
        0.81,
        1.741
      ],
      [
        0.87,
        1.653
      ],
      [
        0.81,
        1.565
      ],
      [
        0.521,
        1.481
      ],
      [
        0.19,
        1.466
      ],
      [
        0.13,
        1.378
      ],
      [
        0.19,
        1.29
      ],
      [
        0.576,
        1.238
      ],
      [
        0.81,
        1.191
      ],
      [
        0.87,
        1.103
      ],
      [
        0.81,
        1.015
      ],
      [
        0.561,
        0.95
      ],
      [
        0.19,
        0.916
      ],
      [
        0.13,
        0.828
      ],
      [
        0.19,
        0.74
      ],
      [
        0.49,
        0.646
      ],
      [
        0.81,
        0.641
      ],
      [
        0.87,
        0.553
      ],
      [
        0.81,
        0.465
      ],
      [
        0.428,
        0.391
      ],
      [
        0.19,
        0.366
      ],
      [
        0.13,
        0.278
      ],
      [
        0.19,
        0.19
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.48,
        "phase": 1.05,
        "swellRadius": 0.034
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.93,
        "phase": 2.5,
        "swellRadius": 0.034
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.38,
        "phase": 3.95,
        "swellRadius": 0.034
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.49,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 0,
      "tonguePhase": 1.8
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 19,
    "world": 1,
    "indexInWorld": 19,
    "bg": "assets/bg/bg_w1_a.webp",
    "archetype": "SerpentLong-S1-M1-19",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.062,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.065
      ],
      [
        0.5,
        2.065
      ],
      [
        0.81,
        2.027
      ],
      [
        0.87,
        1.928
      ],
      [
        0.81,
        1.829
      ],
      [
        0.5,
        1.79
      ],
      [
        0.19,
        1.752
      ],
      [
        0.13,
        1.653
      ],
      [
        0.19,
        1.554
      ],
      [
        0.5,
        1.515
      ],
      [
        0.81,
        1.477
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.279
      ],
      [
        0.5,
        1.24
      ],
      [
        0.19,
        1.202
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.004
      ],
      [
        0.5,
        0.965
      ],
      [
        0.81,
        0.927
      ],
      [
        0.87,
        0.828
      ],
      [
        0.81,
        0.729
      ],
      [
        0.5,
        0.69
      ],
      [
        0.19,
        0.652
      ],
      [
        0.13,
        0.553
      ],
      [
        0.19,
        0.454
      ],
      [
        0.5,
        0.415
      ],
      [
        0.81,
        0.377
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.179
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.46,
        "phase": 1.4,
        "swellRadius": 0.034
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.91,
        "phase": 2.85,
        "swellRadius": 0.034
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.36,
        "phase": 4.3,
        "swellRadius": 0.034
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.49,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 0,
      "tonguePhase": 2.25
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 20,
    "world": 1,
    "indexInWorld": 20,
    "bg": "assets/bg/bg_w1_b.webp",
    "archetype": "SerpentLong-S2-M1-20",
    "isBoss": true,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.062,
    "checkpoints": [
      0.28,
      0.56,
      0.8
    ],
    "snakeControlPts": [
      [
        0.84,
        2.615
      ],
      [
        0.61,
        2.554
      ],
      [
        0.39,
        2.623
      ],
      [
        0.19,
        2.566
      ],
      [
        0.13,
        2.472
      ],
      [
        0.19,
        2.384
      ],
      [
        0.39,
        2.28
      ],
      [
        0.61,
        2.348
      ],
      [
        0.81,
        2.291
      ],
      [
        0.87,
        2.197
      ],
      [
        0.81,
        2.109
      ],
      [
        0.61,
        2.005
      ],
      [
        0.39,
        2.073
      ],
      [
        0.19,
        2.016
      ],
      [
        0.13,
        1.922
      ],
      [
        0.19,
        1.834
      ],
      [
        0.39,
        1.73
      ],
      [
        0.61,
        1.798
      ],
      [
        0.81,
        1.74
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.559
      ],
      [
        0.61,
        1.455
      ],
      [
        0.39,
        1.523
      ],
      [
        0.19,
        1.466
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.284
      ],
      [
        0.39,
        1.18
      ],
      [
        0.61,
        1.248
      ],
      [
        0.81,
        1.191
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.009
      ],
      [
        0.61,
        0.905
      ],
      [
        0.39,
        0.973
      ],
      [
        0.19,
        0.916
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.734
      ],
      [
        0.39,
        0.629
      ],
      [
        0.61,
        0.698
      ],
      [
        0.81,
        0.64
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.459
      ],
      [
        0.61,
        0.355
      ],
      [
        0.39,
        0.423
      ],
      [
        0.19,
        0.366
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.16,
        "width": 0.055,
        "period": 4.45,
        "phase": 0,
        "swellRadius": 0.034
      },
      {
        "u": 0.42,
        "width": 0.055,
        "period": 4.9,
        "phase": 1.45,
        "swellRadius": 0.034
      },
      {
        "u": 0.68,
        "width": 0.055,
        "period": 5.35,
        "phase": 2.9,
        "swellRadius": 0.034
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.49,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 0,
      "tonguePhase": 2.7
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 21,
    "world": 2,
    "indexInWorld": 1,
    "bg": "assets/bg/bg_w2_a.webp",
    "archetype": "SerpentLong-S6-M2-1",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.062,
    "checkpoints": [
      0.5
    ],
    "snakeControlPts": [
      [
        0.16,
        1.515
      ],
      [
        0.41,
        1.515
      ],
      [
        0.51,
        1.444
      ],
      [
        0.81,
        1.455
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.281
      ],
      [
        0.59,
        1.24
      ],
      [
        0.49,
        1.169
      ],
      [
        0.19,
        1.18
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.006
      ],
      [
        0.41,
        0.965
      ],
      [
        0.51,
        0.894
      ],
      [
        0.81,
        0.905
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.731
      ],
      [
        0.59,
        0.69
      ],
      [
        0.49,
        0.619
      ],
      [
        0.19,
        0.63
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.456
      ],
      [
        0.41,
        0.415
      ],
      [
        0.51,
        0.344
      ],
      [
        0.81,
        0.355
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.181
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.26,
        "width": 0.055,
        "period": 4.44,
        "phase": 0.35,
        "swellRadius": 0.034
      },
      {
        "u": 0.74,
        "width": 0.055,
        "period": 4.89,
        "phase": 1.8,
        "swellRadius": 0.034
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.98,
      "tonguePhase": 0
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 22,
    "world": 2,
    "indexInWorld": 2,
    "bg": "assets/bg/bg_w2_b.webp",
    "archetype": "SerpentLong-S7-M2-2",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.062,
    "checkpoints": [
      0.5
    ],
    "snakeControlPts": [
      [
        0.84,
        1.515
      ],
      [
        0.5,
        1.493
      ],
      [
        0.13,
        1.383
      ],
      [
        0.19,
        1.284
      ],
      [
        0.5,
        1.218
      ],
      [
        0.87,
        1.108
      ],
      [
        0.81,
        1.009
      ],
      [
        0.5,
        0.943
      ],
      [
        0.13,
        0.833
      ],
      [
        0.19,
        0.734
      ],
      [
        0.5,
        0.668
      ],
      [
        0.87,
        0.558
      ],
      [
        0.81,
        0.459
      ],
      [
        0.5,
        0.393
      ],
      [
        0.13,
        0.283
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.26,
        "width": 0.055,
        "period": 4.42,
        "phase": 0.7,
        "swellRadius": 0.034
      },
      {
        "u": 0.74,
        "width": 0.055,
        "period": 4.87,
        "phase": 2.15,
        "swellRadius": 0.034
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.97,
      "tonguePhase": 0.45
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 23,
    "world": 2,
    "indexInWorld": 3,
    "bg": "assets/bg/bg_w2_c.webp",
    "archetype": "SerpentLong-S8-M2-3",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.062,
    "checkpoints": [
      0.5
    ],
    "snakeControlPts": [
      [
        0.16,
        1.515
      ],
      [
        0.39,
        1.46
      ],
      [
        0.5,
        1.499
      ],
      [
        0.81,
        1.455
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.279
      ],
      [
        0.61,
        1.185
      ],
      [
        0.5,
        1.224
      ],
      [
        0.19,
        1.18
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.004
      ],
      [
        0.39,
        0.91
      ],
      [
        0.5,
        0.949
      ],
      [
        0.81,
        0.905
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.729
      ],
      [
        0.61,
        0.635
      ],
      [
        0.5,
        0.674
      ],
      [
        0.19,
        0.63
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.454
      ],
      [
        0.39,
        0.36
      ],
      [
        0.5,
        0.399
      ],
      [
        0.81,
        0.355
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.179
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.26,
        "width": 0.055,
        "period": 4.41,
        "phase": 1.05,
        "swellRadius": 0.034
      },
      {
        "u": 0.74,
        "width": 0.055,
        "period": 4.86,
        "phase": 2.5,
        "swellRadius": 0.034
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.81,
        "phase": 0.7
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.96,
      "tonguePhase": 0.9
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 24,
    "world": 2,
    "indexInWorld": 4,
    "bg": "assets/bg/bg_w2_a.webp",
    "archetype": "SerpentLong-S9-M2-4",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.061,
    "checkpoints": [
      0.5
    ],
    "snakeControlPts": [
      [
        0.84,
        1.515
      ],
      [
        0.5,
        1.482
      ],
      [
        0.19,
        1.455
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.281
      ],
      [
        0.46,
        1.207
      ],
      [
        0.73,
        1.18
      ],
      [
        0.79,
        1.097
      ],
      [
        0.73,
        1.006
      ],
      [
        0.5,
        0.932
      ],
      [
        0.19,
        0.905
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.731
      ],
      [
        0.46,
        0.657
      ],
      [
        0.73,
        0.63
      ],
      [
        0.79,
        0.547
      ],
      [
        0.73,
        0.456
      ],
      [
        0.5,
        0.382
      ],
      [
        0.19,
        0.355
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.181
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.26,
        "width": 0.055,
        "period": 4.4,
        "phase": 1.4,
        "swellRadius": 0.033
      },
      {
        "u": 0.74,
        "width": 0.055,
        "period": 4.85,
        "phase": 2.85,
        "swellRadius": 0.033
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.8,
        "phase": 0.7
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.94,
      "tonguePhase": 1.35
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 25,
    "world": 2,
    "indexInWorld": 5,
    "bg": "assets/bg/bg_w2_b.webp",
    "archetype": "SerpentLong-S0-M2-5",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.023,
    "braceletInnerRadius": 0.061,
    "checkpoints": [
      0.5
    ],
    "snakeControlPts": [
      [
        0.16,
        1.515
      ],
      [
        0.571,
        1.496
      ],
      [
        0.81,
        1.466
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.29
      ],
      [
        0.57,
        1.196
      ],
      [
        0.19,
        1.191
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.015
      ],
      [
        0.505,
        0.946
      ],
      [
        0.81,
        0.916
      ],
      [
        0.87,
        0.828
      ],
      [
        0.81,
        0.74
      ],
      [
        0.435,
        0.689
      ],
      [
        0.19,
        0.641
      ],
      [
        0.13,
        0.552
      ],
      [
        0.19,
        0.465
      ],
      [
        0.425,
        0.385
      ],
      [
        0.81,
        0.366
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.19
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.26,
        "width": 0.055,
        "period": 4.38,
        "phase": 0,
        "swellRadius": 0.033
      },
      {
        "u": 0.74,
        "width": 0.055,
        "period": 4.83,
        "phase": 1.45,
        "swellRadius": 0.033
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.78,
        "phase": 0.7
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.93,
      "tonguePhase": 1.8
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 26,
    "world": 2,
    "indexInWorld": 6,
    "bg": "assets/bg/bg_w2_c.webp",
    "archetype": "SerpentLong-S1-M2-6",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.061,
    "checkpoints": [
      0.5
    ],
    "snakeControlPts": [
      [
        0.84,
        1.79
      ],
      [
        0.5,
        1.79
      ],
      [
        0.19,
        1.752
      ],
      [
        0.13,
        1.653
      ],
      [
        0.19,
        1.554
      ],
      [
        0.5,
        1.515
      ],
      [
        0.81,
        1.477
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.278
      ],
      [
        0.5,
        1.24
      ],
      [
        0.19,
        1.202
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.004
      ],
      [
        0.5,
        0.965
      ],
      [
        0.81,
        0.926
      ],
      [
        0.87,
        0.827
      ],
      [
        0.81,
        0.728
      ],
      [
        0.5,
        0.69
      ],
      [
        0.19,
        0.651
      ],
      [
        0.13,
        0.552
      ],
      [
        0.19,
        0.454
      ],
      [
        0.5,
        0.415
      ],
      [
        0.81,
        0.377
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.178
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.26,
        "width": 0.055,
        "period": 4.37,
        "phase": 0.35,
        "swellRadius": 0.033
      },
      {
        "u": 0.74,
        "width": 0.055,
        "period": 4.82,
        "phase": 1.8,
        "swellRadius": 0.033
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.77,
        "phase": 0.7
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.92,
      "tonguePhase": 2.25
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 27,
    "world": 2,
    "indexInWorld": 7,
    "bg": "assets/bg/bg_w2_a.webp",
    "archetype": "SerpentLong-S2-M2-7",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.061,
    "checkpoints": [
      0.5
    ],
    "snakeControlPts": [
      [
        0.16,
        1.79
      ],
      [
        0.39,
        1.73
      ],
      [
        0.61,
        1.798
      ],
      [
        0.81,
        1.74
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.559
      ],
      [
        0.61,
        1.455
      ],
      [
        0.39,
        1.523
      ],
      [
        0.19,
        1.466
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.284
      ],
      [
        0.39,
        1.179
      ],
      [
        0.61,
        1.248
      ],
      [
        0.81,
        1.19
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.009
      ],
      [
        0.61,
        0.904
      ],
      [
        0.39,
        0.973
      ],
      [
        0.19,
        0.915
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.734
      ],
      [
        0.39,
        0.629
      ],
      [
        0.61,
        0.698
      ],
      [
        0.81,
        0.64
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.459
      ],
      [
        0.61,
        0.355
      ],
      [
        0.39,
        0.423
      ],
      [
        0.19,
        0.366
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.26,
        "width": 0.055,
        "period": 4.36,
        "phase": 0.7,
        "swellRadius": 0.033
      },
      {
        "u": 0.74,
        "width": 0.055,
        "period": 4.81,
        "phase": 2.15,
        "swellRadius": 0.033
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.76,
        "phase": 0.7
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.91,
      "tonguePhase": 2.7
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 28,
    "world": 2,
    "indexInWorld": 8,
    "bg": "assets/bg/bg_w2_b.webp",
    "archetype": "SerpentLong-S3-M2-8",
    "isBoss": false,
    "isBreather": true,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.066,
    "checkpoints": [
      0.5
    ],
    "snakeControlPts": [
      [
        0.84,
        1.515
      ],
      [
        0.51,
        1.466
      ],
      [
        0.19,
        1.438
      ],
      [
        0.13,
        1.361
      ],
      [
        0.19,
        1.284
      ],
      [
        0.49,
        1.191
      ],
      [
        0.81,
        1.163
      ],
      [
        0.87,
        1.086
      ],
      [
        0.81,
        1.009
      ],
      [
        0.51,
        0.916
      ],
      [
        0.19,
        0.888
      ],
      [
        0.13,
        0.811
      ],
      [
        0.19,
        0.734
      ],
      [
        0.49,
        0.641
      ],
      [
        0.81,
        0.613
      ],
      [
        0.87,
        0.536
      ],
      [
        0.81,
        0.459
      ],
      [
        0.51,
        0.366
      ],
      [
        0.19,
        0.338
      ],
      [
        0.13,
        0.261
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.26,
        "width": 0.055,
        "period": 4.85,
        "phase": 1.05,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.9,
      "tonguePhase": 0
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 29,
    "world": 2,
    "indexInWorld": 9,
    "bg": "assets/bg/bg_w2_c.webp",
    "archetype": "SerpentLong-S4-M2-9",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.061,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        1.79
      ],
      [
        0.35,
        1.776
      ],
      [
        0.5,
        1.713
      ],
      [
        0.81,
        1.752
      ],
      [
        0.87,
        1.653
      ],
      [
        0.81,
        1.556
      ],
      [
        0.65,
        1.501
      ],
      [
        0.5,
        1.438
      ],
      [
        0.19,
        1.477
      ],
      [
        0.13,
        1.378
      ],
      [
        0.19,
        1.281
      ],
      [
        0.35,
        1.226
      ],
      [
        0.5,
        1.163
      ],
      [
        0.81,
        1.202
      ],
      [
        0.87,
        1.103
      ],
      [
        0.81,
        1.006
      ],
      [
        0.65,
        0.951
      ],
      [
        0.5,
        0.888
      ],
      [
        0.19,
        0.926
      ],
      [
        0.13,
        0.827
      ],
      [
        0.19,
        0.731
      ],
      [
        0.35,
        0.676
      ],
      [
        0.5,
        0.613
      ],
      [
        0.81,
        0.651
      ],
      [
        0.87,
        0.552
      ],
      [
        0.81,
        0.456
      ],
      [
        0.65,
        0.401
      ],
      [
        0.5,
        0.338
      ],
      [
        0.19,
        0.377
      ],
      [
        0.13,
        0.278
      ],
      [
        0.19,
        0.181
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.33,
        "phase": 1.4,
        "swellRadius": 0.033
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.78,
        "phase": 2.85,
        "swellRadius": 0.033
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.73,
        "phase": 0.7
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.89,
      "tonguePhase": 0.45
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 30,
    "world": 2,
    "indexInWorld": 10,
    "bg": "assets/bg/bg_w2_a.webp",
    "archetype": "SerpentLong-S5-M2-10",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.061,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        1.79
      ],
      [
        0.61,
        1.762
      ],
      [
        0.43,
        1.713
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.559
      ],
      [
        0.57,
        1.488
      ],
      [
        0.75,
        1.438
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.284
      ],
      [
        0.61,
        1.212
      ],
      [
        0.43,
        1.163
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.009
      ],
      [
        0.57,
        0.938
      ],
      [
        0.75,
        0.888
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.734
      ],
      [
        0.61,
        0.662
      ],
      [
        0.43,
        0.613
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.459
      ],
      [
        0.57,
        0.388
      ],
      [
        0.75,
        0.338
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.32,
        "phase": 0,
        "swellRadius": 0.033
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.77,
        "phase": 1.45,
        "swellRadius": 0.033
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.72,
        "phase": 0.7
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.88,
      "tonguePhase": 0.9
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 31,
    "world": 2,
    "indexInWorld": 11,
    "bg": "assets/bg/bg_w2_b.webp",
    "archetype": "SerpentLong-S6-M2-11",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.061,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.065
      ],
      [
        0.41,
        2.065
      ],
      [
        0.51,
        1.994
      ],
      [
        0.81,
        2.005
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.831
      ],
      [
        0.59,
        1.79
      ],
      [
        0.49,
        1.719
      ],
      [
        0.19,
        1.73
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.556
      ],
      [
        0.41,
        1.515
      ],
      [
        0.51,
        1.444
      ],
      [
        0.81,
        1.455
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.281
      ],
      [
        0.59,
        1.24
      ],
      [
        0.49,
        1.169
      ],
      [
        0.19,
        1.18
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.006
      ],
      [
        0.41,
        0.965
      ],
      [
        0.51,
        0.894
      ],
      [
        0.81,
        0.905
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.731
      ],
      [
        0.59,
        0.69
      ],
      [
        0.49,
        0.619
      ],
      [
        0.19,
        0.63
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.456
      ],
      [
        0.41,
        0.415
      ],
      [
        0.51,
        0.344
      ],
      [
        0.81,
        0.355
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.181
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.31,
        "phase": 0.35,
        "swellRadius": 0.033
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.76,
        "phase": 1.8,
        "swellRadius": 0.033
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.21,
        "phase": 3.25,
        "swellRadius": 0.033
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.71,
        "phase": 0.7
      },
      {
        "u": 0.78,
        "period": 4.51,
        "phase": 2.2
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.87,
      "tonguePhase": 1.35
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 32,
    "world": 2,
    "indexInWorld": 12,
    "bg": "assets/bg/bg_w2_c.webp",
    "archetype": "SerpentLong-S7-M2-12",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.061,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.065
      ],
      [
        0.5,
        2.043
      ],
      [
        0.13,
        1.933
      ],
      [
        0.19,
        1.834
      ],
      [
        0.5,
        1.768
      ],
      [
        0.87,
        1.658
      ],
      [
        0.81,
        1.559
      ],
      [
        0.5,
        1.493
      ],
      [
        0.13,
        1.383
      ],
      [
        0.19,
        1.284
      ],
      [
        0.5,
        1.218
      ],
      [
        0.87,
        1.108
      ],
      [
        0.81,
        1.009
      ],
      [
        0.5,
        0.943
      ],
      [
        0.13,
        0.833
      ],
      [
        0.19,
        0.734
      ],
      [
        0.5,
        0.668
      ],
      [
        0.87,
        0.558
      ],
      [
        0.81,
        0.459
      ],
      [
        0.5,
        0.393
      ],
      [
        0.13,
        0.283
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.29,
        "phase": 0.7,
        "swellRadius": 0.033
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.74,
        "phase": 2.15,
        "swellRadius": 0.033
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.19,
        "phase": 3.6,
        "swellRadius": 0.033
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.69,
        "phase": 0.7
      },
      {
        "u": 0.78,
        "period": 4.49,
        "phase": 2.2
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.86,
      "tonguePhase": 1.8
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 33,
    "world": 2,
    "indexInWorld": 13,
    "bg": "assets/bg/bg_w2_a.webp",
    "archetype": "SerpentLong-S8-M2-13",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.06,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.065
      ],
      [
        0.39,
        2.01
      ],
      [
        0.5,
        2.049
      ],
      [
        0.81,
        2.005
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.829
      ],
      [
        0.61,
        1.735
      ],
      [
        0.5,
        1.774
      ],
      [
        0.19,
        1.73
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.554
      ],
      [
        0.39,
        1.46
      ],
      [
        0.5,
        1.499
      ],
      [
        0.81,
        1.455
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.279
      ],
      [
        0.61,
        1.185
      ],
      [
        0.5,
        1.224
      ],
      [
        0.19,
        1.18
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.004
      ],
      [
        0.39,
        0.91
      ],
      [
        0.5,
        0.949
      ],
      [
        0.81,
        0.905
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.729
      ],
      [
        0.61,
        0.635
      ],
      [
        0.5,
        0.674
      ],
      [
        0.19,
        0.63
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.454
      ],
      [
        0.39,
        0.36
      ],
      [
        0.5,
        0.399
      ],
      [
        0.81,
        0.355
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.179
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.28,
        "phase": 1.05,
        "swellRadius": 0.032
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.73,
        "phase": 2.5,
        "swellRadius": 0.032
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.18,
        "phase": 3.95,
        "swellRadius": 0.032
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.68,
        "phase": 0.7
      },
      {
        "u": 0.78,
        "period": 4.48,
        "phase": 2.2
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.84,
      "tonguePhase": 2.25
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 34,
    "world": 2,
    "indexInWorld": 14,
    "bg": "assets/bg/bg_w2_b.webp",
    "archetype": "SerpentLong-S9-M2-14",
    "isBoss": false,
    "isBreather": true,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.065,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        1.79
      ],
      [
        0.5,
        1.757
      ],
      [
        0.19,
        1.73
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.556
      ],
      [
        0.46,
        1.482
      ],
      [
        0.73,
        1.455
      ],
      [
        0.79,
        1.372
      ],
      [
        0.73,
        1.281
      ],
      [
        0.5,
        1.207
      ],
      [
        0.19,
        1.179
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.006
      ],
      [
        0.46,
        0.932
      ],
      [
        0.73,
        0.904
      ],
      [
        0.79,
        0.822
      ],
      [
        0.73,
        0.731
      ],
      [
        0.5,
        0.657
      ],
      [
        0.19,
        0.629
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.456
      ],
      [
        0.46,
        0.382
      ],
      [
        0.73,
        0.355
      ],
      [
        0.79,
        0.272
      ],
      [
        0.73,
        0.181
      ],
      [
        0.505,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.77,
        "phase": 1.4,
        "swellRadius": 0.025
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.83,
      "tonguePhase": 2.7
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 35,
    "world": 2,
    "indexInWorld": 15,
    "bg": "assets/bg/bg_w2_c.webp",
    "archetype": "SerpentLong-S0-M2-15",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.06,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.065
      ],
      [
        0.58,
        2.052
      ],
      [
        0.81,
        2.016
      ],
      [
        0.87,
        1.928
      ],
      [
        0.81,
        1.84
      ],
      [
        0.547,
        1.787
      ],
      [
        0.19,
        1.741
      ],
      [
        0.13,
        1.653
      ],
      [
        0.19,
        1.565
      ],
      [
        0.471,
        1.479
      ],
      [
        0.81,
        1.466
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.29
      ],
      [
        0.422,
        1.203
      ],
      [
        0.19,
        1.191
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.015
      ],
      [
        0.445,
        0.961
      ],
      [
        0.81,
        0.916
      ],
      [
        0.87,
        0.828
      ],
      [
        0.81,
        0.74
      ],
      [
        0.519,
        0.678
      ],
      [
        0.19,
        0.641
      ],
      [
        0.13,
        0.553
      ],
      [
        0.19,
        0.465
      ],
      [
        0.576,
        0.372
      ],
      [
        0.81,
        0.366
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.19
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.25,
        "phase": 0,
        "swellRadius": 0.032
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.7,
        "phase": 1.45,
        "swellRadius": 0.032
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.15,
        "phase": 2.9,
        "swellRadius": 0.032
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.65,
        "phase": 0.7
      },
      {
        "u": 0.78,
        "period": 4.45,
        "phase": 2.2
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.82,
      "tonguePhase": 0
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 36,
    "world": 2,
    "indexInWorld": 16,
    "bg": "assets/bg/bg_w2_a.webp",
    "archetype": "SerpentLong-S1-M2-16",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.06,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.34
      ],
      [
        0.5,
        2.34
      ],
      [
        0.19,
        2.302
      ],
      [
        0.13,
        2.203
      ],
      [
        0.19,
        2.104
      ],
      [
        0.5,
        2.065
      ],
      [
        0.81,
        2.027
      ],
      [
        0.87,
        1.928
      ],
      [
        0.81,
        1.829
      ],
      [
        0.5,
        1.79
      ],
      [
        0.19,
        1.752
      ],
      [
        0.13,
        1.653
      ],
      [
        0.19,
        1.554
      ],
      [
        0.5,
        1.515
      ],
      [
        0.81,
        1.477
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.279
      ],
      [
        0.5,
        1.24
      ],
      [
        0.19,
        1.202
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.004
      ],
      [
        0.5,
        0.965
      ],
      [
        0.81,
        0.927
      ],
      [
        0.87,
        0.828
      ],
      [
        0.81,
        0.729
      ],
      [
        0.5,
        0.69
      ],
      [
        0.19,
        0.652
      ],
      [
        0.13,
        0.553
      ],
      [
        0.19,
        0.454
      ],
      [
        0.5,
        0.415
      ],
      [
        0.81,
        0.377
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.179
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.24,
        "phase": 0.35,
        "swellRadius": 0.032
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.69,
        "phase": 1.8,
        "swellRadius": 0.032
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.14,
        "phase": 3.25,
        "swellRadius": 0.032
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.64,
        "phase": 0.7
      },
      {
        "u": 0.78,
        "period": 4.44,
        "phase": 2.2
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.81,
      "tonguePhase": 0.45
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 37,
    "world": 2,
    "indexInWorld": 17,
    "bg": "assets/bg/bg_w2_b.webp",
    "archetype": "SerpentLong-S2-M2-17",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.06,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.34
      ],
      [
        0.39,
        2.28
      ],
      [
        0.61,
        2.348
      ],
      [
        0.81,
        2.291
      ],
      [
        0.87,
        2.197
      ],
      [
        0.81,
        2.109
      ],
      [
        0.61,
        2.005
      ],
      [
        0.39,
        2.073
      ],
      [
        0.19,
        2.016
      ],
      [
        0.13,
        1.922
      ],
      [
        0.19,
        1.834
      ],
      [
        0.39,
        1.73
      ],
      [
        0.61,
        1.798
      ],
      [
        0.81,
        1.741
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.559
      ],
      [
        0.61,
        1.455
      ],
      [
        0.39,
        1.523
      ],
      [
        0.19,
        1.466
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.284
      ],
      [
        0.39,
        1.18
      ],
      [
        0.61,
        1.248
      ],
      [
        0.81,
        1.191
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.009
      ],
      [
        0.61,
        0.905
      ],
      [
        0.39,
        0.973
      ],
      [
        0.19,
        0.916
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.734
      ],
      [
        0.39,
        0.63
      ],
      [
        0.61,
        0.698
      ],
      [
        0.81,
        0.641
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.459
      ],
      [
        0.61,
        0.355
      ],
      [
        0.39,
        0.423
      ],
      [
        0.19,
        0.366
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.23,
        "phase": 0.7,
        "swellRadius": 0.032
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.68,
        "phase": 2.15,
        "swellRadius": 0.032
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.13,
        "phase": 3.6,
        "swellRadius": 0.032
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.63,
        "phase": 0.7
      },
      {
        "u": 0.78,
        "period": 4.43,
        "phase": 2.2
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.8,
      "tonguePhase": 0.9
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 38,
    "world": 2,
    "indexInWorld": 18,
    "bg": "assets/bg/bg_w2_c.webp",
    "archetype": "SerpentLong-S3-M2-18",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.06,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.34
      ],
      [
        0.51,
        2.291
      ],
      [
        0.19,
        2.263
      ],
      [
        0.13,
        2.186
      ],
      [
        0.19,
        2.109
      ],
      [
        0.49,
        2.016
      ],
      [
        0.81,
        1.988
      ],
      [
        0.87,
        1.911
      ],
      [
        0.81,
        1.834
      ],
      [
        0.51,
        1.741
      ],
      [
        0.19,
        1.713
      ],
      [
        0.13,
        1.636
      ],
      [
        0.19,
        1.559
      ],
      [
        0.49,
        1.466
      ],
      [
        0.81,
        1.438
      ],
      [
        0.87,
        1.361
      ],
      [
        0.81,
        1.284
      ],
      [
        0.51,
        1.191
      ],
      [
        0.19,
        1.163
      ],
      [
        0.13,
        1.086
      ],
      [
        0.19,
        1.009
      ],
      [
        0.49,
        0.916
      ],
      [
        0.81,
        0.888
      ],
      [
        0.87,
        0.811
      ],
      [
        0.81,
        0.734
      ],
      [
        0.51,
        0.641
      ],
      [
        0.19,
        0.613
      ],
      [
        0.13,
        0.536
      ],
      [
        0.19,
        0.459
      ],
      [
        0.49,
        0.366
      ],
      [
        0.81,
        0.338
      ],
      [
        0.87,
        0.261
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.21,
        "phase": 1.05,
        "swellRadius": 0.032
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.66,
        "phase": 2.5,
        "swellRadius": 0.032
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.11,
        "phase": 3.95,
        "swellRadius": 0.032
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.61,
        "phase": 0.7
      },
      {
        "u": 0.78,
        "period": 4.41,
        "phase": 2.2
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.79,
      "tonguePhase": 1.35
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 39,
    "world": 2,
    "indexInWorld": 19,
    "bg": "assets/bg/bg_w2_a.webp",
    "archetype": "SerpentLong-S4-M2-19",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.06,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.34
      ],
      [
        0.35,
        2.326
      ],
      [
        0.5,
        2.263
      ],
      [
        0.81,
        2.302
      ],
      [
        0.87,
        2.203
      ],
      [
        0.81,
        2.106
      ],
      [
        0.65,
        2.051
      ],
      [
        0.5,
        1.988
      ],
      [
        0.19,
        2.027
      ],
      [
        0.13,
        1.928
      ],
      [
        0.19,
        1.831
      ],
      [
        0.35,
        1.776
      ],
      [
        0.5,
        1.713
      ],
      [
        0.81,
        1.752
      ],
      [
        0.87,
        1.653
      ],
      [
        0.81,
        1.556
      ],
      [
        0.65,
        1.501
      ],
      [
        0.5,
        1.438
      ],
      [
        0.19,
        1.477
      ],
      [
        0.13,
        1.378
      ],
      [
        0.19,
        1.281
      ],
      [
        0.35,
        1.226
      ],
      [
        0.5,
        1.163
      ],
      [
        0.81,
        1.202
      ],
      [
        0.87,
        1.103
      ],
      [
        0.81,
        1.006
      ],
      [
        0.65,
        0.951
      ],
      [
        0.5,
        0.888
      ],
      [
        0.19,
        0.927
      ],
      [
        0.13,
        0.828
      ],
      [
        0.19,
        0.731
      ],
      [
        0.35,
        0.676
      ],
      [
        0.5,
        0.613
      ],
      [
        0.81,
        0.652
      ],
      [
        0.87,
        0.553
      ],
      [
        0.81,
        0.456
      ],
      [
        0.65,
        0.401
      ],
      [
        0.5,
        0.338
      ],
      [
        0.19,
        0.377
      ],
      [
        0.13,
        0.278
      ],
      [
        0.19,
        0.181
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.2,
        "phase": 1.4,
        "swellRadius": 0.032
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.65,
        "phase": 2.85,
        "swellRadius": 0.032
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.1,
        "phase": 4.3,
        "swellRadius": 0.032
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.6,
        "phase": 0.7
      },
      {
        "u": 0.78,
        "period": 4.4,
        "phase": 2.2
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.78,
      "tonguePhase": 1.8
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 40,
    "world": 2,
    "indexInWorld": 20,
    "bg": "assets/bg/bg_w2_b.webp",
    "archetype": "SerpentLong-S5-M2-20",
    "isBoss": true,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.06,
    "checkpoints": [
      0.28,
      0.56,
      0.8
    ],
    "snakeControlPts": [
      [
        0.84,
        2.89
      ],
      [
        0.61,
        2.863
      ],
      [
        0.43,
        2.813
      ],
      [
        0.13,
        2.747
      ],
      [
        0.19,
        2.659
      ],
      [
        0.57,
        2.588
      ],
      [
        0.75,
        2.538
      ],
      [
        0.87,
        2.472
      ],
      [
        0.81,
        2.384
      ],
      [
        0.61,
        2.313
      ],
      [
        0.43,
        2.263
      ],
      [
        0.13,
        2.197
      ],
      [
        0.19,
        2.109
      ],
      [
        0.57,
        2.038
      ],
      [
        0.75,
        1.988
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.834
      ],
      [
        0.61,
        1.762
      ],
      [
        0.43,
        1.713
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.559
      ],
      [
        0.57,
        1.488
      ],
      [
        0.75,
        1.438
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.284
      ],
      [
        0.61,
        1.212
      ],
      [
        0.43,
        1.163
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.009
      ],
      [
        0.57,
        0.937
      ],
      [
        0.75,
        0.888
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.734
      ],
      [
        0.61,
        0.662
      ],
      [
        0.43,
        0.613
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.459
      ],
      [
        0.57,
        0.388
      ],
      [
        0.75,
        0.338
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.16,
        "width": 0.055,
        "period": 4.19,
        "phase": 0,
        "swellRadius": 0.032
      },
      {
        "u": 0.42,
        "width": 0.055,
        "period": 4.64,
        "phase": 1.45,
        "swellRadius": 0.032
      },
      {
        "u": 0.68,
        "width": 0.055,
        "period": 5.09,
        "phase": 2.9,
        "swellRadius": 0.032
      }
    ],
    "arches": [
      {
        "u": 0.21,
        "period": 4.59,
        "phase": 0.7
      },
      {
        "u": 0.68,
        "period": 4.39,
        "phase": 2.2
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.008,
      "tailSwaySpeed": 1.63,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.77,
      "tonguePhase": 2.25
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 41,
    "world": 3,
    "indexInWorld": 1,
    "bg": "assets/bg/bg_w3_a.webp",
    "archetype": "SerpentLong-S9-M3-1",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.06,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        1.79
      ],
      [
        0.5,
        1.757
      ],
      [
        0.81,
        1.73
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.556
      ],
      [
        0.54,
        1.482
      ],
      [
        0.27,
        1.455
      ],
      [
        0.21,
        1.372
      ],
      [
        0.27,
        1.281
      ],
      [
        0.5,
        1.207
      ],
      [
        0.81,
        1.179
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.006
      ],
      [
        0.54,
        0.932
      ],
      [
        0.27,
        0.904
      ],
      [
        0.21,
        0.822
      ],
      [
        0.27,
        0.731
      ],
      [
        0.5,
        0.657
      ],
      [
        0.81,
        0.629
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.456
      ],
      [
        0.54,
        0.382
      ],
      [
        0.27,
        0.355
      ],
      [
        0.21,
        0.272
      ],
      [
        0.27,
        0.181
      ],
      [
        0.495,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.17,
        "phase": 0.35,
        "swellRadius": 0.032
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.62,
        "phase": 1.8,
        "swellRadius": 0.032
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.07,
        "phase": 3.25,
        "swellRadius": 0.032
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.76,
      "tonguePhase": 2.7
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 42,
    "world": 3,
    "indexInWorld": 2,
    "bg": "assets/bg/bg_w3_b.webp",
    "archetype": "SerpentLong-S0-M3-2",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.059,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        1.79
      ],
      [
        0.426,
        1.788
      ],
      [
        0.19,
        1.74
      ],
      [
        0.13,
        1.653
      ],
      [
        0.19,
        1.565
      ],
      [
        0.435,
        1.499
      ],
      [
        0.81,
        1.466
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.29
      ],
      [
        0.504,
        1.196
      ],
      [
        0.19,
        1.19
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.014
      ],
      [
        0.569,
        0.942
      ],
      [
        0.81,
        0.915
      ],
      [
        0.87,
        0.827
      ],
      [
        0.81,
        0.739
      ],
      [
        0.571,
        0.69
      ],
      [
        0.19,
        0.64
      ],
      [
        0.13,
        0.552
      ],
      [
        0.19,
        0.465
      ],
      [
        0.507,
        0.388
      ],
      [
        0.81,
        0.366
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.189
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.16,
        "phase": 0.7,
        "swellRadius": 0.031
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.61,
        "phase": 2.15,
        "swellRadius": 0.031
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.06,
        "phase": 3.6,
        "swellRadius": 0.031
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.74,
      "tonguePhase": 0
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 43,
    "world": 3,
    "indexInWorld": 3,
    "bg": "assets/bg/bg_w3_c.webp",
    "archetype": "SerpentLong-S1-M3-3",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.059,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        1.79
      ],
      [
        0.5,
        1.79
      ],
      [
        0.81,
        1.752
      ],
      [
        0.87,
        1.653
      ],
      [
        0.81,
        1.554
      ],
      [
        0.5,
        1.515
      ],
      [
        0.19,
        1.477
      ],
      [
        0.13,
        1.378
      ],
      [
        0.19,
        1.278
      ],
      [
        0.5,
        1.24
      ],
      [
        0.81,
        1.202
      ],
      [
        0.87,
        1.103
      ],
      [
        0.81,
        1.004
      ],
      [
        0.5,
        0.965
      ],
      [
        0.19,
        0.926
      ],
      [
        0.13,
        0.827
      ],
      [
        0.19,
        0.728
      ],
      [
        0.5,
        0.69
      ],
      [
        0.81,
        0.651
      ],
      [
        0.87,
        0.552
      ],
      [
        0.81,
        0.454
      ],
      [
        0.5,
        0.415
      ],
      [
        0.19,
        0.377
      ],
      [
        0.13,
        0.278
      ],
      [
        0.19,
        0.178
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.15,
        "phase": 1.05,
        "swellRadius": 0.031
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.6,
        "phase": 2.5,
        "swellRadius": 0.031
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.05,
        "phase": 3.95,
        "swellRadius": 0.031
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.73,
      "tonguePhase": 0.45
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 44,
    "world": 3,
    "indexInWorld": 4,
    "bg": "assets/bg/bg_w3_a.webp",
    "archetype": "SerpentLong-S2-M3-4",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.059,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        1.79
      ],
      [
        0.61,
        1.73
      ],
      [
        0.39,
        1.798
      ],
      [
        0.19,
        1.74
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.559
      ],
      [
        0.39,
        1.455
      ],
      [
        0.61,
        1.523
      ],
      [
        0.81,
        1.466
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.284
      ],
      [
        0.61,
        1.179
      ],
      [
        0.39,
        1.248
      ],
      [
        0.19,
        1.19
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.009
      ],
      [
        0.39,
        0.904
      ],
      [
        0.61,
        0.973
      ],
      [
        0.81,
        0.915
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.734
      ],
      [
        0.61,
        0.629
      ],
      [
        0.39,
        0.698
      ],
      [
        0.19,
        0.64
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.459
      ],
      [
        0.39,
        0.355
      ],
      [
        0.61,
        0.423
      ],
      [
        0.81,
        0.366
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.14,
        "phase": 1.4,
        "swellRadius": 0.031
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.59,
        "phase": 2.85,
        "swellRadius": 0.031
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.04,
        "phase": 4.3,
        "swellRadius": 0.031
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.72,
      "tonguePhase": 0.9
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 45,
    "world": 3,
    "indexInWorld": 5,
    "bg": "assets/bg/bg_w3_b.webp",
    "archetype": "SerpentLong-S3-M3-5",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.059,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        1.79
      ],
      [
        0.49,
        1.74
      ],
      [
        0.81,
        1.713
      ],
      [
        0.87,
        1.636
      ],
      [
        0.81,
        1.559
      ],
      [
        0.51,
        1.466
      ],
      [
        0.19,
        1.438
      ],
      [
        0.13,
        1.361
      ],
      [
        0.19,
        1.284
      ],
      [
        0.49,
        1.19
      ],
      [
        0.81,
        1.163
      ],
      [
        0.87,
        1.086
      ],
      [
        0.81,
        1.009
      ],
      [
        0.51,
        0.915
      ],
      [
        0.19,
        0.888
      ],
      [
        0.13,
        0.811
      ],
      [
        0.19,
        0.734
      ],
      [
        0.49,
        0.64
      ],
      [
        0.81,
        0.613
      ],
      [
        0.87,
        0.536
      ],
      [
        0.81,
        0.459
      ],
      [
        0.51,
        0.366
      ],
      [
        0.19,
        0.338
      ],
      [
        0.13,
        0.261
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.12,
        "phase": 0,
        "swellRadius": 0.031
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.57,
        "phase": 1.45,
        "swellRadius": 0.031
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.02,
        "phase": 2.9,
        "swellRadius": 0.031
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.71,
      "tonguePhase": 1.35
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 46,
    "world": 3,
    "indexInWorld": 6,
    "bg": "assets/bg/bg_w3_c.webp",
    "archetype": "SerpentLong-S4-M3-6",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.059,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.065
      ],
      [
        0.65,
        2.051
      ],
      [
        0.5,
        1.988
      ],
      [
        0.19,
        2.027
      ],
      [
        0.13,
        1.928
      ],
      [
        0.19,
        1.831
      ],
      [
        0.35,
        1.776
      ],
      [
        0.5,
        1.713
      ],
      [
        0.81,
        1.752
      ],
      [
        0.87,
        1.653
      ],
      [
        0.81,
        1.556
      ],
      [
        0.65,
        1.501
      ],
      [
        0.5,
        1.438
      ],
      [
        0.19,
        1.477
      ],
      [
        0.13,
        1.378
      ],
      [
        0.19,
        1.281
      ],
      [
        0.35,
        1.226
      ],
      [
        0.5,
        1.163
      ],
      [
        0.81,
        1.202
      ],
      [
        0.87,
        1.103
      ],
      [
        0.81,
        1.006
      ],
      [
        0.65,
        0.951
      ],
      [
        0.5,
        0.888
      ],
      [
        0.19,
        0.927
      ],
      [
        0.13,
        0.828
      ],
      [
        0.19,
        0.731
      ],
      [
        0.35,
        0.676
      ],
      [
        0.5,
        0.613
      ],
      [
        0.81,
        0.652
      ],
      [
        0.87,
        0.553
      ],
      [
        0.81,
        0.456
      ],
      [
        0.65,
        0.401
      ],
      [
        0.5,
        0.338
      ],
      [
        0.19,
        0.377
      ],
      [
        0.13,
        0.278
      ],
      [
        0.19,
        0.181
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.11,
        "phase": 0.35,
        "swellRadius": 0.031
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.56,
        "phase": 1.8,
        "swellRadius": 0.031
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5.01,
        "phase": 3.25,
        "swellRadius": 0.031
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.7,
      "tonguePhase": 1.8
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 47,
    "world": 3,
    "indexInWorld": 7,
    "bg": "assets/bg/bg_w3_a.webp",
    "archetype": "SerpentLong-S5-M3-7",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.059,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.065
      ],
      [
        0.39,
        2.038
      ],
      [
        0.57,
        1.988
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.834
      ],
      [
        0.43,
        1.763
      ],
      [
        0.25,
        1.713
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.559
      ],
      [
        0.39,
        1.488
      ],
      [
        0.57,
        1.438
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.284
      ],
      [
        0.43,
        1.213
      ],
      [
        0.25,
        1.163
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.009
      ],
      [
        0.39,
        0.938
      ],
      [
        0.57,
        0.888
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.734
      ],
      [
        0.43,
        0.663
      ],
      [
        0.25,
        0.613
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.459
      ],
      [
        0.39,
        0.388
      ],
      [
        0.57,
        0.338
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.1,
        "phase": 0.7,
        "swellRadius": 0.031
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.55,
        "phase": 2.15,
        "swellRadius": 0.031
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 5,
        "phase": 3.6,
        "swellRadius": 0.031
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.69,
      "tonguePhase": 2.25
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 48,
    "world": 3,
    "indexInWorld": 8,
    "bg": "assets/bg/bg_w3_b.webp",
    "archetype": "SerpentLong-S6-M3-8",
    "isBoss": false,
    "isBreather": true,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.064,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        1.79
      ],
      [
        0.59,
        1.79
      ],
      [
        0.49,
        1.719
      ],
      [
        0.19,
        1.73
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.556
      ],
      [
        0.41,
        1.515
      ],
      [
        0.51,
        1.444
      ],
      [
        0.81,
        1.455
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.281
      ],
      [
        0.59,
        1.24
      ],
      [
        0.49,
        1.168
      ],
      [
        0.19,
        1.179
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.006
      ],
      [
        0.41,
        0.965
      ],
      [
        0.51,
        0.893
      ],
      [
        0.81,
        0.904
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.731
      ],
      [
        0.59,
        0.69
      ],
      [
        0.49,
        0.618
      ],
      [
        0.19,
        0.629
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.456
      ],
      [
        0.41,
        0.415
      ],
      [
        0.51,
        0.344
      ],
      [
        0.81,
        0.355
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.181
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.58,
        "phase": 1.05,
        "swellRadius": 0.025
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.68,
      "tonguePhase": 2.7
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 49,
    "world": 3,
    "indexInWorld": 9,
    "bg": "assets/bg/bg_w3_c.webp",
    "archetype": "SerpentLong-S7-M3-9",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.059,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.065
      ],
      [
        0.5,
        2.043
      ],
      [
        0.87,
        1.933
      ],
      [
        0.81,
        1.834
      ],
      [
        0.5,
        1.768
      ],
      [
        0.13,
        1.658
      ],
      [
        0.19,
        1.559
      ],
      [
        0.5,
        1.493
      ],
      [
        0.87,
        1.383
      ],
      [
        0.81,
        1.284
      ],
      [
        0.5,
        1.218
      ],
      [
        0.13,
        1.108
      ],
      [
        0.19,
        1.009
      ],
      [
        0.5,
        0.943
      ],
      [
        0.87,
        0.833
      ],
      [
        0.81,
        0.734
      ],
      [
        0.5,
        0.668
      ],
      [
        0.13,
        0.558
      ],
      [
        0.19,
        0.459
      ],
      [
        0.5,
        0.393
      ],
      [
        0.87,
        0.283
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.07,
        "phase": 1.4,
        "swellRadius": 0.031
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.52,
        "phase": 2.85,
        "swellRadius": 0.031
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.97,
        "phase": 4.3,
        "swellRadius": 0.031
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.67,
      "tonguePhase": 0
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 50,
    "world": 3,
    "indexInWorld": 10,
    "bg": "assets/bg/bg_w3_a.webp",
    "archetype": "SerpentLong-S8-M3-10",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.059,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.065
      ],
      [
        0.61,
        2.01
      ],
      [
        0.5,
        2.049
      ],
      [
        0.19,
        2.005
      ],
      [
        0.13,
        1.922
      ],
      [
        0.19,
        1.829
      ],
      [
        0.39,
        1.735
      ],
      [
        0.5,
        1.774
      ],
      [
        0.81,
        1.73
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.554
      ],
      [
        0.61,
        1.46
      ],
      [
        0.5,
        1.499
      ],
      [
        0.19,
        1.455
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.279
      ],
      [
        0.39,
        1.185
      ],
      [
        0.5,
        1.224
      ],
      [
        0.81,
        1.18
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.004
      ],
      [
        0.61,
        0.91
      ],
      [
        0.5,
        0.949
      ],
      [
        0.19,
        0.905
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.729
      ],
      [
        0.39,
        0.635
      ],
      [
        0.5,
        0.674
      ],
      [
        0.81,
        0.63
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.454
      ],
      [
        0.61,
        0.36
      ],
      [
        0.5,
        0.399
      ],
      [
        0.19,
        0.355
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.179
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.06,
        "phase": 0,
        "swellRadius": 0.031
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.51,
        "phase": 1.45,
        "swellRadius": 0.031
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.96,
        "phase": 2.9,
        "swellRadius": 0.031
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.66,
      "tonguePhase": 0.45
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 51,
    "world": 3,
    "indexInWorld": 11,
    "bg": "assets/bg/bg_w3_b.webp",
    "archetype": "SerpentLong-S9-M3-11",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.058,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.34
      ],
      [
        0.5,
        2.307
      ],
      [
        0.81,
        2.28
      ],
      [
        0.87,
        2.197
      ],
      [
        0.81,
        2.106
      ],
      [
        0.54,
        2.032
      ],
      [
        0.27,
        2.005
      ],
      [
        0.21,
        1.922
      ],
      [
        0.27,
        1.831
      ],
      [
        0.5,
        1.757
      ],
      [
        0.81,
        1.73
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.556
      ],
      [
        0.54,
        1.482
      ],
      [
        0.27,
        1.455
      ],
      [
        0.21,
        1.372
      ],
      [
        0.27,
        1.281
      ],
      [
        0.5,
        1.207
      ],
      [
        0.81,
        1.18
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.006
      ],
      [
        0.54,
        0.932
      ],
      [
        0.27,
        0.905
      ],
      [
        0.21,
        0.822
      ],
      [
        0.27,
        0.731
      ],
      [
        0.5,
        0.657
      ],
      [
        0.81,
        0.63
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.456
      ],
      [
        0.54,
        0.382
      ],
      [
        0.27,
        0.355
      ],
      [
        0.21,
        0.272
      ],
      [
        0.27,
        0.181
      ],
      [
        0.495,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.04,
        "phase": 0.35,
        "swellRadius": 0.03
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.49,
        "phase": 1.8,
        "swellRadius": 0.03
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.94,
        "phase": 3.25,
        "swellRadius": 0.03
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.64,
      "tonguePhase": 0.9
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 52,
    "world": 3,
    "indexInWorld": 12,
    "bg": "assets/bg/bg_w3_c.webp",
    "archetype": "SerpentLong-S0-M3-12",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.058,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.34
      ],
      [
        0.42,
        2.296
      ],
      [
        0.19,
        2.291
      ],
      [
        0.13,
        2.203
      ],
      [
        0.19,
        2.115
      ],
      [
        0.461,
        2.049
      ],
      [
        0.81,
        2.016
      ],
      [
        0.87,
        1.928
      ],
      [
        0.81,
        1.84
      ],
      [
        0.537,
        1.788
      ],
      [
        0.19,
        1.741
      ],
      [
        0.13,
        1.653
      ],
      [
        0.19,
        1.565
      ],
      [
        0.58,
        1.481
      ],
      [
        0.81,
        1.466
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.29
      ],
      [
        0.549,
        1.201
      ],
      [
        0.19,
        1.191
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.015
      ],
      [
        0.473,
        0.959
      ],
      [
        0.81,
        0.916
      ],
      [
        0.87,
        0.828
      ],
      [
        0.81,
        0.74
      ],
      [
        0.422,
        0.681
      ],
      [
        0.19,
        0.641
      ],
      [
        0.13,
        0.553
      ],
      [
        0.19,
        0.465
      ],
      [
        0.443,
        0.374
      ],
      [
        0.81,
        0.366
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.19
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.03,
        "phase": 0.7,
        "swellRadius": 0.03
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.48,
        "phase": 2.15,
        "swellRadius": 0.03
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.93,
        "phase": 3.6,
        "swellRadius": 0.03
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.63,
      "tonguePhase": 1.35
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 53,
    "world": 3,
    "indexInWorld": 13,
    "bg": "assets/bg/bg_w3_a.webp",
    "archetype": "SerpentLong-S1-M3-13",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.058,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.34
      ],
      [
        0.5,
        2.34
      ],
      [
        0.81,
        2.302
      ],
      [
        0.87,
        2.203
      ],
      [
        0.81,
        2.104
      ],
      [
        0.5,
        2.065
      ],
      [
        0.19,
        2.027
      ],
      [
        0.13,
        1.928
      ],
      [
        0.19,
        1.829
      ],
      [
        0.5,
        1.79
      ],
      [
        0.81,
        1.752
      ],
      [
        0.87,
        1.653
      ],
      [
        0.81,
        1.554
      ],
      [
        0.5,
        1.515
      ],
      [
        0.19,
        1.477
      ],
      [
        0.13,
        1.378
      ],
      [
        0.19,
        1.279
      ],
      [
        0.5,
        1.24
      ],
      [
        0.81,
        1.202
      ],
      [
        0.87,
        1.103
      ],
      [
        0.81,
        1.004
      ],
      [
        0.5,
        0.965
      ],
      [
        0.19,
        0.927
      ],
      [
        0.13,
        0.828
      ],
      [
        0.19,
        0.729
      ],
      [
        0.5,
        0.69
      ],
      [
        0.81,
        0.652
      ],
      [
        0.87,
        0.553
      ],
      [
        0.81,
        0.454
      ],
      [
        0.5,
        0.415
      ],
      [
        0.19,
        0.377
      ],
      [
        0.13,
        0.278
      ],
      [
        0.19,
        0.179
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.02,
        "phase": 1.05,
        "swellRadius": 0.03
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.47,
        "phase": 2.5,
        "swellRadius": 0.03
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.92,
        "phase": 3.95,
        "swellRadius": 0.03
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.62,
      "tonguePhase": 1.8
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 54,
    "world": 3,
    "indexInWorld": 14,
    "bg": "assets/bg/bg_w3_b.webp",
    "archetype": "SerpentLong-S2-M3-14",
    "isBoss": false,
    "isBreather": true,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.063,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.065
      ],
      [
        0.61,
        2.005
      ],
      [
        0.39,
        2.073
      ],
      [
        0.19,
        2.016
      ],
      [
        0.13,
        1.922
      ],
      [
        0.19,
        1.834
      ],
      [
        0.39,
        1.73
      ],
      [
        0.61,
        1.798
      ],
      [
        0.81,
        1.741
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.559
      ],
      [
        0.61,
        1.455
      ],
      [
        0.39,
        1.523
      ],
      [
        0.19,
        1.466
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.284
      ],
      [
        0.39,
        1.18
      ],
      [
        0.61,
        1.248
      ],
      [
        0.81,
        1.191
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.009
      ],
      [
        0.61,
        0.905
      ],
      [
        0.39,
        0.973
      ],
      [
        0.19,
        0.916
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.734
      ],
      [
        0.39,
        0.63
      ],
      [
        0.61,
        0.698
      ],
      [
        0.81,
        0.641
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.459
      ],
      [
        0.61,
        0.355
      ],
      [
        0.39,
        0.423
      ],
      [
        0.19,
        0.366
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.5,
        "phase": 1.4,
        "swellRadius": 0.024
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.61,
      "tonguePhase": 2.25
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 55,
    "world": 3,
    "indexInWorld": 15,
    "bg": "assets/bg/bg_w3_c.webp",
    "archetype": "SerpentLong-S3-M3-15",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.058,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.34
      ],
      [
        0.49,
        2.291
      ],
      [
        0.81,
        2.263
      ],
      [
        0.87,
        2.186
      ],
      [
        0.81,
        2.109
      ],
      [
        0.51,
        2.016
      ],
      [
        0.19,
        1.988
      ],
      [
        0.13,
        1.911
      ],
      [
        0.19,
        1.834
      ],
      [
        0.49,
        1.741
      ],
      [
        0.81,
        1.713
      ],
      [
        0.87,
        1.636
      ],
      [
        0.81,
        1.559
      ],
      [
        0.51,
        1.466
      ],
      [
        0.19,
        1.438
      ],
      [
        0.13,
        1.361
      ],
      [
        0.19,
        1.284
      ],
      [
        0.49,
        1.191
      ],
      [
        0.81,
        1.163
      ],
      [
        0.87,
        1.086
      ],
      [
        0.81,
        1.009
      ],
      [
        0.51,
        0.916
      ],
      [
        0.19,
        0.888
      ],
      [
        0.13,
        0.811
      ],
      [
        0.19,
        0.734
      ],
      [
        0.49,
        0.641
      ],
      [
        0.81,
        0.613
      ],
      [
        0.87,
        0.536
      ],
      [
        0.81,
        0.459
      ],
      [
        0.51,
        0.366
      ],
      [
        0.19,
        0.338
      ],
      [
        0.13,
        0.261
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.99,
        "phase": 0,
        "swellRadius": 0.03
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.44,
        "phase": 1.45,
        "swellRadius": 0.03
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.89,
        "phase": 2.9,
        "swellRadius": 0.03
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.6,
      "tonguePhase": 2.7
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 56,
    "world": 3,
    "indexInWorld": 16,
    "bg": "assets/bg/bg_w3_a.webp",
    "archetype": "SerpentLong-S4-M3-16",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.058,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.615
      ],
      [
        0.65,
        2.601
      ],
      [
        0.5,
        2.538
      ],
      [
        0.19,
        2.577
      ],
      [
        0.13,
        2.478
      ],
      [
        0.19,
        2.381
      ],
      [
        0.35,
        2.326
      ],
      [
        0.5,
        2.263
      ],
      [
        0.81,
        2.302
      ],
      [
        0.87,
        2.203
      ],
      [
        0.81,
        2.106
      ],
      [
        0.65,
        2.051
      ],
      [
        0.5,
        1.988
      ],
      [
        0.19,
        2.027
      ],
      [
        0.13,
        1.928
      ],
      [
        0.19,
        1.831
      ],
      [
        0.35,
        1.776
      ],
      [
        0.5,
        1.713
      ],
      [
        0.81,
        1.752
      ],
      [
        0.87,
        1.653
      ],
      [
        0.81,
        1.556
      ],
      [
        0.65,
        1.501
      ],
      [
        0.5,
        1.438
      ],
      [
        0.19,
        1.477
      ],
      [
        0.13,
        1.378
      ],
      [
        0.19,
        1.281
      ],
      [
        0.35,
        1.226
      ],
      [
        0.5,
        1.163
      ],
      [
        0.81,
        1.202
      ],
      [
        0.87,
        1.103
      ],
      [
        0.81,
        1.006
      ],
      [
        0.65,
        0.951
      ],
      [
        0.5,
        0.888
      ],
      [
        0.19,
        0.927
      ],
      [
        0.13,
        0.828
      ],
      [
        0.19,
        0.731
      ],
      [
        0.35,
        0.676
      ],
      [
        0.5,
        0.613
      ],
      [
        0.81,
        0.651
      ],
      [
        0.87,
        0.552
      ],
      [
        0.81,
        0.456
      ],
      [
        0.65,
        0.401
      ],
      [
        0.5,
        0.338
      ],
      [
        0.19,
        0.377
      ],
      [
        0.13,
        0.278
      ],
      [
        0.19,
        0.181
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.98,
        "phase": 0.35,
        "swellRadius": 0.03
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.43,
        "phase": 1.8,
        "swellRadius": 0.03
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.88,
        "phase": 3.25,
        "swellRadius": 0.03
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.59,
      "tonguePhase": 0
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 57,
    "world": 3,
    "indexInWorld": 17,
    "bg": "assets/bg/bg_w3_b.webp",
    "archetype": "SerpentLong-S5-M3-17",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.058,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.615
      ],
      [
        0.39,
        2.588
      ],
      [
        0.57,
        2.538
      ],
      [
        0.87,
        2.472
      ],
      [
        0.81,
        2.384
      ],
      [
        0.43,
        2.313
      ],
      [
        0.25,
        2.263
      ],
      [
        0.13,
        2.197
      ],
      [
        0.19,
        2.109
      ],
      [
        0.39,
        2.038
      ],
      [
        0.57,
        1.988
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.834
      ],
      [
        0.43,
        1.762
      ],
      [
        0.25,
        1.713
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.559
      ],
      [
        0.39,
        1.488
      ],
      [
        0.57,
        1.438
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.284
      ],
      [
        0.43,
        1.213
      ],
      [
        0.25,
        1.163
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.009
      ],
      [
        0.39,
        0.938
      ],
      [
        0.57,
        0.888
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.734
      ],
      [
        0.43,
        0.662
      ],
      [
        0.25,
        0.613
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.459
      ],
      [
        0.39,
        0.388
      ],
      [
        0.57,
        0.338
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.96,
        "phase": 0.7,
        "swellRadius": 0.03
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.41,
        "phase": 2.15,
        "swellRadius": 0.03
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.86,
        "phase": 3.6,
        "swellRadius": 0.03
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.58,
      "tonguePhase": 0.45
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 58,
    "world": 3,
    "indexInWorld": 18,
    "bg": "assets/bg/bg_w3_c.webp",
    "archetype": "SerpentLong-S6-M3-18",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.058,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.615
      ],
      [
        0.59,
        2.615
      ],
      [
        0.49,
        2.544
      ],
      [
        0.19,
        2.554
      ],
      [
        0.13,
        2.472
      ],
      [
        0.19,
        2.381
      ],
      [
        0.41,
        2.34
      ],
      [
        0.51,
        2.269
      ],
      [
        0.81,
        2.28
      ],
      [
        0.87,
        2.197
      ],
      [
        0.81,
        2.106
      ],
      [
        0.59,
        2.065
      ],
      [
        0.49,
        1.994
      ],
      [
        0.19,
        2.005
      ],
      [
        0.13,
        1.922
      ],
      [
        0.19,
        1.831
      ],
      [
        0.41,
        1.79
      ],
      [
        0.51,
        1.719
      ],
      [
        0.81,
        1.73
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.556
      ],
      [
        0.59,
        1.515
      ],
      [
        0.49,
        1.444
      ],
      [
        0.19,
        1.455
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.281
      ],
      [
        0.41,
        1.24
      ],
      [
        0.51,
        1.169
      ],
      [
        0.81,
        1.18
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.006
      ],
      [
        0.59,
        0.965
      ],
      [
        0.49,
        0.894
      ],
      [
        0.19,
        0.905
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.731
      ],
      [
        0.41,
        0.69
      ],
      [
        0.51,
        0.618
      ],
      [
        0.81,
        0.629
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.456
      ],
      [
        0.59,
        0.415
      ],
      [
        0.49,
        0.344
      ],
      [
        0.19,
        0.355
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.181
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.95,
        "phase": 1.05,
        "swellRadius": 0.03
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.4,
        "phase": 2.5,
        "swellRadius": 0.03
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.85,
        "phase": 3.95,
        "swellRadius": 0.03
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.57,
      "tonguePhase": 0.9
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 59,
    "world": 3,
    "indexInWorld": 19,
    "bg": "assets/bg/bg_w3_a.webp",
    "archetype": "SerpentLong-S7-M3-19",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.058,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.615
      ],
      [
        0.5,
        2.593
      ],
      [
        0.87,
        2.483
      ],
      [
        0.81,
        2.384
      ],
      [
        0.5,
        2.318
      ],
      [
        0.13,
        2.208
      ],
      [
        0.19,
        2.109
      ],
      [
        0.5,
        2.043
      ],
      [
        0.87,
        1.933
      ],
      [
        0.81,
        1.834
      ],
      [
        0.5,
        1.768
      ],
      [
        0.13,
        1.658
      ],
      [
        0.19,
        1.559
      ],
      [
        0.5,
        1.493
      ],
      [
        0.87,
        1.383
      ],
      [
        0.81,
        1.284
      ],
      [
        0.5,
        1.218
      ],
      [
        0.13,
        1.108
      ],
      [
        0.19,
        1.009
      ],
      [
        0.5,
        0.943
      ],
      [
        0.87,
        0.833
      ],
      [
        0.81,
        0.734
      ],
      [
        0.5,
        0.668
      ],
      [
        0.13,
        0.558
      ],
      [
        0.19,
        0.459
      ],
      [
        0.5,
        0.393
      ],
      [
        0.87,
        0.283
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.94,
        "phase": 1.4,
        "swellRadius": 0.03
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.39,
        "phase": 2.85,
        "swellRadius": 0.03
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.84,
        "phase": 4.3,
        "swellRadius": 0.03
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.56,
      "tonguePhase": 1.35
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 60,
    "world": 3,
    "indexInWorld": 20,
    "bg": "assets/bg/bg_w3_b.webp",
    "archetype": "SerpentLong-S8-M3-20",
    "isBoss": true,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.057,
    "checkpoints": [
      0.28,
      0.56,
      0.8
    ],
    "snakeControlPts": [
      [
        0.84,
        2.89
      ],
      [
        0.61,
        2.835
      ],
      [
        0.5,
        2.873
      ],
      [
        0.19,
        2.829
      ],
      [
        0.13,
        2.747
      ],
      [
        0.19,
        2.654
      ],
      [
        0.39,
        2.56
      ],
      [
        0.5,
        2.599
      ],
      [
        0.81,
        2.554
      ],
      [
        0.87,
        2.472
      ],
      [
        0.81,
        2.378
      ],
      [
        0.61,
        2.285
      ],
      [
        0.5,
        2.323
      ],
      [
        0.19,
        2.279
      ],
      [
        0.13,
        2.197
      ],
      [
        0.19,
        2.103
      ],
      [
        0.39,
        2.01
      ],
      [
        0.5,
        2.048
      ],
      [
        0.81,
        2.004
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.829
      ],
      [
        0.61,
        1.735
      ],
      [
        0.5,
        1.774
      ],
      [
        0.19,
        1.73
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.554
      ],
      [
        0.39,
        1.46
      ],
      [
        0.5,
        1.499
      ],
      [
        0.81,
        1.455
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.278
      ],
      [
        0.61,
        1.185
      ],
      [
        0.5,
        1.224
      ],
      [
        0.19,
        1.179
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.003
      ],
      [
        0.39,
        0.91
      ],
      [
        0.5,
        0.948
      ],
      [
        0.81,
        0.904
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.728
      ],
      [
        0.61,
        0.635
      ],
      [
        0.5,
        0.673
      ],
      [
        0.19,
        0.629
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.454
      ],
      [
        0.39,
        0.36
      ],
      [
        0.5,
        0.399
      ],
      [
        0.81,
        0.355
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.179
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.16,
        "width": 0.055,
        "period": 3.93,
        "phase": 0,
        "swellRadius": 0.029
      },
      {
        "u": 0.42,
        "width": 0.055,
        "period": 4.38,
        "phase": 1.45,
        "swellRadius": 0.029
      },
      {
        "u": 0.68,
        "width": 0.055,
        "period": 4.83,
        "phase": 2.9,
        "swellRadius": 0.029
      },
      {
        "u": 0.88,
        "width": 0.055,
        "period": 5.28,
        "phase": 4.35,
        "swellRadius": 0.029
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.011,
      "tailSwaySpeed": 1.77,
      "bodyWaveAmp": 0.015,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.54,
      "tonguePhase": 1.8
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 61,
    "world": 4,
    "indexInWorld": 1,
    "bg": "assets/bg/bg_w4_a.webp",
    "archetype": "SerpentLong-S2-M4-1",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.057,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.065
      ],
      [
        0.39,
        2.005
      ],
      [
        0.61,
        2.073
      ],
      [
        0.81,
        2.016
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.834
      ],
      [
        0.61,
        1.73
      ],
      [
        0.39,
        1.798
      ],
      [
        0.19,
        1.741
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.559
      ],
      [
        0.39,
        1.455
      ],
      [
        0.61,
        1.523
      ],
      [
        0.81,
        1.466
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.284
      ],
      [
        0.61,
        1.18
      ],
      [
        0.39,
        1.248
      ],
      [
        0.19,
        1.191
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.009
      ],
      [
        0.39,
        0.905
      ],
      [
        0.61,
        0.973
      ],
      [
        0.81,
        0.916
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.734
      ],
      [
        0.61,
        0.63
      ],
      [
        0.39,
        0.698
      ],
      [
        0.19,
        0.641
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.459
      ],
      [
        0.39,
        0.355
      ],
      [
        0.61,
        0.423
      ],
      [
        0.81,
        0.366
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.91,
        "phase": 0.35,
        "swellRadius": 0.029
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.36,
        "phase": 1.8,
        "swellRadius": 0.029
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.81,
        "phase": 3.25,
        "swellRadius": 0.029
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.53,
      "tonguePhase": 2.25
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 62,
    "world": 4,
    "indexInWorld": 2,
    "bg": "assets/bg/bg_w4_b.webp",
    "archetype": "SerpentLong-S3-M4-2",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.057,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.065
      ],
      [
        0.51,
        2.016
      ],
      [
        0.19,
        1.988
      ],
      [
        0.13,
        1.911
      ],
      [
        0.19,
        1.834
      ],
      [
        0.49,
        1.741
      ],
      [
        0.81,
        1.713
      ],
      [
        0.87,
        1.636
      ],
      [
        0.81,
        1.559
      ],
      [
        0.51,
        1.466
      ],
      [
        0.19,
        1.438
      ],
      [
        0.13,
        1.361
      ],
      [
        0.19,
        1.284
      ],
      [
        0.49,
        1.191
      ],
      [
        0.81,
        1.163
      ],
      [
        0.87,
        1.086
      ],
      [
        0.81,
        1.009
      ],
      [
        0.51,
        0.916
      ],
      [
        0.19,
        0.888
      ],
      [
        0.13,
        0.811
      ],
      [
        0.19,
        0.734
      ],
      [
        0.49,
        0.641
      ],
      [
        0.81,
        0.613
      ],
      [
        0.87,
        0.536
      ],
      [
        0.81,
        0.459
      ],
      [
        0.51,
        0.366
      ],
      [
        0.19,
        0.338
      ],
      [
        0.13,
        0.261
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.9,
        "phase": 0.7,
        "swellRadius": 0.029
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.35,
        "phase": 2.15,
        "swellRadius": 0.029
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.8,
        "phase": 3.6,
        "swellRadius": 0.029
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.52,
      "tonguePhase": 2.7
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 63,
    "world": 4,
    "indexInWorld": 3,
    "bg": "assets/bg/bg_w4_c.webp",
    "archetype": "SerpentLong-S4-M4-3",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.057,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.065
      ],
      [
        0.35,
        2.051
      ],
      [
        0.5,
        1.988
      ],
      [
        0.81,
        2.027
      ],
      [
        0.87,
        1.928
      ],
      [
        0.81,
        1.831
      ],
      [
        0.65,
        1.776
      ],
      [
        0.5,
        1.713
      ],
      [
        0.19,
        1.752
      ],
      [
        0.13,
        1.653
      ],
      [
        0.19,
        1.556
      ],
      [
        0.35,
        1.501
      ],
      [
        0.5,
        1.438
      ],
      [
        0.81,
        1.477
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.281
      ],
      [
        0.65,
        1.226
      ],
      [
        0.5,
        1.163
      ],
      [
        0.19,
        1.202
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.006
      ],
      [
        0.35,
        0.951
      ],
      [
        0.5,
        0.888
      ],
      [
        0.81,
        0.927
      ],
      [
        0.87,
        0.828
      ],
      [
        0.81,
        0.731
      ],
      [
        0.65,
        0.676
      ],
      [
        0.5,
        0.613
      ],
      [
        0.19,
        0.652
      ],
      [
        0.13,
        0.553
      ],
      [
        0.19,
        0.456
      ],
      [
        0.35,
        0.401
      ],
      [
        0.5,
        0.338
      ],
      [
        0.81,
        0.377
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.181
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.89,
        "phase": 1.05,
        "swellRadius": 0.029
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.34,
        "phase": 2.5,
        "swellRadius": 0.029
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.79,
        "phase": 3.95,
        "swellRadius": 0.029
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.51,
      "tonguePhase": 0
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 64,
    "world": 4,
    "indexInWorld": 4,
    "bg": "assets/bg/bg_w4_a.webp",
    "archetype": "SerpentLong-S5-M4-4",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.057,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.065
      ],
      [
        0.61,
        2.038
      ],
      [
        0.43,
        1.988
      ],
      [
        0.13,
        1.922
      ],
      [
        0.19,
        1.834
      ],
      [
        0.57,
        1.763
      ],
      [
        0.75,
        1.713
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.559
      ],
      [
        0.61,
        1.488
      ],
      [
        0.43,
        1.438
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.284
      ],
      [
        0.57,
        1.213
      ],
      [
        0.75,
        1.163
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.009
      ],
      [
        0.61,
        0.938
      ],
      [
        0.43,
        0.888
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.734
      ],
      [
        0.57,
        0.663
      ],
      [
        0.75,
        0.613
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.459
      ],
      [
        0.61,
        0.388
      ],
      [
        0.43,
        0.338
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.87,
        "phase": 1.4,
        "swellRadius": 0.029
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.32,
        "phase": 2.85,
        "swellRadius": 0.029
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.77,
        "phase": 4.3,
        "swellRadius": 0.029
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.5,
      "tonguePhase": 0.45
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 65,
    "world": 4,
    "indexInWorld": 5,
    "bg": "assets/bg/bg_w4_b.webp",
    "archetype": "SerpentLong-S6-M4-5",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.057,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.065
      ],
      [
        0.41,
        2.065
      ],
      [
        0.51,
        1.994
      ],
      [
        0.81,
        2.005
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.831
      ],
      [
        0.59,
        1.79
      ],
      [
        0.49,
        1.719
      ],
      [
        0.19,
        1.73
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.556
      ],
      [
        0.41,
        1.515
      ],
      [
        0.51,
        1.444
      ],
      [
        0.81,
        1.455
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.281
      ],
      [
        0.59,
        1.24
      ],
      [
        0.49,
        1.169
      ],
      [
        0.19,
        1.18
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.006
      ],
      [
        0.41,
        0.965
      ],
      [
        0.51,
        0.894
      ],
      [
        0.81,
        0.905
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.731
      ],
      [
        0.59,
        0.69
      ],
      [
        0.49,
        0.619
      ],
      [
        0.19,
        0.63
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.456
      ],
      [
        0.41,
        0.415
      ],
      [
        0.51,
        0.344
      ],
      [
        0.81,
        0.355
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.181
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.86,
        "phase": 0,
        "swellRadius": 0.029
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.31,
        "phase": 1.45,
        "swellRadius": 0.029
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.76,
        "phase": 2.9,
        "swellRadius": 0.029
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.49,
      "tonguePhase": 0.9
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 66,
    "world": 4,
    "indexInWorld": 6,
    "bg": "assets/bg/bg_w4_c.webp",
    "archetype": "SerpentLong-S7-M4-6",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.057,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.34
      ],
      [
        0.5,
        2.318
      ],
      [
        0.13,
        2.208
      ],
      [
        0.19,
        2.109
      ],
      [
        0.5,
        2.043
      ],
      [
        0.87,
        1.933
      ],
      [
        0.81,
        1.834
      ],
      [
        0.5,
        1.768
      ],
      [
        0.13,
        1.658
      ],
      [
        0.19,
        1.559
      ],
      [
        0.5,
        1.493
      ],
      [
        0.87,
        1.383
      ],
      [
        0.81,
        1.284
      ],
      [
        0.5,
        1.218
      ],
      [
        0.13,
        1.108
      ],
      [
        0.19,
        1.009
      ],
      [
        0.5,
        0.943
      ],
      [
        0.87,
        0.833
      ],
      [
        0.81,
        0.734
      ],
      [
        0.5,
        0.668
      ],
      [
        0.13,
        0.558
      ],
      [
        0.19,
        0.459
      ],
      [
        0.5,
        0.393
      ],
      [
        0.87,
        0.283
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.85,
        "phase": 0.35,
        "swellRadius": 0.029
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.3,
        "phase": 1.8,
        "swellRadius": 0.029
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.75,
        "phase": 3.25,
        "swellRadius": 0.029
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.48,
      "tonguePhase": 1.35
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 67,
    "world": 4,
    "indexInWorld": 7,
    "bg": "assets/bg/bg_w4_a.webp",
    "archetype": "SerpentLong-S8-M4-7",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.057,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.34
      ],
      [
        0.39,
        2.285
      ],
      [
        0.5,
        2.324
      ],
      [
        0.81,
        2.28
      ],
      [
        0.87,
        2.197
      ],
      [
        0.81,
        2.104
      ],
      [
        0.61,
        2.01
      ],
      [
        0.5,
        2.049
      ],
      [
        0.19,
        2.005
      ],
      [
        0.13,
        1.922
      ],
      [
        0.19,
        1.829
      ],
      [
        0.39,
        1.735
      ],
      [
        0.5,
        1.774
      ],
      [
        0.81,
        1.73
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.554
      ],
      [
        0.61,
        1.46
      ],
      [
        0.5,
        1.499
      ],
      [
        0.19,
        1.455
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.279
      ],
      [
        0.39,
        1.185
      ],
      [
        0.5,
        1.224
      ],
      [
        0.81,
        1.18
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.004
      ],
      [
        0.61,
        0.91
      ],
      [
        0.5,
        0.949
      ],
      [
        0.19,
        0.905
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.729
      ],
      [
        0.39,
        0.635
      ],
      [
        0.5,
        0.674
      ],
      [
        0.81,
        0.63
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.454
      ],
      [
        0.61,
        0.36
      ],
      [
        0.5,
        0.399
      ],
      [
        0.19,
        0.355
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.179
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.83,
        "phase": 0.7,
        "swellRadius": 0.029
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.28,
        "phase": 2.15,
        "swellRadius": 0.029
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.73,
        "phase": 3.6,
        "swellRadius": 0.029
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.47,
      "tonguePhase": 1.8
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 68,
    "world": 4,
    "indexInWorld": 8,
    "bg": "assets/bg/bg_w4_b.webp",
    "archetype": "SerpentLong-S9-M4-8",
    "isBoss": false,
    "isBreather": true,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.062,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.065
      ],
      [
        0.5,
        2.032
      ],
      [
        0.19,
        2.005
      ],
      [
        0.13,
        1.922
      ],
      [
        0.19,
        1.831
      ],
      [
        0.46,
        1.757
      ],
      [
        0.73,
        1.73
      ],
      [
        0.79,
        1.647
      ],
      [
        0.73,
        1.556
      ],
      [
        0.5,
        1.482
      ],
      [
        0.19,
        1.455
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.281
      ],
      [
        0.46,
        1.207
      ],
      [
        0.73,
        1.18
      ],
      [
        0.79,
        1.097
      ],
      [
        0.73,
        1.006
      ],
      [
        0.5,
        0.932
      ],
      [
        0.19,
        0.905
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.731
      ],
      [
        0.46,
        0.657
      ],
      [
        0.73,
        0.63
      ],
      [
        0.79,
        0.547
      ],
      [
        0.73,
        0.456
      ],
      [
        0.5,
        0.382
      ],
      [
        0.19,
        0.355
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.181
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.32,
        "phase": 1.05,
        "swellRadius": 0.024
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.46,
      "tonguePhase": 2.25
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 69,
    "world": 4,
    "indexInWorld": 9,
    "bg": "assets/bg/bg_w4_c.webp",
    "archetype": "SerpentLong-S0-M4-9",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.056,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.34
      ],
      [
        0.579,
        2.321
      ],
      [
        0.81,
        2.291
      ],
      [
        0.87,
        2.203
      ],
      [
        0.81,
        2.115
      ],
      [
        0.532,
        2.021
      ],
      [
        0.19,
        2.016
      ],
      [
        0.13,
        1.928
      ],
      [
        0.19,
        1.84
      ],
      [
        0.455,
        1.771
      ],
      [
        0.81,
        1.741
      ],
      [
        0.87,
        1.653
      ],
      [
        0.81,
        1.565
      ],
      [
        0.42,
        1.514
      ],
      [
        0.19,
        1.466
      ],
      [
        0.13,
        1.378
      ],
      [
        0.19,
        1.29
      ],
      [
        0.458,
        1.209
      ],
      [
        0.81,
        1.191
      ],
      [
        0.87,
        1.103
      ],
      [
        0.81,
        1.015
      ],
      [
        0.535,
        0.924
      ],
      [
        0.19,
        0.916
      ],
      [
        0.13,
        0.828
      ],
      [
        0.19,
        0.74
      ],
      [
        0.579,
        0.681
      ],
      [
        0.81,
        0.641
      ],
      [
        0.87,
        0.553
      ],
      [
        0.81,
        0.465
      ],
      [
        0.551,
        0.408
      ],
      [
        0.19,
        0.366
      ],
      [
        0.13,
        0.278
      ],
      [
        0.19,
        0.19
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.81,
        "phase": 1.4,
        "swellRadius": 0.028
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.26,
        "phase": 2.85,
        "swellRadius": 0.028
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.71,
        "phase": 4.3,
        "swellRadius": 0.028
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.44,
      "tonguePhase": 2.7
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 70,
    "world": 4,
    "indexInWorld": 10,
    "bg": "assets/bg/bg_w4_a.webp",
    "archetype": "SerpentLong-S1-M4-10",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.056,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.34
      ],
      [
        0.5,
        2.34
      ],
      [
        0.19,
        2.302
      ],
      [
        0.13,
        2.203
      ],
      [
        0.19,
        2.104
      ],
      [
        0.5,
        2.065
      ],
      [
        0.81,
        2.027
      ],
      [
        0.87,
        1.928
      ],
      [
        0.81,
        1.829
      ],
      [
        0.5,
        1.79
      ],
      [
        0.19,
        1.752
      ],
      [
        0.13,
        1.653
      ],
      [
        0.19,
        1.554
      ],
      [
        0.5,
        1.515
      ],
      [
        0.81,
        1.477
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.279
      ],
      [
        0.5,
        1.24
      ],
      [
        0.19,
        1.202
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.004
      ],
      [
        0.5,
        0.965
      ],
      [
        0.81,
        0.927
      ],
      [
        0.87,
        0.828
      ],
      [
        0.81,
        0.729
      ],
      [
        0.5,
        0.69
      ],
      [
        0.19,
        0.652
      ],
      [
        0.13,
        0.553
      ],
      [
        0.19,
        0.454
      ],
      [
        0.5,
        0.415
      ],
      [
        0.81,
        0.377
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.179
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.79,
        "phase": 0,
        "swellRadius": 0.028
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.24,
        "phase": 1.45,
        "swellRadius": 0.028
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.69,
        "phase": 2.9,
        "swellRadius": 0.028
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.43,
      "tonguePhase": 0
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 71,
    "world": 4,
    "indexInWorld": 11,
    "bg": "assets/bg/bg_w4_b.webp",
    "archetype": "SerpentLong-S2-M4-11",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.056,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.615
      ],
      [
        0.39,
        2.554
      ],
      [
        0.61,
        2.623
      ],
      [
        0.81,
        2.566
      ],
      [
        0.87,
        2.472
      ],
      [
        0.81,
        2.384
      ],
      [
        0.61,
        2.28
      ],
      [
        0.39,
        2.348
      ],
      [
        0.19,
        2.291
      ],
      [
        0.13,
        2.197
      ],
      [
        0.19,
        2.109
      ],
      [
        0.39,
        2.005
      ],
      [
        0.61,
        2.073
      ],
      [
        0.81,
        2.016
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.834
      ],
      [
        0.61,
        1.73
      ],
      [
        0.39,
        1.798
      ],
      [
        0.19,
        1.74
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.559
      ],
      [
        0.39,
        1.455
      ],
      [
        0.61,
        1.523
      ],
      [
        0.81,
        1.466
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.284
      ],
      [
        0.61,
        1.18
      ],
      [
        0.39,
        1.248
      ],
      [
        0.19,
        1.191
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.009
      ],
      [
        0.39,
        0.905
      ],
      [
        0.61,
        0.973
      ],
      [
        0.81,
        0.916
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.734
      ],
      [
        0.61,
        0.629
      ],
      [
        0.39,
        0.698
      ],
      [
        0.19,
        0.64
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.459
      ],
      [
        0.39,
        0.355
      ],
      [
        0.61,
        0.423
      ],
      [
        0.81,
        0.366
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.78,
        "phase": 0.35,
        "swellRadius": 0.028
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.23,
        "phase": 1.8,
        "swellRadius": 0.028
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.68,
        "phase": 3.25,
        "swellRadius": 0.028
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.42,
      "tonguePhase": 0.45
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 72,
    "world": 4,
    "indexInWorld": 12,
    "bg": "assets/bg/bg_w4_c.webp",
    "archetype": "SerpentLong-S3-M4-12",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.056,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.615
      ],
      [
        0.51,
        2.566
      ],
      [
        0.19,
        2.538
      ],
      [
        0.13,
        2.461
      ],
      [
        0.19,
        2.384
      ],
      [
        0.49,
        2.291
      ],
      [
        0.81,
        2.263
      ],
      [
        0.87,
        2.186
      ],
      [
        0.81,
        2.109
      ],
      [
        0.51,
        2.016
      ],
      [
        0.19,
        1.988
      ],
      [
        0.13,
        1.911
      ],
      [
        0.19,
        1.834
      ],
      [
        0.49,
        1.74
      ],
      [
        0.81,
        1.713
      ],
      [
        0.87,
        1.636
      ],
      [
        0.81,
        1.559
      ],
      [
        0.51,
        1.466
      ],
      [
        0.19,
        1.438
      ],
      [
        0.13,
        1.361
      ],
      [
        0.19,
        1.284
      ],
      [
        0.49,
        1.191
      ],
      [
        0.81,
        1.163
      ],
      [
        0.87,
        1.086
      ],
      [
        0.81,
        1.009
      ],
      [
        0.51,
        0.916
      ],
      [
        0.19,
        0.888
      ],
      [
        0.13,
        0.811
      ],
      [
        0.19,
        0.734
      ],
      [
        0.49,
        0.64
      ],
      [
        0.81,
        0.613
      ],
      [
        0.87,
        0.536
      ],
      [
        0.81,
        0.459
      ],
      [
        0.51,
        0.366
      ],
      [
        0.19,
        0.338
      ],
      [
        0.13,
        0.261
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.77,
        "phase": 0.7,
        "swellRadius": 0.028
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.22,
        "phase": 2.15,
        "swellRadius": 0.028
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.67,
        "phase": 3.6,
        "swellRadius": 0.028
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.41,
      "tonguePhase": 0.9
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 73,
    "world": 4,
    "indexInWorld": 13,
    "bg": "assets/bg/bg_w4_a.webp",
    "archetype": "SerpentLong-S4-M4-13",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.056,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.615
      ],
      [
        0.35,
        2.601
      ],
      [
        0.5,
        2.538
      ],
      [
        0.81,
        2.577
      ],
      [
        0.87,
        2.478
      ],
      [
        0.81,
        2.381
      ],
      [
        0.65,
        2.326
      ],
      [
        0.5,
        2.263
      ],
      [
        0.19,
        2.302
      ],
      [
        0.13,
        2.203
      ],
      [
        0.19,
        2.106
      ],
      [
        0.35,
        2.051
      ],
      [
        0.5,
        1.988
      ],
      [
        0.81,
        2.027
      ],
      [
        0.87,
        1.928
      ],
      [
        0.81,
        1.831
      ],
      [
        0.65,
        1.776
      ],
      [
        0.5,
        1.713
      ],
      [
        0.19,
        1.752
      ],
      [
        0.13,
        1.653
      ],
      [
        0.19,
        1.556
      ],
      [
        0.35,
        1.501
      ],
      [
        0.5,
        1.438
      ],
      [
        0.81,
        1.477
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.281
      ],
      [
        0.65,
        1.226
      ],
      [
        0.5,
        1.163
      ],
      [
        0.19,
        1.202
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.006
      ],
      [
        0.35,
        0.951
      ],
      [
        0.5,
        0.888
      ],
      [
        0.81,
        0.927
      ],
      [
        0.87,
        0.828
      ],
      [
        0.81,
        0.731
      ],
      [
        0.65,
        0.676
      ],
      [
        0.5,
        0.613
      ],
      [
        0.19,
        0.651
      ],
      [
        0.13,
        0.552
      ],
      [
        0.19,
        0.456
      ],
      [
        0.35,
        0.401
      ],
      [
        0.5,
        0.338
      ],
      [
        0.81,
        0.377
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.181
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.75,
        "phase": 1.05,
        "swellRadius": 0.028
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.2,
        "phase": 2.5,
        "swellRadius": 0.028
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.65,
        "phase": 3.95,
        "swellRadius": 0.028
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.4,
      "tonguePhase": 1.35
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 74,
    "world": 4,
    "indexInWorld": 14,
    "bg": "assets/bg/bg_w4_b.webp",
    "archetype": "SerpentLong-S5-M4-14",
    "isBoss": false,
    "isBreather": true,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.061,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.34
      ],
      [
        0.61,
        2.313
      ],
      [
        0.43,
        2.263
      ],
      [
        0.13,
        2.197
      ],
      [
        0.19,
        2.109
      ],
      [
        0.57,
        2.038
      ],
      [
        0.75,
        1.988
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.834
      ],
      [
        0.61,
        1.763
      ],
      [
        0.43,
        1.713
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.559
      ],
      [
        0.57,
        1.488
      ],
      [
        0.75,
        1.438
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.284
      ],
      [
        0.61,
        1.213
      ],
      [
        0.43,
        1.163
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.009
      ],
      [
        0.57,
        0.938
      ],
      [
        0.75,
        0.888
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.734
      ],
      [
        0.61,
        0.663
      ],
      [
        0.43,
        0.613
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.459
      ],
      [
        0.57,
        0.388
      ],
      [
        0.75,
        0.338
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.24,
        "phase": 1.4,
        "swellRadius": 0.023
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.39,
      "tonguePhase": 1.8
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 75,
    "world": 4,
    "indexInWorld": 15,
    "bg": "assets/bg/bg_w4_c.webp",
    "archetype": "SerpentLong-S6-M4-15",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.024,
    "braceletInnerRadius": 0.056,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.615
      ],
      [
        0.41,
        2.615
      ],
      [
        0.51,
        2.544
      ],
      [
        0.81,
        2.554
      ],
      [
        0.87,
        2.472
      ],
      [
        0.81,
        2.381
      ],
      [
        0.59,
        2.34
      ],
      [
        0.49,
        2.269
      ],
      [
        0.19,
        2.28
      ],
      [
        0.13,
        2.197
      ],
      [
        0.19,
        2.106
      ],
      [
        0.41,
        2.065
      ],
      [
        0.51,
        1.994
      ],
      [
        0.81,
        2.005
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.831
      ],
      [
        0.59,
        1.79
      ],
      [
        0.49,
        1.719
      ],
      [
        0.19,
        1.73
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.556
      ],
      [
        0.41,
        1.515
      ],
      [
        0.51,
        1.444
      ],
      [
        0.81,
        1.455
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.281
      ],
      [
        0.59,
        1.24
      ],
      [
        0.49,
        1.169
      ],
      [
        0.19,
        1.18
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.006
      ],
      [
        0.41,
        0.965
      ],
      [
        0.51,
        0.894
      ],
      [
        0.81,
        0.905
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.731
      ],
      [
        0.59,
        0.69
      ],
      [
        0.49,
        0.618
      ],
      [
        0.19,
        0.629
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.456
      ],
      [
        0.41,
        0.415
      ],
      [
        0.51,
        0.344
      ],
      [
        0.81,
        0.355
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.181
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.73,
        "phase": 0,
        "swellRadius": 0.028
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.18,
        "phase": 1.45,
        "swellRadius": 0.028
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.63,
        "phase": 2.9,
        "swellRadius": 0.028
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.38,
      "tonguePhase": 2.25
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 76,
    "world": 4,
    "indexInWorld": 16,
    "bg": "assets/bg/bg_w4_a.webp",
    "archetype": "SerpentLong-S7-M4-16",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.056,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.89
      ],
      [
        0.5,
        2.868
      ],
      [
        0.13,
        2.758
      ],
      [
        0.19,
        2.659
      ],
      [
        0.5,
        2.593
      ],
      [
        0.87,
        2.483
      ],
      [
        0.81,
        2.384
      ],
      [
        0.5,
        2.318
      ],
      [
        0.13,
        2.208
      ],
      [
        0.19,
        2.109
      ],
      [
        0.5,
        2.043
      ],
      [
        0.87,
        1.933
      ],
      [
        0.81,
        1.834
      ],
      [
        0.5,
        1.768
      ],
      [
        0.13,
        1.658
      ],
      [
        0.19,
        1.559
      ],
      [
        0.5,
        1.493
      ],
      [
        0.87,
        1.383
      ],
      [
        0.81,
        1.284
      ],
      [
        0.5,
        1.218
      ],
      [
        0.13,
        1.108
      ],
      [
        0.19,
        1.009
      ],
      [
        0.5,
        0.943
      ],
      [
        0.87,
        0.833
      ],
      [
        0.81,
        0.734
      ],
      [
        0.5,
        0.668
      ],
      [
        0.13,
        0.558
      ],
      [
        0.19,
        0.459
      ],
      [
        0.5,
        0.393
      ],
      [
        0.87,
        0.283
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.72,
        "phase": 0.35,
        "swellRadius": 0.027
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.17,
        "phase": 1.8,
        "swellRadius": 0.027
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.62,
        "phase": 3.25,
        "swellRadius": 0.027
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.37,
      "tonguePhase": 2.7
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 77,
    "world": 4,
    "indexInWorld": 17,
    "bg": "assets/bg/bg_w4_b.webp",
    "archetype": "SerpentLong-S8-M4-17",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.056,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.89
      ],
      [
        0.39,
        2.835
      ],
      [
        0.5,
        2.873
      ],
      [
        0.81,
        2.829
      ],
      [
        0.87,
        2.747
      ],
      [
        0.81,
        2.654
      ],
      [
        0.61,
        2.56
      ],
      [
        0.5,
        2.599
      ],
      [
        0.19,
        2.554
      ],
      [
        0.13,
        2.472
      ],
      [
        0.19,
        2.378
      ],
      [
        0.39,
        2.285
      ],
      [
        0.5,
        2.323
      ],
      [
        0.81,
        2.279
      ],
      [
        0.87,
        2.197
      ],
      [
        0.81,
        2.103
      ],
      [
        0.61,
        2.01
      ],
      [
        0.5,
        2.048
      ],
      [
        0.19,
        2.004
      ],
      [
        0.13,
        1.922
      ],
      [
        0.19,
        1.829
      ],
      [
        0.39,
        1.735
      ],
      [
        0.5,
        1.774
      ],
      [
        0.81,
        1.73
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.554
      ],
      [
        0.61,
        1.46
      ],
      [
        0.5,
        1.499
      ],
      [
        0.19,
        1.455
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.278
      ],
      [
        0.39,
        1.185
      ],
      [
        0.5,
        1.224
      ],
      [
        0.81,
        1.179
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.003
      ],
      [
        0.61,
        0.91
      ],
      [
        0.5,
        0.948
      ],
      [
        0.19,
        0.904
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.728
      ],
      [
        0.39,
        0.635
      ],
      [
        0.5,
        0.673
      ],
      [
        0.81,
        0.629
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.454
      ],
      [
        0.61,
        0.36
      ],
      [
        0.5,
        0.399
      ],
      [
        0.19,
        0.355
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.179
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.7,
        "phase": 0.7,
        "swellRadius": 0.027
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.15,
        "phase": 2.15,
        "swellRadius": 0.027
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.6,
        "phase": 3.6,
        "swellRadius": 0.027
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.36,
      "tonguePhase": 0
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 78,
    "world": 4,
    "indexInWorld": 18,
    "bg": "assets/bg/bg_w4_c.webp",
    "archetype": "SerpentLong-S9-M4-18",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.055,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.89
      ],
      [
        0.5,
        2.857
      ],
      [
        0.19,
        2.829
      ],
      [
        0.13,
        2.747
      ],
      [
        0.19,
        2.656
      ],
      [
        0.46,
        2.582
      ],
      [
        0.73,
        2.554
      ],
      [
        0.79,
        2.472
      ],
      [
        0.73,
        2.381
      ],
      [
        0.5,
        2.307
      ],
      [
        0.19,
        2.279
      ],
      [
        0.13,
        2.197
      ],
      [
        0.19,
        2.106
      ],
      [
        0.46,
        2.032
      ],
      [
        0.73,
        2.004
      ],
      [
        0.79,
        1.922
      ],
      [
        0.73,
        1.831
      ],
      [
        0.5,
        1.757
      ],
      [
        0.19,
        1.73
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.556
      ],
      [
        0.46,
        1.482
      ],
      [
        0.73,
        1.455
      ],
      [
        0.79,
        1.372
      ],
      [
        0.73,
        1.281
      ],
      [
        0.5,
        1.207
      ],
      [
        0.19,
        1.179
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.006
      ],
      [
        0.46,
        0.932
      ],
      [
        0.73,
        0.904
      ],
      [
        0.79,
        0.822
      ],
      [
        0.73,
        0.731
      ],
      [
        0.5,
        0.657
      ],
      [
        0.19,
        0.629
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.456
      ],
      [
        0.46,
        0.382
      ],
      [
        0.73,
        0.355
      ],
      [
        0.79,
        0.272
      ],
      [
        0.73,
        0.181
      ],
      [
        0.505,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.69,
        "phase": 1.05,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.14,
        "phase": 2.5,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.59,
        "phase": 3.95,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.34,
      "tonguePhase": 0.45
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 79,
    "world": 4,
    "indexInWorld": 19,
    "bg": "assets/bg/bg_w4_a.webp",
    "archetype": "SerpentLong-S0-M4-19",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.055,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.89
      ],
      [
        0.566,
        2.878
      ],
      [
        0.81,
        2.841
      ],
      [
        0.87,
        2.752
      ],
      [
        0.81,
        2.665
      ],
      [
        0.498,
        2.611
      ],
      [
        0.19,
        2.566
      ],
      [
        0.13,
        2.478
      ],
      [
        0.19,
        2.389
      ],
      [
        0.432,
        2.304
      ],
      [
        0.81,
        2.29
      ],
      [
        0.87,
        2.202
      ],
      [
        0.81,
        2.115
      ],
      [
        0.428,
        2.028
      ],
      [
        0.19,
        2.015
      ],
      [
        0.13,
        1.927
      ],
      [
        0.19,
        1.84
      ],
      [
        0.491,
        1.786
      ],
      [
        0.81,
        1.74
      ],
      [
        0.87,
        1.653
      ],
      [
        0.81,
        1.565
      ],
      [
        0.562,
        1.503
      ],
      [
        0.19,
        1.466
      ],
      [
        0.13,
        1.378
      ],
      [
        0.19,
        1.29
      ],
      [
        0.576,
        1.197
      ],
      [
        0.81,
        1.19
      ],
      [
        0.87,
        1.103
      ],
      [
        0.81,
        1.014
      ],
      [
        0.52,
        0.938
      ],
      [
        0.19,
        0.915
      ],
      [
        0.13,
        0.827
      ],
      [
        0.19,
        0.739
      ],
      [
        0.446,
        0.69
      ],
      [
        0.81,
        0.64
      ],
      [
        0.87,
        0.552
      ],
      [
        0.81,
        0.465
      ],
      [
        0.421,
        0.392
      ],
      [
        0.19,
        0.366
      ],
      [
        0.13,
        0.278
      ],
      [
        0.19,
        0.19
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.68,
        "phase": 1.4,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.13,
        "phase": 2.85,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.58,
        "phase": 4.3,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.013,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.33,
      "tonguePhase": 0.9
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 80,
    "world": 4,
    "indexInWorld": 20,
    "bg": "assets/bg/bg_w4_b.webp",
    "archetype": "SerpentLong-S1-M4-20",
    "isBoss": true,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.055,
    "checkpoints": [
      0.28,
      0.56,
      0.8
    ],
    "snakeControlPts": [
      [
        0.84,
        2.89
      ],
      [
        0.5,
        2.89
      ],
      [
        0.19,
        2.852
      ],
      [
        0.13,
        2.752
      ],
      [
        0.19,
        2.654
      ],
      [
        0.5,
        2.615
      ],
      [
        0.81,
        2.577
      ],
      [
        0.87,
        2.478
      ],
      [
        0.81,
        2.378
      ],
      [
        0.5,
        2.34
      ],
      [
        0.19,
        2.301
      ],
      [
        0.13,
        2.202
      ],
      [
        0.19,
        2.103
      ],
      [
        0.5,
        2.065
      ],
      [
        0.81,
        2.026
      ],
      [
        0.87,
        1.927
      ],
      [
        0.81,
        1.829
      ],
      [
        0.5,
        1.79
      ],
      [
        0.19,
        1.752
      ],
      [
        0.13,
        1.653
      ],
      [
        0.19,
        1.554
      ],
      [
        0.5,
        1.515
      ],
      [
        0.81,
        1.477
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.278
      ],
      [
        0.5,
        1.24
      ],
      [
        0.19,
        1.202
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.003
      ],
      [
        0.5,
        0.965
      ],
      [
        0.81,
        0.926
      ],
      [
        0.87,
        0.827
      ],
      [
        0.81,
        0.728
      ],
      [
        0.5,
        0.69
      ],
      [
        0.19,
        0.651
      ],
      [
        0.13,
        0.552
      ],
      [
        0.19,
        0.454
      ],
      [
        0.5,
        0.415
      ],
      [
        0.81,
        0.377
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.179
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.16,
        "width": 0.055,
        "period": 3.66,
        "phase": 0,
        "swellRadius": 0.026
      },
      {
        "u": 0.42,
        "width": 0.055,
        "period": 4.11,
        "phase": 1.45,
        "swellRadius": 0.026
      },
      {
        "u": 0.68,
        "width": 0.055,
        "period": 4.56,
        "phase": 2.9,
        "swellRadius": 0.026
      },
      {
        "u": 0.88,
        "width": 0.055,
        "period": 5.01,
        "phase": 4.35,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.014,
      "tailSwaySpeed": 1.91,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.017,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.32,
      "tonguePhase": 1.35
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 81,
    "world": 5,
    "indexInWorld": 1,
    "bg": "assets/bg/bg_w5_a.webp",
    "archetype": "SerpentLong-S5-M5-1",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.055,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.34
      ],
      [
        0.39,
        2.313
      ],
      [
        0.57,
        2.263
      ],
      [
        0.87,
        2.197
      ],
      [
        0.81,
        2.109
      ],
      [
        0.43,
        2.038
      ],
      [
        0.25,
        1.988
      ],
      [
        0.13,
        1.922
      ],
      [
        0.19,
        1.834
      ],
      [
        0.39,
        1.763
      ],
      [
        0.57,
        1.713
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.559
      ],
      [
        0.43,
        1.488
      ],
      [
        0.25,
        1.438
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.284
      ],
      [
        0.39,
        1.213
      ],
      [
        0.57,
        1.163
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.009
      ],
      [
        0.43,
        0.938
      ],
      [
        0.25,
        0.888
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.734
      ],
      [
        0.39,
        0.663
      ],
      [
        0.57,
        0.613
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.459
      ],
      [
        0.43,
        0.388
      ],
      [
        0.25,
        0.338
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.65,
        "phase": 0.35,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.1,
        "phase": 1.8,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.55,
        "phase": 3.25,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.31,
      "tonguePhase": 1.8
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 82,
    "world": 5,
    "indexInWorld": 2,
    "bg": "assets/bg/bg_w5_b.webp",
    "archetype": "SerpentLong-S6-M5-2",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.055,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.34
      ],
      [
        0.59,
        2.34
      ],
      [
        0.49,
        2.269
      ],
      [
        0.19,
        2.28
      ],
      [
        0.13,
        2.197
      ],
      [
        0.19,
        2.106
      ],
      [
        0.41,
        2.065
      ],
      [
        0.51,
        1.994
      ],
      [
        0.81,
        2.005
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.831
      ],
      [
        0.59,
        1.79
      ],
      [
        0.49,
        1.719
      ],
      [
        0.19,
        1.73
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.556
      ],
      [
        0.41,
        1.515
      ],
      [
        0.51,
        1.444
      ],
      [
        0.81,
        1.455
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.281
      ],
      [
        0.59,
        1.24
      ],
      [
        0.49,
        1.169
      ],
      [
        0.19,
        1.18
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.006
      ],
      [
        0.41,
        0.965
      ],
      [
        0.51,
        0.894
      ],
      [
        0.81,
        0.905
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.731
      ],
      [
        0.59,
        0.69
      ],
      [
        0.49,
        0.619
      ],
      [
        0.19,
        0.63
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.456
      ],
      [
        0.41,
        0.415
      ],
      [
        0.51,
        0.344
      ],
      [
        0.81,
        0.355
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.181
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.64,
        "phase": 0.7,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.09,
        "phase": 2.15,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.54,
        "phase": 3.6,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.3,
      "tonguePhase": 2.25
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 83,
    "world": 5,
    "indexInWorld": 3,
    "bg": "assets/bg/bg_w5_c.webp",
    "archetype": "SerpentLong-S7-M5-3",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.055,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.34
      ],
      [
        0.5,
        2.318
      ],
      [
        0.87,
        2.208
      ],
      [
        0.81,
        2.109
      ],
      [
        0.5,
        2.043
      ],
      [
        0.13,
        1.933
      ],
      [
        0.19,
        1.834
      ],
      [
        0.5,
        1.768
      ],
      [
        0.87,
        1.658
      ],
      [
        0.81,
        1.559
      ],
      [
        0.5,
        1.493
      ],
      [
        0.13,
        1.383
      ],
      [
        0.19,
        1.284
      ],
      [
        0.5,
        1.218
      ],
      [
        0.87,
        1.108
      ],
      [
        0.81,
        1.009
      ],
      [
        0.5,
        0.943
      ],
      [
        0.13,
        0.833
      ],
      [
        0.19,
        0.734
      ],
      [
        0.5,
        0.668
      ],
      [
        0.87,
        0.558
      ],
      [
        0.81,
        0.459
      ],
      [
        0.5,
        0.393
      ],
      [
        0.13,
        0.283
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.62,
        "phase": 1.05,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.07,
        "phase": 2.5,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.52,
        "phase": 3.95,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.29,
      "tonguePhase": 2.7
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 84,
    "world": 5,
    "indexInWorld": 4,
    "bg": "assets/bg/bg_w5_a.webp",
    "archetype": "SerpentLong-S8-M5-4",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.055,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.34
      ],
      [
        0.61,
        2.285
      ],
      [
        0.5,
        2.324
      ],
      [
        0.19,
        2.28
      ],
      [
        0.13,
        2.197
      ],
      [
        0.19,
        2.104
      ],
      [
        0.39,
        2.01
      ],
      [
        0.5,
        2.049
      ],
      [
        0.81,
        2.005
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.829
      ],
      [
        0.61,
        1.735
      ],
      [
        0.5,
        1.774
      ],
      [
        0.19,
        1.73
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.554
      ],
      [
        0.39,
        1.46
      ],
      [
        0.5,
        1.499
      ],
      [
        0.81,
        1.455
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.279
      ],
      [
        0.61,
        1.185
      ],
      [
        0.5,
        1.224
      ],
      [
        0.19,
        1.18
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.004
      ],
      [
        0.39,
        0.91
      ],
      [
        0.5,
        0.949
      ],
      [
        0.81,
        0.905
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.729
      ],
      [
        0.61,
        0.635
      ],
      [
        0.5,
        0.674
      ],
      [
        0.19,
        0.63
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.454
      ],
      [
        0.39,
        0.36
      ],
      [
        0.5,
        0.399
      ],
      [
        0.81,
        0.355
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.179
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.61,
        "phase": 1.4,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.06,
        "phase": 2.85,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.51,
        "phase": 4.3,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.28,
      "tonguePhase": 0
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 85,
    "world": 5,
    "indexInWorld": 5,
    "bg": "assets/bg/bg_w5_b.webp",
    "archetype": "SerpentLong-S9-M5-5",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.055,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.34
      ],
      [
        0.5,
        2.307
      ],
      [
        0.81,
        2.28
      ],
      [
        0.87,
        2.197
      ],
      [
        0.81,
        2.106
      ],
      [
        0.54,
        2.032
      ],
      [
        0.27,
        2.005
      ],
      [
        0.21,
        1.922
      ],
      [
        0.27,
        1.831
      ],
      [
        0.5,
        1.757
      ],
      [
        0.81,
        1.73
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.556
      ],
      [
        0.54,
        1.482
      ],
      [
        0.27,
        1.455
      ],
      [
        0.21,
        1.372
      ],
      [
        0.27,
        1.281
      ],
      [
        0.5,
        1.207
      ],
      [
        0.81,
        1.18
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.006
      ],
      [
        0.54,
        0.932
      ],
      [
        0.27,
        0.905
      ],
      [
        0.21,
        0.822
      ],
      [
        0.27,
        0.731
      ],
      [
        0.5,
        0.657
      ],
      [
        0.81,
        0.63
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.456
      ],
      [
        0.54,
        0.382
      ],
      [
        0.27,
        0.355
      ],
      [
        0.21,
        0.272
      ],
      [
        0.27,
        0.181
      ],
      [
        0.495,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.6,
        "phase": 0,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.05,
        "phase": 1.45,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.5,
        "phase": 2.9,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.27,
      "tonguePhase": 0.45
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 86,
    "world": 5,
    "indexInWorld": 6,
    "bg": "assets/bg/bg_w5_c.webp",
    "archetype": "SerpentLong-S0-M5-6",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.055,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.615
      ],
      [
        0.423,
        2.613
      ],
      [
        0.19,
        2.566
      ],
      [
        0.13,
        2.478
      ],
      [
        0.19,
        2.39
      ],
      [
        0.477,
        2.324
      ],
      [
        0.81,
        2.291
      ],
      [
        0.87,
        2.203
      ],
      [
        0.81,
        2.115
      ],
      [
        0.552,
        2.021
      ],
      [
        0.19,
        2.016
      ],
      [
        0.13,
        1.928
      ],
      [
        0.19,
        1.84
      ],
      [
        0.579,
        1.768
      ],
      [
        0.81,
        1.74
      ],
      [
        0.87,
        1.653
      ],
      [
        0.81,
        1.565
      ],
      [
        0.534,
        1.515
      ],
      [
        0.19,
        1.466
      ],
      [
        0.13,
        1.378
      ],
      [
        0.19,
        1.29
      ],
      [
        0.457,
        1.213
      ],
      [
        0.81,
        1.191
      ],
      [
        0.87,
        1.103
      ],
      [
        0.81,
        1.015
      ],
      [
        0.42,
        0.923
      ],
      [
        0.19,
        0.916
      ],
      [
        0.13,
        0.828
      ],
      [
        0.19,
        0.739
      ],
      [
        0.456,
        0.679
      ],
      [
        0.81,
        0.64
      ],
      [
        0.87,
        0.552
      ],
      [
        0.81,
        0.465
      ],
      [
        0.533,
        0.411
      ],
      [
        0.19,
        0.366
      ],
      [
        0.13,
        0.278
      ],
      [
        0.19,
        0.19
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.58,
        "phase": 0.35,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.03,
        "phase": 1.8,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.48,
        "phase": 3.25,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.26,
      "tonguePhase": 0.9
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 87,
    "world": 5,
    "indexInWorld": 7,
    "bg": "assets/bg/bg_w5_a.webp",
    "archetype": "SerpentLong-S1-M5-7",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.054,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.615
      ],
      [
        0.5,
        2.615
      ],
      [
        0.81,
        2.577
      ],
      [
        0.87,
        2.478
      ],
      [
        0.81,
        2.379
      ],
      [
        0.5,
        2.34
      ],
      [
        0.19,
        2.302
      ],
      [
        0.13,
        2.203
      ],
      [
        0.19,
        2.104
      ],
      [
        0.5,
        2.065
      ],
      [
        0.81,
        2.027
      ],
      [
        0.87,
        1.928
      ],
      [
        0.81,
        1.829
      ],
      [
        0.5,
        1.79
      ],
      [
        0.19,
        1.752
      ],
      [
        0.13,
        1.653
      ],
      [
        0.19,
        1.554
      ],
      [
        0.5,
        1.515
      ],
      [
        0.81,
        1.477
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.279
      ],
      [
        0.5,
        1.24
      ],
      [
        0.19,
        1.202
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.004
      ],
      [
        0.5,
        0.965
      ],
      [
        0.81,
        0.927
      ],
      [
        0.87,
        0.828
      ],
      [
        0.81,
        0.728
      ],
      [
        0.5,
        0.69
      ],
      [
        0.19,
        0.651
      ],
      [
        0.13,
        0.552
      ],
      [
        0.19,
        0.454
      ],
      [
        0.5,
        0.415
      ],
      [
        0.81,
        0.377
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.179
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.57,
        "phase": 0.7,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 4.02,
        "phase": 2.15,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.47,
        "phase": 3.6,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.24,
      "tonguePhase": 1.35
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 88,
    "world": 5,
    "indexInWorld": 8,
    "bg": "assets/bg/bg_w5_b.webp",
    "archetype": "SerpentLong-S2-M5-8",
    "isBoss": false,
    "isBreather": true,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.059,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.34
      ],
      [
        0.61,
        2.28
      ],
      [
        0.39,
        2.348
      ],
      [
        0.19,
        2.291
      ],
      [
        0.13,
        2.197
      ],
      [
        0.19,
        2.109
      ],
      [
        0.39,
        2.005
      ],
      [
        0.61,
        2.073
      ],
      [
        0.81,
        2.016
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.834
      ],
      [
        0.61,
        1.73
      ],
      [
        0.39,
        1.798
      ],
      [
        0.19,
        1.741
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.559
      ],
      [
        0.39,
        1.455
      ],
      [
        0.61,
        1.523
      ],
      [
        0.81,
        1.466
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.284
      ],
      [
        0.61,
        1.18
      ],
      [
        0.39,
        1.248
      ],
      [
        0.19,
        1.191
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.009
      ],
      [
        0.39,
        0.905
      ],
      [
        0.61,
        0.973
      ],
      [
        0.81,
        0.916
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.734
      ],
      [
        0.61,
        0.63
      ],
      [
        0.39,
        0.698
      ],
      [
        0.19,
        0.641
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.459
      ],
      [
        0.39,
        0.355
      ],
      [
        0.61,
        0.423
      ],
      [
        0.81,
        0.366
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 4.06,
        "phase": 1.05,
        "swellRadius": 0.021
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.23,
      "tonguePhase": 1.8
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 89,
    "world": 5,
    "indexInWorld": 9,
    "bg": "assets/bg/bg_w5_c.webp",
    "archetype": "SerpentLong-S3-M5-9",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.054,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.615
      ],
      [
        0.49,
        2.566
      ],
      [
        0.81,
        2.538
      ],
      [
        0.87,
        2.461
      ],
      [
        0.81,
        2.384
      ],
      [
        0.51,
        2.291
      ],
      [
        0.19,
        2.263
      ],
      [
        0.13,
        2.186
      ],
      [
        0.19,
        2.109
      ],
      [
        0.49,
        2.016
      ],
      [
        0.81,
        1.988
      ],
      [
        0.87,
        1.911
      ],
      [
        0.81,
        1.834
      ],
      [
        0.51,
        1.74
      ],
      [
        0.19,
        1.713
      ],
      [
        0.13,
        1.636
      ],
      [
        0.19,
        1.559
      ],
      [
        0.49,
        1.466
      ],
      [
        0.81,
        1.438
      ],
      [
        0.87,
        1.361
      ],
      [
        0.81,
        1.284
      ],
      [
        0.51,
        1.191
      ],
      [
        0.19,
        1.163
      ],
      [
        0.13,
        1.086
      ],
      [
        0.19,
        1.009
      ],
      [
        0.49,
        0.916
      ],
      [
        0.81,
        0.888
      ],
      [
        0.87,
        0.811
      ],
      [
        0.81,
        0.734
      ],
      [
        0.51,
        0.64
      ],
      [
        0.19,
        0.613
      ],
      [
        0.13,
        0.536
      ],
      [
        0.19,
        0.459
      ],
      [
        0.49,
        0.366
      ],
      [
        0.81,
        0.338
      ],
      [
        0.87,
        0.261
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.54,
        "phase": 1.4,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 3.99,
        "phase": 2.85,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.44,
        "phase": 4.3,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.22,
      "tonguePhase": 2.25
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 90,
    "world": 5,
    "indexInWorld": 10,
    "bg": "assets/bg/bg_w5_a.webp",
    "archetype": "SerpentLong-S4-M5-10",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.054,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.615
      ],
      [
        0.65,
        2.601
      ],
      [
        0.5,
        2.538
      ],
      [
        0.19,
        2.577
      ],
      [
        0.13,
        2.478
      ],
      [
        0.19,
        2.381
      ],
      [
        0.35,
        2.326
      ],
      [
        0.5,
        2.263
      ],
      [
        0.81,
        2.302
      ],
      [
        0.87,
        2.203
      ],
      [
        0.81,
        2.106
      ],
      [
        0.65,
        2.051
      ],
      [
        0.5,
        1.988
      ],
      [
        0.19,
        2.027
      ],
      [
        0.13,
        1.928
      ],
      [
        0.19,
        1.831
      ],
      [
        0.35,
        1.776
      ],
      [
        0.5,
        1.713
      ],
      [
        0.81,
        1.752
      ],
      [
        0.87,
        1.653
      ],
      [
        0.81,
        1.556
      ],
      [
        0.65,
        1.501
      ],
      [
        0.5,
        1.438
      ],
      [
        0.19,
        1.477
      ],
      [
        0.13,
        1.378
      ],
      [
        0.19,
        1.281
      ],
      [
        0.35,
        1.226
      ],
      [
        0.5,
        1.163
      ],
      [
        0.81,
        1.202
      ],
      [
        0.87,
        1.103
      ],
      [
        0.81,
        1.006
      ],
      [
        0.65,
        0.951
      ],
      [
        0.5,
        0.888
      ],
      [
        0.19,
        0.927
      ],
      [
        0.13,
        0.828
      ],
      [
        0.19,
        0.731
      ],
      [
        0.35,
        0.676
      ],
      [
        0.5,
        0.613
      ],
      [
        0.81,
        0.651
      ],
      [
        0.87,
        0.552
      ],
      [
        0.81,
        0.456
      ],
      [
        0.65,
        0.401
      ],
      [
        0.5,
        0.338
      ],
      [
        0.19,
        0.377
      ],
      [
        0.13,
        0.278
      ],
      [
        0.19,
        0.181
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.53,
        "phase": 0,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 3.98,
        "phase": 1.45,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.43,
        "phase": 2.9,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.21,
      "tonguePhase": 2.7
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 91,
    "world": 5,
    "indexInWorld": 11,
    "bg": "assets/bg/bg_w5_b.webp",
    "archetype": "SerpentLong-S5-M5-11",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.054,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.89
      ],
      [
        0.39,
        2.863
      ],
      [
        0.57,
        2.813
      ],
      [
        0.87,
        2.747
      ],
      [
        0.81,
        2.659
      ],
      [
        0.43,
        2.588
      ],
      [
        0.25,
        2.538
      ],
      [
        0.13,
        2.472
      ],
      [
        0.19,
        2.384
      ],
      [
        0.39,
        2.313
      ],
      [
        0.57,
        2.263
      ],
      [
        0.87,
        2.197
      ],
      [
        0.81,
        2.109
      ],
      [
        0.43,
        2.038
      ],
      [
        0.25,
        1.988
      ],
      [
        0.13,
        1.922
      ],
      [
        0.19,
        1.834
      ],
      [
        0.39,
        1.762
      ],
      [
        0.57,
        1.713
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.559
      ],
      [
        0.43,
        1.488
      ],
      [
        0.25,
        1.438
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.284
      ],
      [
        0.39,
        1.212
      ],
      [
        0.57,
        1.163
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.009
      ],
      [
        0.43,
        0.937
      ],
      [
        0.25,
        0.888
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.734
      ],
      [
        0.39,
        0.662
      ],
      [
        0.57,
        0.613
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.459
      ],
      [
        0.43,
        0.388
      ],
      [
        0.25,
        0.338
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.52,
        "phase": 0.35,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 3.97,
        "phase": 1.8,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.42,
        "phase": 3.25,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.2,
      "tonguePhase": 0
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 92,
    "world": 5,
    "indexInWorld": 12,
    "bg": "assets/bg/bg_w5_c.webp",
    "archetype": "SerpentLong-S6-M5-12",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.054,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.89
      ],
      [
        0.59,
        2.89
      ],
      [
        0.49,
        2.819
      ],
      [
        0.19,
        2.829
      ],
      [
        0.13,
        2.747
      ],
      [
        0.19,
        2.656
      ],
      [
        0.41,
        2.615
      ],
      [
        0.51,
        2.544
      ],
      [
        0.81,
        2.554
      ],
      [
        0.87,
        2.472
      ],
      [
        0.81,
        2.381
      ],
      [
        0.59,
        2.34
      ],
      [
        0.49,
        2.268
      ],
      [
        0.19,
        2.279
      ],
      [
        0.13,
        2.197
      ],
      [
        0.19,
        2.106
      ],
      [
        0.41,
        2.065
      ],
      [
        0.51,
        1.994
      ],
      [
        0.81,
        2.004
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.831
      ],
      [
        0.59,
        1.79
      ],
      [
        0.49,
        1.719
      ],
      [
        0.19,
        1.73
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.556
      ],
      [
        0.41,
        1.515
      ],
      [
        0.51,
        1.444
      ],
      [
        0.81,
        1.455
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.281
      ],
      [
        0.59,
        1.24
      ],
      [
        0.49,
        1.168
      ],
      [
        0.19,
        1.179
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.006
      ],
      [
        0.41,
        0.965
      ],
      [
        0.51,
        0.893
      ],
      [
        0.81,
        0.904
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.731
      ],
      [
        0.59,
        0.69
      ],
      [
        0.49,
        0.618
      ],
      [
        0.19,
        0.629
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.456
      ],
      [
        0.41,
        0.415
      ],
      [
        0.51,
        0.344
      ],
      [
        0.81,
        0.355
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.181
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.51,
        "phase": 0.7,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 3.96,
        "phase": 2.15,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.41,
        "phase": 3.6,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.19,
      "tonguePhase": 0.45
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 93,
    "world": 5,
    "indexInWorld": 13,
    "bg": "assets/bg/bg_w5_a.webp",
    "archetype": "SerpentLong-S7-M5-13",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.054,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.89
      ],
      [
        0.5,
        2.868
      ],
      [
        0.87,
        2.758
      ],
      [
        0.81,
        2.659
      ],
      [
        0.5,
        2.593
      ],
      [
        0.13,
        2.483
      ],
      [
        0.19,
        2.384
      ],
      [
        0.5,
        2.318
      ],
      [
        0.87,
        2.208
      ],
      [
        0.81,
        2.109
      ],
      [
        0.5,
        2.043
      ],
      [
        0.13,
        1.933
      ],
      [
        0.19,
        1.834
      ],
      [
        0.5,
        1.768
      ],
      [
        0.87,
        1.658
      ],
      [
        0.81,
        1.559
      ],
      [
        0.5,
        1.493
      ],
      [
        0.13,
        1.383
      ],
      [
        0.19,
        1.284
      ],
      [
        0.5,
        1.218
      ],
      [
        0.87,
        1.108
      ],
      [
        0.81,
        1.009
      ],
      [
        0.5,
        0.943
      ],
      [
        0.13,
        0.833
      ],
      [
        0.19,
        0.734
      ],
      [
        0.5,
        0.668
      ],
      [
        0.87,
        0.558
      ],
      [
        0.81,
        0.459
      ],
      [
        0.5,
        0.393
      ],
      [
        0.13,
        0.283
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.49,
        "phase": 1.05,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 3.94,
        "phase": 2.5,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.39,
        "phase": 3.95,
        "swellRadius": 0.026
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.18,
      "tonguePhase": 0.9
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 94,
    "world": 5,
    "indexInWorld": 14,
    "bg": "assets/bg/bg_w5_b.webp",
    "archetype": "SerpentLong-S8-M5-14",
    "isBoss": false,
    "isBreather": true,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.059,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.615
      ],
      [
        0.61,
        2.56
      ],
      [
        0.5,
        2.599
      ],
      [
        0.19,
        2.554
      ],
      [
        0.13,
        2.472
      ],
      [
        0.19,
        2.379
      ],
      [
        0.39,
        2.285
      ],
      [
        0.5,
        2.324
      ],
      [
        0.81,
        2.28
      ],
      [
        0.87,
        2.197
      ],
      [
        0.81,
        2.104
      ],
      [
        0.61,
        2.01
      ],
      [
        0.5,
        2.049
      ],
      [
        0.19,
        2.005
      ],
      [
        0.13,
        1.922
      ],
      [
        0.19,
        1.829
      ],
      [
        0.39,
        1.735
      ],
      [
        0.5,
        1.774
      ],
      [
        0.81,
        1.73
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.554
      ],
      [
        0.61,
        1.46
      ],
      [
        0.5,
        1.499
      ],
      [
        0.19,
        1.455
      ],
      [
        0.13,
        1.372
      ],
      [
        0.19,
        1.279
      ],
      [
        0.39,
        1.185
      ],
      [
        0.5,
        1.224
      ],
      [
        0.81,
        1.18
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.004
      ],
      [
        0.61,
        0.91
      ],
      [
        0.5,
        0.949
      ],
      [
        0.19,
        0.905
      ],
      [
        0.13,
        0.822
      ],
      [
        0.19,
        0.728
      ],
      [
        0.39,
        0.635
      ],
      [
        0.5,
        0.673
      ],
      [
        0.81,
        0.629
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.454
      ],
      [
        0.61,
        0.36
      ],
      [
        0.5,
        0.399
      ],
      [
        0.19,
        0.355
      ],
      [
        0.13,
        0.272
      ],
      [
        0.19,
        0.179
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.98,
        "phase": 1.4,
        "swellRadius": 0.021
      }
    ],
    "arches": [],
    "mechanics": {
      "tailSwayAmp": 0,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.17,
      "tonguePhase": 1.35
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 95,
    "world": 5,
    "indexInWorld": 15,
    "bg": "assets/bg/bg_w5_c.webp",
    "archetype": "SerpentLong-S9-M5-15",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.054,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.89
      ],
      [
        0.5,
        2.857
      ],
      [
        0.81,
        2.829
      ],
      [
        0.87,
        2.747
      ],
      [
        0.81,
        2.656
      ],
      [
        0.54,
        2.582
      ],
      [
        0.27,
        2.554
      ],
      [
        0.21,
        2.472
      ],
      [
        0.27,
        2.381
      ],
      [
        0.5,
        2.307
      ],
      [
        0.81,
        2.279
      ],
      [
        0.87,
        2.197
      ],
      [
        0.81,
        2.106
      ],
      [
        0.54,
        2.032
      ],
      [
        0.27,
        2.004
      ],
      [
        0.21,
        1.922
      ],
      [
        0.27,
        1.831
      ],
      [
        0.5,
        1.757
      ],
      [
        0.81,
        1.73
      ],
      [
        0.87,
        1.647
      ],
      [
        0.81,
        1.556
      ],
      [
        0.54,
        1.482
      ],
      [
        0.27,
        1.455
      ],
      [
        0.21,
        1.372
      ],
      [
        0.27,
        1.281
      ],
      [
        0.5,
        1.207
      ],
      [
        0.81,
        1.179
      ],
      [
        0.87,
        1.097
      ],
      [
        0.81,
        1.006
      ],
      [
        0.54,
        0.932
      ],
      [
        0.27,
        0.904
      ],
      [
        0.21,
        0.822
      ],
      [
        0.27,
        0.731
      ],
      [
        0.5,
        0.657
      ],
      [
        0.81,
        0.629
      ],
      [
        0.87,
        0.547
      ],
      [
        0.81,
        0.456
      ],
      [
        0.54,
        0.382
      ],
      [
        0.27,
        0.355
      ],
      [
        0.21,
        0.272
      ],
      [
        0.27,
        0.181
      ],
      [
        0.495,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.47,
        "phase": 0,
        "swellRadius": 0.026
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 3.92,
        "phase": 1.45,
        "swellRadius": 0.026
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.37,
        "phase": 2.9,
        "swellRadius": 0.026
      }
    ],
    "arches": [
      {
        "u": 0.46,
        "period": 4.1,
        "phase": 1.1
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.16,
      "tonguePhase": 1.8
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 96,
    "world": 5,
    "indexInWorld": 16,
    "bg": "assets/bg/bg_w5_a.webp",
    "archetype": "SerpentLong-S0-M5-16",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.053,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.89
      ],
      [
        0.439,
        2.846
      ],
      [
        0.19,
        2.841
      ],
      [
        0.13,
        2.752
      ],
      [
        0.19,
        2.665
      ],
      [
        0.511,
        2.6
      ],
      [
        0.81,
        2.566
      ],
      [
        0.87,
        2.478
      ],
      [
        0.81,
        2.389
      ],
      [
        0.573,
        2.338
      ],
      [
        0.19,
        2.29
      ],
      [
        0.13,
        2.202
      ],
      [
        0.19,
        2.115
      ],
      [
        0.568,
        2.031
      ],
      [
        0.81,
        2.015
      ],
      [
        0.87,
        1.927
      ],
      [
        0.81,
        1.84
      ],
      [
        0.5,
        1.751
      ],
      [
        0.19,
        1.74
      ],
      [
        0.13,
        1.653
      ],
      [
        0.19,
        1.565
      ],
      [
        0.433,
        1.509
      ],
      [
        0.81,
        1.466
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.29
      ],
      [
        0.427,
        1.231
      ],
      [
        0.19,
        1.19
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.014
      ],
      [
        0.488,
        0.924
      ],
      [
        0.81,
        0.915
      ],
      [
        0.87,
        0.827
      ],
      [
        0.81,
        0.739
      ],
      [
        0.56,
        0.66
      ],
      [
        0.19,
        0.64
      ],
      [
        0.13,
        0.552
      ],
      [
        0.19,
        0.465
      ],
      [
        0.577,
        0.414
      ],
      [
        0.81,
        0.366
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.19
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.45,
        "phase": 0.35,
        "swellRadius": 0.025
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 3.9,
        "phase": 1.8,
        "swellRadius": 0.025
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.35,
        "phase": 3.25,
        "swellRadius": 0.025
      }
    ],
    "arches": [
      {
        "u": 0.46,
        "period": 4.1,
        "phase": 1.1
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.14,
      "tonguePhase": 2.25
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 97,
    "world": 5,
    "indexInWorld": 17,
    "bg": "assets/bg/bg_w5_b.webp",
    "archetype": "SerpentLong-S1-M5-17",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.053,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.89
      ],
      [
        0.5,
        2.89
      ],
      [
        0.81,
        2.852
      ],
      [
        0.87,
        2.752
      ],
      [
        0.81,
        2.654
      ],
      [
        0.5,
        2.615
      ],
      [
        0.19,
        2.577
      ],
      [
        0.13,
        2.478
      ],
      [
        0.19,
        2.378
      ],
      [
        0.5,
        2.34
      ],
      [
        0.81,
        2.301
      ],
      [
        0.87,
        2.202
      ],
      [
        0.81,
        2.103
      ],
      [
        0.5,
        2.065
      ],
      [
        0.19,
        2.026
      ],
      [
        0.13,
        1.927
      ],
      [
        0.19,
        1.829
      ],
      [
        0.5,
        1.79
      ],
      [
        0.81,
        1.752
      ],
      [
        0.87,
        1.653
      ],
      [
        0.81,
        1.554
      ],
      [
        0.5,
        1.515
      ],
      [
        0.19,
        1.477
      ],
      [
        0.13,
        1.378
      ],
      [
        0.19,
        1.278
      ],
      [
        0.5,
        1.24
      ],
      [
        0.81,
        1.202
      ],
      [
        0.87,
        1.103
      ],
      [
        0.81,
        1.003
      ],
      [
        0.5,
        0.965
      ],
      [
        0.19,
        0.926
      ],
      [
        0.13,
        0.827
      ],
      [
        0.19,
        0.728
      ],
      [
        0.5,
        0.69
      ],
      [
        0.81,
        0.651
      ],
      [
        0.87,
        0.552
      ],
      [
        0.81,
        0.454
      ],
      [
        0.5,
        0.415
      ],
      [
        0.19,
        0.377
      ],
      [
        0.13,
        0.278
      ],
      [
        0.19,
        0.179
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.44,
        "phase": 0.7,
        "swellRadius": 0.025
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 3.89,
        "phase": 2.15,
        "swellRadius": 0.025
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.34,
        "phase": 3.6,
        "swellRadius": 0.025
      }
    ],
    "arches": [
      {
        "u": 0.46,
        "period": 4.1,
        "phase": 1.1
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.13,
      "tonguePhase": 2.7
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  },
  {
    "id": 98,
    "world": 5,
    "indexInWorld": 18,
    "bg": "assets/bg/bg_w5_c.webp",
    "archetype": "SerpentLong-S2-M5-18",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.053,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.84,
        2.89
      ],
      [
        0.61,
        2.829
      ],
      [
        0.39,
        2.898
      ],
      [
        0.19,
        2.841
      ],
      [
        0.13,
        2.747
      ],
      [
        0.19,
        2.659
      ],
      [
        0.39,
        2.554
      ],
      [
        0.61,
        2.623
      ],
      [
        0.81,
        2.566
      ],
      [
        0.87,
        2.472
      ],
      [
        0.81,
        2.384
      ],
      [
        0.61,
        2.279
      ],
      [
        0.39,
        2.348
      ],
      [
        0.19,
        2.29
      ],
      [
        0.13,
        2.197
      ],
      [
        0.19,
        2.109
      ],
      [
        0.39,
        2.004
      ],
      [
        0.61,
        2.073
      ],
      [
        0.81,
        2.015
      ],
      [
        0.87,
        1.922
      ],
      [
        0.81,
        1.834
      ],
      [
        0.61,
        1.73
      ],
      [
        0.39,
        1.798
      ],
      [
        0.19,
        1.74
      ],
      [
        0.13,
        1.647
      ],
      [
        0.19,
        1.559
      ],
      [
        0.39,
        1.455
      ],
      [
        0.61,
        1.523
      ],
      [
        0.81,
        1.466
      ],
      [
        0.87,
        1.372
      ],
      [
        0.81,
        1.284
      ],
      [
        0.61,
        1.179
      ],
      [
        0.39,
        1.248
      ],
      [
        0.19,
        1.19
      ],
      [
        0.13,
        1.097
      ],
      [
        0.19,
        1.009
      ],
      [
        0.39,
        0.904
      ],
      [
        0.61,
        0.973
      ],
      [
        0.81,
        0.915
      ],
      [
        0.87,
        0.822
      ],
      [
        0.81,
        0.734
      ],
      [
        0.61,
        0.629
      ],
      [
        0.39,
        0.698
      ],
      [
        0.19,
        0.64
      ],
      [
        0.13,
        0.547
      ],
      [
        0.19,
        0.459
      ],
      [
        0.39,
        0.355
      ],
      [
        0.61,
        0.423
      ],
      [
        0.81,
        0.366
      ],
      [
        0.87,
        0.272
      ],
      [
        0.81,
        0.184
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.43,
        "phase": 1.05,
        "swellRadius": 0.025
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 3.88,
        "phase": 2.5,
        "swellRadius": 0.025
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.33,
        "phase": 3.95,
        "swellRadius": 0.025
      }
    ],
    "arches": [
      {
        "u": 0.46,
        "period": 4.1,
        "phase": 1.1
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.12,
      "tonguePhase": 0
    },
    "fauna": [
      {
        "type": "toucan",
        "x": 0.9,
        "y": 0.16,
        "scale": 0.135
      },
      {
        "type": "frog",
        "x": 0.09,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.42,
        "scale": 0.075
      }
    ]
  },
  {
    "id": 99,
    "world": 5,
    "indexInWorld": 19,
    "bg": "assets/bg/bg_w5_a.webp",
    "archetype": "SerpentLong-S3-M5-19",
    "isBoss": false,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.053,
    "checkpoints": [
      0.36,
      0.68
    ],
    "snakeControlPts": [
      [
        0.16,
        2.89
      ],
      [
        0.49,
        2.841
      ],
      [
        0.81,
        2.813
      ],
      [
        0.87,
        2.736
      ],
      [
        0.81,
        2.659
      ],
      [
        0.51,
        2.566
      ],
      [
        0.19,
        2.538
      ],
      [
        0.13,
        2.461
      ],
      [
        0.19,
        2.384
      ],
      [
        0.49,
        2.29
      ],
      [
        0.81,
        2.263
      ],
      [
        0.87,
        2.186
      ],
      [
        0.81,
        2.109
      ],
      [
        0.51,
        2.015
      ],
      [
        0.19,
        1.988
      ],
      [
        0.13,
        1.911
      ],
      [
        0.19,
        1.834
      ],
      [
        0.49,
        1.74
      ],
      [
        0.81,
        1.713
      ],
      [
        0.87,
        1.636
      ],
      [
        0.81,
        1.559
      ],
      [
        0.51,
        1.466
      ],
      [
        0.19,
        1.438
      ],
      [
        0.13,
        1.361
      ],
      [
        0.19,
        1.284
      ],
      [
        0.49,
        1.19
      ],
      [
        0.81,
        1.163
      ],
      [
        0.87,
        1.086
      ],
      [
        0.81,
        1.009
      ],
      [
        0.51,
        0.915
      ],
      [
        0.19,
        0.888
      ],
      [
        0.13,
        0.811
      ],
      [
        0.19,
        0.734
      ],
      [
        0.49,
        0.64
      ],
      [
        0.81,
        0.613
      ],
      [
        0.87,
        0.536
      ],
      [
        0.81,
        0.459
      ],
      [
        0.51,
        0.366
      ],
      [
        0.19,
        0.338
      ],
      [
        0.13,
        0.261
      ],
      [
        0.19,
        0.184
      ],
      [
        0.455,
        0.17
      ],
      [
        0.72,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.2,
        "width": 0.055,
        "period": 3.41,
        "phase": 1.4,
        "swellRadius": 0.025
      },
      {
        "u": 0.52,
        "width": 0.055,
        "period": 3.86,
        "phase": 2.85,
        "swellRadius": 0.025
      },
      {
        "u": 0.82,
        "width": 0.055,
        "period": 4.31,
        "phase": 4.3,
        "swellRadius": 0.025
      }
    ],
    "arches": [
      {
        "u": 0.46,
        "period": 4.1,
        "phase": 1.1
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0.011,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.11,
      "tonguePhase": 0.45
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.9,
        "y": 0.15,
        "scale": 0.14
      },
      {
        "type": "toucan",
        "x": 0.08,
        "y": 0.76,
        "scale": 0.13
      },
      {
        "type": "butterfly",
        "x": 0.13,
        "y": 0.28,
        "scale": 0.078
      }
    ]
  },
  {
    "id": 100,
    "world": 5,
    "indexInWorld": 20,
    "bg": "assets/bg/bg_w5_b.webp",
    "archetype": "SerpentLong-S4-M5-20",
    "isBoss": true,
    "isBreather": false,
    "snakeRadius": 0.025,
    "braceletInnerRadius": 0.053,
    "checkpoints": [
      0.28,
      0.56,
      0.8
    ],
    "snakeControlPts": [
      [
        0.84,
        2.89
      ],
      [
        0.65,
        2.876
      ],
      [
        0.5,
        2.813
      ],
      [
        0.19,
        2.852
      ],
      [
        0.13,
        2.752
      ],
      [
        0.19,
        2.656
      ],
      [
        0.35,
        2.601
      ],
      [
        0.5,
        2.538
      ],
      [
        0.81,
        2.577
      ],
      [
        0.87,
        2.478
      ],
      [
        0.81,
        2.381
      ],
      [
        0.65,
        2.326
      ],
      [
        0.5,
        2.263
      ],
      [
        0.19,
        2.301
      ],
      [
        0.13,
        2.202
      ],
      [
        0.19,
        2.106
      ],
      [
        0.35,
        2.051
      ],
      [
        0.5,
        1.988
      ],
      [
        0.81,
        2.026
      ],
      [
        0.87,
        1.927
      ],
      [
        0.81,
        1.831
      ],
      [
        0.65,
        1.776
      ],
      [
        0.5,
        1.713
      ],
      [
        0.19,
        1.752
      ],
      [
        0.13,
        1.653
      ],
      [
        0.19,
        1.556
      ],
      [
        0.35,
        1.501
      ],
      [
        0.5,
        1.438
      ],
      [
        0.81,
        1.477
      ],
      [
        0.87,
        1.378
      ],
      [
        0.81,
        1.281
      ],
      [
        0.65,
        1.226
      ],
      [
        0.5,
        1.163
      ],
      [
        0.19,
        1.202
      ],
      [
        0.13,
        1.103
      ],
      [
        0.19,
        1.006
      ],
      [
        0.35,
        0.951
      ],
      [
        0.5,
        0.888
      ],
      [
        0.81,
        0.926
      ],
      [
        0.87,
        0.827
      ],
      [
        0.81,
        0.731
      ],
      [
        0.65,
        0.676
      ],
      [
        0.5,
        0.613
      ],
      [
        0.19,
        0.651
      ],
      [
        0.13,
        0.552
      ],
      [
        0.19,
        0.456
      ],
      [
        0.35,
        0.401
      ],
      [
        0.5,
        0.338
      ],
      [
        0.81,
        0.377
      ],
      [
        0.87,
        0.278
      ],
      [
        0.81,
        0.181
      ],
      [
        0.545,
        0.17
      ],
      [
        0.28,
        0.14
      ]
    ],
    "breathZones": [
      {
        "u": 0.16,
        "width": 0.055,
        "period": 3.4,
        "phase": 0,
        "swellRadius": 0.025
      },
      {
        "u": 0.42,
        "width": 0.055,
        "period": 3.85,
        "phase": 1.45,
        "swellRadius": 0.025
      },
      {
        "u": 0.68,
        "width": 0.055,
        "period": 4.3,
        "phase": 2.9,
        "swellRadius": 0.025
      },
      {
        "u": 0.88,
        "width": 0.055,
        "period": 4.75,
        "phase": 4.35,
        "swellRadius": 0.025
      }
    ],
    "arches": [
      {
        "u": 0.46,
        "period": 4.1,
        "phase": 1.1
      }
    ],
    "mechanics": {
      "tailSwayAmp": 0.017,
      "tailSwaySpeed": 2.05,
      "bodyWaveAmp": 0.015,
      "bodyWaveSpeed": 1.18,
      "bodyWaveFreq": 4,
      "windGustAmp": 0.017,
      "windGustSpeed": 0.74,
      "tonguePeriod": 4.1,
      "tonguePhase": 0.9
    },
    "fauna": [
      {
        "type": "monkey",
        "x": 0.08,
        "y": 0.14,
        "scale": 0.14
      },
      {
        "type": "frog",
        "x": 0.9,
        "y": 0.8,
        "scale": 0.12
      },
      {
        "type": "butterfly",
        "x": 0.14,
        "y": 0.34,
        "scale": 0.075
      },
      {
        "type": "butterfly",
        "x": 0.86,
        "y": 0.54,
        "scale": 0.07
      }
    ]
  }
];

export function getLevelById(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}

export function getDailyChallengeLevel(dateKey) {
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  const pick = LEVELS[hash % LEVELS.length] || LEVELS[0];
  return { ...pick, id: 1000 + (hash % 899), isDaily: true, dailyDateKey: dateKey };
}
