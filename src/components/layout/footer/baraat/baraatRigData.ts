// Auto-generated clean pixel rig manifest for 13 zero-cut Rajasthani miniature Baraat actors
export interface RigBox { file: string; x: number; y: number; w: number; h: number; }
export interface TwoJointRig { upper: RigBox; lower: RigBox; kneeY: number; hipX: number; kneeX: number; }
export interface SingleArmRig { part: RigBox; px: number; py: number; }
export interface TwoJointArmRig { upper: RigBox; lower: RigBox; sx: number; sy: number; ex: number; ey: number; }
export const BARAAT_RIG = {
  "kalash": {
    "upper": {
      "file": "kalash-upper.webp",
      "x": 26,
      "y": 158,
      "w": 217,
      "h": 505
    },
    "footL": {
      "file": "kalash-foot-l.webp",
      "x": 105,
      "y": 635,
      "w": 53,
      "h": 59
    },
    "footR": {
      "file": "kalash-foot-r.webp",
      "x": 153,
      "y": 635,
      "w": 58,
      "h": 57
    }
  },
  "shehnai": {
    "upper": {
      "file": "shehnai-upper.webp",
      "x": 76,
      "y": 152,
      "w": 356,
      "h": 454
    },
    "legL": {
      "upper": {
        "file": "shehnai-leg-l-u.webp",
        "x": 193,
        "y": 582,
        "w": 83,
        "h": 58
      },
      "lower": {
        "file": "shehnai-leg-l-l.webp",
        "x": 169,
        "y": 601,
        "w": 107,
        "h": 72
      },
      "kneeY": 620,
      "hipX": 238.7,
      "kneeX": 244.3
    },
    "legR": {
      "upper": {
        "file": "shehnai-leg-r-u.webp",
        "x": 250,
        "y": 582,
        "w": 121,
        "h": 58
      },
      "lower": {
        "file": "shehnai-leg-r-l.webp",
        "x": 250,
        "y": 601,
        "w": 112,
        "h": 81
      },
      "kneeY": 620,
      "hipX": 308.6,
      "kneeX": 317.7
    }
  },
  "dhol": {
    "upper": {
      "file": "dhol-upper.webp",
      "x": 553,
      "y": 139,
      "w": 268,
      "h": 428
    },
    "legL": {
      "upper": {
        "file": "dhol-leg-l-u.webp",
        "x": 593,
        "y": 542,
        "w": 56,
        "h": 76
      },
      "lower": {
        "file": "dhol-leg-l-l.webp",
        "x": 535,
        "y": 579,
        "w": 106,
        "h": 89
      },
      "kneeY": 598,
      "hipX": 620.8,
      "kneeX": 617.8
    },
    "legR": {
      "upper": {
        "file": "dhol-leg-r-u.webp",
        "x": 650,
        "y": 542,
        "w": 112,
        "h": 76
      },
      "lower": {
        "file": "dhol-leg-r-l.webp",
        "x": 660,
        "y": 579,
        "w": 107,
        "h": 86
      },
      "kneeY": 598,
      "hipX": 700.0,
      "kneeX": 730.5
    },
    "armR": {
      "part": {
        "file": "dhol-arm-r.webp",
        "x": 567,
        "y": 196,
        "w": 52,
        "h": 160
      },
      "px": 602,
      "py": 342
    },
    "armL": {
      "part": {
        "file": "dhol-arm-l.webp",
        "x": 772,
        "y": 364,
        "w": 13,
        "h": 61
      },
      "px": 796,
      "py": 372
    }
  },
  "escort": {
    "upper": {
      "file": "escort-upper.webp",
      "x": 981,
      "y": 145,
      "w": 274,
      "h": 412
    },
    "legL": {
      "upper": {
        "file": "escort-leg-l-u.webp",
        "x": 1018,
        "y": 534,
        "w": 93,
        "h": 78
      },
      "lower": {
        "file": "escort-leg-l-l.webp",
        "x": 1007,
        "y": 573,
        "w": 95,
        "h": 91
      },
      "kneeY": 592,
      "hipX": 1064.4,
      "kneeX": 1056.3
    },
    "legR": {
      "upper": {
        "file": "escort-leg-r-u.webp",
        "x": 1108,
        "y": 534,
        "w": 92,
        "h": 78
      },
      "lower": {
        "file": "escort-leg-r-l.webp",
        "x": 1114,
        "y": 573,
        "w": 95,
        "h": 107
      },
      "kneeY": 592,
      "hipX": 1149.1,
      "kneeX": 1162.8
    },
    "armR": {
      "upper": {
        "file": "escort-arm-r-u.webp",
        "x": 1012,
        "y": 195,
        "w": 85,
        "h": 70
      },
      "lower": {
        "file": "escort-arm-r-l.webp",
        "x": 973,
        "y": 117,
        "w": 71,
        "h": 116
      },
      "sx": 1080,
      "sy": 240,
      "ex": 1030,
      "ey": 212
    }
  },
  "horseGroom": {
    "upper": {
      "file": "horse-groom.webp",
      "x": 656,
      "y": 72,
      "w": 482,
      "h": 438
    },
    "legFL": {
      "upper": {
        "file": "horse-leg-fl-u.webp",
        "x": 737,
        "y": 440,
        "w": 62,
        "h": 127
      },
      "lower": {
        "file": "horse-leg-fl-l.webp",
        "x": 724,
        "y": 524,
        "w": 59,
        "h": 108
      },
      "kneeY": 545,
      "hipX": 771.7,
      "kneeX": 765.3
    },
    "legFR": {
      "upper": {
        "file": "horse-leg-fr-u.webp",
        "x": 791,
        "y": 455,
        "w": 88,
        "h": 115
      },
      "lower": {
        "file": "horse-leg-fr-l.webp",
        "x": 811,
        "y": 527,
        "w": 41,
        "h": 107
      },
      "kneeY": 548,
      "hipX": 831.8,
      "kneeX": 831.9
    },
    "legHR": {
      "upper": {
        "file": "horse-leg-hr-u.webp",
        "x": 936,
        "y": 446,
        "w": 83,
        "h": 80
      },
      "lower": {
        "file": "horse-leg-hr-l.webp",
        "x": 928,
        "y": 468,
        "w": 91,
        "h": 118
      },
      "kneeY": 498,
      "hipX": 974.3,
      "kneeX": 992.0
    },
    "legHL": {
      "upper": {
        "file": "horse-leg-hl-u.webp",
        "x": 1012,
        "y": 428,
        "w": 86,
        "h": 79
      },
      "lower": {
        "file": "horse-leg-hl-l.webp",
        "x": 1012,
        "y": 447,
        "w": 88,
        "h": 172
      },
      "kneeY": 476,
      "hipX": 1039.2,
      "kneeX": 1078.0
    }
  },
  "chhatri": {
    "upper": {
      "file": "chhatri-upper.webp",
      "x": 1053,
      "y": 79,
      "w": 263,
      "h": 487
    },
    "legL": {
      "upper": {
        "file": "chhatri-leg-l-u.webp",
        "x": 1157,
        "y": 542,
        "w": 54,
        "h": 60
      },
      "lower": {
        "file": "chhatri-leg-l-l.webp",
        "x": 1139,
        "y": 563,
        "w": 60,
        "h": 58
      },
      "kneeY": 582,
      "hipX": 1187.3,
      "kneeX": 1183.8
    },
    "legR": {
      "upper": {
        "file": "chhatri-leg-r-u.webp",
        "x": 1205,
        "y": 542,
        "w": 84,
        "h": 63
      },
      "lower": {
        "file": "chhatri-leg-r-l.webp",
        "x": 1225,
        "y": 566,
        "w": 57,
        "h": 69
      },
      "kneeY": 585,
      "hipX": 1243.4,
      "kneeX": 1260.9
    }
  },
  "doli": {
    "upper": {
      "file": "doli-upper.webp",
      "x": 68,
      "y": 58,
      "w": 1206,
      "h": 559
    },
    "legs": [
      {
        "upper": {
          "file": "doli-b1-fl-u.webp",
          "x": 106,
          "y": 592,
          "w": 80,
          "h": 66
        },
        "lower": {
          "file": "doli-b1-fl-l.webp",
          "x": 94,
          "y": 619,
          "w": 74,
          "h": 71
        },
        "kneeY": 638,
        "hipX": 150.2,
        "kneeX": 149.6
      },
      {
        "upper": {
          "file": "doli-b1-bl-u.webp",
          "x": 202,
          "y": 592,
          "w": 77,
          "h": 66
        },
        "lower": {
          "file": "doli-b1-bl-l.webp",
          "x": 215,
          "y": 619,
          "w": 57,
          "h": 75
        },
        "kneeY": 638,
        "hipX": 234.5,
        "kneeX": 243.7
      },
      {
        "upper": {
          "file": "doli-b2-fl-u.webp",
          "x": 289,
          "y": 592,
          "w": 82,
          "h": 66
        },
        "lower": {
          "file": "doli-b2-fl-l.webp",
          "x": 279,
          "y": 619,
          "w": 75,
          "h": 73
        },
        "kneeY": 638,
        "hipX": 333.6,
        "kneeX": 334.8
      },
      {
        "upper": {
          "file": "doli-b2-bl-u.webp",
          "x": 388,
          "y": 592,
          "w": 75,
          "h": 66
        },
        "lower": {
          "file": "doli-b2-bl-l.webp",
          "x": 401,
          "y": 619,
          "w": 57,
          "h": 76
        },
        "kneeY": 638,
        "hipX": 420.2,
        "kneeX": 428.4
      },
      {
        "upper": {
          "file": "doli-b3-fl-u.webp",
          "x": 912,
          "y": 592,
          "w": 71,
          "h": 66
        },
        "lower": {
          "file": "doli-b3-fl-l.webp",
          "x": 899,
          "y": 619,
          "w": 75,
          "h": 71
        },
        "kneeY": 638,
        "hipX": 951.3,
        "kneeX": 955.1
      },
      {
        "upper": {
          "file": "doli-b3-bl-u.webp",
          "x": 1000,
          "y": 592,
          "w": 81,
          "h": 66
        },
        "lower": {
          "file": "doli-b3-bl-l.webp",
          "x": 1021,
          "y": 619,
          "w": 57,
          "h": 75
        },
        "kneeY": 638,
        "hipX": 1035.8,
        "kneeX": 1049.7
      },
      {
        "upper": {
          "file": "doli-b4-fl-u.webp",
          "x": 1094,
          "y": 592,
          "w": 75,
          "h": 66
        },
        "lower": {
          "file": "doli-b4-fl-l.webp",
          "x": 1084,
          "y": 619,
          "w": 73,
          "h": 73
        },
        "kneeY": 638,
        "hipX": 1135.0,
        "kneeX": 1138.7
      },
      {
        "upper": {
          "file": "doli-b4-bl-u.webp",
          "x": 1186,
          "y": 592,
          "w": 81,
          "h": 66
        },
        "lower": {
          "file": "doli-b4-bl-l.webp",
          "x": 1205,
          "y": 619,
          "w": 57,
          "h": 76
        },
        "kneeY": 638,
        "hipX": 1221.0,
        "kneeX": 1233.0
      }
    ]
  },
  "dancerPink": {
    "upper": {
      "file": "dancer-pink-upper.webp",
      "x": 90,
      "y": 103,
      "w": 316,
      "h": 493
    },
    "legL": {
      "upper": {
        "file": "dancer-pink-leg-l-u.webp",
        "x": 130,
        "y": 570,
        "w": 111,
        "h": 74
      },
      "lower": {
        "file": "dancer-pink-leg-l-l.webp",
        "x": 138,
        "y": 605,
        "w": 85,
        "h": 95
      },
      "kneeY": 624,
      "hipX": 189.3,
      "kneeX": 192.8
    },
    "legR": {
      "upper": {
        "file": "dancer-pink-leg-r-u.webp",
        "x": 242,
        "y": 570,
        "w": 109,
        "h": 74
      },
      "lower": {
        "file": "dancer-pink-leg-r-l.webp",
        "x": 284,
        "y": 605,
        "w": 67,
        "h": 93
      },
      "kneeY": 624,
      "hipX": 284.1,
      "kneeX": 310.4
    },
    "armL": {
      "upper": {
        "file": "dancer-pink-arm-l-u.webp",
        "x": 115,
        "y": 169,
        "w": 89,
        "h": 98
      },
      "lower": {
        "file": "dancer-pink-arm-l-l.webp",
        "x": 110,
        "y": 67,
        "w": 48,
        "h": 147
      },
      "sx": 188,
      "sy": 240,
      "ex": 130,
      "ey": 195
    },
    "armR": {
      "upper": {
        "file": "dancer-pink-arm-r-u.webp",
        "x": 284,
        "y": 188,
        "w": 99,
        "h": 87
      },
      "lower": {
        "file": "dancer-pink-arm-r-l.webp",
        "x": 348,
        "y": 108,
        "w": 58,
        "h": 153
      },
      "sx": 294,
      "sy": 248,
      "ex": 366,
      "ey": 236
    }
  },
  "dancerTeal": {
    "upper": {
      "file": "dancer-teal-upper.webp",
      "x": 556,
      "y": 93,
      "w": 281,
      "h": 512
    },
    "legL": {
      "upper": {
        "file": "dancer-teal-leg-l-u.webp",
        "x": 587,
        "y": 580,
        "w": 59,
        "h": 66
      },
      "lower": {
        "file": "dancer-teal-leg-l-l.webp",
        "x": 538,
        "y": 607,
        "w": 101,
        "h": 88
      },
      "kneeY": 626,
      "hipX": 618.9,
      "kneeX": 616.2
    },
    "legR": {
      "upper": {
        "file": "dancer-teal-leg-r-u.webp",
        "x": 710,
        "y": 580,
        "w": 89,
        "h": 66
      },
      "lower": {
        "file": "dancer-teal-leg-r-l.webp",
        "x": 741,
        "y": 607,
        "w": 74,
        "h": 94
      },
      "kneeY": 626,
      "hipX": 744.0,
      "kneeX": 773.4
    },
    "armR": {
      "part": {
        "file": "dancer-teal-arm-r.webp",
        "x": 536,
        "y": 229,
        "w": 65,
        "h": 80
      },
      "px": 602,
      "py": 294
    },
    "armL": {
      "part": {
        "file": "dancer-teal-arm-l.webp",
        "x": 552,
        "y": 235,
        "w": 97,
        "h": 110
      },
      "px": 636,
      "py": 326
    }
  },
  "dancerBlue": {
    "upper": {
      "file": "dancer-blue-upper.webp",
      "x": 983,
      "y": 117,
      "w": 299,
      "h": 488
    },
    "legL": {
      "upper": {
        "file": "dancer-blue-leg-l-u.webp",
        "x": 1017,
        "y": 580,
        "w": 74,
        "h": 66
      },
      "lower": {
        "file": "dancer-blue-leg-l-l.webp",
        "x": 987,
        "y": 607,
        "w": 94,
        "h": 93
      },
      "kneeY": 626,
      "hipX": 1057.6,
      "kneeX": 1059.2
    },
    "legR": {
      "upper": {
        "file": "dancer-blue-leg-r-u.webp",
        "x": 1155,
        "y": 580,
        "w": 80,
        "h": 66
      },
      "lower": {
        "file": "dancer-blue-leg-r-l.webp",
        "x": 1180,
        "y": 607,
        "w": 71,
        "h": 94
      },
      "kneeY": 626,
      "hipX": 1188.2,
      "kneeX": 1209.6
    },
    "armR": {
      "upper": {
        "file": "dancer-blue-arm-r-u.webp",
        "x": 1001,
        "y": 72,
        "w": 148,
        "h": 209
      },
      "lower": {
        "file": "dancer-blue-arm-r-l.webp",
        "x": 898,
        "y": 56,
        "w": 228,
        "h": 199
      },
      "sx": 1066,
      "sy": 270,
      "ex": 1016,
      "ey": 238
    },
    "armL": {
      "part": {
        "file": "dancer-blue-arm-l.webp",
        "x": 971,
        "y": 254,
        "w": 134,
        "h": 91
      },
      "px": 1092,
      "py": 334
    }
  },
  "dancerSaffron": {
    "upper": {
      "file": "dancer-saffron-upper.webp",
      "x": 139,
      "y": 212,
      "w": 244,
      "h": 343
    },
    "footL": {
      "file": "dancer-saffron-foot-l.webp",
      "x": 164,
      "y": 534,
      "w": 81,
      "h": 50
    },
    "footR": {
      "file": "dancer-saffron-foot-r.webp",
      "x": 270,
      "y": 534,
      "w": 71,
      "h": 50
    },
    "armR": {
      "part": {
        "file": "dancer-saffron-arm-r.webp",
        "x": 314,
        "y": 324,
        "w": 59,
        "h": 66
      },
      "px": 322,
      "py": 334
    },
    "armL": {
      "part": {
        "file": "dancer-saffron-arm-l.webp",
        "x": 171,
        "y": 251,
        "w": 22,
        "h": 64
      },
      "px": 178,
      "py": 308
    }
  },
  "manjira": {
    "upper": {
      "file": "manjira-upper.webp",
      "x": 607,
      "y": 181,
      "w": 157,
      "h": 334
    },
    "legL": {
      "upper": {
        "file": "manjira-leg-l-u.webp",
        "x": 616,
        "y": 492,
        "w": 60,
        "h": 60
      },
      "lower": {
        "file": "manjira-leg-l-l.webp",
        "x": 586,
        "y": 513,
        "w": 73,
        "h": 69
      },
      "kneeY": 532,
      "hipX": 648.9,
      "kneeX": 640.3
    },
    "legR": {
      "upper": {
        "file": "manjira-leg-r-u.webp",
        "x": 675,
        "y": 492,
        "w": 77,
        "h": 60
      },
      "lower": {
        "file": "manjira-leg-r-l.webp",
        "x": 713,
        "y": 513,
        "w": 51,
        "h": 73
      },
      "kneeY": 532,
      "hipX": 705.4,
      "kneeX": 733.2
    },
    "armR": {
      "part": {
        "file": "manjira-arm-r.webp",
        "x": 579,
        "y": 268,
        "w": 43,
        "h": 47
      },
      "px": 634,
      "py": 294
    },
    "armL": {
      "part": {
        "file": "manjira-arm-l.webp",
        "x": 590,
        "y": 272,
        "w": 113,
        "h": 75
      },
      "px": 694,
      "py": 332
    }
  },
  "dancerEmeraldF": {
    "upper": {
      "file": "dancer-em-upper.webp",
      "x": 999,
      "y": 211,
      "w": 207,
      "h": 344
    },
    "footL": {
      "file": "dancer-em-foot-l.webp",
      "x": 1005,
      "y": 534,
      "w": 72,
      "h": 50
    },
    "footR": {
      "file": "dancer-em-foot-r.webp",
      "x": 1108,
      "y": 534,
      "w": 75,
      "h": 50
    },
    "armR": {
      "part": {
        "file": "dancer-em-arm-r.webp",
        "x": 995,
        "y": 276,
        "w": 51,
        "h": 65
      },
      "px": 1044,
      "py": 332
    },
    "armL": {
      "part": {
        "file": "dancer-em-arm-l.webp",
        "x": 1020,
        "y": 274,
        "w": 75,
        "h": 81
      },
      "px": 1086,
      "py": 338
    }
  }
} as const;
