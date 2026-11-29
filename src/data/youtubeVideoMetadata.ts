/**
 * Ground-truth YouTube video durations and official chapter timestamps
 * extracted directly from live YouTube embed & watch chapter metadata.
 *
 * Covers all 467 unique verified YouTube videos across Cognify courses
 * (404 with official YouTube chapters; 63 duration-verified single-part videos).
 */

export interface VerifiedYouTubeChapter {
  seconds: number;
  time: string;
  label: string;
}

export interface VerifiedYouTubeVideoMeta {
  durationSeconds: number;
  duration: string;
  chapters?: VerifiedYouTubeChapter[];
}

export const YOUTUBE_VIDEO_METADATA: Record<string, VerifiedYouTubeVideoMeta> = {
  "-7_kyY88Y9Y": {
    "durationSeconds": 379,
    "duration": "6:19",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Trace tables"
      },
      {
        "seconds": 4,
        "time": "0:04",
        "label": "Intro"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "Trace tables"
      },
      {
        "seconds": 362,
        "time": "6:02",
        "label": "Outro"
      }
    ]
  },
  "-FBk8cNvJds": {
    "durationSeconds": 443,
    "duration": "7:23",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 20,
        "time": "0:20",
        "label": "Proton Number"
      },
      {
        "seconds": 49,
        "time": "0:49",
        "label": "Nuclear Symbols"
      },
      {
        "seconds": 144,
        "time": "2:24",
        "label": "What are Isotopes?"
      },
      {
        "seconds": 212,
        "time": "3:32",
        "label": "Chemical Behaviour of Isotopes"
      },
      {
        "seconds": 222,
        "time": "3:42",
        "label": "Relative Atomic Mass (Ar)"
      },
      {
        "seconds": 238,
        "time": "3:58",
        "label": "Isotopic Abundance"
      },
      {
        "seconds": 288,
        "time": "4:48",
        "label": "Calculating Ar"
      }
    ]
  },
  "-FBq5lE1Kz0": {
    "durationSeconds": 675,
    "duration": "11:15",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Understanding natural hazards"
      },
      {
        "seconds": 78,
        "time": "1:18",
        "label": "Hazards and human systems"
      },
      {
        "seconds": 169,
        "time": "2:49",
        "label": "Evaluating hazard dimensions"
      },
      {
        "seconds": 250,
        "time": "4:10",
        "label": "Vulnerability and management"
      },
      {
        "seconds": 340,
        "time": "5:40",
        "label": "Indigenous knowledge and safety"
      },
      {
        "seconds": 416,
        "time": "6:56",
        "label": "Building community resilience"
      },
      {
        "seconds": 506,
        "time": "8:26",
        "label": "Geographic perspective wrap-up"
      },
      {
        "seconds": 624,
        "time": "10:24",
        "label": "Land acknowledgement and credits"
      }
    ]
  },
  "-I0K8Kenl2k": {
    "durationSeconds": 338,
    "duration": "5:38",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Conformity"
      },
      {
        "seconds": 22,
        "time": "0:22",
        "label": "What is Conformity and Why Do People Conform?"
      },
      {
        "seconds": 42,
        "time": "0:42",
        "label": "Normative and Informational Social Influence"
      },
      {
        "seconds": 84,
        "time": "1:24",
        "label": "The Three Types of Conformity (Kelman 1958)"
      },
      {
        "seconds": 196,
        "time": "3:16",
        "label": "Asch's Line Study on Conformity (1951)"
      },
      {
        "seconds": 255,
        "time": "4:15",
        "label": "Sherif's Study on Conformity (1935)"
      }
    ]
  },
  "-a739VjqdSI": {
    "durationSeconds": 601,
    "duration": "10:01",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 75,
        "time": "1:15",
        "label": "Utilitarianism"
      },
      {
        "seconds": 224,
        "time": "3:44",
        "label": "The Principle of Utility"
      },
      {
        "seconds": 325,
        "time": "5:25",
        "label": "The Thought Bubble"
      },
      {
        "seconds": 425,
        "time": "7:05",
        "label": "Rule Utilitarianism"
      }
    ]
  },
  "-cR7NVcQDNI": {
    "durationSeconds": 1980,
    "duration": "33:00",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 61,
        "time": "1:01",
        "label": "What the spec says"
      },
      {
        "seconds": 139,
        "time": "2:19",
        "label": "lons and Isotopes"
      },
      {
        "seconds": 265,
        "time": "4:25",
        "label": "History of the atom"
      },
      {
        "seconds": 437,
        "time": "7:17",
        "label": "Time of Flight Mass Spectrometer"
      },
      {
        "seconds": 574,
        "time": "9:34",
        "label": "Know your definitions"
      },
      {
        "seconds": 620,
        "time": "10:20",
        "label": "Mass Spectra - Isotopes"
      },
      {
        "seconds": 837,
        "time": "13:57",
        "label": "Mass Spectra - Molecules"
      },
      {
        "seconds": 1057,
        "time": "17:37",
        "label": "Electron Configuration - Atoms"
      },
      {
        "seconds": 1243,
        "time": "20:43",
        "label": "Electron Configuration - Transition metals"
      },
      {
        "seconds": 1496,
        "time": "24:56",
        "label": "Successive lonisation"
      },
      {
        "seconds": 1632,
        "time": "27:12",
        "label": "1st lonisation Trends - Groups"
      },
      {
        "seconds": 1733,
        "time": "28:53",
        "label": "1st lonisation Trends - Periods"
      }
    ]
  },
  "-iKwoZu0MzM": {
    "durationSeconds": 238,
    "duration": "3:58"
  },
  "-qxeVFJh4e4": {
    "durationSeconds": 335,
    "duration": "5:35",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 19,
        "time": "0:19",
        "label": "What is Crude Oil?"
      },
      {
        "seconds": 117,
        "time": "1:57",
        "label": "What is Fractional Distillation?"
      },
      {
        "seconds": 145,
        "time": "2:25",
        "label": "The Process of Fractional Distillation"
      },
      {
        "seconds": 245,
        "time": "4:05",
        "label": "Properties and Uses of Fractions"
      }
    ]
  },
  "-rkIqtV07HE": {
    "durationSeconds": 886,
    "duration": "14:46",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 46,
        "time": "0:46",
        "label": "Yalta and Potsdam"
      },
      {
        "seconds": 105,
        "time": "1:45",
        "label": "The United Nations"
      },
      {
        "seconds": 196,
        "time": "3:16",
        "label": "After the War"
      },
      {
        "seconds": 287,
        "time": "4:47",
        "label": "The Marshall Plan"
      },
      {
        "seconds": 433,
        "time": "7:13",
        "label": "Operation Vittles"
      },
      {
        "seconds": 508,
        "time": "8:28",
        "label": "Purges"
      },
      {
        "seconds": 635,
        "time": "10:35",
        "label": "Everyday Life"
      },
      {
        "seconds": 689,
        "time": "11:29",
        "label": "Propaganda"
      },
      {
        "seconds": 795,
        "time": "13:15",
        "label": "George Orwells 1984"
      }
    ]
  },
  "0O3NdG0uWM4": {
    "durationSeconds": 397,
    "duration": "6:37",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Lenses and Refraction"
      },
      {
        "seconds": 30,
        "time": "0:30",
        "label": "Convex (Converging) Lenses Explained"
      },
      {
        "seconds": 61,
        "time": "1:01",
        "label": "Concave (Diverging) Lenses Explained"
      },
      {
        "seconds": 142,
        "time": "2:22",
        "label": "Lens Axis, Focal Length and Lens Power"
      },
      {
        "seconds": 184,
        "time": "3:04",
        "label": "Real Images vs Virtual Images"
      },
      {
        "seconds": 329,
        "time": "5:29",
        "label": "How to Describe Images"
      }
    ]
  },
  "0QQkrnv9Cxo": {
    "durationSeconds": 152,
    "duration": "2:32"
  },
  "0RNwR1Sewh8": {
    "durationSeconds": 229,
    "duration": "3:49",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 48,
        "time": "0:48",
        "label": "Politics"
      },
      {
        "seconds": 85,
        "time": "1:25",
        "label": "Foreign Policy"
      },
      {
        "seconds": 106,
        "time": "1:46",
        "label": "The Project"
      },
      {
        "seconds": 181,
        "time": "3:01",
        "label": "Conclusion"
      }
    ]
  },
  "0amXaMnTlhI": {
    "durationSeconds": 299,
    "duration": "4:59",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Trees and binary trees"
      },
      {
        "seconds": 10,
        "time": "0:10",
        "label": "Intro"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "What is a tree?"
      },
      {
        "seconds": 52,
        "time": "0:52",
        "label": "What are the applications of a tree?"
      },
      {
        "seconds": 84,
        "time": "1:24",
        "label": "What is a binary tree?"
      },
      {
        "seconds": 106,
        "time": "1:46",
        "label": "How is a binary tree implemented?"
      },
      {
        "seconds": 156,
        "time": "2:36",
        "label": "What are the applications of a binary tree?"
      },
      {
        "seconds": 195,
        "time": "3:15",
        "label": "What operations can be performed on a tree?"
      },
      {
        "seconds": 210,
        "time": "3:30",
        "label": "Key question"
      },
      {
        "seconds": 218,
        "time": "3:38",
        "label": "Essential algorithms for A Level Computer Science text book"
      },
      {
        "seconds": 283,
        "time": "4:43",
        "label": "Outro"
      }
    ]
  },
  "0cxMrCykadY": {
    "durationSeconds": 530,
    "duration": "8:50",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The loss of Taiwan"
      },
      {
        "seconds": 50,
        "time": "0:50",
        "label": "Japan's imperial expansion"
      },
      {
        "seconds": 122,
        "time": "2:02",
        "label": "Allied promises in Cairo"
      },
      {
        "seconds": 205,
        "time": "3:25",
        "label": "Occupation and annexation"
      },
      {
        "seconds": 330,
        "time": "5:30",
        "label": "Shifting regional tensions"
      },
      {
        "seconds": 440,
        "time": "7:20",
        "label": "An independent status"
      }
    ]
  },
  "0lp1i2QpP-A": {
    "durationSeconds": 461,
    "duration": "7:41",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to the study"
      },
      {
        "seconds": 52,
        "time": "0:52",
        "label": "Sleep stages and definitions"
      },
      {
        "seconds": 105,
        "time": "1:45",
        "label": "Research methodology"
      },
      {
        "seconds": 181,
        "time": "3:01",
        "label": "Experimental procedure"
      },
      {
        "seconds": 252,
        "time": "4:12",
        "label": "Findings and results"
      },
      {
        "seconds": 348,
        "time": "5:48",
        "label": "Strengths and weaknesses"
      },
      {
        "seconds": 400,
        "time": "6:40",
        "label": "Ethical considerations"
      },
      {
        "seconds": 423,
        "time": "7:03",
        "label": "Conclusion and summary"
      }
    ]
  },
  "11ZI9aqurfA": {
    "durationSeconds": 642,
    "duration": "10:42",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 31,
        "time": "0:31",
        "label": "LEWIS THOMAS"
      },
      {
        "seconds": 119,
        "time": "1:59",
        "label": "TEMPERATURE STRUCTURE"
      },
      {
        "seconds": 235,
        "time": "3:55",
        "label": "SOLAR RADIATION"
      },
      {
        "seconds": 260,
        "time": "4:20",
        "label": "ATMOSPHERIC ENERGY BUDGET"
      },
      {
        "seconds": 338,
        "time": "5:38",
        "label": "DIFFUSE RADIATION"
      },
      {
        "seconds": 388,
        "time": "6:28",
        "label": "DIRECT RADIATION"
      },
      {
        "seconds": 423,
        "time": "7:03",
        "label": "CONVECTION"
      },
      {
        "seconds": 444,
        "time": "7:24",
        "label": "CONDUCTION"
      },
      {
        "seconds": 503,
        "time": "8:23",
        "label": "GREENHOUSE GASES"
      }
    ]
  },
  "12M4Pn7bChw": {
    "durationSeconds": 468,
    "duration": "7:48",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to poverty"
      },
      {
        "seconds": 37,
        "time": "0:37",
        "label": "Types of poverty"
      },
      {
        "seconds": 76,
        "time": "1:16",
        "label": "Causes of poverty"
      },
      {
        "seconds": 307,
        "time": "5:07",
        "label": "Policies to alleviate poverty"
      }
    ]
  },
  "19Yc4i5QSfA": {
    "durationSeconds": 1852,
    "duration": "30:52",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Velocity-time graph analysis"
      },
      {
        "seconds": 659,
        "time": "10:59",
        "label": "Constant acceleration formula"
      },
      {
        "seconds": 916,
        "time": "15:16",
        "label": "Vertical motion under gravity"
      },
      {
        "seconds": 1415,
        "time": "23:35",
        "label": "Two-particle collision problem"
      }
    ]
  },
  "1BeUz0qT-Hg": {
    "durationSeconds": 758,
    "duration": "12:38",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "The government budget"
      },
      {
        "seconds": 42,
        "time": "0:42",
        "label": "Reasons for government spending"
      },
      {
        "seconds": 154,
        "time": "2:34",
        "label": "Taxation"
      },
      {
        "seconds": 200,
        "time": "3:20",
        "label": "Progressive tax"
      },
      {
        "seconds": 224,
        "time": "3:44",
        "label": "Proportional tax"
      },
      {
        "seconds": 244,
        "time": "4:04",
        "label": "Regressive tax"
      },
      {
        "seconds": 263,
        "time": "4:23",
        "label": "Types of direct tax"
      },
      {
        "seconds": 352,
        "time": "5:52",
        "label": "Types of indirect tax"
      },
      {
        "seconds": 399,
        "time": "6:39",
        "label": "Impact on consumers"
      },
      {
        "seconds": 428,
        "time": "7:08",
        "label": "Impact on workers"
      },
      {
        "seconds": 446,
        "time": "7:26",
        "label": "Impact on firms"
      },
      {
        "seconds": 466,
        "time": "7:46",
        "label": "Impact on governments"
      },
      {
        "seconds": 482,
        "time": "8:02",
        "label": "Impact on the economy"
      },
      {
        "seconds": 525,
        "time": "8:45",
        "label": "Changes in taxes"
      },
      {
        "seconds": 558,
        "time": "9:18",
        "label": "Changes in government spending"
      },
      {
        "seconds": 619,
        "time": "10:19",
        "label": "Effect on macroeconomic aims"
      }
    ]
  },
  "1DFAy8MXkMA": {
    "durationSeconds": 400,
    "duration": "6:40",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Waves"
      },
      {
        "seconds": 63,
        "time": "1:03",
        "label": "Labelling a Wave (Displacement-Distance Graph)"
      },
      {
        "seconds": 122,
        "time": "2:02",
        "label": "Labelling a Wave (Displacement-Time Graph)"
      },
      {
        "seconds": 148,
        "time": "2:28",
        "label": "Calculating Frequency from Time Period"
      },
      {
        "seconds": 222,
        "time": "3:42",
        "label": "The Wave Speed Equation"
      },
      {
        "seconds": 245,
        "time": "4:05",
        "label": "Wave Speed Calculation Example"
      },
      {
        "seconds": 282,
        "time": "4:42",
        "label": "Transverse vs Longitudinal Waves"
      }
    ]
  },
  "1ZUg6ZC3ltA": {
    "durationSeconds": 431,
    "duration": "7:11",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 20,
        "time": "0:20",
        "label": "What are Alkenes?"
      },
      {
        "seconds": 51,
        "time": "0:51",
        "label": "Forming Polymers from Alkenes"
      },
      {
        "seconds": 68,
        "time": "1:08",
        "label": "Representing Polymerisation (Full Structure)"
      },
      {
        "seconds": 95,
        "time": "1:35",
        "label": "Representing Polymerisation (Repeating Units)"
      },
      {
        "seconds": 126,
        "time": "2:06",
        "label": "How to Draw Monomers & Repeating Units"
      },
      {
        "seconds": 177,
        "time": "2:57",
        "label": "Example: Polymerisation of Butene"
      },
      {
        "seconds": 344,
        "time": "5:44",
        "label": "How to Name Addition Polymers"
      },
      {
        "seconds": 390,
        "time": "6:30",
        "label": "Reaction Conditions"
      }
    ]
  },
  "1gMU7zfDqfg": {
    "durationSeconds": 781,
    "duration": "13:01",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 26,
        "time": "0:26",
        "label": "TOPOGRAPHY"
      },
      {
        "seconds": 255,
        "time": "4:15",
        "label": "FAULTS"
      },
      {
        "seconds": 356,
        "time": "5:56",
        "label": "CRADLE OF HUMANITY"
      },
      {
        "seconds": 589,
        "time": "9:49",
        "label": "EROSION"
      },
      {
        "seconds": 706,
        "time": "11:46",
        "label": "ENDOGENIC EXOGENIC"
      }
    ]
  },
  "1ibWOa-S4bI": {
    "durationSeconds": 386,
    "duration": "6:26",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to carbohydrates"
      },
      {
        "seconds": 30,
        "time": "0:30",
        "label": "What are carbohydrates?"
      },
      {
        "seconds": 71,
        "time": "1:11",
        "label": "The functions of carbohydrates in living organisms"
      },
      {
        "seconds": 162,
        "time": "2:42",
        "label": "What monosaccharides are"
      },
      {
        "seconds": 195,
        "time": "3:15",
        "label": "Alpha and Beta glucose structure"
      },
      {
        "seconds": 238,
        "time": "3:58",
        "label": "Key properties of glucose"
      },
      {
        "seconds": 271,
        "time": "4:31",
        "label": "What disaccharides are"
      },
      {
        "seconds": 316,
        "time": "5:16",
        "label": "Maltose, sucrose and lactose examples"
      },
      {
        "seconds": 335,
        "time": "5:35",
        "label": "Hydrolysis reaction to break down disaccharides"
      }
    ]
  },
  "1ui5YnYkYpc": {
    "durationSeconds": 298,
    "duration": "4:58",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Isotopes & Radioactive Decay"
      },
      {
        "seconds": 68,
        "time": "1:08",
        "label": "What is Alpha Radiation?"
      },
      {
        "seconds": 129,
        "time": "2:09",
        "label": "What is Beta Radiation?"
      },
      {
        "seconds": 175,
        "time": "2:55",
        "label": "What is Gamma Radiation?"
      },
      {
        "seconds": 219,
        "time": "3:39",
        "label": "What is Neutron Radiation?"
      },
      {
        "seconds": 240,
        "time": "4:00",
        "label": "Summary of Radiation Penetrating Power"
      }
    ]
  },
  "256i_V3UURc": {
    "durationSeconds": 1381,
    "duration": "23:01"
  },
  "27piY-kXNMM": {
    "durationSeconds": 1311,
    "duration": "21:51",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to the topic"
      },
      {
        "seconds": 159,
        "time": "2:39",
        "label": "Course overview and sponsor"
      },
      {
        "seconds": 240,
        "time": "4:00",
        "label": "Second text reading"
      },
      {
        "seconds": 364,
        "time": "6:04",
        "label": "Grammar and film analysis"
      },
      {
        "seconds": 708,
        "time": "11:48",
        "label": "Thematic discussion"
      },
      {
        "seconds": 850,
        "time": "14:10",
        "label": "Final translation and review"
      }
    ]
  },
  "29Rd-Lly-fw": {
    "durationSeconds": 319,
    "duration": "5:19",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 27,
        "time": "0:27",
        "label": "Mixtures, Solutions, Solutes, and Solvents"
      },
      {
        "seconds": 113,
        "time": "1:53",
        "label": "Filtration"
      },
      {
        "seconds": 172,
        "time": "2:52",
        "label": "Evaporation"
      },
      {
        "seconds": 230,
        "time": "3:50",
        "label": "Crystallisation"
      }
    ]
  },
  "2Niumv8HDfQ": {
    "durationSeconds": 880,
    "duration": "14:40",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 56,
        "time": "0:56",
        "label": "Changes in trade restrictions"
      },
      {
        "seconds": 90,
        "time": "1:30",
        "label": "Changes in transports costs"
      },
      {
        "seconds": 126,
        "time": "2:06",
        "label": "Changes in communication costs"
      },
      {
        "seconds": 163,
        "time": "2:43",
        "label": "Movement of multinational companies"
      },
      {
        "seconds": 194,
        "time": "3:14",
        "label": "Effect on international trade"
      },
      {
        "seconds": 221,
        "time": "3:41",
        "label": "Effect on competition"
      },
      {
        "seconds": 261,
        "time": "4:21",
        "label": "Effect on the environment"
      },
      {
        "seconds": 292,
        "time": "4:52",
        "label": "Effect on migration"
      },
      {
        "seconds": 329,
        "time": "5:29",
        "label": "Effect on income distribution"
      },
      {
        "seconds": 354,
        "time": "5:54",
        "label": "Effect on economic development"
      },
      {
        "seconds": 383,
        "time": "6:23",
        "label": "Multinational companies"
      },
      {
        "seconds": 538,
        "time": "8:58",
        "label": "Tariffs"
      },
      {
        "seconds": 560,
        "time": "9:20",
        "label": "Import quotas"
      },
      {
        "seconds": 577,
        "time": "9:37",
        "label": "Subsidy"
      },
      {
        "seconds": 599,
        "time": "9:59",
        "label": "Embargo"
      },
      {
        "seconds": 628,
        "time": "10:28",
        "label": "Protect infant industries"
      },
      {
        "seconds": 648,
        "time": "10:48",
        "label": "Protect declining industries"
      },
      {
        "seconds": 667,
        "time": "11:07",
        "label": "Protect strategic industries"
      },
      {
        "seconds": 706,
        "time": "11:46",
        "label": "Avoid dumping"
      },
      {
        "seconds": 731,
        "time": "12:11",
        "label": "Reduce deficit on current account"
      },
      {
        "seconds": 757,
        "time": "12:37",
        "label": "Raise tax revenue"
      },
      {
        "seconds": 783,
        "time": "13:03",
        "label": "Restrict the import of demerit goods"
      },
      {
        "seconds": 802,
        "time": "13:22",
        "label": "Promote environmental sustainability"
      }
    ]
  },
  "2RMQd0wpRI0": {
    "durationSeconds": 481,
    "duration": "8:01",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Representing characters and character sets"
      },
      {
        "seconds": 8,
        "time": "0:08",
        "label": "Intro"
      },
      {
        "seconds": 13,
        "time": "0:13",
        "label": "Storing characters in binary"
      },
      {
        "seconds": 209,
        "time": "3:29",
        "label": "The ASCII character set"
      },
      {
        "seconds": 303,
        "time": "5:03",
        "label": "The UNICODE character set"
      },
      {
        "seconds": 367,
        "time": "6:07",
        "label": "ASCII vs UNICODE"
      },
      {
        "seconds": 443,
        "time": "7:23",
        "label": "Recap"
      },
      {
        "seconds": 464,
        "time": "7:44",
        "label": "Outro"
      }
    ]
  },
  "2UcH2lsd49I": {
    "durationSeconds": 394,
    "duration": "6:34",
    "chapters": [
      {
        "seconds": 24,
        "time": "0:24",
        "label": "What oxidative phosphorylation is"
      },
      {
        "seconds": 138,
        "time": "2:18",
        "label": "Main steps of oxidative phosphorylation"
      },
      {
        "seconds": 282,
        "time": "4:42",
        "label": "ATP yield in respiration"
      }
    ]
  },
  "2e6dQ33HtIs": {
    "durationSeconds": 942,
    "duration": "15:42",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "Enterprise and Entrepreneurship"
      },
      {
        "seconds": 82,
        "time": "1:22",
        "label": "Business Plan"
      },
      {
        "seconds": 123,
        "time": "2:03",
        "label": "Government Support"
      },
      {
        "seconds": 229,
        "time": "3:49",
        "label": "Measuring Business Size"
      },
      {
        "seconds": 279,
        "time": "4:39",
        "label": "Limitations of Business Size"
      },
      {
        "seconds": 330,
        "time": "5:30",
        "label": "Reasons For Growth"
      },
      {
        "seconds": 430,
        "time": "7:10",
        "label": "Internal Growth"
      },
      {
        "seconds": 452,
        "time": "7:32",
        "label": "External Growth"
      },
      {
        "seconds": 568,
        "time": "9:28",
        "label": "Barriers to Growth"
      },
      {
        "seconds": 598,
        "time": "9:58",
        "label": "Why Business Stay Small"
      },
      {
        "seconds": 651,
        "time": "10:51",
        "label": "Why Businesses Fail"
      },
      {
        "seconds": 738,
        "time": "12:18",
        "label": "Risk of New Businesses"
      },
      {
        "seconds": 765,
        "time": "12:45",
        "label": "Solved Exam Questions"
      }
    ]
  },
  "2fPwfvbBRT0": {
    "durationSeconds": 307,
    "duration": "5:07",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Food Tests"
      },
      {
        "seconds": 36,
        "time": "0:36",
        "label": "Preparing a Food Sample"
      },
      {
        "seconds": 72,
        "time": "1:12",
        "label": "Benedict's Test (Sugars)"
      },
      {
        "seconds": 137,
        "time": "2:17",
        "label": "Iodine Test (Starch)"
      },
      {
        "seconds": 176,
        "time": "2:56",
        "label": "Biuret Test (Proteins)"
      },
      {
        "seconds": 214,
        "time": "3:34",
        "label": "Sudan III Test (Lipids)"
      },
      {
        "seconds": 247,
        "time": "4:07",
        "label": "Emulsion Test (Lipids - Edexcel)"
      }
    ]
  },
  "2snXgyaY1mI": {
    "durationSeconds": 440,
    "duration": "7:20"
  },
  "2v1BnjusSrI": {
    "durationSeconds": 767,
    "duration": "12:47"
  },
  "31nyaBdC-q8": {
    "durationSeconds": 411,
    "duration": "6:51",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 26,
        "time": "0:26",
        "label": "What is the Circulatory System?"
      },
      {
        "seconds": 83,
        "time": "1:23",
        "label": "Double Circulatory System"
      },
      {
        "seconds": 133,
        "time": "2:13",
        "label": "Structure of the Heart (Chambers & Valves)"
      },
      {
        "seconds": 207,
        "time": "3:27",
        "label": "Naming the Heart Chambers & Valves"
      },
      {
        "seconds": 244,
        "time": "4:04",
        "label": "Blood Vessels of the Heart & Blood Flow Path"
      },
      {
        "seconds": 348,
        "time": "5:48",
        "label": "Coronary Arteries"
      }
    ]
  },
  "3SKgnqGMx9Q": {
    "durationSeconds": 706,
    "duration": "11:46"
  },
  "3fvkiDeYgCw": {
    "durationSeconds": 231,
    "duration": "3:51"
  },
  "3kE_Q-JdlO4": {
    "durationSeconds": 384,
    "duration": "6:24",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro to Factorising Quadratics"
      },
      {
        "seconds": 32,
        "time": "0:32",
        "label": "Example 1"
      },
      {
        "seconds": 83,
        "time": "1:23",
        "label": "Step 1: Finding Factor Pairs of the Constant Term"
      },
      {
        "seconds": 143,
        "time": "2:23",
        "label": "Step 2: Finding the Pair that Sums to the x Coefficient"
      },
      {
        "seconds": 194,
        "time": "3:14",
        "label": "Step 3: Writing the Final Brackets for Example 1"
      },
      {
        "seconds": 212,
        "time": "3:32",
        "label": "Checking the Answer by Expanding"
      },
      {
        "seconds": 271,
        "time": "4:31",
        "label": "Example 2"
      }
    ]
  },
  "47RAgSzcpMg": {
    "durationSeconds": 519,
    "duration": "8:39",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "Inflation"
      },
      {
        "seconds": 81,
        "time": "1:21",
        "label": "Deflation"
      },
      {
        "seconds": 114,
        "time": "1:54",
        "label": "Measuring inflation"
      },
      {
        "seconds": 160,
        "time": "2:40",
        "label": "Demand pull inflation"
      },
      {
        "seconds": 200,
        "time": "3:20",
        "label": "Cost push inflation"
      },
      {
        "seconds": 244,
        "time": "4:04",
        "label": "Consumers"
      },
      {
        "seconds": 274,
        "time": "4:34",
        "label": "Workers"
      },
      {
        "seconds": 321,
        "time": "5:21",
        "label": "Producers / Firms"
      },
      {
        "seconds": 352,
        "time": "5:52",
        "label": "Savers"
      },
      {
        "seconds": 373,
        "time": "6:13",
        "label": "Lenders"
      },
      {
        "seconds": 392,
        "time": "6:32",
        "label": "Borrowers"
      },
      {
        "seconds": 414,
        "time": "6:54",
        "label": "Economy"
      },
      {
        "seconds": 434,
        "time": "7:14",
        "label": "Fiscal policy"
      },
      {
        "seconds": 473,
        "time": "7:53",
        "label": "Monetary policy"
      },
      {
        "seconds": 496,
        "time": "8:16",
        "label": "Supply-side policy"
      }
    ]
  },
  "49s1EHBzmFQ": {
    "durationSeconds": 573,
    "duration": "9:33",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The difficulty of dating"
      },
      {
        "seconds": 33,
        "time": "0:33",
        "label": "Early Bolshevik hostility"
      },
      {
        "seconds": 106,
        "time": "1:46",
        "label": "Interwar diplomatic tensions"
      },
      {
        "seconds": 160,
        "time": "2:40",
        "label": "Shifting global alignments"
      },
      {
        "seconds": 232,
        "time": "3:52",
        "label": "The uneasy wartime alliance"
      },
      {
        "seconds": 304,
        "time": "5:04",
        "label": "Post-war mistrust escalates"
      },
      {
        "seconds": 363,
        "time": "6:03",
        "label": "1947: The turning point"
      },
      {
        "seconds": 454,
        "time": "7:34",
        "label": "Evaluating the start date"
      }
    ]
  },
  "4PtOgToaKP8": {
    "durationSeconds": 348,
    "duration": "5:48",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 26,
        "time": "0:26",
        "label": "Variation & Phenotype"
      },
      {
        "seconds": 47,
        "time": "0:47",
        "label": "Influence of Genes on Phenotype"
      },
      {
        "seconds": 77,
        "time": "1:17",
        "label": "Influence of Environment on Phenotype"
      },
      {
        "seconds": 125,
        "time": "2:05",
        "label": "Source of Genetic Variation: Mutations"
      },
      {
        "seconds": 173,
        "time": "2:53",
        "label": "Natural Selection & Survival of the Fittest"
      },
      {
        "seconds": 221,
        "time": "3:41",
        "label": "Evolution & Speciation"
      },
      {
        "seconds": 262,
        "time": "4:22",
        "label": "Evidence for Evolution"
      },
      {
        "seconds": 288,
        "time": "4:48",
        "label": "Summary of Evolution"
      }
    ]
  },
  "4ZfqXkptPus": {
    "durationSeconds": 245,
    "duration": "4:05",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "How and why computers use binary to represent all forms of data"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "Intro"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "Living in an analogue world"
      },
      {
        "seconds": 67,
        "time": "1:07",
        "label": "What is binary?"
      },
      {
        "seconds": 84,
        "time": "1:24",
        "label": "Random-access memory (RAM)"
      },
      {
        "seconds": 105,
        "time": "1:45",
        "label": "Hard disk"
      },
      {
        "seconds": 115,
        "time": "1:55",
        "label": "Optical disk"
      },
      {
        "seconds": 127,
        "time": "2:07",
        "label": "Solid-state memory"
      },
      {
        "seconds": 137,
        "time": "2:17",
        "label": "Logic gates"
      },
      {
        "seconds": 196,
        "time": "3:16",
        "label": "Summary"
      },
      {
        "seconds": 228,
        "time": "3:48",
        "label": "Outro"
      }
    ]
  },
  "4wSZkM50CBw": {
    "durationSeconds": 757,
    "duration": "12:37",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 53,
        "time": "0:53",
        "label": "Buffer definition"
      },
      {
        "seconds": 165,
        "time": "2:45",
        "label": "Acidic Buffer"
      }
    ]
  },
  "4zdkun4xzOs": {
    "durationSeconds": 727,
    "duration": "12:07",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Macbeth"
      },
      {
        "seconds": 27,
        "time": "0:27",
        "label": "Macbeth's tragic journey"
      },
      {
        "seconds": 126,
        "time": "2:06",
        "label": "The role of the witches"
      },
      {
        "seconds": 230,
        "time": "3:50",
        "label": "Guilt and moral decline"
      },
      {
        "seconds": 291,
        "time": "4:51",
        "label": "Lady Macbeth's descent"
      },
      {
        "seconds": 355,
        "time": "5:55",
        "label": "Gender roles in the play"
      },
      {
        "seconds": 556,
        "time": "9:16",
        "label": "The nihilistic ending"
      }
    ]
  },
  "5G7VKXarees": {
    "durationSeconds": 1383,
    "duration": "23:03",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Arithmetic sequences"
      },
      {
        "seconds": 142,
        "time": "2:22",
        "label": "Arithmetic series problems"
      },
      {
        "seconds": 279,
        "time": "4:39",
        "label": "Modeling with arithmetic"
      },
      {
        "seconds": 480,
        "time": "8:00",
        "label": "Geometric sequences"
      },
      {
        "seconds": 688,
        "time": "11:28",
        "label": "Geometric series problems"
      },
      {
        "seconds": 862,
        "time": "14:22",
        "label": "Recursive sequences"
      },
      {
        "seconds": 1086,
        "time": "18:06",
        "label": "Periodic sequence sums"
      },
      {
        "seconds": 1350,
        "time": "22:30",
        "label": "Chapter summary"
      }
    ]
  },
  "5MXgAIASVlE": {
    "durationSeconds": 348,
    "duration": "5:48",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "What is a marketing strategy?"
      },
      {
        "seconds": 37,
        "time": "0:37",
        "label": "Combination of 4 P’s"
      },
      {
        "seconds": 58,
        "time": "0:58",
        "label": "MacBook Pro’s marketing strategy"
      },
      {
        "seconds": 124,
        "time": "2:04",
        "label": "Legal controls on marketing"
      },
      {
        "seconds": 181,
        "time": "3:01",
        "label": "Growth potential of new markets"
      },
      {
        "seconds": 199,
        "time": "3:19",
        "label": "Problems of entering foreign markets"
      },
      {
        "seconds": 259,
        "time": "4:19",
        "label": "Joint venture"
      },
      {
        "seconds": 301,
        "time": "5:01",
        "label": "Franchise / License"
      }
    ]
  },
  "5Z55k7CqZ0c": {
    "durationSeconds": 676,
    "duration": "11:16",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 103,
        "time": "1:43",
        "label": "DIFFUSE"
      },
      {
        "seconds": 193,
        "time": "3:13",
        "label": "INDENTURED LABOR"
      },
      {
        "seconds": 251,
        "time": "4:11",
        "label": "SEASONAL/CYCLICAL MIGRATION"
      },
      {
        "seconds": 323,
        "time": "5:23",
        "label": "CHAIN MIGRATION"
      },
      {
        "seconds": 358,
        "time": "5:58",
        "label": "REFUGEES"
      },
      {
        "seconds": 409,
        "time": "6:49",
        "label": "RETURN MIGRATION"
      },
      {
        "seconds": 428,
        "time": "7:08",
        "label": "RELUCTANT MIGRATION"
      },
      {
        "seconds": 481,
        "time": "8:01",
        "label": "DIASPORA"
      },
      {
        "seconds": 526,
        "time": "8:46",
        "label": "REMITTANCES"
      },
      {
        "seconds": 548,
        "time": "9:08",
        "label": "INTERNAL MIGRATION"
      }
    ]
  },
  "5rC6f_P_A48": {
    "durationSeconds": 388,
    "duration": "6:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 19,
        "time": "0:19",
        "label": "Reversible Reactions"
      },
      {
        "seconds": 70,
        "time": "1:10",
        "label": "Dynamic Equilibrium"
      },
      {
        "seconds": 142,
        "time": "2:22",
        "label": "Position of Equilibrium"
      },
      {
        "seconds": 222,
        "time": "3:42",
        "label": "Closed Systems"
      },
      {
        "seconds": 243,
        "time": "4:03",
        "label": "Endothermic & Exothermic Reactions"
      }
    ]
  },
  "5xTh44G6RYs": {
    "durationSeconds": 704,
    "duration": "11:44",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 58,
        "time": "0:58",
        "label": "Jane Austen"
      },
      {
        "seconds": 154,
        "time": "2:34",
        "label": "The Plot"
      },
      {
        "seconds": 249,
        "time": "4:09",
        "label": "Life in Letters"
      }
    ]
  },
  "6-ocHsmjiDQ": {
    "durationSeconds": 866,
    "duration": "14:26",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Particle Zoo - Hadrons, Baryons, Leptons, Quarks"
      },
      {
        "seconds": 86,
        "time": "1:26",
        "label": "Particle Forces - Strong, Weak Nuclear"
      },
      {
        "seconds": 143,
        "time": "2:23",
        "label": "Conservation Rules"
      },
      {
        "seconds": 220,
        "time": "3:40",
        "label": "Specific Charge"
      },
      {
        "seconds": 273,
        "time": "4:33",
        "label": "Nuclear Decay Equations"
      },
      {
        "seconds": 409,
        "time": "6:49",
        "label": "Annihilation & Pair Production"
      },
      {
        "seconds": 483,
        "time": "8:03",
        "label": "Energy Levels"
      },
      {
        "seconds": 660,
        "time": "11:00",
        "label": "Photoelectric Effect"
      },
      {
        "seconds": 781,
        "time": "13:01",
        "label": "Electron Diffraction"
      }
    ]
  },
  "60NkImwWrvc": {
    "durationSeconds": 227,
    "duration": "3:47"
  },
  "68G1ikYRNxg": {
    "durationSeconds": 630,
    "duration": "10:30",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The importance of precipitation"
      },
      {
        "seconds": 66,
        "time": "1:06",
        "label": "Global precipitation patterns"
      },
      {
        "seconds": 126,
        "time": "2:06",
        "label": "The great plains and dry zones"
      },
      {
        "seconds": 241,
        "time": "4:01",
        "label": "Human impact on dry regions"
      },
      {
        "seconds": 294,
        "time": "4:54",
        "label": "Water rights and management"
      },
      {
        "seconds": 486,
        "time": "8:06",
        "label": "Geopolitical water challenges"
      }
    ]
  },
  "68hMhae269k": {
    "durationSeconds": 502,
    "duration": "8:22",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro to Solving Simultaneous Equations"
      },
      {
        "seconds": 13,
        "time": "0:13",
        "label": "What are Simultaneous Equations?"
      },
      {
        "seconds": 51,
        "time": "0:51",
        "label": "The Elimination Method - Basic Idea"
      },
      {
        "seconds": 70,
        "time": "1:10",
        "label": "Example 1 (Simple)"
      },
      {
        "seconds": 235,
        "time": "3:55",
        "label": "Example 2 (More Complex)"
      },
      {
        "seconds": 245,
        "time": "4:05",
        "label": "The Steps for Elimination"
      },
      {
        "seconds": 263,
        "time": "4:23",
        "label": "Step 1: Label and Rearrange Equations"
      },
      {
        "seconds": 306,
        "time": "5:06",
        "label": "Step 2: Make Coefficients the Same (Multiplying an Equation)"
      },
      {
        "seconds": 339,
        "time": "5:39",
        "label": "Step 3: Eliminate a Variable (Subtracting Equations)"
      },
      {
        "seconds": 381,
        "time": "6:21",
        "label": "Step 4: Solve for the Remaining Variable (y)"
      },
      {
        "seconds": 391,
        "time": "6:31",
        "label": "Step 5: Substitute to Find the Other Variable (x)"
      },
      {
        "seconds": 425,
        "time": "7:05",
        "label": "Step 6: Check the Solution for Example 2"
      }
    ]
  },
  "69VF7mT4nRU": {
    "durationSeconds": 617,
    "duration": "10:17"
  },
  "6U0E7WL8UiE": {
    "durationSeconds": 662,
    "duration": "11:02",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to NMR"
      },
      {
        "seconds": 39,
        "time": "0:39",
        "label": "Identifying the first molecule"
      },
      {
        "seconds": 404,
        "time": "6:44",
        "label": "Identifying the isomer"
      }
    ]
  },
  "6XcDx-eABf4": {
    "durationSeconds": 422,
    "duration": "7:02"
  },
  "6gABWJFxKRc": {
    "durationSeconds": 435,
    "duration": "7:15",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to PCR"
      },
      {
        "seconds": 61,
        "time": "1:01",
        "label": "Cloning techniques"
      },
      {
        "seconds": 107,
        "time": "1:47",
        "label": "PCR equipment"
      },
      {
        "seconds": 232,
        "time": "3:52",
        "label": "PCR process"
      },
      {
        "seconds": 342,
        "time": "5:42",
        "label": "Advantages and applications"
      },
      {
        "seconds": 409,
        "time": "6:49",
        "label": "Conclusion"
      }
    ]
  },
  "6rts_PWIVTU": {
    "durationSeconds": 620,
    "duration": "10:20",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 116,
        "time": "1:56",
        "label": "High Income Countries"
      },
      {
        "seconds": 157,
        "time": "2:37",
        "label": "Upper Middle Income Countries"
      },
      {
        "seconds": 200,
        "time": "3:20",
        "label": "Lower Middle Income Countries"
      },
      {
        "seconds": 234,
        "time": "3:54",
        "label": "Low Income Countries"
      },
      {
        "seconds": 290,
        "time": "4:50",
        "label": "Children"
      },
      {
        "seconds": 310,
        "time": "5:10",
        "label": "Women"
      },
      {
        "seconds": 372,
        "time": "6:12",
        "label": "Causes"
      },
      {
        "seconds": 452,
        "time": "7:32",
        "label": "Colonialism"
      },
      {
        "seconds": 495,
        "time": "8:15",
        "label": "NeoColonialism"
      },
      {
        "seconds": 521,
        "time": "8:41",
        "label": "The Good News"
      },
      {
        "seconds": 538,
        "time": "8:58",
        "label": "Summary"
      }
    ]
  },
  "6sLrh-SDv_Y": {
    "durationSeconds": 327,
    "duration": "5:27",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction: Factors Affecting Photosynthesis"
      },
      {
        "seconds": 35,
        "time": "0:35",
        "label": "Role of Chlorophyll"
      },
      {
        "seconds": 78,
        "time": "1:18",
        "label": "Limiting Factors and Graphs"
      },
      {
        "seconds": 95,
        "time": "1:35",
        "label": "Graph: Effect of Light Intensity"
      },
      {
        "seconds": 121,
        "time": "2:01",
        "label": "Graph: Effect of Carbon Dioxide"
      },
      {
        "seconds": 140,
        "time": "2:20",
        "label": "Graph: Effect of Temperature"
      },
      {
        "seconds": 166,
        "time": "2:46",
        "label": "Graphs: Interacting Limiting Factors"
      },
      {
        "seconds": 283,
        "time": "4:43",
        "label": "Economic Factors for Farmers"
      }
    ]
  },
  "7IkYm7ZgiAw": {
    "durationSeconds": 357,
    "duration": "5:57",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 18,
        "time": "0:18",
        "label": "Recap of Ionic Bonding"
      },
      {
        "seconds": 53,
        "time": "0:53",
        "label": "How Covalent Bonds Form"
      },
      {
        "seconds": 82,
        "time": "1:22",
        "label": "Dot and Cross Diagrams"
      },
      {
        "seconds": 105,
        "time": "1:45",
        "label": "Displayed Formula"
      },
      {
        "seconds": 145,
        "time": "2:25",
        "label": "3D Models"
      },
      {
        "seconds": 157,
        "time": "2:37",
        "label": "Example: Covalent Bonding in Ammonia"
      },
      {
        "seconds": 246,
        "time": "4:06",
        "label": "Types of Covalent Substances"
      }
    ]
  },
  "7RtBUEZbKmI": {
    "durationSeconds": 260,
    "duration": "4:20",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro & Role in National Grid"
      },
      {
        "seconds": 67,
        "time": "1:07",
        "label": "Transformer Structure"
      },
      {
        "seconds": 84,
        "time": "1:24",
        "label": "How Transformers Work (Step-by-Step)"
      },
      {
        "seconds": 201,
        "time": "3:21",
        "label": "Changing the Voltage (Step-up vs Step-down)"
      }
    ]
  },
  "7a6txXDniYE": {
    "durationSeconds": 429,
    "duration": "7:09",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "Average revenue"
      },
      {
        "seconds": 50,
        "time": "0:50",
        "label": "Marginal revenue"
      },
      {
        "seconds": 78,
        "time": "1:18",
        "label": "Average cost"
      },
      {
        "seconds": 104,
        "time": "1:44",
        "label": "Marginal cost"
      },
      {
        "seconds": 245,
        "time": "4:05",
        "label": "Profit maximisation"
      },
      {
        "seconds": 340,
        "time": "5:40",
        "label": "Productive efficiency"
      },
      {
        "seconds": 394,
        "time": "6:34",
        "label": "Sales maximisation"
      }
    ]
  },
  "7e9v_fsZB6A": {
    "durationSeconds": 574,
    "duration": "9:34"
  },
  "7kkUGZXZgZs": {
    "durationSeconds": 346,
    "duration": "5:46",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "The importance of quality"
      },
      {
        "seconds": 66,
        "time": "1:06",
        "label": "Quality control"
      },
      {
        "seconds": 120,
        "time": "2:00",
        "label": "Quality assurance"
      },
      {
        "seconds": 159,
        "time": "2:39",
        "label": "Total quality management (TQM)"
      },
      {
        "seconds": 204,
        "time": "3:24",
        "label": "Solved exam questions"
      }
    ]
  },
  "7xeLeDulY60": {
    "durationSeconds": 826,
    "duration": "13:46",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 10,
        "time": "0:10",
        "label": "Introducing The Sine Rule"
      },
      {
        "seconds": 70,
        "time": "1:10",
        "label": "Example 1 - Finding a missing side"
      },
      {
        "seconds": 217,
        "time": "3:37",
        "label": "Example 2 - Finding a missing side"
      },
      {
        "seconds": 347,
        "time": "5:47",
        "label": "Example 3 - Finding a missing angle"
      },
      {
        "seconds": 487,
        "time": "8:07",
        "label": "Example 4 - Finding a missing angle"
      },
      {
        "seconds": 563,
        "time": "9:23",
        "label": "Example 5 - The Ambiguous Case"
      }
    ]
  },
  "8F8t2hzJWJo": {
    "durationSeconds": 2271,
    "duration": "37:51"
  },
  "8GIwQ_QQ9uA": {
    "durationSeconds": 1141,
    "duration": "19:01",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 54,
        "time": "0:54",
        "label": "Young's double slit experiment"
      },
      {
        "seconds": 260,
        "time": "4:20",
        "label": "Interference, path & phase difference"
      },
      {
        "seconds": 631,
        "time": "10:31",
        "label": "Interference patterns: double & single slits"
      },
      {
        "seconds": 735,
        "time": "12:15",
        "label": "Diffraction grating"
      }
    ]
  },
  "8Ink9kZz3Ws": {
    "durationSeconds": 871,
    "duration": "14:31",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 48,
        "time": "0:48",
        "label": "1, 2, 3"
      },
      {
        "seconds": 95,
        "time": "1:35",
        "label": "4, 5"
      },
      {
        "seconds": 163,
        "time": "2:43",
        "label": "6,7,8"
      },
      {
        "seconds": 265,
        "time": "4:25",
        "label": "9, 10"
      },
      {
        "seconds": 354,
        "time": "5:54",
        "label": "11, 12, 13"
      },
      {
        "seconds": 437,
        "time": "7:17",
        "label": "14, 15"
      },
      {
        "seconds": 529,
        "time": "8:49",
        "label": "16, 17"
      },
      {
        "seconds": 579,
        "time": "9:39",
        "label": "19"
      },
      {
        "seconds": 625,
        "time": "10:25",
        "label": "20, 21"
      },
      {
        "seconds": 683,
        "time": "11:23",
        "label": "22, 23"
      },
      {
        "seconds": 733,
        "time": "12:13",
        "label": "24, 25"
      }
    ]
  },
  "8spZW7G6yV0": {
    "durationSeconds": 1220,
    "duration": "20:20",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Trig identities explained"
      },
      {
        "seconds": 128,
        "time": "2:08",
        "label": "Co-function identity"
      },
      {
        "seconds": 248,
        "time": "4:08",
        "label": "Solving trig equations"
      },
      {
        "seconds": 325,
        "time": "5:25",
        "label": "Linear input equations"
      },
      {
        "seconds": 468,
        "time": "7:48",
        "label": "Solving cos equations"
      },
      {
        "seconds": 548,
        "time": "9:08",
        "label": "Advanced trig equations"
      },
      {
        "seconds": 748,
        "time": "12:28",
        "label": "Trig identity proof"
      },
      {
        "seconds": 948,
        "time": "15:48",
        "label": "Challenging trig equations"
      }
    ]
  },
  "95Vfcb7VvCA": {
    "durationSeconds": 508,
    "duration": "8:28"
  },
  "9AzNEG1GB-k": {
    "durationSeconds": 604,
    "duration": "10:04",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 98,
        "time": "1:38",
        "label": "The Problem of Evil"
      },
      {
        "seconds": 185,
        "time": "3:05",
        "label": "The Theodicy"
      },
      {
        "seconds": 355,
        "time": "5:55",
        "label": "Thoughtbubble"
      }
    ]
  },
  "9BOITVPUvdc": {
    "durationSeconds": 418,
    "duration": "6:58",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "Characteristics"
      },
      {
        "seconds": 49,
        "time": "0:49",
        "label": "Profit"
      },
      {
        "seconds": 136,
        "time": "2:16",
        "label": "Welfare loss"
      },
      {
        "seconds": 183,
        "time": "3:03",
        "label": "Normal profit"
      },
      {
        "seconds": 209,
        "time": "3:29",
        "label": "Loss"
      },
      {
        "seconds": 257,
        "time": "4:17",
        "label": "Natural monopoly"
      },
      {
        "seconds": 290,
        "time": "4:50",
        "label": "Profit"
      },
      {
        "seconds": 351,
        "time": "5:51",
        "label": "Government intervention"
      }
    ]
  },
  "9BwGKUFnaS4": {
    "durationSeconds": 185,
    "duration": "3:05"
  },
  "9TcZDJfsH5o": {
    "durationSeconds": 288,
    "duration": "4:48",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "YED"
      },
      {
        "seconds": 25,
        "time": "0:25",
        "label": "Calculating YED"
      },
      {
        "seconds": 76,
        "time": "1:16",
        "label": "Interpreting YED values"
      }
    ]
  },
  "9YBJxrVHmGI": {
    "durationSeconds": 360,
    "duration": "6:00",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Meiosis and Genetic Variation"
      },
      {
        "seconds": 21,
        "time": "0:21",
        "label": "The Functions of Meiosis"
      },
      {
        "seconds": 77,
        "time": "1:17",
        "label": "Genetic Variation, Alleles and Random Fertilisation"
      },
      {
        "seconds": 136,
        "time": "2:16",
        "label": "Mechanisms of Genetic Variation in Meiosis"
      },
      {
        "seconds": 147,
        "time": "2:27",
        "label": "Crossing Over (Recombination)"
      },
      {
        "seconds": 241,
        "time": "4:01",
        "label": "Independent Segregation (Random Assortment)"
      },
      {
        "seconds": 302,
        "time": "5:02",
        "label": "Summary of Genetic Variation from Meiosis"
      }
    ]
  },
  "9j-UsKUowyA": {
    "durationSeconds": 641,
    "duration": "10:41",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "Product orientated"
      },
      {
        "seconds": 48,
        "time": "0:48",
        "label": "Market orientated"
      },
      {
        "seconds": 79,
        "time": "1:19",
        "label": "Primary market research"
      },
      {
        "seconds": 104,
        "time": "1:44",
        "label": "Questionnaires"
      },
      {
        "seconds": 146,
        "time": "2:26",
        "label": "Interviews"
      },
      {
        "seconds": 183,
        "time": "3:03",
        "label": "Focus groups"
      },
      {
        "seconds": 223,
        "time": "3:43",
        "label": "Observation"
      },
      {
        "seconds": 252,
        "time": "4:12",
        "label": "The need for sampling"
      },
      {
        "seconds": 293,
        "time": "4:53",
        "label": "Secondary research"
      },
      {
        "seconds": 331,
        "time": "5:31",
        "label": "Internal sources"
      },
      {
        "seconds": 351,
        "time": "5:51",
        "label": "External sources of data"
      },
      {
        "seconds": 385,
        "time": "6:25",
        "label": "Accuracy of data"
      },
      {
        "seconds": 440,
        "time": "7:20",
        "label": "Tally tables"
      },
      {
        "seconds": 454,
        "time": "7:34",
        "label": "Charts"
      },
      {
        "seconds": 466,
        "time": "7:46",
        "label": "Graphs"
      },
      {
        "seconds": 480,
        "time": "8:00",
        "label": "Solved examination questions"
      }
    ]
  },
  "9r3Xgd79MFw": {
    "durationSeconds": 330,
    "duration": "5:30"
  },
  "A7I1_pZ7g5Q": {
    "durationSeconds": 351,
    "duration": "5:51",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "New exam format changes"
      },
      {
        "seconds": 49,
        "time": "0:49",
        "label": "Creating atmosphere"
      },
      {
        "seconds": 84,
        "time": "1:24",
        "label": "Vocabulary and setting"
      },
      {
        "seconds": 125,
        "time": "2:05",
        "label": "Tense vs joyful examples"
      },
      {
        "seconds": 204,
        "time": "3:24",
        "label": "Vocabulary analysis"
      }
    ]
  },
  "ADZoHzW9Y94": {
    "durationSeconds": 598,
    "duration": "9:58",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to action potential"
      },
      {
        "seconds": 71,
        "time": "1:11",
        "label": "Steps of an action potential"
      },
      {
        "seconds": 275,
        "time": "4:35",
        "label": "Propagation along the axon"
      },
      {
        "seconds": 337,
        "time": "5:37",
        "label": "All-or-nothing principle"
      },
      {
        "seconds": 450,
        "time": "7:30",
        "label": "The refractory period"
      }
    ]
  },
  "ALOtHV9IE-M": {
    "durationSeconds": 416,
    "duration": "6:56",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Understanding narrative voice"
      },
      {
        "seconds": 62,
        "time": "1:02",
        "label": "Analyzing precise perspective"
      },
      {
        "seconds": 140,
        "time": "2:20",
        "label": "Cynical and informal voices"
      },
      {
        "seconds": 203,
        "time": "3:23",
        "label": "Balancing sophistication"
      },
      {
        "seconds": 316,
        "time": "5:16",
        "label": "Applying perspective tips"
      }
    ]
  },
  "BFjAUG6zc_g": {
    "durationSeconds": 777,
    "duration": "12:57",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to french reading"
      },
      {
        "seconds": 29,
        "time": "0:29",
        "label": "Initial text reading"
      },
      {
        "seconds": 120,
        "time": "2:00",
        "label": "Pronunciation focus areas"
      },
      {
        "seconds": 134,
        "time": "2:14",
        "label": "Detailed sound analysis"
      },
      {
        "seconds": 178,
        "time": "2:58",
        "label": "Guided reading and practice"
      },
      {
        "seconds": 674,
        "time": "11:14",
        "label": "Final text review"
      },
      {
        "seconds": 734,
        "time": "12:14",
        "label": "Learning resources"
      }
    ]
  },
  "BFmmvdANZl0": {
    "durationSeconds": 605,
    "duration": "10:05"
  },
  "BGq9zW9w3Fw": {
    "durationSeconds": 546,
    "duration": "9:06",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Defining social deviance"
      },
      {
        "seconds": 144,
        "time": "2:24",
        "label": "Biological perspectives"
      },
      {
        "seconds": 245,
        "time": "4:05",
        "label": "Psychological explanations"
      },
      {
        "seconds": 365,
        "time": "6:05",
        "label": "Sociological perspectives"
      },
      {
        "seconds": 490,
        "time": "8:10",
        "label": "Review and conclusion"
      }
    ]
  },
  "BbizKa6eywo": {
    "durationSeconds": 276,
    "duration": "4:36",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to V=IR (Ohm's Law)"
      },
      {
        "seconds": 31,
        "time": "0:31",
        "label": "Calculating potential difference using V=IR"
      },
      {
        "seconds": 45,
        "time": "0:45",
        "label": "Calculating resistance by rearranging V=IR"
      },
      {
        "seconds": 68,
        "time": "1:08",
        "label": "Relationship Between Voltage, Current & Resistance"
      },
      {
        "seconds": 85,
        "time": "1:25",
        "label": "Current-Potential Difference Graph for a Resistor (Ohmic Conductor)"
      },
      {
        "seconds": 125,
        "time": "2:05",
        "label": "How Resistance Value Affects the I-V Graph"
      },
      {
        "seconds": 160,
        "time": "2:40",
        "label": "The Effect of Temperature on Resistance"
      },
      {
        "seconds": 184,
        "time": "3:04",
        "label": "I-V Graphs for Filament Lamps and Diodes"
      }
    ]
  },
  "BjbELOH7KoE": {
    "durationSeconds": 985,
    "duration": "16:25",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Conditions for SHM"
      },
      {
        "seconds": 120,
        "time": "2:00",
        "label": "Acceleration equation"
      },
      {
        "seconds": 342,
        "time": "5:42",
        "label": "Graphs: displacement, velocity & acceleration"
      },
      {
        "seconds": 604,
        "time": "10:04",
        "label": "Height of pendulum (energy)"
      },
      {
        "seconds": 738,
        "time": "12:18",
        "label": "Energy graphs"
      }
    ]
  },
  "BkQDHjpFW98": {
    "durationSeconds": 759,
    "duration": "12:39",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 16,
        "time": "0:16",
        "label": "Price elasticity of demand"
      },
      {
        "seconds": 61,
        "time": "1:01",
        "label": "Price elastic"
      },
      {
        "seconds": 100,
        "time": "1:40",
        "label": "Price elastic diagram"
      },
      {
        "seconds": 122,
        "time": "2:02",
        "label": "Price inelastic"
      },
      {
        "seconds": 158,
        "time": "2:38",
        "label": "Price inelastic diagram"
      },
      {
        "seconds": 182,
        "time": "3:02",
        "label": "Unitary price elastic + diagram"
      },
      {
        "seconds": 201,
        "time": "3:21",
        "label": "Perfectly elastic"
      },
      {
        "seconds": 266,
        "time": "4:26",
        "label": "Perfectly elastic diagram"
      },
      {
        "seconds": 279,
        "time": "4:39",
        "label": "Perfectly inelastic"
      },
      {
        "seconds": 316,
        "time": "5:16",
        "label": "Perfectly inelastic diagram"
      },
      {
        "seconds": 336,
        "time": "5:36",
        "label": "Determinant 1 - Substitutes"
      },
      {
        "seconds": 358,
        "time": "5:58",
        "label": "Determinant 2 - Time"
      },
      {
        "seconds": 387,
        "time": "6:27",
        "label": "Determinant 3 - Proportion of income spent"
      },
      {
        "seconds": 408,
        "time": "6:48",
        "label": "Determinant 4 - habit forming"
      },
      {
        "seconds": 428,
        "time": "7:08",
        "label": "Relationship between PED and total revenue"
      },
      {
        "seconds": 450,
        "time": "7:30",
        "label": "Price changes (Elastic)"
      },
      {
        "seconds": 580,
        "time": "9:40",
        "label": "Price changes (inelastic)"
      },
      {
        "seconds": 673,
        "time": "11:13",
        "label": "Decision making by consumers"
      },
      {
        "seconds": 692,
        "time": "11:32",
        "label": "Decision making by producers"
      },
      {
        "seconds": 740,
        "time": "12:20",
        "label": "Decision making for governments"
      }
    ]
  },
  "BkXh_btol4Q": {
    "durationSeconds": 1119,
    "duration": "18:39"
  },
  "BnsZo4j1YvU": {
    "durationSeconds": 308,
    "duration": "5:08",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro & Overview"
      },
      {
        "seconds": 43,
        "time": "0:43",
        "label": "Nerve Cells (Neurones)"
      },
      {
        "seconds": 76,
        "time": "1:16",
        "label": "Synapses: Connecting Neurones"
      },
      {
        "seconds": 116,
        "time": "1:56",
        "label": "The Central Nervous System (CNS)"
      },
      {
        "seconds": 135,
        "time": "2:15",
        "label": "Sensory and Motor Pathways: Information Flow"
      },
      {
        "seconds": 193,
        "time": "3:13",
        "label": "Reflex Arcs: Rapid Responses"
      },
      {
        "seconds": 221,
        "time": "3:41",
        "label": "Example Reflex Arc Pathway: Touching a Pin"
      }
    ]
  },
  "BtPo9F-nkho": {
    "durationSeconds": 444,
    "duration": "7:24",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "What Genetic Diagrams Show"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "Representing Genes and Alleles (Dominant/Recessive)"
      },
      {
        "seconds": 62,
        "time": "1:02",
        "label": "Drawing a Genetic Diagram: The 5 Steps"
      },
      {
        "seconds": 75,
        "time": "1:15",
        "label": "Homozygous Cross - Parents"
      },
      {
        "seconds": 131,
        "time": "2:11",
        "label": "Determining Gametes"
      },
      {
        "seconds": 153,
        "time": "2:33",
        "label": "Offspring Genotypes and Phenotypes"
      },
      {
        "seconds": 201,
        "time": "3:21",
        "label": "Punnett Squares Explained"
      },
      {
        "seconds": 262,
        "time": "4:22",
        "label": "Heterozygous Cross - Punnett Square"
      },
      {
        "seconds": 299,
        "time": "4:59",
        "label": "Understanding Phenotype Ratios and Probabilities"
      },
      {
        "seconds": 337,
        "time": "5:37",
        "label": "Heterozygous Cross - Using a Genetic Diagram"
      },
      {
        "seconds": 386,
        "time": "6:26",
        "label": "Interactions & Environment"
      }
    ]
  },
  "Bw-9_Rq2bp4": {
    "durationSeconds": 673,
    "duration": "11:13"
  },
  "C0Pch0zpsT4": {
    "durationSeconds": 364,
    "duration": "6:04",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Von Neumann architecture"
      },
      {
        "seconds": 28,
        "time": "0:28",
        "label": "Intro"
      },
      {
        "seconds": 33,
        "time": "0:33",
        "label": "Fixed- and stored-program computers"
      },
      {
        "seconds": 76,
        "time": "1:16",
        "label": "Von Neumann architecture"
      },
      {
        "seconds": 171,
        "time": "2:51",
        "label": "Program counter"
      },
      {
        "seconds": 190,
        "time": "3:10",
        "label": "Memory address register (MAR)"
      },
      {
        "seconds": 199,
        "time": "3:19",
        "label": "Memory data register (MDR)"
      },
      {
        "seconds": 210,
        "time": "3:30",
        "label": "Accumulator"
      },
      {
        "seconds": 219,
        "time": "3:39",
        "label": "Fetch stage"
      },
      {
        "seconds": 254,
        "time": "4:14",
        "label": "Decode stage"
      },
      {
        "seconds": 264,
        "time": "4:24",
        "label": "Execute stage"
      },
      {
        "seconds": 287,
        "time": "4:47",
        "label": "Summary"
      },
      {
        "seconds": 347,
        "time": "5:47",
        "label": "Outro"
      }
    ]
  },
  "C1em1Rfl0hI": {
    "durationSeconds": 266,
    "duration": "4:26",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "What is supply?"
      },
      {
        "seconds": 38,
        "time": "0:38",
        "label": "The supply curve"
      },
      {
        "seconds": 64,
        "time": "1:04",
        "label": "Individual and market supply"
      },
      {
        "seconds": 101,
        "time": "1:41",
        "label": "Extension in supply curve"
      },
      {
        "seconds": 124,
        "time": "2:04",
        "label": "Contraction in supply curve"
      },
      {
        "seconds": 149,
        "time": "2:29",
        "label": "Shifts in supply"
      },
      {
        "seconds": 186,
        "time": "3:06",
        "label": "Outward shifts in supply"
      },
      {
        "seconds": 222,
        "time": "3:42",
        "label": "Inward shifts in supply"
      }
    ]
  },
  "CCCULqCkh_k": {
    "durationSeconds": 127,
    "duration": "2:07"
  },
  "CDEj62HGNkk": {
    "durationSeconds": 671,
    "duration": "11:11",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 60,
        "time": "1:00",
        "label": "Rivers of Water"
      },
      {
        "seconds": 81,
        "time": "1:21",
        "label": "Flow of Rivers"
      },
      {
        "seconds": 377,
        "time": "6:17",
        "label": "The Middle Course"
      },
      {
        "seconds": 454,
        "time": "7:34",
        "label": "The End"
      },
      {
        "seconds": 484,
        "time": "8:04",
        "label": "The Shape"
      },
      {
        "seconds": 584,
        "time": "9:44",
        "label": "Conclusion"
      }
    ]
  },
  "CFGufjjfoC8": {
    "durationSeconds": 805,
    "duration": "13:25",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to succession"
      },
      {
        "seconds": 119,
        "time": "1:59",
        "label": "Primary succession process"
      },
      {
        "seconds": 432,
        "time": "7:12",
        "label": "Secondary succession"
      },
      {
        "seconds": 492,
        "time": "8:12",
        "label": "Succession summary"
      },
      {
        "seconds": 612,
        "time": "10:12",
        "label": "Conservation and management"
      }
    ]
  },
  "CGbNw855ksw": {
    "durationSeconds": 496,
    "duration": "8:16"
  },
  "CGxWniJzy4U": {
    "durationSeconds": 2272,
    "duration": "37:52",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to prophetic books"
      },
      {
        "seconds": 126,
        "time": "2:06",
        "label": "Defining the prophet's role"
      },
      {
        "seconds": 337,
        "time": "5:37",
        "label": "Function of the biblical prophets"
      },
      {
        "seconds": 569,
        "time": "9:29",
        "label": "Do prophets exist today?"
      },
      {
        "seconds": 718,
        "time": "11:58",
        "label": "Placing Isaiah on the timeline"
      },
      {
        "seconds": 1448,
        "time": "24:08",
        "label": "Sovereignty and future prophecy"
      },
      {
        "seconds": 1801,
        "time": "30:01",
        "label": "Overview of the Book of Isaiah"
      },
      {
        "seconds": 2146,
        "time": "35:46",
        "label": "Closing thoughts and feedback"
      }
    ]
  },
  "CegXaqWMyr4": {
    "durationSeconds": 294,
    "duration": "4:54",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "What is Bond Energy?"
      },
      {
        "seconds": 53,
        "time": "0:53",
        "label": "Bond Breaking (Endothermic) vs Bond Forming (Exothermic)"
      },
      {
        "seconds": 76,
        "time": "1:16",
        "label": "Calculating Overall Energy Change"
      },
      {
        "seconds": 129,
        "time": "2:09",
        "label": "Worked Example: H₂ + Cl₂"
      },
      {
        "seconds": 179,
        "time": "2:59",
        "label": "Worked Example: N₂ + 3H₂"
      }
    ]
  },
  "ChdOFKdtK-Y": {
    "durationSeconds": 206,
    "duration": "3:26",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 27,
        "time": "0:27",
        "label": "Outward shift in AD"
      },
      {
        "seconds": 62,
        "time": "1:02",
        "label": "Inward shift in AD"
      },
      {
        "seconds": 85,
        "time": "1:25",
        "label": "Inward hit in AS"
      },
      {
        "seconds": 135,
        "time": "2:15",
        "label": "Long run Phillips curve"
      }
    ]
  },
  "CnHgqfBSgco": {
    "durationSeconds": 391,
    "duration": "6:31",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro to Pythagoras' Theorem"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "When Should You Use Pythagoras?"
      },
      {
        "seconds": 60,
        "time": "1:00",
        "label": "The Formula: a² + b² = c²"
      },
      {
        "seconds": 71,
        "time": "1:11",
        "label": "Labelling the Sides"
      },
      {
        "seconds": 110,
        "time": "1:50",
        "label": "Example 1: Calculating the Hypotenuse (Integer Sides)"
      },
      {
        "seconds": 154,
        "time": "2:34",
        "label": "Example 2: Calculating the Hypotenuse (Decimal Sides & Calculator)"
      },
      {
        "seconds": 242,
        "time": "4:02",
        "label": "Example 3: Exam Question Style (Lettered Corners XYZ)"
      },
      {
        "seconds": 319,
        "time": "5:19",
        "label": "Example 4: Exam Question Style (Lettered Corners ABC)"
      }
    ]
  },
  "CoxRduAbxRs": {
    "durationSeconds": 490,
    "duration": "8:10",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The Dutch colonial context"
      },
      {
        "seconds": 43,
        "time": "0:43",
        "label": "Cape Colony establishment"
      },
      {
        "seconds": 85,
        "time": "1:25",
        "label": "Internal decline and instability"
      },
      {
        "seconds": 144,
        "time": "2:24",
        "label": "Conflict and French occupation"
      },
      {
        "seconds": 222,
        "time": "3:42",
        "label": "Loss of African territories"
      },
      {
        "seconds": 262,
        "time": "4:22",
        "label": "Withdrawal from Africa"
      },
      {
        "seconds": 299,
        "time": "4:59",
        "label": "Focus on Southeast Asia"
      }
    ]
  },
  "Ctxd2SmMzhs": {
    "durationSeconds": 740,
    "duration": "12:20",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Section B"
      },
      {
        "seconds": 35,
        "time": "0:35",
        "label": "Understanding AO1"
      },
      {
        "seconds": 126,
        "time": "2:06",
        "label": "Structuring Your Essay"
      },
      {
        "seconds": 227,
        "time": "3:47",
        "label": "Analysis and Methodology"
      },
      {
        "seconds": 462,
        "time": "7:42",
        "label": "Context and Conclusion"
      }
    ]
  },
  "D-3D2d07Puk": {
    "durationSeconds": 454,
    "duration": "7:34",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 43,
        "time": "0:43",
        "label": "Question"
      },
      {
        "seconds": 114,
        "time": "1:54",
        "label": "Solution"
      }
    ]
  },
  "D8XOm4swxOU": {
    "durationSeconds": 397,
    "duration": "6:37",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 22,
        "time": "0:22",
        "label": "Newton's First Law"
      },
      {
        "seconds": 71,
        "time": "1:11",
        "label": "Newton's Second Law"
      },
      {
        "seconds": 185,
        "time": "3:05",
        "label": "Circular Motion"
      },
      {
        "seconds": 226,
        "time": "3:46",
        "label": "F = ma"
      },
      {
        "seconds": 310,
        "time": "5:10",
        "label": "Inertia & Inertial Mass"
      }
    ]
  },
  "DEpFYP1twU8": {
    "durationSeconds": 327,
    "duration": "5:27",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 21,
        "time": "0:21",
        "label": "What is Transcription?"
      },
      {
        "seconds": 64,
        "time": "1:04",
        "label": "The Key Stages of Transcription"
      },
      {
        "seconds": 228,
        "time": "3:48",
        "label": "What is Splicing?"
      }
    ]
  },
  "DMq_DV1kWuA": {
    "durationSeconds": 650,
    "duration": "10:50",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Common types of secondary storage"
      },
      {
        "seconds": 10,
        "time": "0:10",
        "label": "Intro"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "Common types of storage"
      },
      {
        "seconds": 33,
        "time": "0:33",
        "label": "Optical storage"
      },
      {
        "seconds": 235,
        "time": "3:55",
        "label": "Magnetic storage"
      },
      {
        "seconds": 337,
        "time": "5:37",
        "label": "Solid state/flash storage"
      },
      {
        "seconds": 402,
        "time": "6:42",
        "label": "Suitable storage for specific applications"
      },
      {
        "seconds": 420,
        "time": "7:00",
        "label": "Helmet-mounted action camera"
      },
      {
        "seconds": 461,
        "time": "7:41",
        "label": "Home computer"
      },
      {
        "seconds": 511,
        "time": "8:31",
        "label": "Distributing a video game for a console"
      },
      {
        "seconds": 582,
        "time": "9:42",
        "label": "Storing tracks on a portable MP3 player"
      },
      {
        "seconds": 626,
        "time": "10:26",
        "label": "Summary"
      },
      {
        "seconds": 634,
        "time": "10:34",
        "label": "Outro"
      }
    ]
  },
  "DNoEHkNSE6s": {
    "durationSeconds": 380,
    "duration": "6:20",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "Product"
      },
      {
        "seconds": 45,
        "time": "0:45",
        "label": "Development of new products"
      },
      {
        "seconds": 106,
        "time": "1:46",
        "label": "The role of packaging"
      },
      {
        "seconds": 159,
        "time": "2:39",
        "label": "Development"
      },
      {
        "seconds": 179,
        "time": "2:59",
        "label": "Introduction"
      },
      {
        "seconds": 219,
        "time": "3:39",
        "label": "Growth"
      },
      {
        "seconds": 258,
        "time": "4:18",
        "label": "Maturity"
      },
      {
        "seconds": 284,
        "time": "4:44",
        "label": "Saturation"
      },
      {
        "seconds": 310,
        "time": "5:10",
        "label": "Decline"
      },
      {
        "seconds": 340,
        "time": "5:40",
        "label": "Extension strategies"
      }
    ]
  },
  "DWYAMr6eI-4": {
    "durationSeconds": 1951,
    "duration": "32:31",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 24,
        "time": "0:24",
        "label": "2x2 matrix fundamentals"
      },
      {
        "seconds": 123,
        "time": "2:03",
        "label": "2x2 matrix operations"
      },
      {
        "seconds": 380,
        "time": "6:20",
        "label": "3x3 matrix concepts"
      },
      {
        "seconds": 620,
        "time": "10:20",
        "label": "3x3 inverse example"
      },
      {
        "seconds": 803,
        "time": "13:23",
        "label": "Systems of equations"
      },
      {
        "seconds": 1050,
        "time": "17:30",
        "label": "Planes and consistency"
      },
      {
        "seconds": 1383,
        "time": "23:03",
        "label": "Population modeling"
      }
    ]
  },
  "Db-DGga53u8": {
    "durationSeconds": 804,
    "duration": "13:24",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Logic circuits, truth tables and logic expressions"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "Intro"
      },
      {
        "seconds": 14,
        "time": "0:14",
        "label": "Recap of basic Boolean operators and their associated logic gates"
      },
      {
        "seconds": 91,
        "time": "1:31",
        "label": "A note from the exam board"
      },
      {
        "seconds": 126,
        "time": "2:06",
        "label": "From logic circuits to truth tables and vice versa"
      },
      {
        "seconds": 288,
        "time": "4:48",
        "label": "Constructing a logic expression from a logic circuit"
      },
      {
        "seconds": 362,
        "time": "6:02",
        "label": "Example 1"
      },
      {
        "seconds": 436,
        "time": "7:16",
        "label": "Example 2"
      },
      {
        "seconds": 466,
        "time": "7:46",
        "label": "Example 3"
      },
      {
        "seconds": 788,
        "time": "13:08",
        "label": "Outro"
      }
    ]
  },
  "DbTt_ySTjaY": {
    "durationSeconds": 579,
    "duration": "9:39",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to society"
      },
      {
        "seconds": 50,
        "time": "0:50",
        "label": "What are paradigms"
      },
      {
        "seconds": 178,
        "time": "2:58",
        "label": "Macro and micro levels"
      },
      {
        "seconds": 250,
        "time": "4:10",
        "label": "Structural functionalism"
      },
      {
        "seconds": 383,
        "time": "6:23",
        "label": "Conflict theory"
      },
      {
        "seconds": 456,
        "time": "7:36",
        "label": "Symbolic interactionism"
      },
      {
        "seconds": 526,
        "time": "8:46",
        "label": "Summary and conclusion"
      }
    ]
  },
  "DceAxYhtXXc": {
    "durationSeconds": 1288,
    "duration": "21:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Roots of polynomials"
      },
      {
        "seconds": 612,
        "time": "10:12",
        "label": "Expressions relating to roots"
      },
      {
        "seconds": 1104,
        "time": "18:24",
        "label": "Transformations of roots"
      }
    ]
  },
  "DgdhdSUDl6E": {
    "durationSeconds": 407,
    "duration": "6:47",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "Demand for factors of production"
      },
      {
        "seconds": 100,
        "time": "1:40",
        "label": "Labour and capital intensive"
      },
      {
        "seconds": 254,
        "time": "4:14",
        "label": "Influences on production"
      },
      {
        "seconds": 367,
        "time": "6:07",
        "label": "Effects of changes in investment on productivity"
      }
    ]
  },
  "DmZCHB7aYyk": {
    "durationSeconds": 269,
    "duration": "4:29"
  },
  "DnFcyhsSVGg": {
    "durationSeconds": 312,
    "duration": "5:12",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to the Evolution of the Atmosphere"
      },
      {
        "seconds": 62,
        "time": "1:02",
        "label": "The Early Atmosphere & Volcanic Activity"
      },
      {
        "seconds": 110,
        "time": "1:50",
        "label": "The Role of Algae and Plants"
      },
      {
        "seconds": 157,
        "time": "2:37",
        "label": "Formation of Sedimentary Rocks & Fossil Fuels"
      },
      {
        "seconds": 223,
        "time": "3:43",
        "label": "Recap"
      }
    ]
  },
  "E0b167KAYQA": {
    "durationSeconds": 778,
    "duration": "12:58",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "intro"
      },
      {
        "seconds": 13,
        "time": "0:13",
        "label": "The Need for Business Finance"
      },
      {
        "seconds": 85,
        "time": "1:25",
        "label": "Retained Profit"
      },
      {
        "seconds": 118,
        "time": "1:58",
        "label": "Sale of Assets"
      },
      {
        "seconds": 150,
        "time": "2:30",
        "label": "Personal Savings"
      },
      {
        "seconds": 177,
        "time": "2:57",
        "label": "Sale of Shares"
      },
      {
        "seconds": 214,
        "time": "3:34",
        "label": "Bank Loans"
      },
      {
        "seconds": 274,
        "time": "4:34",
        "label": "Selling Debentures"
      },
      {
        "seconds": 331,
        "time": "5:31",
        "label": "Hire Purchase"
      },
      {
        "seconds": 358,
        "time": "5:58",
        "label": "Leasing"
      },
      {
        "seconds": 378,
        "time": "6:18",
        "label": "Debt Factoring"
      },
      {
        "seconds": 421,
        "time": "7:01",
        "label": "Trade Credit"
      },
      {
        "seconds": 447,
        "time": "7:27",
        "label": "Micro Finance"
      },
      {
        "seconds": 472,
        "time": "7:52",
        "label": "Crowd Funding"
      },
      {
        "seconds": 507,
        "time": "8:27",
        "label": "Purpose & Time Period"
      },
      {
        "seconds": 531,
        "time": "8:51",
        "label": "Amount needed"
      },
      {
        "seconds": 558,
        "time": "9:18",
        "label": "Legal Form and Size"
      },
      {
        "seconds": 582,
        "time": "9:42",
        "label": "Control"
      },
      {
        "seconds": 602,
        "time": "10:02",
        "label": "Risk & Gearing"
      },
      {
        "seconds": 642,
        "time": "10:42",
        "label": "Solved Exam Questions"
      }
    ]
  },
  "E65KV3M8RZE": {
    "durationSeconds": 1730,
    "duration": "28:50",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 114,
        "time": "1:54",
        "label": "The Big Picture"
      },
      {
        "seconds": 412,
        "time": "6:52",
        "label": "Female Disciples"
      },
      {
        "seconds": 536,
        "time": "8:56",
        "label": "Joanna Susanna"
      },
      {
        "seconds": 657,
        "time": "10:57",
        "label": "Social Radicals"
      },
      {
        "seconds": 833,
        "time": "13:53",
        "label": "Rejection"
      },
      {
        "seconds": 1112,
        "time": "18:32",
        "label": "Journey to Jerusalem"
      },
      {
        "seconds": 1549,
        "time": "25:49",
        "label": "Conclusion"
      }
    ]
  },
  "EC2dNWGSHCc": {
    "durationSeconds": 213,
    "duration": "3:33",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to material"
      },
      {
        "seconds": 39,
        "time": "0:39",
        "label": "Understanding stress"
      },
      {
        "seconds": 75,
        "time": "1:15",
        "label": "Understanding strain"
      },
      {
        "seconds": 128,
        "time": "2:08",
        "label": "Young's modulus defined"
      }
    ]
  },
  "EMmAriRCl20": {
    "durationSeconds": 295,
    "duration": "4:55",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 37,
        "time": "0:37",
        "label": "Writing a speech"
      },
      {
        "seconds": 161,
        "time": "2:41",
        "label": "Example speech"
      }
    ]
  },
  "EdN6irvBYqc": {
    "durationSeconds": 1918,
    "duration": "31:58",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Exponential graphs"
      },
      {
        "seconds": 141,
        "time": "2:21",
        "label": "Differentiation basics"
      },
      {
        "seconds": 205,
        "time": "3:25",
        "label": "Logarithm laws"
      },
      {
        "seconds": 270,
        "time": "4:30",
        "label": "Solving exponential equations"
      },
      {
        "seconds": 449,
        "time": "7:29",
        "label": "Pseudo-quadratic equations"
      },
      {
        "seconds": 622,
        "time": "10:22",
        "label": "Logarithmic equations"
      },
      {
        "seconds": 961,
        "time": "16:01",
        "label": "Exponential modeling"
      },
      {
        "seconds": 1047,
        "time": "17:27",
        "label": "Population growth modeling"
      },
      {
        "seconds": 1357,
        "time": "22:37",
        "label": "Limits in models"
      },
      {
        "seconds": 1504,
        "time": "25:04",
        "label": "Linearizing data"
      },
      {
        "seconds": 1848,
        "time": "30:48",
        "label": "Model reliability"
      }
    ]
  },
  "EiD24HSCGnM": {
    "durationSeconds": 807,
    "duration": "13:27",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 69,
        "time": "1:09",
        "label": "The biological approach to Explaining and Treating OCD"
      },
      {
        "seconds": 137,
        "time": "2:17",
        "label": "The biological approach to Explaining OCD: The Genetic Explanation"
      },
      {
        "seconds": 287,
        "time": "4:47",
        "label": "The biological approach to Explaining OCD: The Neural Explanation"
      },
      {
        "seconds": 379,
        "time": "6:19",
        "label": "The biological approach to Explaining OCD: Evaluations"
      },
      {
        "seconds": 540,
        "time": "9:00",
        "label": "The biological approach to Treating OCD: Drug Therapy"
      },
      {
        "seconds": 615,
        "time": "10:15",
        "label": "The biological approach to Explaining and Treating OCD: Evaluations"
      },
      {
        "seconds": 765,
        "time": "12:45",
        "label": "Outro"
      }
    ]
  },
  "EjExuH1w6Rs": {
    "durationSeconds": 701,
    "duration": "11:41",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "Types of firms"
      },
      {
        "seconds": 335,
        "time": "5:35",
        "label": "Economies of scale"
      },
      {
        "seconds": 627,
        "time": "10:27",
        "label": "Diseconomies of scale"
      }
    ]
  },
  "F33bp3LCb0E": {
    "durationSeconds": 388,
    "duration": "6:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 75,
        "time": "1:15",
        "label": "Birth rate"
      },
      {
        "seconds": 100,
        "time": "1:40",
        "label": "Death rate"
      },
      {
        "seconds": 128,
        "time": "2:08",
        "label": "Net migration rate"
      },
      {
        "seconds": 159,
        "time": "2:39",
        "label": "The optimum population"
      },
      {
        "seconds": 201,
        "time": "3:21",
        "label": "Population distribution (Gender)"
      },
      {
        "seconds": 217,
        "time": "3:37",
        "label": "Age"
      },
      {
        "seconds": 235,
        "time": "3:55",
        "label": "Dependency ratio"
      },
      {
        "seconds": 262,
        "time": "4:22",
        "label": "Effects on consumers"
      },
      {
        "seconds": 283,
        "time": "4:43",
        "label": "Effects on firms"
      },
      {
        "seconds": 321,
        "time": "5:21",
        "label": "Effects on governments"
      },
      {
        "seconds": 339,
        "time": "5:39",
        "label": "Effects on the economy"
      },
      {
        "seconds": 359,
        "time": "5:59",
        "label": "Effects on the environment"
      }
    ]
  },
  "FByYJG7YKyQ": {
    "durationSeconds": 1124,
    "duration": "18:44",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 16,
        "time": "0:16",
        "label": "antagonistic pairs"
      },
      {
        "seconds": 72,
        "time": "1:12",
        "label": "myofibrils"
      },
      {
        "seconds": 128,
        "time": "2:08",
        "label": "sarcomere"
      },
      {
        "seconds": 262,
        "time": "4:22",
        "label": "sliding filament theory"
      },
      {
        "seconds": 580,
        "time": "9:40",
        "label": "ATP"
      },
      {
        "seconds": 653,
        "time": "10:53",
        "label": "Sarcomere bands"
      },
      {
        "seconds": 889,
        "time": "14:49",
        "label": "Slow vs fast twitch"
      }
    ]
  },
  "FNB2eprVvCQ": {
    "durationSeconds": 651,
    "duration": "10:51",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 23,
        "time": "0:23",
        "label": "Needs and wants"
      },
      {
        "seconds": 171,
        "time": "2:51",
        "label": "Specialisation"
      },
      {
        "seconds": 316,
        "time": "5:16",
        "label": "Purpose of business activities"
      },
      {
        "seconds": 463,
        "time": "7:43",
        "label": "Adding value"
      },
      {
        "seconds": 549,
        "time": "9:09",
        "label": "Solved exam questions"
      }
    ]
  },
  "FfYB88V4_Zw": {
    "durationSeconds": 2635,
    "duration": "43:55",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction and setup"
      },
      {
        "seconds": 616,
        "time": "10:16",
        "label": "Introduction to future tense"
      },
      {
        "seconds": 971,
        "time": "16:11",
        "label": "Forming the future tense"
      },
      {
        "seconds": 1373,
        "time": "22:53",
        "label": "Practicing sentence translation"
      },
      {
        "seconds": 1784,
        "time": "29:44",
        "label": "Handling irregular verbs"
      },
      {
        "seconds": 2293,
        "time": "38:13",
        "label": "Review and final thoughts"
      }
    ]
  },
  "Fo7zq8WeVpc": {
    "durationSeconds": 501,
    "duration": "8:21",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 48,
        "time": "0:48",
        "label": "Laboratory Experiment"
      },
      {
        "seconds": 120,
        "time": "2:00",
        "label": "Field Experiment"
      },
      {
        "seconds": 271,
        "time": "4:31",
        "label": "Natural Experiment"
      },
      {
        "seconds": 372,
        "time": "6:12",
        "label": "Quasi-Experiment"
      },
      {
        "seconds": 439,
        "time": "7:19",
        "label": "Exam Questions/outro"
      }
    ]
  },
  "Fq9mqz1TbSw": {
    "durationSeconds": 1155,
    "duration": "19:15",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Hess's Law"
      },
      {
        "seconds": 64,
        "time": "1:04",
        "label": "Combustion and formation"
      },
      {
        "seconds": 263,
        "time": "4:23",
        "label": "Worked example: combustion"
      },
      {
        "seconds": 737,
        "time": "12:17",
        "label": "Worked example: formation"
      }
    ]
  },
  "FtTsddEjPNk": {
    "durationSeconds": 355,
    "duration": "5:55",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Rainforest ecosystem basics"
      },
      {
        "seconds": 33,
        "time": "0:33",
        "label": "Spider monkey adaptations"
      },
      {
        "seconds": 71,
        "time": "1:11",
        "label": "Sloth survival strategies"
      },
      {
        "seconds": 127,
        "time": "2:07",
        "label": "Sloth metabolic adaptations"
      },
      {
        "seconds": 154,
        "time": "2:34",
        "label": "Poison dart frog defenses"
      },
      {
        "seconds": 172,
        "time": "2:52",
        "label": "Plant layers and light"
      },
      {
        "seconds": 204,
        "time": "3:24",
        "label": "Root systems and soil"
      },
      {
        "seconds": 230,
        "time": "3:50",
        "label": "Tree bark and epiphytes"
      },
      {
        "seconds": 262,
        "time": "4:22",
        "label": "Leaf and vine adaptations"
      },
      {
        "seconds": 284,
        "time": "4:44",
        "label": "Air plants and water"
      },
      {
        "seconds": 311,
        "time": "5:11",
        "label": "Ecosystem survival summary"
      }
    ]
  },
  "G2y6_VShnwc": {
    "durationSeconds": 265,
    "duration": "4:25",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Enzymes Involved in Digestion"
      },
      {
        "seconds": 24,
        "time": "0:24",
        "label": "Why Digestion is Needed"
      },
      {
        "seconds": 71,
        "time": "1:11",
        "label": "Carbohydrate Digestion (Starch)"
      },
      {
        "seconds": 127,
        "time": "2:07",
        "label": "Protein Digestion"
      },
      {
        "seconds": 158,
        "time": "2:38",
        "label": "Lipid Digestion"
      },
      {
        "seconds": 178,
        "time": "2:58",
        "label": "The Role of Bile"
      },
      {
        "seconds": 204,
        "time": "3:24",
        "label": "Where Digestive Enzymes are Made"
      }
    ]
  },
  "G6C0lbELl2Y": {
    "durationSeconds": 234,
    "duration": "3:54"
  },
  "GALtYJxL24A": {
    "durationSeconds": 158,
    "duration": "2:38"
  },
  "GZuceW7eh5M": {
    "durationSeconds": 321,
    "duration": "5:21",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 42,
        "time": "0:42",
        "label": "Historical Context"
      },
      {
        "seconds": 109,
        "time": "1:49",
        "label": "Cultural Context"
      },
      {
        "seconds": 183,
        "time": "3:03",
        "label": "Situational Context"
      }
    ]
  },
  "GfyOLoTretE": {
    "durationSeconds": 332,
    "duration": "5:32",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Capacitance"
      },
      {
        "seconds": 65,
        "time": "1:05",
        "label": "Capacitor Discharge"
      },
      {
        "seconds": 188,
        "time": "3:08",
        "label": "Capacitor Structure"
      }
    ]
  },
  "Gs8tTXPTo3E": {
    "durationSeconds": 470,
    "duration": "7:50",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "SQL"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "Intro"
      },
      {
        "seconds": 14,
        "time": "0:14",
        "label": "SQL: Structured Query Language"
      },
      {
        "seconds": 42,
        "time": "0:42",
        "label": "Common SQL commands"
      },
      {
        "seconds": 59,
        "time": "0:59",
        "label": "SELECT statement format"
      },
      {
        "seconds": 93,
        "time": "1:33",
        "label": "Python code"
      },
      {
        "seconds": 141,
        "time": "2:21",
        "label": "Example 1"
      },
      {
        "seconds": 193,
        "time": "3:13",
        "label": "Example 2"
      },
      {
        "seconds": 233,
        "time": "3:53",
        "label": "Example 3"
      },
      {
        "seconds": 315,
        "time": "5:15",
        "label": "Example 4"
      },
      {
        "seconds": 343,
        "time": "5:43",
        "label": "Example 5"
      },
      {
        "seconds": 379,
        "time": "6:19",
        "label": "Summary"
      },
      {
        "seconds": 388,
        "time": "6:28",
        "label": "Outro"
      }
    ]
  },
  "GurGAR9Hliw": {
    "durationSeconds": 637,
    "duration": "10:37",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "Mixed economic system"
      },
      {
        "seconds": 41,
        "time": "0:41",
        "label": "Advantages"
      },
      {
        "seconds": 63,
        "time": "1:03",
        "label": "Disadvantages"
      },
      {
        "seconds": 82,
        "time": "1:22",
        "label": "Maximum price (Diagram)"
      },
      {
        "seconds": 134,
        "time": "2:14",
        "label": "Minimum price (Diagram)"
      },
      {
        "seconds": 194,
        "time": "3:14",
        "label": "Indirect taxes"
      },
      {
        "seconds": 252,
        "time": "4:12",
        "label": "Subsidies"
      },
      {
        "seconds": 303,
        "time": "5:03",
        "label": "Rules and regulations"
      },
      {
        "seconds": 377,
        "time": "6:17",
        "label": "Privatisation"
      },
      {
        "seconds": 440,
        "time": "7:20",
        "label": "Nationalisation"
      },
      {
        "seconds": 506,
        "time": "8:26",
        "label": "Direct provision"
      },
      {
        "seconds": 570,
        "time": "9:30",
        "label": "Quotas"
      }
    ]
  },
  "H5jGQingnWI": {
    "durationSeconds": 985,
    "duration": "16:25",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "TCP/IP, DNS and protocol layering"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "Intro"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "The internet"
      },
      {
        "seconds": 68,
        "time": "1:08",
        "label": "The complexity of networking"
      },
      {
        "seconds": 91,
        "time": "1:31",
        "label": "The concept of layers"
      },
      {
        "seconds": 148,
        "time": "2:28",
        "label": "TCP/IP protocol and the use of layers"
      },
      {
        "seconds": 174,
        "time": "2:54",
        "label": "TCP/IP protocol- four or five layers?"
      },
      {
        "seconds": 220,
        "time": "3:40",
        "label": "The four layer TCP/IP protocol model"
      },
      {
        "seconds": 306,
        "time": "5:06",
        "label": "Application layer"
      },
      {
        "seconds": 357,
        "time": "5:57",
        "label": "Transport layer"
      },
      {
        "seconds": 416,
        "time": "6:56",
        "label": "Network layer"
      },
      {
        "seconds": 458,
        "time": "7:38",
        "label": "Link layer"
      },
      {
        "seconds": 493,
        "time": "8:13",
        "label": "Why do we need both a MAC address and an IP address?"
      },
      {
        "seconds": 664,
        "time": "11:04",
        "label": "TCP/IP protocol and the use of layers"
      },
      {
        "seconds": 777,
        "time": "12:57",
        "label": "The World Wide Web and Domain Name System (DNS)"
      },
      {
        "seconds": 819,
        "time": "13:39",
        "label": "Domain Name System"
      },
      {
        "seconds": 951,
        "time": "15:51",
        "label": "Key questions"
      },
      {
        "seconds": 969,
        "time": "16:09",
        "label": "Outro"
      }
    ]
  },
  "H63wgtmW8fQ": {
    "durationSeconds": 540,
    "duration": "9:00"
  },
  "HXiq5VLWXug": {
    "durationSeconds": 470,
    "duration": "7:50",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 25,
        "time": "0:25",
        "label": "AP EURO REVIEW PACK"
      },
      {
        "seconds": 42,
        "time": "0:42",
        "label": "DIPLOMACY"
      },
      {
        "seconds": 70,
        "time": "1:10",
        "label": "OTTO VON BISMARCK"
      },
      {
        "seconds": 97,
        "time": "1:37",
        "label": "SCRAMBLE FOR AFRICA"
      },
      {
        "seconds": 105,
        "time": "1:45",
        "label": "MOROCCAN CRISIS"
      },
      {
        "seconds": 128,
        "time": "2:08",
        "label": "FRANCO-PRUSSIAN WAR"
      },
      {
        "seconds": 187,
        "time": "3:07",
        "label": "GAVRILO PRINCIP"
      },
      {
        "seconds": 258,
        "time": "4:18",
        "label": "TRENCH WARFARE"
      },
      {
        "seconds": 296,
        "time": "4:56",
        "label": "SUBMARINES"
      },
      {
        "seconds": 300,
        "time": "5:00",
        "label": "AIRPLANES"
      },
      {
        "seconds": 317,
        "time": "5:17",
        "label": "TOTAL WAR"
      },
      {
        "seconds": 338,
        "time": "5:38",
        "label": "RUSSIAN REVOLUTION"
      },
      {
        "seconds": 342,
        "time": "5:42",
        "label": "EASTER REBELLION"
      },
      {
        "seconds": 396,
        "time": "6:36",
        "label": "ARMENIAN GENOCIDE"
      },
      {
        "seconds": 428,
        "time": "7:08",
        "label": "TREATY OF VERSAILLES"
      },
      {
        "seconds": 452,
        "time": "7:32",
        "label": "MANDATE SYSTEM"
      }
    ]
  },
  "HaQm4pNMZug": {
    "durationSeconds": 302,
    "duration": "5:02",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 25,
        "time": "0:25",
        "label": "Examples of Reaction Rates"
      },
      {
        "seconds": 54,
        "time": "0:54",
        "label": "How to Measure Reaction Rates"
      },
      {
        "seconds": 73,
        "time": "1:13",
        "label": "Rate of Reaction Equations"
      },
      {
        "seconds": 98,
        "time": "1:38",
        "label": "Worked Examples"
      },
      {
        "seconds": 155,
        "time": "2:35",
        "label": "Mean Rate of Reaction"
      },
      {
        "seconds": 178,
        "time": "2:58",
        "label": "Reaction Rate Graphs"
      },
      {
        "seconds": 232,
        "time": "3:52",
        "label": "Other Units for Rate of Reaction"
      }
    ]
  },
  "HblzTRxJ_-4": {
    "durationSeconds": 989,
    "duration": "16:29",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Understanding the question"
      },
      {
        "seconds": 78,
        "time": "1:18",
        "label": "Exam strategy and timing"
      },
      {
        "seconds": 158,
        "time": "2:38",
        "label": "Identifying specific effects"
      },
      {
        "seconds": 204,
        "time": "3:24",
        "label": "Analyzing the extract"
      },
      {
        "seconds": 283,
        "time": "4:43",
        "label": "Contextualized analysis"
      },
      {
        "seconds": 443,
        "time": "7:23",
        "label": "Avoiding common pitfalls"
      },
      {
        "seconds": 609,
        "time": "10:09",
        "label": "Drafting the response"
      },
      {
        "seconds": 822,
        "time": "13:42",
        "label": "Example answer and conclusion"
      }
    ]
  },
  "Hk4JEB5DITw": {
    "durationSeconds": 393,
    "duration": "6:33",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "Series vs Parallel Circuits"
      },
      {
        "seconds": 48,
        "time": "0:48",
        "label": "Properties of Series Circuits"
      },
      {
        "seconds": 68,
        "time": "1:08",
        "label": "Potential Difference (Voltage) in Series"
      },
      {
        "seconds": 131,
        "time": "2:11",
        "label": "Current in Series"
      },
      {
        "seconds": 168,
        "time": "2:48",
        "label": "Resistance in Series"
      },
      {
        "seconds": 186,
        "time": "3:06",
        "label": "Worked Example: Resistance & Current"
      },
      {
        "seconds": 235,
        "time": "3:55",
        "label": "Worked Example: Voltage Across One Component"
      },
      {
        "seconds": 331,
        "time": "5:31",
        "label": "Voltage & Resistance Relationship"
      }
    ]
  },
  "Hs_JMydrxZM": {
    "durationSeconds": 975,
    "duration": "16:15",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 50,
        "time": "0:50",
        "label": "Blitzkrieg"
      },
      {
        "seconds": 511,
        "time": "8:31",
        "label": "Japan"
      },
      {
        "seconds": 782,
        "time": "13:02",
        "label": "Thought Bubble"
      }
    ]
  },
  "HssHkcd68e8": {
    "durationSeconds": 1632,
    "duration": "27:12",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Completing the square"
      },
      {
        "seconds": 108,
        "time": "1:48",
        "label": "Working with function notation"
      },
      {
        "seconds": 364,
        "time": "6:04",
        "label": "Solving quadratic equations"
      },
      {
        "seconds": 593,
        "time": "9:53",
        "label": "Pseudo quadratics"
      },
      {
        "seconds": 782,
        "time": "13:02",
        "label": "The discriminant"
      },
      {
        "seconds": 1171,
        "time": "19:31",
        "label": "Modeling and problem solving"
      }
    ]
  },
  "I3b_Fwofa_w": {
    "durationSeconds": 488,
    "duration": "8:08",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The abdication mystery"
      },
      {
        "seconds": 53,
        "time": "0:53",
        "label": "Strategic reforms in 1918"
      },
      {
        "seconds": 132,
        "time": "2:12",
        "label": "International demands"
      },
      {
        "seconds": 186,
        "time": "3:06",
        "label": "Internal collapse and unrest"
      },
      {
        "seconds": 236,
        "time": "3:56",
        "label": "The crisis of monarchy"
      },
      {
        "seconds": 284,
        "time": "4:44",
        "label": "Pressure from military command"
      },
      {
        "seconds": 330,
        "time": "5:30",
        "label": "Final failed compromises"
      },
      {
        "seconds": 370,
        "time": "6:10",
        "label": "Declaration of the republic"
      },
      {
        "seconds": 417,
        "time": "6:57",
        "label": "Exile and legacy"
      }
    ]
  },
  "IGQ9YOnhWxA": {
    "durationSeconds": 781,
    "duration": "13:01",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Floating point binary - Part 2: Normalisation"
      },
      {
        "seconds": 10,
        "time": "0:10",
        "label": "Intro"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "A note about this video"
      },
      {
        "seconds": 28,
        "time": "0:28",
        "label": "What are these numbers?"
      },
      {
        "seconds": 117,
        "time": "1:57",
        "label": "They all represent 1"
      },
      {
        "seconds": 140,
        "time": "2:20",
        "label": "Normalising floating point binary numbers"
      },
      {
        "seconds": 177,
        "time": "2:57",
        "label": "How to spot a normalised floating point binary number"
      },
      {
        "seconds": 207,
        "time": "3:27",
        "label": "Representing fractional numbers using normalised floating point binary: Example 1"
      },
      {
        "seconds": 326,
        "time": "5:26",
        "label": "Example 2"
      },
      {
        "seconds": 428,
        "time": "7:08",
        "label": "Example 3"
      },
      {
        "seconds": 566,
        "time": "9:26",
        "label": "Example 4"
      },
      {
        "seconds": 751,
        "time": "12:31",
        "label": "Key questions"
      },
      {
        "seconds": 764,
        "time": "12:44",
        "label": "Outro"
      }
    ]
  },
  "IILaLg98xW0": {
    "durationSeconds": 509,
    "duration": "8:29",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Big O notation in practice"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "Intro"
      },
      {
        "seconds": 14,
        "time": "0:14",
        "label": "A note about this video"
      },
      {
        "seconds": 24,
        "time": "0:24",
        "label": "Big O notation in practice"
      },
      {
        "seconds": 220,
        "time": "3:40",
        "label": "Spatial partitioning using quad trees"
      },
      {
        "seconds": 433,
        "time": "7:13",
        "label": "Key questions"
      },
      {
        "seconds": 450,
        "time": "7:30",
        "label": "Big O notation cheat sheet"
      },
      {
        "seconds": 492,
        "time": "8:12",
        "label": "Outro"
      }
    ]
  },
  "IIiDULrXaqQ": {
    "durationSeconds": 856,
    "duration": "14:16",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The road to war"
      },
      {
        "seconds": 56,
        "time": "0:56",
        "label": "Alliances and mobilization"
      },
      {
        "seconds": 140,
        "time": "2:20",
        "label": "The Schlieffen Plan"
      },
      {
        "seconds": 215,
        "time": "3:35",
        "label": "Trench warfare"
      },
      {
        "seconds": 268,
        "time": "4:28",
        "label": "Stalemate and attrition"
      },
      {
        "seconds": 332,
        "time": "5:32",
        "label": "Global war and daily life"
      },
      {
        "seconds": 451,
        "time": "7:31",
        "label": "Modern warfare technologies"
      },
      {
        "seconds": 515,
        "time": "8:35",
        "label": "Genocide and brutality"
      },
      {
        "seconds": 554,
        "time": "9:14",
        "label": "War at sea and US entry"
      },
      {
        "seconds": 634,
        "time": "10:34",
        "label": "The war ends"
      },
      {
        "seconds": 747,
        "time": "12:27",
        "label": "Legacy of the war"
      }
    ]
  },
  "I_7ZfMlIKhk": {
    "durationSeconds": 579,
    "duration": "9:39",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 153,
        "time": "2:33",
        "label": "Experiment setup"
      },
      {
        "seconds": 213,
        "time": "3:33",
        "label": "Stopping potential"
      },
      {
        "seconds": 325,
        "time": "5:25",
        "label": "Graph"
      },
      {
        "seconds": 470,
        "time": "7:50",
        "label": "Threshold frequency & work function"
      },
      {
        "seconds": 508,
        "time": "8:28",
        "label": "Proof"
      }
    ]
  },
  "Ih7BT2uFKh4": {
    "durationSeconds": 522,
    "duration": "8:42",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Symmetric and asymmetric encryption"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "Intro"
      },
      {
        "seconds": 14,
        "time": "0:14",
        "label": "What is encryption?"
      },
      {
        "seconds": 43,
        "time": "0:43",
        "label": "Simple encryption using the Caesar cipher"
      },
      {
        "seconds": 77,
        "time": "1:17",
        "label": "Symmetric encryption"
      },
      {
        "seconds": 127,
        "time": "2:07",
        "label": "Asymmetric encryption"
      },
      {
        "seconds": 409,
        "time": "6:49",
        "label": "Summary"
      },
      {
        "seconds": 415,
        "time": "6:55",
        "label": "Going beyond the IGCSE specifications"
      },
      {
        "seconds": 429,
        "time": "7:09",
        "label": "How easy is it to crack an encryption key?"
      },
      {
        "seconds": 505,
        "time": "8:25",
        "label": "Outro"
      }
    ]
  },
  "J9259zzXHyI": {
    "durationSeconds": 999,
    "duration": "16:39",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 25,
        "time": "0:25",
        "label": "Job analysis"
      },
      {
        "seconds": 49,
        "time": "0:49",
        "label": "Job description"
      },
      {
        "seconds": 71,
        "time": "1:11",
        "label": "Job specification"
      },
      {
        "seconds": 97,
        "time": "1:37",
        "label": "Internal recruitment"
      },
      {
        "seconds": 146,
        "time": "2:26",
        "label": "External recruitment"
      },
      {
        "seconds": 183,
        "time": "3:03",
        "label": "Main stages of recruitment and selection"
      },
      {
        "seconds": 190,
        "time": "3:10",
        "label": "Advertising vacancy"
      },
      {
        "seconds": 215,
        "time": "3:35",
        "label": "Selection"
      },
      {
        "seconds": 237,
        "time": "3:57",
        "label": "Part and full time employees"
      },
      {
        "seconds": 326,
        "time": "5:26",
        "label": "Importance of training"
      },
      {
        "seconds": 364,
        "time": "6:04",
        "label": "Induction training"
      },
      {
        "seconds": 400,
        "time": "6:40",
        "label": "On the job training"
      },
      {
        "seconds": 441,
        "time": "7:21",
        "label": "Off the job training"
      },
      {
        "seconds": 491,
        "time": "8:11",
        "label": "Dismissal"
      },
      {
        "seconds": 510,
        "time": "8:30",
        "label": "Redundancy"
      },
      {
        "seconds": 540,
        "time": "9:00",
        "label": "Downsizing"
      },
      {
        "seconds": 569,
        "time": "9:29",
        "label": "Factors on who to make redundant"
      },
      {
        "seconds": 610,
        "time": "10:10",
        "label": "Contract of employment and its impacts"
      },
      {
        "seconds": 703,
        "time": "11:43",
        "label": "Protection against discrimination"
      },
      {
        "seconds": 739,
        "time": "12:19",
        "label": "Health and safety at work"
      },
      {
        "seconds": 798,
        "time": "13:18",
        "label": "Solved examination questions"
      }
    ]
  },
  "JGwcDCeYRYo": {
    "durationSeconds": 310,
    "duration": "5:10",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 30,
        "time": "0:30",
        "label": "Energy Stores"
      },
      {
        "seconds": 120,
        "time": "2:00",
        "label": "Collection of Matter"
      },
      {
        "seconds": 187,
        "time": "3:07",
        "label": "Examples"
      },
      {
        "seconds": 264,
        "time": "4:24",
        "label": "Practice"
      }
    ]
  },
  "JK7yPzO9POU": {
    "durationSeconds": 338,
    "duration": "5:38",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 23,
        "time": "0:23",
        "label": "Collision Theory & Activation Energy"
      },
      {
        "seconds": 120,
        "time": "2:00",
        "label": "Factor 1: Temperature"
      },
      {
        "seconds": 149,
        "time": "2:29",
        "label": "Factor 2: Concentration & Pressure"
      },
      {
        "seconds": 181,
        "time": "3:01",
        "label": "Factor 3: Surface Area"
      },
      {
        "seconds": 225,
        "time": "3:45",
        "label": "Factor 4: Catalysts"
      },
      {
        "seconds": 244,
        "time": "4:04",
        "label": "How Catalysts Work (Reaction Profiles)"
      }
    ]
  },
  "JOnKsD-lc8Q": {
    "durationSeconds": 2875,
    "duration": "47:55",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Exponential form & Demoivre"
      },
      {
        "seconds": 102,
        "time": "1:42",
        "label": "Simplifying complex expressions"
      },
      {
        "seconds": 334,
        "time": "5:34",
        "label": "Using binomial expansion"
      },
      {
        "seconds": 771,
        "time": "12:51",
        "label": "Powers of trig functions"
      },
      {
        "seconds": 1025,
        "time": "17:05",
        "label": "Realizing the denominator"
      },
      {
        "seconds": 1338,
        "time": "22:18",
        "label": "Phase factors and conjugates"
      },
      {
        "seconds": 1586,
        "time": "26:26",
        "label": "Sums of infinite series"
      },
      {
        "seconds": 1787,
        "time": "29:47",
        "label": "Series analysis"
      },
      {
        "seconds": 2116,
        "time": "35:16",
        "label": "Roots of unity and numbers"
      },
      {
        "seconds": 2338,
        "time": "38:58",
        "label": "Geometrical applications"
      },
      {
        "seconds": 2650,
        "time": "44:10",
        "label": "Advanced geometrical roots"
      }
    ]
  },
  "JQEZaJX7NVQ": {
    "durationSeconds": 254,
    "duration": "4:14",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Nuclear Fission"
      },
      {
        "seconds": 27,
        "time": "0:27",
        "label": "Types of Nuclear Fission"
      },
      {
        "seconds": 58,
        "time": "0:58",
        "label": "How a Fission Chain Reaction Works"
      },
      {
        "seconds": 139,
        "time": "2:19",
        "label": "Controlling Fission in Nuclear Reactors"
      },
      {
        "seconds": 172,
        "time": "2:52",
        "label": "Pros and Cons of Nuclear Energy"
      }
    ]
  },
  "JRRBa-6cots": {
    "durationSeconds": 950,
    "duration": "15:50"
  },
  "JgBpRkyD_lg": {
    "durationSeconds": 1154,
    "duration": "19:14"
  },
  "JlHpbKf4JEU": {
    "durationSeconds": 1348,
    "duration": "22:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 170,
        "time": "2:50",
        "label": "llevo + period of time + gerund"
      },
      {
        "seconds": 272,
        "time": "4:32",
        "label": "I have been, llevo"
      },
      {
        "seconds": 293,
        "time": "4:53",
        "label": "ing, ando, iendo, Spanish gerund"
      },
      {
        "seconds": 352,
        "time": "5:52",
        "label": "Present of verb llevar"
      },
      {
        "seconds": 455,
        "time": "7:35",
        "label": "Verb llevar, Spanish conjugation"
      },
      {
        "seconds": 500,
        "time": "8:20",
        "label": "Examples with llevo, lleva, llevamos"
      },
      {
        "seconds": 628,
        "time": "10:28",
        "label": "Quick review Spanish gerund"
      },
      {
        "seconds": 843,
        "time": "14:03",
        "label": "Desde hace in Spanish"
      },
      {
        "seconds": 1060,
        "time": "17:40",
        "label": "Desde in Spanish"
      }
    ]
  },
  "JnUHFDty2qo": {
    "durationSeconds": 137,
    "duration": "2:17",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 32,
        "time": "0:32",
        "label": "Line of perfect equality"
      },
      {
        "seconds": 84,
        "time": "1:24",
        "label": "Brazil"
      },
      {
        "seconds": 102,
        "time": "1:42",
        "label": "Slovakia"
      }
    ]
  },
  "JpAiBg0hrfQ": {
    "durationSeconds": 637,
    "duration": "10:37",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Population dynamics"
      },
      {
        "seconds": 62,
        "time": "1:02",
        "label": "Geographic perspective"
      },
      {
        "seconds": 139,
        "time": "2:19",
        "label": "Malthus vs Boserup"
      },
      {
        "seconds": 226,
        "time": "3:46",
        "label": "Demographic transition"
      },
      {
        "seconds": 353,
        "time": "5:53",
        "label": "Population pyramids"
      },
      {
        "seconds": 426,
        "time": "7:06",
        "label": "Economic stagnation"
      },
      {
        "seconds": 480,
        "time": "8:00",
        "label": "Empowering women"
      },
      {
        "seconds": 560,
        "time": "9:20",
        "label": "Global disparities"
      }
    ]
  },
  "JuU7U8UggKs": {
    "durationSeconds": 1708,
    "duration": "28:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to halogens"
      },
      {
        "seconds": 198,
        "time": "3:18",
        "label": "Displacement reactions"
      },
      {
        "seconds": 400,
        "time": "6:40",
        "label": "Production and use of bleach"
      },
      {
        "seconds": 502,
        "time": "8:22",
        "label": "Water sterilization"
      },
      {
        "seconds": 657,
        "time": "10:57",
        "label": "Water treatment pros and cons"
      },
      {
        "seconds": 780,
        "time": "13:00",
        "label": "Halide reducing agents"
      },
      {
        "seconds": 865,
        "time": "14:25",
        "label": "Halide and sulfuric acid"
      },
      {
        "seconds": 1246,
        "time": "20:46",
        "label": "Testing for halide ions"
      },
      {
        "seconds": 1430,
        "time": "23:50",
        "label": "Group 2 flame tests"
      },
      {
        "seconds": 1481,
        "time": "24:41",
        "label": "Testing for ammonium and OH-"
      },
      {
        "seconds": 1534,
        "time": "25:34",
        "label": "Testing for anions"
      },
      {
        "seconds": 1614,
        "time": "26:54",
        "label": "Analytical testing order"
      }
    ]
  },
  "K-RvJQxqVQc": {
    "durationSeconds": 576,
    "duration": "9:36",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to socialization"
      },
      {
        "seconds": 62,
        "time": "1:02",
        "label": "Primary socialization"
      },
      {
        "seconds": 181,
        "time": "3:01",
        "label": "Secondary socialization"
      },
      {
        "seconds": 354,
        "time": "5:54",
        "label": "Media and socialization"
      },
      {
        "seconds": 435,
        "time": "7:15",
        "label": "Total institutions"
      }
    ]
  },
  "K9XaTFlb5Gw": {
    "durationSeconds": 252,
    "duration": "4:12",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Object-oriented languages - Part 3"
      },
      {
        "seconds": 10,
        "time": "0:10",
        "label": "Intro"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "Encapsulation"
      },
      {
        "seconds": 61,
        "time": "1:01",
        "label": "Private attributes and methods"
      },
      {
        "seconds": 112,
        "time": "1:52",
        "label": "Encapsulation example"
      },
      {
        "seconds": 224,
        "time": "3:44",
        "label": "Key question"
      },
      {
        "seconds": 236,
        "time": "3:56",
        "label": "Outro"
      }
    ]
  },
  "KJljOO48_vs": {
    "durationSeconds": 319,
    "duration": "5:19",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Compression methods"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "Intro"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "Lossy compression methods: MP3"
      },
      {
        "seconds": 69,
        "time": "1:09",
        "label": "Lossy compression methods: JPEG"
      },
      {
        "seconds": 110,
        "time": "1:50",
        "label": "Lossless compression methods: RLE"
      },
      {
        "seconds": 243,
        "time": "4:03",
        "label": "Summary"
      },
      {
        "seconds": 302,
        "time": "5:02",
        "label": "Outro"
      }
    ]
  },
  "KZlLiPR7ll4": {
    "durationSeconds": 373,
    "duration": "6:13",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 21,
        "time": "0:21",
        "label": "What is Depression?"
      },
      {
        "seconds": 97,
        "time": "1:37",
        "label": "Biological Explanation for Depression"
      },
      {
        "seconds": 121,
        "time": "2:01",
        "label": "Diathesis-Stress Model"
      },
      {
        "seconds": 148,
        "time": "2:28",
        "label": "Evidence for Biological Explanation (Caspi et al., 2003)"
      },
      {
        "seconds": 204,
        "time": "3:24",
        "label": "Biological Treatment for Depression (SSRIs)"
      },
      {
        "seconds": 226,
        "time": "3:46",
        "label": "Cognitive Explanation for Depression"
      },
      {
        "seconds": 235,
        "time": "3:55",
        "label": "Beck's Negative Cognitive Triad"
      },
      {
        "seconds": 303,
        "time": "5:03",
        "label": "Cognitive Treatment for Depression (CBT)"
      },
      {
        "seconds": 324,
        "time": "5:24",
        "label": "Combined Treatment Approach"
      }
    ]
  },
  "KaoRNDiFEmU": {
    "durationSeconds": 943,
    "duration": "15:43",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 13,
        "time": "0:13",
        "label": "Private & social"
      },
      {
        "seconds": 67,
        "time": "1:07",
        "label": "Marginal private benefit"
      },
      {
        "seconds": 124,
        "time": "2:04",
        "label": "Marginal social benefit"
      },
      {
        "seconds": 179,
        "time": "2:59",
        "label": "MPB equals MSB"
      },
      {
        "seconds": 228,
        "time": "3:48",
        "label": "MSB greater MPB"
      },
      {
        "seconds": 267,
        "time": "4:27",
        "label": "MPB less than MSB"
      },
      {
        "seconds": 315,
        "time": "5:15",
        "label": "Marginal private cost"
      },
      {
        "seconds": 330,
        "time": "5:30",
        "label": "Marginal social cost"
      },
      {
        "seconds": 356,
        "time": "5:56",
        "label": "MSC equals MPC"
      },
      {
        "seconds": 401,
        "time": "6:41",
        "label": "MSC greater MSC"
      },
      {
        "seconds": 437,
        "time": "7:17",
        "label": "MSC less than MPC"
      },
      {
        "seconds": 482,
        "time": "8:02",
        "label": "Allocative efficiency"
      },
      {
        "seconds": 570,
        "time": "9:30",
        "label": "e.g. - Positive consumption externalities"
      },
      {
        "seconds": 648,
        "time": "10:48",
        "label": "e.g. - Negative consumption externalities"
      },
      {
        "seconds": 728,
        "time": "12:08",
        "label": "e.g. - Positive production externalities"
      },
      {
        "seconds": 825,
        "time": "13:45",
        "label": "e.g. - Negative production externalities"
      }
    ]
  },
  "KbrqbW0um0Y": {
    "durationSeconds": 336,
    "duration": "5:36",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 34,
        "time": "0:34",
        "label": "Useful & Wasted Energy"
      },
      {
        "seconds": 75,
        "time": "1:15",
        "label": "How to Calculate Efficiency"
      },
      {
        "seconds": 102,
        "time": "1:42",
        "label": "Worked Example: Lamp Efficiency"
      },
      {
        "seconds": 195,
        "time": "3:15",
        "label": "Common Mistakes When Calculating Efficiency"
      },
      {
        "seconds": 232,
        "time": "3:52",
        "label": "Worked Example: Microwave Power Output"
      },
      {
        "seconds": 275,
        "time": "4:35",
        "label": "Waste Energy & 100% Efficiency"
      }
    ]
  },
  "KcMFFzDn2FE": {
    "durationSeconds": 266,
    "duration": "4:26",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Protein Structure"
      },
      {
        "seconds": 25,
        "time": "0:25",
        "label": "The Four Levels of Protein Structure"
      },
      {
        "seconds": 55,
        "time": "0:55",
        "label": "Primary Protein Structure and Peptide Bonds"
      },
      {
        "seconds": 77,
        "time": "1:17",
        "label": "Secondary Protein Structure: Alpha-Helix and Beta-Pleated Sheet"
      },
      {
        "seconds": 142,
        "time": "2:22",
        "label": "Tertiary Protein Structure and Chemical Bonds"
      },
      {
        "seconds": 182,
        "time": "3:02",
        "label": "Quaternary Protein Structure and Prosthetic Groups"
      }
    ]
  },
  "LI1CusL7Ceo": {
    "durationSeconds": 501,
    "duration": "8:21",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 80,
        "time": "1:20",
        "label": "Holden and JD"
      },
      {
        "seconds": 170,
        "time": "2:50",
        "label": "The Red Cap"
      },
      {
        "seconds": 335,
        "time": "5:35",
        "label": "The Holden"
      }
    ]
  },
  "LLfOrUH86_E": {
    "durationSeconds": 812,
    "duration": "13:32",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Chain Rule"
      },
      {
        "seconds": 254,
        "time": "4:14",
        "label": "Product Rule"
      },
      {
        "seconds": 560,
        "time": "9:20",
        "label": "Quotient Rule"
      }
    ]
  },
  "LUHGFLR2p8k": {
    "durationSeconds": 302,
    "duration": "5:02",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 20,
        "time": "0:20",
        "label": "What is Internal Energy?"
      },
      {
        "seconds": 62,
        "time": "1:02",
        "label": "How Heating Affects Internal Energy and Temperature"
      },
      {
        "seconds": 89,
        "time": "1:29",
        "label": "Defining Specific Heat Capacity"
      },
      {
        "seconds": 141,
        "time": "2:21",
        "label": "The Specific Heat Capacity Equation"
      },
      {
        "seconds": 169,
        "time": "2:49",
        "label": "Calculation Example"
      },
      {
        "seconds": 247,
        "time": "4:07",
        "label": "Practical Considerations: Energy Loss"
      }
    ]
  },
  "L_dE68iUg-k": {
    "durationSeconds": 333,
    "duration": "5:33",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to question 2"
      },
      {
        "seconds": 22,
        "time": "0:22",
        "label": "Understanding the question"
      },
      {
        "seconds": 58,
        "time": "0:58",
        "label": "Exam tips and time management"
      },
      {
        "seconds": 128,
        "time": "2:08",
        "label": "Analyzing specific effects"
      },
      {
        "seconds": 197,
        "time": "3:17",
        "label": "Extract analysis"
      },
      {
        "seconds": 268,
        "time": "4:28",
        "label": "Writing a top-level response"
      }
    ]
  },
  "LfweGr7Y8L4": {
    "durationSeconds": 401,
    "duration": "6:41",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 55,
        "time": "0:55",
        "label": "What is Cracking?"
      },
      {
        "seconds": 78,
        "time": "1:18",
        "label": "Types of Cracking"
      },
      {
        "seconds": 138,
        "time": "2:18",
        "label": "Balanced Equations for Cracking"
      },
      {
        "seconds": 216,
        "time": "3:36",
        "label": "Worked Example"
      },
      {
        "seconds": 295,
        "time": "4:55",
        "label": "Alkenes"
      },
      {
        "seconds": 332,
        "time": "5:32",
        "label": "Properties of Alkenes"
      }
    ]
  },
  "Lj_YByY4j64": {
    "durationSeconds": 653,
    "duration": "10:53",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "Concept of profitability"
      },
      {
        "seconds": 40,
        "time": "0:40",
        "label": "Concept of liquidity"
      },
      {
        "seconds": 62,
        "time": "1:02",
        "label": "Gross profit margin"
      },
      {
        "seconds": 138,
        "time": "2:18",
        "label": "Profit margin"
      },
      {
        "seconds": 218,
        "time": "3:38",
        "label": "Return on capital employed"
      },
      {
        "seconds": 281,
        "time": "4:41",
        "label": "Current ratio"
      },
      {
        "seconds": 313,
        "time": "5:13",
        "label": "Acid test ratio"
      },
      {
        "seconds": 356,
        "time": "5:56",
        "label": "Why and how accounts are used"
      }
    ]
  },
  "M4IE_jSK6lg": {
    "durationSeconds": 719,
    "duration": "11:59",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Exam changes overview"
      },
      {
        "seconds": 7,
        "time": "0:07",
        "label": "Question 5 structure"
      },
      {
        "seconds": 36,
        "time": "0:36",
        "label": "Mark scheme breakdown"
      },
      {
        "seconds": 66,
        "time": "1:06",
        "label": "Descriptive question focus"
      },
      {
        "seconds": 98,
        "time": "1:38",
        "label": "Using effective imagery"
      },
      {
        "seconds": 140,
        "time": "2:20",
        "label": "Building descriptive skills"
      },
      {
        "seconds": 260,
        "time": "4:20",
        "label": "Creating mood and atmosphere"
      },
      {
        "seconds": 326,
        "time": "5:26",
        "label": "Sample answer analysis"
      },
      {
        "seconds": 478,
        "time": "7:58",
        "label": "Conceptualizing ideas"
      },
      {
        "seconds": 541,
        "time": "9:01",
        "label": "Writing compelling content"
      },
      {
        "seconds": 597,
        "time": "9:57",
        "label": "Technical accuracy tips"
      }
    ]
  },
  "MEQ1YGxfAQ4": {
    "durationSeconds": 364,
    "duration": "6:04",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro to Moles, Concentration & Volume Formula"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "Units for Volume and Concentration"
      },
      {
        "seconds": 49,
        "time": "0:49",
        "label": "Example: Calculating Moles"
      },
      {
        "seconds": 83,
        "time": "1:23",
        "label": "Example: Calculating Concentration"
      },
      {
        "seconds": 124,
        "time": "2:04",
        "label": "Titration Calculations"
      }
    ]
  },
  "MPC2j6tZz-U": {
    "durationSeconds": 750,
    "duration": "12:30",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 34,
        "time": "0:34",
        "label": "salado, salty"
      },
      {
        "seconds": 52,
        "time": "0:52",
        "label": "dulce, sweet"
      },
      {
        "seconds": 102,
        "time": "1:42",
        "label": "amargo, bitter"
      },
      {
        "seconds": 127,
        "time": "2:07",
        "label": "picante, spicy"
      },
      {
        "seconds": 143,
        "time": "2:23",
        "label": "ácido, acid flavor"
      },
      {
        "seconds": 169,
        "time": "2:49",
        "label": "grasoso, greasy"
      },
      {
        "seconds": 193,
        "time": "3:13",
        "label": "simple, bland"
      },
      {
        "seconds": 204,
        "time": "3:24",
        "label": "sin sabor, without flavor, bland"
      },
      {
        "seconds": 279,
        "time": "4:39",
        "label": "Ser or Estar to describe flavors in Spanish"
      },
      {
        "seconds": 303,
        "time": "5:03",
        "label": "Using ser to describe flavors in Spanish"
      },
      {
        "seconds": 378,
        "time": "6:18",
        "label": "Using the verb estar to describe flavors in Spanish"
      },
      {
        "seconds": 406,
        "time": "6:46",
        "label": "La ensalada está muy salada - the salad is very salty"
      },
      {
        "seconds": 450,
        "time": "7:30",
        "label": "La comida rápida es salada, fast food is salty"
      },
      {
        "seconds": 485,
        "time": "8:05",
        "label": "Esta hamburguesa está salada - this burger is salty"
      },
      {
        "seconds": 524,
        "time": "8:44",
        "label": "Spanish edjectives that end with \"o\" and \"a\""
      },
      {
        "seconds": 594,
        "time": "9:54",
        "label": "Spanish adjectives that end with \"e\""
      },
      {
        "seconds": 661,
        "time": "11:01",
        "label": "My opinion about taco prices"
      },
      {
        "seconds": 704,
        "time": "11:44",
        "label": "Conclusion"
      }
    ]
  },
  "MSYw502dJNY": {
    "durationSeconds": 420,
    "duration": "7:00",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Why we read and write"
      },
      {
        "seconds": 146,
        "time": "2:26",
        "label": "Authorial intent"
      },
      {
        "seconds": 198,
        "time": "3:18",
        "label": "The challenge of communication"
      },
      {
        "seconds": 282,
        "time": "4:42",
        "label": "Critical reading for empathy"
      },
      {
        "seconds": 376,
        "time": "6:16",
        "label": "Looking ahead"
      }
    ]
  },
  "MSaY3K-vSJA": {
    "durationSeconds": 344,
    "duration": "5:44",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to brain structure and localisation of function"
      },
      {
        "seconds": 24,
        "time": "0:24",
        "label": "What localisation of brain function means"
      },
      {
        "seconds": 41,
        "time": "0:41",
        "label": "The four main lobes of the human brain"
      },
      {
        "seconds": 163,
        "time": "2:43",
        "label": "Contralateral brain control explained"
      },
      {
        "seconds": 184,
        "time": "3:04",
        "label": "Evidence supporting localisation of brain function"
      },
      {
        "seconds": 212,
        "time": "3:32",
        "label": "Phineas Gage frontal lobe damage case study"
      },
      {
        "seconds": 271,
        "time": "4:31",
        "label": "Louis Victor Leborgne Broca's area case study"
      }
    ]
  },
  "MTxNPBupKMo": {
    "durationSeconds": 441,
    "duration": "7:21",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introto Percentage Increases and Decreases"
      },
      {
        "seconds": 20,
        "time": "0:20",
        "label": "Two Methods Overview"
      },
      {
        "seconds": 37,
        "time": "0:37",
        "label": "Method 1: Simple Calculation (Increase Example)"
      },
      {
        "seconds": 93,
        "time": "1:33",
        "label": "Method 1: Simple Calculation (Decrease Example)"
      },
      {
        "seconds": 133,
        "time": "2:13",
        "label": "Method 1: Contextual Example"
      },
      {
        "seconds": 206,
        "time": "3:26",
        "label": "Method 2: Multiplier Method Introduction"
      },
      {
        "seconds": 241,
        "time": "4:01",
        "label": "Multiplier Method (Increase Example 1)"
      },
      {
        "seconds": 278,
        "time": "4:38",
        "label": "Multiplier Method (Increase Example 2)"
      },
      {
        "seconds": 309,
        "time": "5:09",
        "label": "Multiplier Method (Decrease Example)"
      },
      {
        "seconds": 343,
        "time": "5:43",
        "label": "Multiplier Method: Percentages less than 10"
      },
      {
        "seconds": 395,
        "time": "6:35",
        "label": "Multiplier Method: Increases over 100"
      }
    ]
  },
  "MdU44WeiLps": {
    "durationSeconds": 279,
    "duration": "4:39",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 20,
        "time": "0:20",
        "label": "What Ions Are"
      },
      {
        "seconds": 74,
        "time": "1:14",
        "label": "How Ionic Bonds Form"
      },
      {
        "seconds": 123,
        "time": "2:03",
        "label": "Dot & Cross Diagrams"
      },
      {
        "seconds": 167,
        "time": "2:47",
        "label": "Worked Example: Magnesium Chloride"
      }
    ]
  },
  "MeHuy4OAuus": {
    "durationSeconds": 362,
    "duration": "6:02"
  },
  "MqEZQjXXB0Y": {
    "durationSeconds": 759,
    "duration": "12:39",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 16,
        "time": "0:16",
        "label": "Globalisation"
      },
      {
        "seconds": 124,
        "time": "2:04",
        "label": "Tariffs"
      },
      {
        "seconds": 155,
        "time": "2:35",
        "label": "Quotas"
      },
      {
        "seconds": 193,
        "time": "3:13",
        "label": "Multinational companies"
      },
      {
        "seconds": 249,
        "time": "4:09",
        "label": "MNC advantages"
      },
      {
        "seconds": 289,
        "time": "4:49",
        "label": "MNC disadvantages"
      },
      {
        "seconds": 338,
        "time": "5:38",
        "label": "Exchange rates"
      },
      {
        "seconds": 349,
        "time": "5:49",
        "label": "Examples of exchange rates"
      },
      {
        "seconds": 439,
        "time": "7:19",
        "label": "Currency appreciation for exports"
      },
      {
        "seconds": 466,
        "time": "7:46",
        "label": "Currency appreciation for imports"
      },
      {
        "seconds": 492,
        "time": "8:12",
        "label": "Currency depreciation for exports"
      },
      {
        "seconds": 516,
        "time": "8:36",
        "label": "Currency depreciation for imports"
      },
      {
        "seconds": 541,
        "time": "9:01",
        "label": "Solved exam questions"
      }
    ]
  },
  "MvirrJr9aTU": {
    "durationSeconds": 484,
    "duration": "8:04",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Understanding top band AQA"
      },
      {
        "seconds": 63,
        "time": "1:03",
        "label": "Analyzing the exam question"
      },
      {
        "seconds": 104,
        "time": "1:44",
        "label": "Using extended metaphors"
      },
      {
        "seconds": 352,
        "time": "5:52",
        "label": "Tips for effective metaphors"
      },
      {
        "seconds": 469,
        "time": "7:49",
        "label": "Practice question conclusion"
      }
    ]
  },
  "My14mZa-eq8": {
    "durationSeconds": 744,
    "duration": "12:24",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Hamlet"
      },
      {
        "seconds": 62,
        "time": "1:02",
        "label": "Origins and History"
      },
      {
        "seconds": 122,
        "time": "2:02",
        "label": "Versions of the play"
      },
      {
        "seconds": 213,
        "time": "3:33",
        "label": "Plot summary"
      },
      {
        "seconds": 326,
        "time": "5:26",
        "label": "Surveillance in Elsinore"
      },
      {
        "seconds": 421,
        "time": "7:01",
        "label": "Doubling and mirrors"
      },
      {
        "seconds": 521,
        "time": "8:41",
        "label": "Vengeance and justice"
      },
      {
        "seconds": 680,
        "time": "11:20",
        "label": "Conclusion"
      }
    ]
  },
  "N61yojktcH8": {
    "durationSeconds": 1092,
    "duration": "18:12",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Recursion"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "Intro"
      },
      {
        "seconds": 14,
        "time": "0:14",
        "label": "A note about these videos"
      },
      {
        "seconds": 59,
        "time": "0:59",
        "label": "What is recursion?"
      },
      {
        "seconds": 109,
        "time": "1:49",
        "label": "Factorial"
      },
      {
        "seconds": 147,
        "time": "2:27",
        "label": "A program to calculate n! - Iteration"
      },
      {
        "seconds": 283,
        "time": "4:43",
        "label": "A program to calculate n! - Recursion"
      },
      {
        "seconds": 969,
        "time": "16:09",
        "label": "Iteration vs recursion"
      },
      {
        "seconds": 1063,
        "time": "17:43",
        "label": "Key questions"
      },
      {
        "seconds": 1075,
        "time": "17:55",
        "label": "Outro"
      }
    ]
  },
  "N6aOk0SiHgI": {
    "durationSeconds": 224,
    "duration": "3:44",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Finnish independence"
      },
      {
        "seconds": 18,
        "time": "0:18",
        "label": "The road to conflict"
      },
      {
        "seconds": 49,
        "time": "0:49",
        "label": "Wars with the USSR"
      },
      {
        "seconds": 86,
        "time": "1:26",
        "label": "Post-war territorial loss"
      },
      {
        "seconds": 133,
        "time": "2:13",
        "label": "Policy of Finlandization"
      },
      {
        "seconds": 168,
        "time": "2:48",
        "label": "Cold War survival"
      },
      {
        "seconds": 194,
        "time": "3:14",
        "label": "Credits"
      }
    ]
  },
  "N7CH7P79msY": {
    "durationSeconds": 369,
    "duration": "6:09",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 22,
        "time": "0:22",
        "label": "Overconsumption"
      },
      {
        "seconds": 74,
        "time": "1:14",
        "label": "Welfare loss"
      },
      {
        "seconds": 153,
        "time": "2:33",
        "label": "Tax"
      },
      {
        "seconds": 214,
        "time": "3:34",
        "label": "Government revenue"
      },
      {
        "seconds": 246,
        "time": "4:06",
        "label": "Not enough?"
      },
      {
        "seconds": 303,
        "time": "5:03",
        "label": "Taxing the consumers?"
      }
    ]
  },
  "NBw5s7cuwMc": {
    "durationSeconds": 268,
    "duration": "4:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 25,
        "time": "0:25",
        "label": "What is the Reactivity Series?"
      },
      {
        "seconds": 99,
        "time": "1:39",
        "label": "Reactions with Acid"
      },
      {
        "seconds": 172,
        "time": "2:52",
        "label": "Reactions with Water"
      },
      {
        "seconds": 201,
        "time": "3:21",
        "label": "Displacement Reactions"
      }
    ]
  },
  "NVnnIjUbXNQ": {
    "durationSeconds": 367,
    "duration": "6:07",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 32,
        "time": "0:32",
        "label": "Element Symbols, Atomic and Mass Numbers"
      },
      {
        "seconds": 80,
        "time": "1:20",
        "label": "Periods"
      },
      {
        "seconds": 98,
        "time": "1:38",
        "label": "Groups"
      },
      {
        "seconds": 140,
        "time": "2:20",
        "label": "Outer Shell Electrons and Group Behaviour"
      },
      {
        "seconds": 180,
        "time": "3:00",
        "label": "Group 1 Elements: Alkali Metals"
      },
      {
        "seconds": 217,
        "time": "3:37",
        "label": "Group 7 Elements: Halogens"
      },
      {
        "seconds": 228,
        "time": "3:48",
        "label": "Group 0 Elements: Noble Gases"
      },
      {
        "seconds": 262,
        "time": "4:22",
        "label": "Metals and Non-Metals"
      },
      {
        "seconds": 281,
        "time": "4:41",
        "label": "Transition Metals"
      },
      {
        "seconds": 301,
        "time": "5:01",
        "label": "Variations in Periodic Table Layouts"
      }
    ]
  },
  "N_cfOY6lobQ": {
    "durationSeconds": 524,
    "duration": "8:44",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 27,
        "time": "0:27",
        "label": "Language"
      },
      {
        "seconds": 125,
        "time": "2:05",
        "label": "Structure Form"
      }
    ]
  },
  "Nn4ke02sW8Q": {
    "durationSeconds": 413,
    "duration": "6:53",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 25,
        "time": "0:25",
        "label": "Structure of the Gas Exchange System"
      },
      {
        "seconds": 145,
        "time": "2:25",
        "label": "How Gas Exchange Happens in the Alveoli"
      },
      {
        "seconds": 247,
        "time": "4:07",
        "label": "Adaptations of the Alveoli"
      },
      {
        "seconds": 286,
        "time": "4:46",
        "label": "How to Calculate Breathing Rate"
      },
      {
        "seconds": 382,
        "time": "6:22",
        "label": "Outro"
      }
    ]
  },
  "Nvy1sEKrtYU": {
    "durationSeconds": 833,
    "duration": "13:53",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 22,
        "time": "0:22",
        "label": "Unlimited wants exceeding finite resources"
      },
      {
        "seconds": 53,
        "time": "0:53",
        "label": "The concept of scarcity"
      },
      {
        "seconds": 164,
        "time": "2:44",
        "label": "What to produce"
      },
      {
        "seconds": 189,
        "time": "3:09",
        "label": "How to produce"
      },
      {
        "seconds": 207,
        "time": "3:27",
        "label": "Who to produce for"
      },
      {
        "seconds": 228,
        "time": "3:48",
        "label": "Economic good"
      },
      {
        "seconds": 245,
        "time": "4:05",
        "label": "Free good"
      },
      {
        "seconds": 266,
        "time": "4:26",
        "label": "Factors of production"
      },
      {
        "seconds": 283,
        "time": "4:43",
        "label": "Capital"
      },
      {
        "seconds": 354,
        "time": "5:54",
        "label": "Enterprise"
      },
      {
        "seconds": 381,
        "time": "6:21",
        "label": "Land"
      },
      {
        "seconds": 429,
        "time": "7:09",
        "label": "Labour"
      },
      {
        "seconds": 472,
        "time": "7:52",
        "label": "Quantity and quality of enterprise"
      },
      {
        "seconds": 503,
        "time": "8:23",
        "label": "Quantity and quality of land"
      },
      {
        "seconds": 526,
        "time": "8:46",
        "label": "Quantity and quality of capital"
      },
      {
        "seconds": 543,
        "time": "9:03",
        "label": "Quantity and quality of labour"
      },
      {
        "seconds": 573,
        "time": "9:33",
        "label": "Opportunity cost"
      },
      {
        "seconds": 598,
        "time": "9:58",
        "label": "Opportunity cost consumers"
      },
      {
        "seconds": 621,
        "time": "10:21",
        "label": "Opportunity cost workers"
      },
      {
        "seconds": 648,
        "time": "10:48",
        "label": "Opportunity cost producers"
      },
      {
        "seconds": 669,
        "time": "11:09",
        "label": "Opportunity cost Governments"
      },
      {
        "seconds": 689,
        "time": "11:29",
        "label": "Production possibility curves"
      },
      {
        "seconds": 740,
        "time": "12:20",
        "label": "Movement along the curve"
      },
      {
        "seconds": 770,
        "time": "12:50",
        "label": "Shifting the curve"
      }
    ]
  },
  "O4nwUqQodAg": {
    "durationSeconds": 369,
    "duration": "6:09",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Paging, segmentation and virtual memory"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "Intro"
      },
      {
        "seconds": 14,
        "time": "0:14",
        "label": "Memory management"
      },
      {
        "seconds": 109,
        "time": "1:49",
        "label": "Paging"
      },
      {
        "seconds": 159,
        "time": "2:39",
        "label": "Segmentation"
      },
      {
        "seconds": 215,
        "time": "3:35",
        "label": "Paging vs segmentation"
      },
      {
        "seconds": 228,
        "time": "3:48",
        "label": "Memory management and virtual memory"
      },
      {
        "seconds": 342,
        "time": "5:42",
        "label": "Key question"
      },
      {
        "seconds": 352,
        "time": "5:52",
        "label": "Outro"
      }
    ]
  },
  "OCZSFmHnNI4": {
    "durationSeconds": 274,
    "duration": "4:34",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro & Example"
      },
      {
        "seconds": 25,
        "time": "0:25",
        "label": "What is Inverse Proportionality?"
      },
      {
        "seconds": 43,
        "time": "0:43",
        "label": "Proportional Change"
      },
      {
        "seconds": 65,
        "time": "1:05",
        "label": "Graphical Representation"
      },
      {
        "seconds": 101,
        "time": "1:41",
        "label": "Algebraic Representation"
      },
      {
        "seconds": 133,
        "time": "2:13",
        "label": "The Equation (Constant of Proportionality)"
      },
      {
        "seconds": 174,
        "time": "2:54",
        "label": "Using the Equation (Example 1)"
      },
      {
        "seconds": 191,
        "time": "3:11",
        "label": "Using the Equation (Example 2)"
      },
      {
        "seconds": 209,
        "time": "3:29",
        "label": "Summary"
      }
    ]
  },
  "OLhPDVAlosk": {
    "durationSeconds": 636,
    "duration": "10:36",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 88,
        "time": "1:28",
        "label": "Defining features"
      },
      {
        "seconds": 168,
        "time": "2:48",
        "label": "The role of mediational processes"
      },
      {
        "seconds": 356,
        "time": "5:56",
        "label": "Bandura’s research"
      },
      {
        "seconds": 457,
        "time": "7:37",
        "label": "Evaluations"
      },
      {
        "seconds": 601,
        "time": "10:01",
        "label": "Outro"
      }
    ]
  },
  "ON4oIKza7bw": {
    "durationSeconds": 675,
    "duration": "11:15"
  },
  "OObvIrzIfbA": {
    "durationSeconds": 698,
    "duration": "11:38",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Dynamo effect & Fleming's right hand rule"
      },
      {
        "seconds": 163,
        "time": "2:43",
        "label": "Lenz's law"
      }
    ]
  },
  "OVRixfameGY": {
    "durationSeconds": 335,
    "duration": "5:35",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Mark"
      },
      {
        "seconds": 68,
        "time": "1:08",
        "label": "Who is Jesus?"
      },
      {
        "seconds": 123,
        "time": "2:03",
        "label": "The pivotal center"
      },
      {
        "seconds": 183,
        "time": "3:03",
        "label": "How Jesus became King"
      },
      {
        "seconds": 232,
        "time": "3:52",
        "label": "The abrupt ending"
      },
      {
        "seconds": 297,
        "time": "4:57",
        "label": "Conclusion"
      }
    ]
  },
  "OZopG-lWm_w": {
    "durationSeconds": 432,
    "duration": "7:12",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "Supply-side policies"
      },
      {
        "seconds": 44,
        "time": "0:44",
        "label": "Education and training"
      },
      {
        "seconds": 67,
        "time": "1:07",
        "label": "Infrastructure spending"
      },
      {
        "seconds": 95,
        "time": "1:35",
        "label": "Labour market reforms"
      },
      {
        "seconds": 126,
        "time": "2:06",
        "label": "Reform of trade unions"
      },
      {
        "seconds": 160,
        "time": "2:40",
        "label": "National minimum wage"
      },
      {
        "seconds": 184,
        "time": "3:04",
        "label": "Deregulation"
      },
      {
        "seconds": 208,
        "time": "3:28",
        "label": "Low taxes"
      },
      {
        "seconds": 249,
        "time": "4:09",
        "label": "Privatisation"
      },
      {
        "seconds": 293,
        "time": "4:53",
        "label": "Full employment"
      },
      {
        "seconds": 311,
        "time": "5:11",
        "label": "Economic growth"
      },
      {
        "seconds": 328,
        "time": "5:28",
        "label": "Stable prices"
      },
      {
        "seconds": 358,
        "time": "5:58",
        "label": "Balance of payments stability"
      },
      {
        "seconds": 374,
        "time": "6:14",
        "label": "Redistribution of income"
      },
      {
        "seconds": 402,
        "time": "6:42",
        "label": "Environment"
      }
    ]
  },
  "Ojo8-GhhQcA": {
    "durationSeconds": 994,
    "duration": "16:34",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The depression in Europe"
      },
      {
        "seconds": 37,
        "time": "0:37",
        "label": "Economic collapse and impact"
      },
      {
        "seconds": 142,
        "time": "2:22",
        "label": "Rise of European dictators"
      },
      {
        "seconds": 185,
        "time": "3:05",
        "label": "Stalin's Soviet Union"
      },
      {
        "seconds": 350,
        "time": "5:50",
        "label": "Soviet industrialization"
      },
      {
        "seconds": 443,
        "time": "7:23",
        "label": "Hitler consolidates power"
      },
      {
        "seconds": 558,
        "time": "9:18",
        "label": "Nazi persecution and policies"
      },
      {
        "seconds": 726,
        "time": "12:06",
        "label": "Authoritarian expansionism"
      },
      {
        "seconds": 816,
        "time": "13:36",
        "label": "Global instability and war"
      }
    ]
  },
  "OlIwGb7bSOI": {
    "durationSeconds": 313,
    "duration": "5:13",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to new exam"
      },
      {
        "seconds": 29,
        "time": "0:29",
        "label": "Question format breakdown"
      },
      {
        "seconds": 63,
        "time": "1:03",
        "label": "Analyzing the source text"
      },
      {
        "seconds": 111,
        "time": "1:51",
        "label": "Tackling question parts"
      },
      {
        "seconds": 182,
        "time": "3:02",
        "label": "Time management strategies"
      },
      {
        "seconds": 207,
        "time": "3:27",
        "label": "Handling implicit questions"
      },
      {
        "seconds": 258,
        "time": "4:18",
        "label": "Revision resources"
      }
    ]
  },
  "OobdxjpOOJM": {
    "durationSeconds": 320,
    "duration": "5:20",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "The market economic system"
      },
      {
        "seconds": 39,
        "time": "0:39",
        "label": "Advantages"
      },
      {
        "seconds": 63,
        "time": "1:03",
        "label": "Disadvantages"
      },
      {
        "seconds": 88,
        "time": "1:28",
        "label": "Market failure and government intervention"
      },
      {
        "seconds": 99,
        "time": "1:39",
        "label": "Public goods"
      },
      {
        "seconds": 117,
        "time": "1:57",
        "label": "Under provision of public goods"
      },
      {
        "seconds": 165,
        "time": "2:45",
        "label": "Merit goods"
      },
      {
        "seconds": 201,
        "time": "3:21",
        "label": "Under production of merit goods"
      },
      {
        "seconds": 222,
        "time": "3:42",
        "label": "Demerit goods"
      },
      {
        "seconds": 252,
        "time": "4:12",
        "label": "Over consumption of demerit goods"
      },
      {
        "seconds": 267,
        "time": "4:27",
        "label": "Monopoly power"
      },
      {
        "seconds": 286,
        "time": "4:46",
        "label": "Abuse of monopoly power"
      }
    ]
  },
  "OxlQSEwKcgQ": {
    "durationSeconds": 312,
    "duration": "5:12",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 47,
        "time": "0:47",
        "label": "Causes of the Revolution"
      },
      {
        "seconds": 102,
        "time": "1:42",
        "label": "Key Events"
      },
      {
        "seconds": 199,
        "time": "3:19",
        "label": "Impacts Legacy"
      }
    ]
  },
  "PB97svr7Ye8": {
    "durationSeconds": 279,
    "duration": "4:39",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro to Microscopy"
      },
      {
        "seconds": 23,
        "time": "0:23",
        "label": "Parts of a Light Microscope"
      },
      {
        "seconds": 84,
        "time": "1:24",
        "label": "Object vs Image"
      },
      {
        "seconds": 130,
        "time": "2:10",
        "label": "How Light Microscopes Work"
      },
      {
        "seconds": 168,
        "time": "2:48",
        "label": "Magnification"
      },
      {
        "seconds": 200,
        "time": "3:20",
        "label": "Resolution"
      }
    ]
  },
  "PM0waJKKOLc": {
    "durationSeconds": 606,
    "duration": "10:06",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 38,
        "time": "0:38",
        "label": "I had not done something in Spanish"
      },
      {
        "seconds": 90,
        "time": "1:30",
        "label": "No había tenido tiempo"
      },
      {
        "seconds": 140,
        "time": "2:20",
        "label": "No había tomado el autobús"
      },
      {
        "seconds": 189,
        "time": "3:09",
        "label": "No había salido contigo"
      },
      {
        "seconds": 216,
        "time": "3:36",
        "label": "No había visto esta película"
      },
      {
        "seconds": 257,
        "time": "4:17",
        "label": "Past participle endings in Spanish"
      },
      {
        "seconds": 330,
        "time": "5:30",
        "label": "I had not done something or someone in Spanish"
      },
      {
        "seconds": 419,
        "time": "6:59",
        "label": "I had not seen you or him or her in Spanish"
      }
    ]
  },
  "PUVXpKDzDN0": {
    "durationSeconds": 420,
    "duration": "7:00",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "Circular flow"
      },
      {
        "seconds": 61,
        "time": "1:01",
        "label": "Financial sector"
      },
      {
        "seconds": 114,
        "time": "1:54",
        "label": "Government"
      },
      {
        "seconds": 158,
        "time": "2:38",
        "label": "Foreign exchange"
      },
      {
        "seconds": 201,
        "time": "3:21",
        "label": "Economic cycle"
      },
      {
        "seconds": 267,
        "time": "4:27",
        "label": "Recession"
      },
      {
        "seconds": 310,
        "time": "5:10",
        "label": "Trough"
      },
      {
        "seconds": 350,
        "time": "5:50",
        "label": "Recovery"
      },
      {
        "seconds": 376,
        "time": "6:16",
        "label": "Peak"
      }
    ]
  },
  "PUo0zoEdHl8": {
    "durationSeconds": 408,
    "duration": "6:48"
  },
  "PVbuTBS4Sqc": {
    "durationSeconds": 188,
    "duration": "3:08",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Packet switching"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "Intro"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "Packet switching"
      },
      {
        "seconds": 22,
        "time": "0:22",
        "label": "5 step process: Step 1"
      },
      {
        "seconds": 28,
        "time": "0:28",
        "label": "Step 2"
      },
      {
        "seconds": 33,
        "time": "0:33",
        "label": "Step 3"
      },
      {
        "seconds": 43,
        "time": "0:43",
        "label": "Step 4"
      },
      {
        "seconds": 49,
        "time": "0:49",
        "label": "Step 5"
      },
      {
        "seconds": 59,
        "time": "0:59",
        "label": "Packet switching example"
      },
      {
        "seconds": 76,
        "time": "1:16",
        "label": "Advantages of packet switching"
      },
      {
        "seconds": 101,
        "time": "1:41",
        "label": "Disadvantages of packet switching"
      },
      {
        "seconds": 120,
        "time": "2:00",
        "label": "Summary"
      },
      {
        "seconds": 130,
        "time": "2:10",
        "label": "Going beyond the IGCSE specification"
      },
      {
        "seconds": 140,
        "time": "2:20",
        "label": "Packet switching"
      },
      {
        "seconds": 171,
        "time": "2:51",
        "label": "Outro"
      }
    ]
  },
  "PYcc52nSOIQ": {
    "durationSeconds": 510,
    "duration": "8:30",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 56,
        "time": "0:56",
        "label": "Changes in trade restrictions"
      },
      {
        "seconds": 91,
        "time": "1:31",
        "label": "Changes in transport costs"
      },
      {
        "seconds": 126,
        "time": "2:06",
        "label": "Changes in communication costs"
      },
      {
        "seconds": 163,
        "time": "2:43",
        "label": "Movements of multinational companies"
      },
      {
        "seconds": 193,
        "time": "3:13",
        "label": "Effect on international trade"
      },
      {
        "seconds": 221,
        "time": "3:41",
        "label": "Effect on competition"
      },
      {
        "seconds": 261,
        "time": "4:21",
        "label": "Effect on the environment"
      },
      {
        "seconds": 292,
        "time": "4:52",
        "label": "Effect on migration"
      },
      {
        "seconds": 329,
        "time": "5:29",
        "label": "Effect on income distribution"
      },
      {
        "seconds": 353,
        "time": "5:53",
        "label": "Effect on economic development"
      },
      {
        "seconds": 384,
        "time": "6:24",
        "label": "Multinational companies"
      },
      {
        "seconds": 412,
        "time": "6:52",
        "label": "Advantages (MNC)"
      },
      {
        "seconds": 476,
        "time": "7:56",
        "label": "Disadvantages (MNC)"
      }
    ]
  },
  "PaeXsm5HGJs": {
    "durationSeconds": 628,
    "duration": "10:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "CISC vs RISC"
      },
      {
        "seconds": 8,
        "time": "0:08",
        "label": "Intro"
      },
      {
        "seconds": 13,
        "time": "0:13",
        "label": "What is an instruction set?"
      },
      {
        "seconds": 44,
        "time": "0:44",
        "label": "Multiplying two numbers in memory"
      },
      {
        "seconds": 126,
        "time": "2:06",
        "label": "Complex Instruction Set Computer (CISC)"
      },
      {
        "seconds": 241,
        "time": "4:01",
        "label": "Reduced Instruction Set Computer (RISC)"
      },
      {
        "seconds": 387,
        "time": "6:27",
        "label": "CISC vs RISC"
      },
      {
        "seconds": 404,
        "time": "6:44",
        "label": "Key question"
      },
      {
        "seconds": 415,
        "time": "6:55",
        "label": "Going beyond the specification"
      },
      {
        "seconds": 428,
        "time": "7:08",
        "label": "The performance equation"
      },
      {
        "seconds": 476,
        "time": "7:56",
        "label": "Architecture implementation in numbers"
      },
      {
        "seconds": 519,
        "time": "8:39",
        "label": "RISC roadblocks"
      },
      {
        "seconds": 566,
        "time": "9:26",
        "label": "The end of CISC...?"
      },
      {
        "seconds": 611,
        "time": "10:11",
        "label": "Outro"
      }
    ]
  },
  "Pb-bWkWvyeY": {
    "durationSeconds": 333,
    "duration": "5:33",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Mastering question one"
      },
      {
        "seconds": 65,
        "time": "1:05",
        "label": "Analyzing language"
      },
      {
        "seconds": 102,
        "time": "1:42",
        "label": "Structural analysis techniques"
      },
      {
        "seconds": 194,
        "time": "3:14",
        "label": "Evaluative question strategy"
      },
      {
        "seconds": 249,
        "time": "4:09",
        "label": "Creative writing accuracy"
      }
    ]
  },
  "Pd6E38FfuMg": {
    "durationSeconds": 954,
    "duration": "15:54",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "REVOLUTION"
      },
      {
        "seconds": 96,
        "time": "1:36",
        "label": "COMMITTEE FOR PUBLIC SAFETY"
      },
      {
        "seconds": 157,
        "time": "2:37",
        "label": "THE DIRECTORY"
      },
      {
        "seconds": 174,
        "time": "2:54",
        "label": "FIRST CONSUL"
      },
      {
        "seconds": 180,
        "time": "3:00",
        "label": "THE CONCORDAT OF 1801"
      },
      {
        "seconds": 222,
        "time": "3:42",
        "label": "PLEBISCITE"
      },
      {
        "seconds": 323,
        "time": "5:23",
        "label": "CODE NAPOLÉON"
      },
      {
        "seconds": 543,
        "time": "9:03",
        "label": "BATTLE OF AUSTERLITZ"
      },
      {
        "seconds": 634,
        "time": "10:34",
        "label": "JOSEPH BONAPARTE"
      },
      {
        "seconds": 639,
        "time": "10:39",
        "label": "ARTHUR WELLESLEY"
      },
      {
        "seconds": 655,
        "time": "10:55",
        "label": "FRANCISCO GOYA"
      },
      {
        "seconds": 816,
        "time": "13:36",
        "label": "JULY 15, 1815"
      }
    ]
  },
  "Pe9iewI17Hc": {
    "durationSeconds": 504,
    "duration": "8:24",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "Economic growth"
      },
      {
        "seconds": 78,
        "time": "1:18",
        "label": "Full employment / low unemployment"
      },
      {
        "seconds": 143,
        "time": "2:23",
        "label": "Stable prices / low inflation"
      },
      {
        "seconds": 192,
        "time": "3:12",
        "label": "Balance of payments stability"
      },
      {
        "seconds": 243,
        "time": "4:03",
        "label": "Redistribution of income"
      },
      {
        "seconds": 321,
        "time": "5:21",
        "label": "Environmental sustainability"
      },
      {
        "seconds": 389,
        "time": "6:29",
        "label": "Full employment - stable prices"
      },
      {
        "seconds": 420,
        "time": "7:00",
        "label": "Full employment - Balance of payments"
      },
      {
        "seconds": 454,
        "time": "7:34",
        "label": "Economic growth - environmental sustainability"
      }
    ]
  },
  "PhA4a_jHiMg": {
    "durationSeconds": 371,
    "duration": "6:11",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Exam strategy overview"
      },
      {
        "seconds": 20,
        "time": "0:20",
        "label": "Analyzing whole text context"
      },
      {
        "seconds": 138,
        "time": "2:18",
        "label": "Character progression"
      },
      {
        "seconds": 182,
        "time": "3:02",
        "label": "Positioning and irony"
      },
      {
        "seconds": 332,
        "time": "5:32",
        "label": "Structural juxtaposition"
      },
      {
        "seconds": 360,
        "time": "6:00",
        "label": "Conclusion"
      }
    ]
  },
  "PnvZ39gvDxo": {
    "durationSeconds": 327,
    "duration": "5:27",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to the Bystander Effect"
      },
      {
        "seconds": 20,
        "time": "0:20",
        "label": "What is Prosocial Behaviour?"
      },
      {
        "seconds": 37,
        "time": "0:37",
        "label": "What is the Bystander Effect?"
      },
      {
        "seconds": 104,
        "time": "1:44",
        "label": "Latané & Darley (1968) Smoky Room Study"
      },
      {
        "seconds": 183,
        "time": "3:03",
        "label": "Factors Influencing Bystanders: The Cost-Reward Model"
      },
      {
        "seconds": 223,
        "time": "3:43",
        "label": "Piliavin (1969) Subway Study"
      }
    ]
  },
  "PxDfkq3FMaw": {
    "durationSeconds": 1713,
    "duration": "28:33",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 10,
        "time": "0:10",
        "label": "What are vectors?"
      },
      {
        "seconds": 63,
        "time": "1:03",
        "label": "Vector notation"
      },
      {
        "seconds": 225,
        "time": "3:45",
        "label": "Example 1 - Finding Vectors"
      },
      {
        "seconds": 429,
        "time": "7:09",
        "label": "Example 2 - Using Midpoints"
      },
      {
        "seconds": 658,
        "time": "10:58",
        "label": "Example 3 - Using Ratios"
      },
      {
        "seconds": 980,
        "time": "16:20",
        "label": "How do we know vectors are parallel?"
      },
      {
        "seconds": 1095,
        "time": "18:15",
        "label": "Example 4 - Showing vectors are parallel"
      },
      {
        "seconds": 1229,
        "time": "20:29",
        "label": "Showing points form a straight line (collinear)"
      },
      {
        "seconds": 1310,
        "time": "21:50",
        "label": "Example 5 - Showing points form a straight line"
      },
      {
        "seconds": 1461,
        "time": "24:21",
        "label": "Example 6 - Equation with equating coeffcients"
      }
    ]
  },
  "Q0BrP8bqj0c": {
    "durationSeconds": 498,
    "duration": "8:18",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to the Bible"
      },
      {
        "seconds": 48,
        "time": "0:48",
        "label": "Structure of the New Testament"
      },
      {
        "seconds": 108,
        "time": "1:48",
        "label": "The Old Testament narrative"
      },
      {
        "seconds": 172,
        "time": "2:52",
        "label": "Israel and the promise"
      },
      {
        "seconds": 266,
        "time": "4:26",
        "label": "Jesus and the Kingdom"
      },
      {
        "seconds": 350,
        "time": "5:50",
        "label": "The Church and the letters"
      },
      {
        "seconds": 419,
        "time": "6:59",
        "label": "Revelation and conclusion"
      }
    ]
  },
  "QFrzGhlRAkw": {
    "durationSeconds": 514,
    "duration": "8:34",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The failure of Versailles"
      },
      {
        "seconds": 42,
        "time": "0:42",
        "label": "Germany's defeat in WWI"
      },
      {
        "seconds": 114,
        "time": "1:54",
        "label": "Conflicting allied interests"
      },
      {
        "seconds": 173,
        "time": "2:53",
        "label": "Negotiating the peace treaty"
      },
      {
        "seconds": 233,
        "time": "3:53",
        "label": "The terms of the treaty"
      },
      {
        "seconds": 284,
        "time": "4:44",
        "label": "Unraveling of the peace"
      },
      {
        "seconds": 346,
        "time": "5:46",
        "label": "The decline of enforcement"
      },
      {
        "seconds": 417,
        "time": "6:57",
        "label": "Road to the Second World War"
      }
    ]
  },
  "QH-7X5STCO4": {
    "durationSeconds": 241,
    "duration": "4:01",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 21,
        "time": "0:21",
        "label": "Test for Chlorine"
      },
      {
        "seconds": 87,
        "time": "1:27",
        "label": "Test for Oxygen"
      },
      {
        "seconds": 118,
        "time": "1:58",
        "label": "Test for Hydrogen"
      },
      {
        "seconds": 144,
        "time": "2:24",
        "label": "Test for Carbon Dioxide"
      },
      {
        "seconds": 189,
        "time": "3:09",
        "label": "Recap"
      }
    ]
  },
  "QgffZbGnBvg": {
    "durationSeconds": 610,
    "duration": "10:10",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The use of the three basic programming constructs"
      },
      {
        "seconds": 7,
        "time": "0:07",
        "label": "Intro"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "Beat the Dice"
      },
      {
        "seconds": 36,
        "time": "0:36",
        "label": "Sequence"
      },
      {
        "seconds": 73,
        "time": "1:13",
        "label": "Selection (branching)"
      },
      {
        "seconds": 228,
        "time": "3:48",
        "label": "Iteration (looping)"
      },
      {
        "seconds": 368,
        "time": "6:08",
        "label": "Cambridge IGCSE pseudocode: IF/IF...ELSE statements"
      },
      {
        "seconds": 409,
        "time": "6:49",
        "label": "Cambridge IGCSE pseudocode: CASE statements"
      },
      {
        "seconds": 464,
        "time": "7:44",
        "label": "Cambridge IGCSE pseudocode: Count-controlled FOR loop"
      },
      {
        "seconds": 510,
        "time": "8:30",
        "label": "Cambridge IGCSE pseudocode: Count-controlled FOR loop with a step increment"
      },
      {
        "seconds": 572,
        "time": "9:32",
        "label": "Cambridge IGCSE pseudocode: Post-condition REPEAT loop and pre-condition WHILE loop"
      },
      {
        "seconds": 594,
        "time": "9:54",
        "label": "Outro"
      }
    ]
  },
  "QhnlyHV8evY": {
    "durationSeconds": 768,
    "duration": "12:48",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Boyle's Law"
      },
      {
        "seconds": 88,
        "time": "1:28",
        "label": "Charles's Law"
      },
      {
        "seconds": 116,
        "time": "1:56",
        "label": "Pressure Law"
      },
      {
        "seconds": 176,
        "time": "2:56",
        "label": "Kelvin - absolute zero"
      },
      {
        "seconds": 314,
        "time": "5:14",
        "label": "Gas Law"
      },
      {
        "seconds": 538,
        "time": "8:58",
        "label": "Usage examples: isobaric, isothermal"
      }
    ]
  },
  "Qp5LEGLavKQ": {
    "durationSeconds": 383,
    "duration": "6:23",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 14,
        "time": "0:14",
        "label": "Standards of living"
      },
      {
        "seconds": 59,
        "time": "0:59",
        "label": "Real GDP per head"
      },
      {
        "seconds": 115,
        "time": "1:55",
        "label": "Human development index (HDI)"
      },
      {
        "seconds": 149,
        "time": "2:29",
        "label": "Limitations of HDI"
      },
      {
        "seconds": 205,
        "time": "3:25",
        "label": "Comparing living standards and income distribution"
      }
    ]
  },
  "QrwHv056Mio": {
    "durationSeconds": 647,
    "duration": "10:47",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 20,
        "time": "0:20",
        "label": "First reading of the text"
      },
      {
        "seconds": 106,
        "time": "1:46",
        "label": "Breaking down the sounds"
      },
      {
        "seconds": 462,
        "time": "7:42",
        "label": "Second reading"
      },
      {
        "seconds": 506,
        "time": "8:26",
        "label": "Ligature sounds"
      },
      {
        "seconds": 532,
        "time": "8:52",
        "label": "Third reading"
      }
    ]
  },
  "QwhK-iEyXYA": {
    "durationSeconds": 611,
    "duration": "10:11",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to sociology"
      },
      {
        "seconds": 65,
        "time": "1:05",
        "label": "Defining concepts"
      },
      {
        "seconds": 110,
        "time": "1:50",
        "label": "Variables and hypotheses"
      },
      {
        "seconds": 263,
        "time": "4:23",
        "label": "Experiments and data"
      },
      {
        "seconds": 355,
        "time": "5:55",
        "label": "Survey methods"
      },
      {
        "seconds": 402,
        "time": "6:42",
        "label": "Participant observation"
      },
      {
        "seconds": 462,
        "time": "7:42",
        "label": "Research ethics"
      },
      {
        "seconds": 494,
        "time": "8:14",
        "label": "Using existing data"
      },
      {
        "seconds": 515,
        "time": "8:35",
        "label": "Data analysis and theory"
      }
    ]
  },
  "R4WwhOdk_Eg": {
    "durationSeconds": 611,
    "duration": "10:11",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 59,
        "time": "0:59",
        "label": "Dickinsons Paradox"
      },
      {
        "seconds": 190,
        "time": "3:10",
        "label": "Thought Bubble"
      },
      {
        "seconds": 277,
        "time": "4:37",
        "label": "Secret Compartment"
      },
      {
        "seconds": 326,
        "time": "5:26",
        "label": "A Fly Buzz"
      },
      {
        "seconds": 380,
        "time": "6:20",
        "label": "The Dash"
      },
      {
        "seconds": 425,
        "time": "7:05",
        "label": "Death"
      },
      {
        "seconds": 480,
        "time": "8:00",
        "label": "Rhyme Scheme"
      },
      {
        "seconds": 514,
        "time": "8:34",
        "label": "Conclusion"
      }
    ]
  },
  "R66eQLLOins": {
    "durationSeconds": 652,
    "duration": "10:52",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 55,
        "time": "0:55",
        "label": "Visual Narratives"
      },
      {
        "seconds": 101,
        "time": "1:41",
        "label": "Holden Caulfield"
      },
      {
        "seconds": 161,
        "time": "2:41",
        "label": "Thoughtbubble"
      },
      {
        "seconds": 240,
        "time": "4:00",
        "label": "Sex"
      },
      {
        "seconds": 346,
        "time": "5:46",
        "label": "First Person Technique"
      },
      {
        "seconds": 423,
        "time": "7:03",
        "label": "Self Protection"
      },
      {
        "seconds": 506,
        "time": "8:26",
        "label": "Present Tense"
      }
    ]
  },
  "RAEm-kJ_QkU": {
    "durationSeconds": 260,
    "duration": "4:20",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro to Electrolysis"
      },
      {
        "seconds": 22,
        "time": "0:22",
        "label": "Electrolysis Equipment"
      },
      {
        "seconds": 34,
        "time": "0:34",
        "label": "The Electrolyte (Molten vs Dissolved)"
      },
      {
        "seconds": 79,
        "time": "1:19",
        "label": "Electrodes and Power Supply"
      },
      {
        "seconds": 107,
        "time": "1:47",
        "label": "How Electrolysis Works (Splitting with Electricity)"
      },
      {
        "seconds": 124,
        "time": "2:04",
        "label": "Example: Electrolysis of Molten Lead Bromide"
      },
      {
        "seconds": 159,
        "time": "2:39",
        "label": "Oxidation and Reduction at Electrodes"
      },
      {
        "seconds": 185,
        "time": "3:05",
        "label": "Electron Transfer in Electrolysis"
      },
      {
        "seconds": 204,
        "time": "3:24",
        "label": "Summary"
      }
    ]
  },
  "RVV8pncaA7A": {
    "durationSeconds": 227,
    "duration": "3:47",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 20,
        "time": "0:20",
        "label": "What are Allotropes?"
      },
      {
        "seconds": 46,
        "time": "0:46",
        "label": "Diamond Structure & Properties"
      },
      {
        "seconds": 97,
        "time": "1:37",
        "label": "Graphite Structure & Properties"
      },
      {
        "seconds": 174,
        "time": "2:54",
        "label": "Graphene and Fullerenes"
      }
    ]
  },
  "RlU1Oe9Znak": {
    "durationSeconds": 485,
    "duration": "8:05",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to perspectives"
      },
      {
        "seconds": 50,
        "time": "0:50",
        "label": "Third-person limited"
      },
      {
        "seconds": 246,
        "time": "4:06",
        "label": "Third-person omniscient"
      },
      {
        "seconds": 425,
        "time": "7:05",
        "label": "Summary and final tips"
      }
    ]
  },
  "RmPnRLcQ4Mk": {
    "durationSeconds": 1814,
    "duration": "30:14",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 120,
        "time": "2:00",
        "label": "What the spec says"
      },
      {
        "seconds": 393,
        "time": "6:33",
        "label": "Benzene Stability"
      },
      {
        "seconds": 754,
        "time": "12:34",
        "label": "Reactions of arenes"
      },
      {
        "seconds": 927,
        "time": "15:27",
        "label": "Friedel-Crafts Acylation"
      },
      {
        "seconds": 1384,
        "time": "23:04",
        "label": "Nitration of Benzene"
      }
    ]
  },
  "Rz5RxEFo2CM": {
    "durationSeconds": 223,
    "duration": "3:43",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Natural Immunity & Catching Diseases Once"
      },
      {
        "seconds": 51,
        "time": "0:51",
        "label": "How Vaccines Work: Weakened Pathogens & Antigens"
      },
      {
        "seconds": 76,
        "time": "1:16",
        "label": "Examples of Vaccine Coverage"
      },
      {
        "seconds": 97,
        "time": "1:37",
        "label": "Pros of Vaccination: Disease Protection & Control"
      },
      {
        "seconds": 115,
        "time": "1:55",
        "label": "Pros: Preventing Epidemics"
      },
      {
        "seconds": 128,
        "time": "2:08",
        "label": "Pros: Herd Immunity"
      },
      {
        "seconds": 154,
        "time": "2:34",
        "label": "Cons of Vaccination: Not Always Working"
      },
      {
        "seconds": 172,
        "time": "2:52",
        "label": "Cons: Bad Reactions (Swelling, Fevers, Seizures)"
      }
    ]
  },
  "S294zRodS_4": {
    "durationSeconds": 692,
    "duration": "11:32"
  },
  "SGhzu7w4oxU": {
    "durationSeconds": 348,
    "duration": "5:48",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 44,
        "time": "0:44",
        "label": "Domestic Producers"
      },
      {
        "seconds": 125,
        "time": "2:05",
        "label": "Foreign Producers"
      },
      {
        "seconds": 177,
        "time": "2:57",
        "label": "Domestic Consumers"
      },
      {
        "seconds": 261,
        "time": "4:21",
        "label": "The Government"
      },
      {
        "seconds": 287,
        "time": "4:47",
        "label": "Society"
      }
    ]
  },
  "SgvqTDPIQ18": {
    "durationSeconds": 437,
    "duration": "7:17",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 24,
        "time": "0:24",
        "label": "Total & Average Total Cost"
      },
      {
        "seconds": 88,
        "time": "1:28",
        "label": "Fixed Cost"
      },
      {
        "seconds": 119,
        "time": "1:59",
        "label": "Average Fixed Cost"
      },
      {
        "seconds": 142,
        "time": "2:22",
        "label": "Total Variable Cost"
      },
      {
        "seconds": 181,
        "time": "3:01",
        "label": "Average Variable Cost"
      },
      {
        "seconds": 224,
        "time": "3:44",
        "label": "Long Run"
      },
      {
        "seconds": 283,
        "time": "4:43",
        "label": "Total Revenue"
      },
      {
        "seconds": 298,
        "time": "4:58",
        "label": "Average Revenue"
      },
      {
        "seconds": 323,
        "time": "5:23",
        "label": "Firm Objective"
      }
    ]
  },
  "Sr_GJ-G2_vo": {
    "durationSeconds": 152,
    "duration": "2:32"
  },
  "SrsknN2D6FQ": {
    "durationSeconds": 2948,
    "duration": "49:08"
  },
  "SyEZ_DZ9czs": {
    "durationSeconds": 364,
    "duration": "6:04",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 19,
        "time": "0:19",
        "label": "Business Classification"
      },
      {
        "seconds": 125,
        "time": "2:05",
        "label": "Reasons for Change"
      },
      {
        "seconds": 165,
        "time": "2:45",
        "label": "Private and Public Sector"
      },
      {
        "seconds": 246,
        "time": "4:06",
        "label": "Solved Exam questions"
      }
    ]
  },
  "TAGlpuMYdk4": {
    "durationSeconds": 1036,
    "duration": "17:16",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Phase & radians"
      },
      {
        "seconds": 300,
        "time": "5:00",
        "label": "Constructive & destructive interference"
      },
      {
        "seconds": 553,
        "time": "9:13",
        "label": "First harmonic (fundamental) - nodes & antinodes"
      },
      {
        "seconds": 638,
        "time": "10:38",
        "label": "Higher harmonics"
      },
      {
        "seconds": 801,
        "time": "13:21",
        "label": "Pipes"
      }
    ]
  },
  "TEICs3IaKF4": {
    "durationSeconds": 481,
    "duration": "8:01",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Error detection methods"
      },
      {
        "seconds": 7,
        "time": "0:07",
        "label": "Intro"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "Error detection methods"
      },
      {
        "seconds": 30,
        "time": "0:30",
        "label": "Parity checks (odd and even)"
      },
      {
        "seconds": 205,
        "time": "3:25",
        "label": "Parity block checks"
      },
      {
        "seconds": 319,
        "time": "5:19",
        "label": "Checksums"
      },
      {
        "seconds": 390,
        "time": "6:30",
        "label": "Echo checks"
      },
      {
        "seconds": 452,
        "time": "7:32",
        "label": "Summary"
      },
      {
        "seconds": 464,
        "time": "7:44",
        "label": "Outro"
      }
    ]
  },
  "TEzeuZUHb9g": {
    "durationSeconds": 492,
    "duration": "8:12",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "Employment"
      },
      {
        "seconds": 37,
        "time": "0:37",
        "label": "Unemployment"
      },
      {
        "seconds": 79,
        "time": "1:19",
        "label": "Measuring unemployment"
      },
      {
        "seconds": 108,
        "time": "1:48",
        "label": "Frictional unemployment"
      },
      {
        "seconds": 124,
        "time": "2:04",
        "label": "Seasonal unemployment"
      },
      {
        "seconds": 154,
        "time": "2:34",
        "label": "Structural unemployment"
      },
      {
        "seconds": 190,
        "time": "3:10",
        "label": "Cyclical unemployment"
      },
      {
        "seconds": 221,
        "time": "3:41",
        "label": "Personal costs"
      },
      {
        "seconds": 243,
        "time": "4:03",
        "label": "Social costs"
      },
      {
        "seconds": 272,
        "time": "4:32",
        "label": "Economic costs"
      },
      {
        "seconds": 317,
        "time": "5:17",
        "label": "Fiscal policy"
      },
      {
        "seconds": 341,
        "time": "5:41",
        "label": "Monetary policy"
      },
      {
        "seconds": 379,
        "time": "6:19",
        "label": "Protectionist measures"
      },
      {
        "seconds": 419,
        "time": "6:59",
        "label": "Supply side policies"
      }
    ]
  },
  "TG55ErfdaeY": {
    "durationSeconds": 697,
    "duration": "11:37",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction: The Son of God"
      },
      {
        "seconds": 33,
        "time": "0:33",
        "label": "Understanding the Jewish Tradition"
      },
      {
        "seconds": 212,
        "time": "3:32",
        "label": "Herod and Herod - Roman Rulers"
      },
      {
        "seconds": 267,
        "time": "4:27",
        "label": "Jesus of Nazareth"
      },
      {
        "seconds": 356,
        "time": "5:56",
        "label": "Why did people believe Jesus was the Messiah?"
      },
      {
        "seconds": 459,
        "time": "7:39",
        "label": "Why was Jesus so influential?"
      },
      {
        "seconds": 518,
        "time": "8:38",
        "label": "Saul / Paul of Tarsus"
      },
      {
        "seconds": 556,
        "time": "9:16",
        "label": "An Open Letter to The Fish (Ichthys)"
      },
      {
        "seconds": 613,
        "time": "10:13",
        "label": "How Christianity Survived"
      },
      {
        "seconds": 666,
        "time": "11:06",
        "label": "Credits"
      }
    ]
  },
  "TH8wSzfKz5M": {
    "durationSeconds": 455,
    "duration": "7:35",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "What are Monoclonal Antibodies?"
      },
      {
        "seconds": 73,
        "time": "1:13",
        "label": "Diagnostic and Therapeutic Uses of Monoclonal Antibodies"
      },
      {
        "seconds": 128,
        "time": "2:08",
        "label": "Ethical Considerations of Monoclonal Antibodies"
      },
      {
        "seconds": 169,
        "time": "2:49",
        "label": "The ELISA Test Explained"
      },
      {
        "seconds": 325,
        "time": "5:25",
        "label": "The Hybridoma Method for Antibody Production"
      }
    ]
  },
  "T_vLXgj2pvo": {
    "durationSeconds": 768,
    "duration": "12:48",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "space-time"
      },
      {
        "seconds": 70,
        "time": "1:10",
        "label": "intro"
      },
      {
        "seconds": 77,
        "time": "1:17",
        "label": "virtual spaces"
      },
      {
        "seconds": 195,
        "time": "3:15",
        "label": "place and globalization"
      },
      {
        "seconds": 288,
        "time": "4:48",
        "label": "the slow city movement"
      },
      {
        "seconds": 357,
        "time": "5:57",
        "label": "data landscapes and surveillance"
      },
      {
        "seconds": 531,
        "time": "8:51",
        "label": "human footprint"
      },
      {
        "seconds": 578,
        "time": "9:38",
        "label": "geoengineering"
      },
      {
        "seconds": 670,
        "time": "11:10",
        "label": "series wrap-up"
      },
      {
        "seconds": 746,
        "time": "12:26",
        "label": "outro"
      }
    ]
  },
  "TdJ57SQ6GAQ": {
    "durationSeconds": 393,
    "duration": "6:33",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 45,
        "time": "0:45",
        "label": "Method"
      },
      {
        "seconds": 139,
        "time": "2:19",
        "label": "Chromatography"
      },
      {
        "seconds": 256,
        "time": "4:16",
        "label": "RF Value"
      },
      {
        "seconds": 325,
        "time": "5:25",
        "label": "Conclusion"
      }
    ]
  },
  "TgisehuGOyY": {
    "durationSeconds": 626,
    "duration": "10:26",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Aquinas"
      },
      {
        "seconds": 90,
        "time": "1:30",
        "label": "Argument from motion"
      },
      {
        "seconds": 185,
        "time": "3:05",
        "label": "Argument from causation"
      },
      {
        "seconds": 249,
        "time": "4:09",
        "label": "Argument from contingency"
      },
      {
        "seconds": 337,
        "time": "5:37",
        "label": "Argument from degrees"
      },
      {
        "seconds": 393,
        "time": "6:33",
        "label": "Criticizing the arguments"
      }
    ]
  },
  "TnFLuQPPoYg": {
    "durationSeconds": 1192,
    "duration": "19:52",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 95,
        "time": "1:35",
        "label": "Reflexive verbs"
      },
      {
        "seconds": 265,
        "time": "4:25",
        "label": "Reflexive subject"
      },
      {
        "seconds": 765,
        "time": "12:45",
        "label": "Reflexive action"
      }
    ]
  },
  "U6KR4cLLVzQ": {
    "durationSeconds": 856,
    "duration": "14:16",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 22,
        "time": "0:22",
        "label": "Government Failure"
      },
      {
        "seconds": 156,
        "time": "2:36",
        "label": "International Womens Day"
      },
      {
        "seconds": 384,
        "time": "6:24",
        "label": "Thought Bubble"
      }
    ]
  },
  "UR4ZWB1B8cU": {
    "durationSeconds": 216,
    "duration": "3:36",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Decomposition overview"
      },
      {
        "seconds": 7,
        "time": "0:07",
        "label": "Intro"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "Decomposition in daily life"
      },
      {
        "seconds": 50,
        "time": "0:50",
        "label": "Example: Crossing a road"
      },
      {
        "seconds": 71,
        "time": "1:11",
        "label": "Decomposition: Breakout clone"
      },
      {
        "seconds": 192,
        "time": "3:12",
        "label": "Summary"
      },
      {
        "seconds": 199,
        "time": "3:19",
        "label": "Outro"
      }
    ]
  },
  "UY3zc9G_YZo": {
    "durationSeconds": 1695,
    "duration": "28:15",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Normalisation to 3NF"
      },
      {
        "seconds": 7,
        "time": "0:07",
        "label": "Intro"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "Database basics recap- Removing repeating/redundant data"
      },
      {
        "seconds": 80,
        "time": "1:20",
        "label": "Relationships"
      },
      {
        "seconds": 100,
        "time": "1:40",
        "label": "Primary Keys"
      },
      {
        "seconds": 130,
        "time": "2:10",
        "label": "Database normalisation"
      },
      {
        "seconds": 193,
        "time": "3:13",
        "label": "Normalisation- 0NF (flat file before any normalisation)"
      },
      {
        "seconds": 236,
        "time": "3:56",
        "label": "Normalisation- 1NF"
      },
      {
        "seconds": 563,
        "time": "9:23",
        "label": "Normalisation- 2NF"
      },
      {
        "seconds": 802,
        "time": "13:22",
        "label": "A trick for spotting when to split a table"
      },
      {
        "seconds": 916,
        "time": "15:16",
        "label": "Normalisation- 2NF continued"
      },
      {
        "seconds": 1135,
        "time": "18:55",
        "label": "Normalisation- 3NF"
      },
      {
        "seconds": 1416,
        "time": "23:36",
        "label": "Summary"
      },
      {
        "seconds": 1464,
        "time": "24:24",
        "label": "Key questions"
      },
      {
        "seconds": 1484,
        "time": "24:44",
        "label": "Going beyond the specification"
      },
      {
        "seconds": 1500,
        "time": "25:00",
        "label": "Database normalisation"
      },
      {
        "seconds": 1525,
        "time": "25:25",
        "label": "Higher normal forms"
      },
      {
        "seconds": 1618,
        "time": "26:58",
        "label": "This is all too much!"
      },
      {
        "seconds": 1679,
        "time": "27:59",
        "label": "Outro"
      }
    ]
  },
  "UYqMu0PqeCE": {
    "durationSeconds": 506,
    "duration": "8:26",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Symmetric and asymmetric encryption"
      },
      {
        "seconds": 6,
        "time": "0:06",
        "label": "Intro"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "What is encryption?"
      },
      {
        "seconds": 26,
        "time": "0:26",
        "label": "Simple encryption using Caesar cipher"
      },
      {
        "seconds": 60,
        "time": "1:00",
        "label": "Symmetric encryption"
      },
      {
        "seconds": 110,
        "time": "1:50",
        "label": "Asymmetric encryption"
      },
      {
        "seconds": 390,
        "time": "6:30",
        "label": "Key question"
      },
      {
        "seconds": 400,
        "time": "6:40",
        "label": "Going beyond the specification"
      },
      {
        "seconds": 413,
        "time": "6:53",
        "label": "How easy is it to crack an encryption key?"
      },
      {
        "seconds": 489,
        "time": "8:09",
        "label": "Outro"
      }
    ]
  },
  "UsovRxQAUZ4": {
    "durationSeconds": 328,
    "duration": "5:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction: Why Cells Divide"
      },
      {
        "seconds": 38,
        "time": "0:38",
        "label": "The Cell Cycle"
      },
      {
        "seconds": 83,
        "time": "1:23",
        "label": "DNA, Genes & Chromosomes"
      },
      {
        "seconds": 133,
        "time": "2:13",
        "label": "Mitosis Stage 1: Chromosome Duplication"
      },
      {
        "seconds": 144,
        "time": "2:24",
        "label": "Mitosis Stage 2: Chromosome Alignment & Separation"
      },
      {
        "seconds": 165,
        "time": "2:45",
        "label": "Mitosis Stage 3: Cytokinesis (Division)"
      },
      {
        "seconds": 183,
        "time": "3:03",
        "label": "Purpose & Outcome of Mitosis"
      }
    ]
  },
  "V69KZun35K8": {
    "durationSeconds": 392,
    "duration": "6:32",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to the Life Cycle of Stars"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "Nebula and Protostar Formation"
      },
      {
        "seconds": 55,
        "time": "0:55",
        "label": "Nuclear Fusion and Main Sequence Stars"
      },
      {
        "seconds": 145,
        "time": "2:25",
        "label": "How a Star's Mass Determines its Life Cycle"
      },
      {
        "seconds": 177,
        "time": "2:57",
        "label": "Transition from Red Giant to White Dwarf and Black Dwarf"
      },
      {
        "seconds": 231,
        "time": "3:51",
        "label": "Formation of a Red Supergiant and Supernova"
      },
      {
        "seconds": 257,
        "time": "4:17",
        "label": "Formation of a Neutron Star or Black Hole"
      }
    ]
  },
  "VFwf1JldiJA": {
    "durationSeconds": 390,
    "duration": "6:30",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Specific Latent Heat"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "Recap: Internal Energy and Temperature"
      },
      {
        "seconds": 53,
        "time": "0:53",
        "label": "State Changes and Temperature Graphs (Heating Curve)"
      },
      {
        "seconds": 94,
        "time": "1:34",
        "label": "State Changes on a Cooling Curve"
      },
      {
        "seconds": 115,
        "time": "1:55",
        "label": "What is Latent Heat?"
      },
      {
        "seconds": 134,
        "time": "2:14",
        "label": "Defining Specific Latent Heat (SLH)"
      },
      {
        "seconds": 161,
        "time": "2:41",
        "label": "Specific Latent Heat of Vaporisation vs Fusion"
      },
      {
        "seconds": 192,
        "time": "3:12",
        "label": "Heating Water Example from Ice to Steam"
      },
      {
        "seconds": 300,
        "time": "5:00",
        "label": "Equation for Specific Latent Heat (E = m x l)"
      },
      {
        "seconds": 317,
        "time": "5:17",
        "label": "Specific Latent Heat Calculation Example"
      }
    ]
  },
  "VJefeYJL3uE": {
    "durationSeconds": 333,
    "duration": "5:33",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 38,
        "time": "0:38",
        "label": "How Gradient Represents Acceleration"
      },
      {
        "seconds": 112,
        "time": "1:52",
        "label": "Flat Sections - Constant Velocity"
      },
      {
        "seconds": 156,
        "time": "2:36",
        "label": "Distance Travelled - Area Under the Curve"
      },
      {
        "seconds": 241,
        "time": "4:01",
        "label": "Estimating Distance for Curved Sections"
      }
    ]
  },
  "VSuFrFPNbzA": {
    "durationSeconds": 1980,
    "duration": "33:00",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 31,
        "time": "0:31",
        "label": "First 10 questions"
      },
      {
        "seconds": 719,
        "time": "11:59",
        "label": "Part 2: Common questions in Spanish"
      },
      {
        "seconds": 1091,
        "time": "18:11",
        "label": "Part 3: Question to get specific information"
      },
      {
        "seconds": 1439,
        "time": "23:59",
        "label": "Part 4: The last 10 important questions"
      },
      {
        "seconds": 1908,
        "time": "31:48",
        "label": "Conclusion"
      }
    ]
  },
  "ViiflbmWoIo": {
    "durationSeconds": 179,
    "duration": "2:59",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Client-server and peer-to-peer"
      },
      {
        "seconds": 8,
        "time": "0:08",
        "label": "Intro"
      },
      {
        "seconds": 13,
        "time": "0:13",
        "label": "Client-server model"
      },
      {
        "seconds": 39,
        "time": "0:39",
        "label": "Client-server model: Advantages and disadvantages"
      },
      {
        "seconds": 85,
        "time": "1:25",
        "label": "Peer-to-peer model"
      },
      {
        "seconds": 115,
        "time": "1:55",
        "label": "Peer-to-peer model: Advantages and disadvantages"
      },
      {
        "seconds": 152,
        "time": "2:32",
        "label": "Key question"
      },
      {
        "seconds": 163,
        "time": "2:43",
        "label": "Outro"
      }
    ]
  },
  "WFH_7n7hpHo": {
    "durationSeconds": 494,
    "duration": "8:14",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro & Identifying Right-Angled Triangles"
      },
      {
        "seconds": 28,
        "time": "0:28",
        "label": "Labelling Sides"
      },
      {
        "seconds": 97,
        "time": "1:37",
        "label": "Introduction to Trigonometric Ratios (Sin, Cos, Tan)"
      },
      {
        "seconds": 107,
        "time": "1:47",
        "label": "Trigonometric formulae"
      },
      {
        "seconds": 125,
        "time": "2:05",
        "label": "Using SOH CAH TOA"
      },
      {
        "seconds": 191,
        "time": "3:11",
        "label": "Example 1: Finding an Unknown Angle"
      },
      {
        "seconds": 294,
        "time": "4:54",
        "label": "Using Inverse Tan Function (Tan⁻¹)"
      },
      {
        "seconds": 357,
        "time": "5:57",
        "label": "Example 2: Finding an Unknown Side"
      },
      {
        "seconds": 411,
        "time": "6:51",
        "label": "Rearranging the Cos Equation"
      },
      {
        "seconds": 446,
        "time": "7:26",
        "label": "Calculator Tip: Closing Brackets"
      }
    ]
  },
  "WH9Qe7TFFZA": {
    "durationSeconds": 185,
    "duration": "3:05"
  },
  "WUADHK7GPts": {
    "durationSeconds": 247,
    "duration": "4:07",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 26,
        "time": "0:26",
        "label": "Multicellular vs Unicellular Organisms"
      },
      {
        "seconds": 90,
        "time": "1:30",
        "label": "Adaptations of Unicellular Organisms"
      },
      {
        "seconds": 114,
        "time": "1:54",
        "label": "Similarities Between Euglena & Amoeba"
      },
      {
        "seconds": 161,
        "time": "2:41",
        "label": "Adaptations of Euglena"
      },
      {
        "seconds": 189,
        "time": "3:09",
        "label": "Adaptations of Amoeba"
      }
    ]
  },
  "Wg9FWxpZeJ8": {
    "durationSeconds": 542,
    "duration": "9:02",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 85,
        "time": "1:25",
        "label": "Harriet Martineau"
      },
      {
        "seconds": 219,
        "time": "3:39",
        "label": "Feminism"
      },
      {
        "seconds": 294,
        "time": "4:54",
        "label": "Gender Origins"
      },
      {
        "seconds": 372,
        "time": "6:12",
        "label": "The Third Wave"
      },
      {
        "seconds": 451,
        "time": "7:31",
        "label": "Intersectionality"
      }
    ]
  },
  "WsYcHjQ8pIM": {
    "durationSeconds": 941,
    "duration": "15:41",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 19,
        "time": "0:19",
        "label": "Production"
      },
      {
        "seconds": 37,
        "time": "0:37",
        "label": "Productivity"
      },
      {
        "seconds": 65,
        "time": "1:05",
        "label": "Ways to increase productivity"
      },
      {
        "seconds": 105,
        "time": "1:45",
        "label": "Benefits of increasing efficiency"
      },
      {
        "seconds": 153,
        "time": "2:33",
        "label": "Inventory management"
      },
      {
        "seconds": 190,
        "time": "3:10",
        "label": "Factors that influence the amount of inventory held"
      },
      {
        "seconds": 251,
        "time": "4:11",
        "label": "Lean production"
      },
      {
        "seconds": 280,
        "time": "4:40",
        "label": "Benefits of lean production"
      },
      {
        "seconds": 307,
        "time": "5:07",
        "label": "Kaizen"
      },
      {
        "seconds": 351,
        "time": "5:51",
        "label": "Just-in-time inventory control"
      },
      {
        "seconds": 397,
        "time": "6:37",
        "label": "Job production"
      },
      {
        "seconds": 438,
        "time": "7:18",
        "label": "Batch production"
      },
      {
        "seconds": 504,
        "time": "8:24",
        "label": "Flow production"
      },
      {
        "seconds": 577,
        "time": "9:37",
        "label": "Factors that affect which production to use"
      },
      {
        "seconds": 616,
        "time": "10:16",
        "label": "Technology and production"
      },
      {
        "seconds": 672,
        "time": "11:12",
        "label": "Advantages using technology"
      },
      {
        "seconds": 717,
        "time": "11:57",
        "label": "Disadvantages of using technology"
      },
      {
        "seconds": 751,
        "time": "12:31",
        "label": "Solved exam questions"
      }
    ]
  },
  "Wtiehm3wIis": {
    "durationSeconds": 1055,
    "duration": "17:35",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 21,
        "time": "0:21",
        "label": "Aims of promotion"
      },
      {
        "seconds": 47,
        "time": "0:47",
        "label": "Television"
      },
      {
        "seconds": 77,
        "time": "1:17",
        "label": "Radio"
      },
      {
        "seconds": 105,
        "time": "1:45",
        "label": "Newspaper"
      },
      {
        "seconds": 149,
        "time": "2:29",
        "label": "Magazines"
      },
      {
        "seconds": 185,
        "time": "3:05",
        "label": "Posters/Billboards"
      },
      {
        "seconds": 214,
        "time": "3:34",
        "label": "Leaflets"
      },
      {
        "seconds": 241,
        "time": "4:01",
        "label": "Social media / Internet"
      },
      {
        "seconds": 289,
        "time": "4:49",
        "label": "After-sales service"
      },
      {
        "seconds": 318,
        "time": "5:18",
        "label": "Gifts"
      },
      {
        "seconds": 358,
        "time": "5:58",
        "label": "Buy one get one free"
      },
      {
        "seconds": 400,
        "time": "6:40",
        "label": "Promotional price reductions"
      },
      {
        "seconds": 442,
        "time": "7:22",
        "label": "Point of sale"
      },
      {
        "seconds": 467,
        "time": "7:47",
        "label": "Free samples"
      },
      {
        "seconds": 513,
        "time": "8:33",
        "label": "Sponsorship"
      },
      {
        "seconds": 555,
        "time": "9:15",
        "label": "Marketing budget"
      },
      {
        "seconds": 585,
        "time": "9:45",
        "label": "E-commerce"
      },
      {
        "seconds": 702,
        "time": "11:42",
        "label": "Solved examination questions"
      }
    ]
  },
  "X4mzhHX8IwI": {
    "durationSeconds": 390,
    "duration": "6:30",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Half & full adders"
      },
      {
        "seconds": 6,
        "time": "0:06",
        "label": "Intro"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "Logic circuitry for performing binary addition - Half adder"
      },
      {
        "seconds": 179,
        "time": "2:59",
        "label": "Logic circuitry for performing binary addition - Full adder"
      },
      {
        "seconds": 363,
        "time": "6:03",
        "label": "Key question"
      },
      {
        "seconds": 374,
        "time": "6:14",
        "label": "Outro"
      }
    ]
  },
  "X61cboIrHUA": {
    "durationSeconds": 285,
    "duration": "4:45",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 18,
        "time": "0:18",
        "label": "Importance of place"
      },
      {
        "seconds": 40,
        "time": "0:40",
        "label": "Direct to customers"
      },
      {
        "seconds": 111,
        "time": "1:51",
        "label": "Retailer"
      },
      {
        "seconds": 167,
        "time": "2:47",
        "label": "Wholesaler"
      },
      {
        "seconds": 213,
        "time": "3:33",
        "label": "Agent"
      },
      {
        "seconds": 250,
        "time": "4:10",
        "label": "Factors affecting distribution channels"
      }
    ]
  },
  "XMzawZNS2cQ": {
    "durationSeconds": 497,
    "duration": "8:17",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 8,
        "time": "0:08",
        "label": "Spending influences"
      },
      {
        "seconds": 182,
        "time": "3:02",
        "label": "Savings influences"
      }
    ]
  },
  "XWL8963-AuQ": {
    "durationSeconds": 296,
    "duration": "4:56",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to the motor effect"
      },
      {
        "seconds": 26,
        "time": "0:26",
        "label": "How interacting magnetic fields create a force"
      },
      {
        "seconds": 72,
        "time": "1:12",
        "label": "Finding the direction of the force"
      },
      {
        "seconds": 84,
        "time": "1:24",
        "label": "Fleming's Left-hand Rule explained"
      },
      {
        "seconds": 126,
        "time": "2:06",
        "label": "Motor effect example with a horseshoe magnet"
      },
      {
        "seconds": 185,
        "time": "3:05",
        "label": "Calculating the strength of the force"
      },
      {
        "seconds": 195,
        "time": "3:15",
        "label": "The force equation F = BIl"
      },
      {
        "seconds": 220,
        "time": "3:40",
        "label": "Force calculation worked example"
      }
    ]
  },
  "XXCNEk2wVq8": {
    "durationSeconds": 75,
    "duration": "1:15"
  },
  "XwaSwNCONMQ": {
    "durationSeconds": 547,
    "duration": "9:07"
  },
  "Xzy4Ze93G3g": {
    "durationSeconds": 583,
    "duration": "9:43",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro: The 6 Groups"
      },
      {
        "seconds": 27,
        "time": "0:27",
        "label": "The 5 Kingdoms of Life & Viruses"
      },
      {
        "seconds": 50,
        "time": "0:50",
        "label": "Eukaryotes vs Prokaryotes"
      },
      {
        "seconds": 111,
        "time": "1:51",
        "label": "Animals"
      },
      {
        "seconds": 177,
        "time": "2:57",
        "label": "Plants"
      },
      {
        "seconds": 212,
        "time": "3:32",
        "label": "Fungi"
      },
      {
        "seconds": 313,
        "time": "5:13",
        "label": "Protoctists"
      },
      {
        "seconds": 383,
        "time": "6:23",
        "label": "Bacteria"
      },
      {
        "seconds": 443,
        "time": "7:23",
        "label": "Viruses"
      },
      {
        "seconds": 545,
        "time": "9:05",
        "label": "Summary"
      }
    ]
  },
  "Y51zxEf4QYQ": {
    "durationSeconds": 458,
    "duration": "7:38",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Understanding the question"
      },
      {
        "seconds": 93,
        "time": "1:33",
        "label": "Analyzing the sample"
      },
      {
        "seconds": 134,
        "time": "2:14",
        "label": "Three-step process"
      },
      {
        "seconds": 171,
        "time": "2:51",
        "label": "Drafting your answer"
      },
      {
        "seconds": 250,
        "time": "4:10",
        "label": "Examiner report advice"
      },
      {
        "seconds": 357,
        "time": "5:57",
        "label": "Final tips and resources"
      }
    ]
  },
  "YHDmA7ZlwqU": {
    "durationSeconds": 1261,
    "duration": "21:01",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Implementing Dijkstra's shortest path"
      },
      {
        "seconds": 8,
        "time": "0:08",
        "label": "Intro"
      },
      {
        "seconds": 13,
        "time": "0:13",
        "label": "Checklist"
      },
      {
        "seconds": 35,
        "time": "0:35",
        "label": "What is the Dijkstra's shortest path algorithm?"
      },
      {
        "seconds": 74,
        "time": "1:14",
        "label": "What are the applications of Dijkstra's shortest path?"
      },
      {
        "seconds": 93,
        "time": "1:33",
        "label": "Visualising Dijkstra's shortest path"
      },
      {
        "seconds": 177,
        "time": "2:57",
        "label": "Dijkstra's shortest path using structured English"
      },
      {
        "seconds": 208,
        "time": "3:28",
        "label": "Worked example"
      },
      {
        "seconds": 615,
        "time": "10:15",
        "label": "Practical example"
      },
      {
        "seconds": 679,
        "time": "11:19",
        "label": "Dijkstra's shortest path pseudocode"
      },
      {
        "seconds": 711,
        "time": "11:51",
        "label": "Worked example"
      },
      {
        "seconds": 1036,
        "time": "17:16",
        "label": "Final thoughts"
      },
      {
        "seconds": 1043,
        "time": "17:23",
        "label": "Alternative shortest paths"
      },
      {
        "seconds": 1072,
        "time": "17:52",
        "label": "How do you set infinity?"
      },
      {
        "seconds": 1167,
        "time": "19:27",
        "label": "Key question"
      },
      {
        "seconds": 1180,
        "time": "19:40",
        "label": "Essential algorithms for A Level Computer Science text book"
      },
      {
        "seconds": 1244,
        "time": "20:44",
        "label": "Outro"
      }
    ]
  },
  "Yrf3Z_TQu_k": {
    "durationSeconds": 332,
    "duration": "5:32",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 31,
        "time": "0:31",
        "label": "The pH Scale"
      },
      {
        "seconds": 86,
        "time": "1:26",
        "label": "How to Measure pH"
      },
      {
        "seconds": 167,
        "time": "2:47",
        "label": "Defining Acids and Bases"
      },
      {
        "seconds": 222,
        "time": "3:42",
        "label": "Neutralisation Reactions"
      },
      {
        "seconds": 273,
        "time": "4:33",
        "label": "Common Acids and Bases to Remember"
      }
    ]
  },
  "YuYDi5dh_70": {
    "durationSeconds": 537,
    "duration": "8:57",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The rise of the new regime"
      },
      {
        "seconds": 75,
        "time": "1:15",
        "label": "Defying the Treaty of Versailles"
      },
      {
        "seconds": 165,
        "time": "2:45",
        "label": "The annexation of Austria"
      },
      {
        "seconds": 240,
        "time": "4:00",
        "label": "Dismantling Czechoslovakia"
      },
      {
        "seconds": 339,
        "time": "5:39",
        "label": "Territorial gains in Lithuania"
      },
      {
        "seconds": 378,
        "time": "6:18",
        "label": "The road to war with Poland"
      }
    ]
  },
  "Z5BX-LbG7mI": {
    "durationSeconds": 992,
    "duration": "16:32",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 10,
        "time": "0:10",
        "label": "Example 1 - Drawing a probability tree diagram"
      },
      {
        "seconds": 180,
        "time": "3:00",
        "label": "Example 2 - Calculating probabilities from the diagram"
      },
      {
        "seconds": 302,
        "time": "5:02",
        "label": "Example 3 - A further example"
      },
      {
        "seconds": 540,
        "time": "9:00",
        "label": "Example 4 - Using decimals instead of fractions"
      },
      {
        "seconds": 756,
        "time": "12:36",
        "label": "Example 5 - An usual diagram"
      }
    ]
  },
  "Z8tqY8fX0Ec": {
    "durationSeconds": 792,
    "duration": "13:12",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Jane Eyre"
      },
      {
        "seconds": 62,
        "time": "1:02",
        "label": "Reception and author"
      },
      {
        "seconds": 95,
        "time": "1:35",
        "label": "Charlotte Bronte's life"
      },
      {
        "seconds": 177,
        "time": "2:57",
        "label": "Plot summary"
      },
      {
        "seconds": 245,
        "time": "4:05",
        "label": "Genre and style"
      },
      {
        "seconds": 332,
        "time": "5:32",
        "label": "Key literary influences"
      },
      {
        "seconds": 389,
        "time": "6:29",
        "label": "Writing and realism"
      },
      {
        "seconds": 470,
        "time": "7:50",
        "label": "Jane as a narrator"
      },
      {
        "seconds": 588,
        "time": "9:48",
        "label": "Feminist themes"
      },
      {
        "seconds": 663,
        "time": "11:03",
        "label": "Conclusion and analysis"
      }
    ]
  },
  "ZBNsThkmOkQ": {
    "durationSeconds": 386,
    "duration": "6:26",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Characteristics of competition"
      },
      {
        "seconds": 81,
        "time": "1:21",
        "label": "Understanding normal profit"
      },
      {
        "seconds": 157,
        "time": "2:37",
        "label": "Short-run profit and loss"
      },
      {
        "seconds": 239,
        "time": "3:59",
        "label": "Long-run market adjustment"
      }
    ]
  },
  "ZIwyNIdgJBE": {
    "durationSeconds": 596,
    "duration": "9:56",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Sociology as a science"
      },
      {
        "seconds": 105,
        "time": "1:45",
        "label": "Quantitative research"
      },
      {
        "seconds": 245,
        "time": "4:05",
        "label": "Qualitative data and challenges"
      },
      {
        "seconds": 446,
        "time": "7:26",
        "label": "Interpretive and critical methods"
      }
    ]
  },
  "ZLlwb4syPx4": {
    "durationSeconds": 208,
    "duration": "3:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "What are Powers?"
      },
      {
        "seconds": 42,
        "time": "0:42",
        "label": "The Meaning of Powers"
      },
      {
        "seconds": 53,
        "time": "0:53",
        "label": "Example: 3 Squared"
      },
      {
        "seconds": 65,
        "time": "1:05",
        "label": "Example: a Cubed"
      },
      {
        "seconds": 81,
        "time": "1:21",
        "label": "Introduction to Basic Rules"
      },
      {
        "seconds": 93,
        "time": "1:33",
        "label": "Rule 1: Power of 0"
      },
      {
        "seconds": 123,
        "time": "2:03",
        "label": "Rule 2: Power of 1"
      },
      {
        "seconds": 156,
        "time": "2:36",
        "label": "Rule 3: Base of 1"
      }
    ]
  },
  "ZNcmYwjskU0": {
    "durationSeconds": 561,
    "duration": "9:21"
  },
  "ZdKIwYTZucQ": {
    "durationSeconds": 352,
    "duration": "5:52",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "Pricing strategies"
      },
      {
        "seconds": 41,
        "time": "0:41",
        "label": "Cost plus pricing"
      },
      {
        "seconds": 97,
        "time": "1:37",
        "label": "Competitive pricing"
      },
      {
        "seconds": 141,
        "time": "2:21",
        "label": "Penetration pricing"
      },
      {
        "seconds": 187,
        "time": "3:07",
        "label": "Price skimming"
      },
      {
        "seconds": 238,
        "time": "3:58",
        "label": "Promotional pricing"
      },
      {
        "seconds": 286,
        "time": "4:46",
        "label": "Factors that affect the pricing method"
      },
      {
        "seconds": 294,
        "time": "4:54",
        "label": "Price elasticity of demand"
      }
    ]
  },
  "ZmdXZMO_lx0": {
    "durationSeconds": 355,
    "duration": "5:55",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Sensors - Part 1"
      },
      {
        "seconds": 7,
        "time": "0:07",
        "label": "Intro"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "Sensors"
      },
      {
        "seconds": 29,
        "time": "0:29",
        "label": "Living in an analogue world"
      },
      {
        "seconds": 81,
        "time": "1:21",
        "label": "From analogue to digital"
      },
      {
        "seconds": 132,
        "time": "2:12",
        "label": "Using sensors for monitoring and control"
      },
      {
        "seconds": 227,
        "time": "3:47",
        "label": "Sensors and the input/output cycle"
      },
      {
        "seconds": 311,
        "time": "5:11",
        "label": "Types of sensors you need to know about for the exam"
      },
      {
        "seconds": 331,
        "time": "5:31",
        "label": "Summary"
      },
      {
        "seconds": 338,
        "time": "5:38",
        "label": "Outro"
      }
    ]
  },
  "ZqBvRgYXKEA": {
    "durationSeconds": 396,
    "duration": "6:36",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Microscopes"
      },
      {
        "seconds": 25,
        "time": "0:25",
        "label": "How Light and Electron Microscopes Work"
      },
      {
        "seconds": 100,
        "time": "1:40",
        "label": "Disadvantages of Electron Microscopes"
      },
      {
        "seconds": 131,
        "time": "2:11",
        "label": "Transmission Electron Microscopes (TEM)"
      },
      {
        "seconds": 203,
        "time": "3:23",
        "label": "Scanning Electron Microscopes (SEM)"
      },
      {
        "seconds": 259,
        "time": "4:19",
        "label": "Comparison of Light, TEM, and SEM Microscopes"
      }
    ]
  },
  "ZyKAkzm1wGo": {
    "durationSeconds": 445,
    "duration": "7:25",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 33,
        "time": "0:33",
        "label": "Differences in income"
      },
      {
        "seconds": 56,
        "time": "0:56",
        "label": "Differences in productivity"
      },
      {
        "seconds": 106,
        "time": "1:46",
        "label": "Differences in population growth"
      },
      {
        "seconds": 134,
        "time": "2:14",
        "label": "Differences in sizes of economic sectors"
      },
      {
        "seconds": 270,
        "time": "4:30",
        "label": "Differences in savings and investment"
      },
      {
        "seconds": 311,
        "time": "5:11",
        "label": "Differences in education"
      },
      {
        "seconds": 341,
        "time": "5:41",
        "label": "Differences in healthcare"
      },
      {
        "seconds": 382,
        "time": "6:22",
        "label": "Differences in natural resources"
      }
    ]
  },
  "_4OvAyimlcE": {
    "durationSeconds": 748,
    "duration": "12:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 22,
        "time": "0:22",
        "label": "Identifying customer needs"
      },
      {
        "seconds": 43,
        "time": "0:43",
        "label": "Satisfying customers needs"
      },
      {
        "seconds": 63,
        "time": "1:03",
        "label": "Maintaining customer loyalty"
      },
      {
        "seconds": 87,
        "time": "1:27",
        "label": "Building customer relationships"
      },
      {
        "seconds": 122,
        "time": "2:02",
        "label": "Taste and fashion"
      },
      {
        "seconds": 139,
        "time": "2:19",
        "label": "Change in technology"
      },
      {
        "seconds": 156,
        "time": "2:36",
        "label": "Change in income"
      },
      {
        "seconds": 176,
        "time": "2:56",
        "label": "Aging population"
      },
      {
        "seconds": 214,
        "time": "3:34",
        "label": "Changing customer needs"
      },
      {
        "seconds": 238,
        "time": "3:58",
        "label": "Globalisation"
      },
      {
        "seconds": 259,
        "time": "4:19",
        "label": "Transportation"
      },
      {
        "seconds": 277,
        "time": "4:37",
        "label": "E-commerce (Internet)"
      },
      {
        "seconds": 300,
        "time": "5:00",
        "label": "Maintaining good customer relationships"
      },
      {
        "seconds": 315,
        "time": "5:15",
        "label": "Improving its existing products"
      },
      {
        "seconds": 330,
        "time": "5:30",
        "label": "Introduce new products"
      },
      {
        "seconds": 346,
        "time": "5:46",
        "label": "Keep costs low"
      },
      {
        "seconds": 364,
        "time": "6:04",
        "label": "Mass marketing"
      },
      {
        "seconds": 417,
        "time": "6:57",
        "label": "Niche marketing"
      },
      {
        "seconds": 475,
        "time": "7:55",
        "label": "Market segmentation"
      },
      {
        "seconds": 515,
        "time": "8:35",
        "label": "Socio-economic"
      },
      {
        "seconds": 548,
        "time": "9:08",
        "label": "Age"
      },
      {
        "seconds": 563,
        "time": "9:23",
        "label": "Region/location"
      },
      {
        "seconds": 589,
        "time": "9:49",
        "label": "Gender"
      },
      {
        "seconds": 603,
        "time": "10:03",
        "label": "Lifestyle"
      },
      {
        "seconds": 645,
        "time": "10:45",
        "label": "Solved examination questions"
      }
    ]
  },
  "_7_jYMk_R9k": {
    "durationSeconds": 539,
    "duration": "8:59",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Stacks and queues"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "Intro"
      },
      {
        "seconds": 16,
        "time": "0:16",
        "label": "What is a stack?"
      },
      {
        "seconds": 88,
        "time": "1:28",
        "label": "How is a stack implemented?"
      },
      {
        "seconds": 96,
        "time": "1:36",
        "label": "What are the applications of a stack?"
      },
      {
        "seconds": 245,
        "time": "4:05",
        "label": "What operations can be performed on a stack?"
      },
      {
        "seconds": 260,
        "time": "4:20",
        "label": "What is a queue?"
      },
      {
        "seconds": 350,
        "time": "5:50",
        "label": "How is a queue implemented?"
      },
      {
        "seconds": 360,
        "time": "6:00",
        "label": "Circular queues"
      },
      {
        "seconds": 412,
        "time": "6:52",
        "label": "What are the applications of a queue?"
      },
      {
        "seconds": 432,
        "time": "7:12",
        "label": "What operations can be performed on a queue?"
      },
      {
        "seconds": 448,
        "time": "7:28",
        "label": "Key question"
      },
      {
        "seconds": 458,
        "time": "7:38",
        "label": "Essential algorithms for A Level Computer Science text book"
      },
      {
        "seconds": 522,
        "time": "8:42",
        "label": "Outro"
      }
    ]
  },
  "_W91vYZETPM": {
    "durationSeconds": 521,
    "duration": "8:41",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The reparations question"
      },
      {
        "seconds": 31,
        "time": "0:31",
        "label": "The Treaty of Versailles"
      },
      {
        "seconds": 87,
        "time": "1:27",
        "label": "Bulgaria's postwar struggles"
      },
      {
        "seconds": 162,
        "time": "2:42",
        "label": "The collapse of Austria-Hungary"
      },
      {
        "seconds": 264,
        "time": "4:24",
        "label": "The fate of Austria and Hungary"
      },
      {
        "seconds": 346,
        "time": "5:46",
        "label": "The Ottoman Empire's end"
      },
      {
        "seconds": 462,
        "time": "7:42",
        "label": "Conclusion on reparations"
      }
    ]
  },
  "_cCn0TG7n4M": {
    "durationSeconds": 316,
    "duration": "5:16",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 14,
        "time": "0:14",
        "label": "Demand"
      },
      {
        "seconds": 42,
        "time": "0:42",
        "label": "Individual and market demand"
      },
      {
        "seconds": 67,
        "time": "1:07",
        "label": "The demand curve"
      },
      {
        "seconds": 93,
        "time": "1:33",
        "label": "Individual and market demand curves"
      },
      {
        "seconds": 127,
        "time": "2:07",
        "label": "Extension in demand curve"
      },
      {
        "seconds": 154,
        "time": "2:34",
        "label": "Contraction in demand curve"
      },
      {
        "seconds": 191,
        "time": "3:11",
        "label": "Shifts in demand"
      },
      {
        "seconds": 247,
        "time": "4:07",
        "label": "Outward shift"
      },
      {
        "seconds": 277,
        "time": "4:37",
        "label": "Inward shift"
      }
    ]
  },
  "_d7wBrrnGN0": {
    "durationSeconds": 584,
    "duration": "9:44",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 30,
        "time": "0:30",
        "label": "Structure of haemoglobin"
      },
      {
        "seconds": 71,
        "time": "1:11",
        "label": "Oxygen loading and unloading"
      },
      {
        "seconds": 122,
        "time": "2:02",
        "label": "Oxygen dissociation curve"
      },
      {
        "seconds": 194,
        "time": "3:14",
        "label": "Cooperative binding"
      },
      {
        "seconds": 230,
        "time": "3:50",
        "label": "Fetal haemoglobin"
      },
      {
        "seconds": 273,
        "time": "4:33",
        "label": "Adaptations to altitude"
      },
      {
        "seconds": 324,
        "time": "5:24",
        "label": "The Bohr effect"
      },
      {
        "seconds": 409,
        "time": "6:49",
        "label": "Transport of carbon dioxide"
      },
      {
        "seconds": 518,
        "time": "8:38",
        "label": "Chloride shift"
      }
    ]
  },
  "_uKp4FHPjHU": {
    "durationSeconds": 846,
    "duration": "14:06",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Post-Napoleonic europe"
      },
      {
        "seconds": 64,
        "time": "1:04",
        "label": "Latin american independence"
      },
      {
        "seconds": 113,
        "time": "1:53",
        "label": "Russian turmoil"
      },
      {
        "seconds": 217,
        "time": "3:37",
        "label": "July revolution in france"
      },
      {
        "seconds": 323,
        "time": "5:23",
        "label": "Nationalist movements"
      },
      {
        "seconds": 441,
        "time": "7:21",
        "label": "Reform in britain"
      },
      {
        "seconds": 593,
        "time": "9:53",
        "label": "Utopian socialism"
      }
    ]
  },
  "a9YA3T1qKVM": {
    "durationSeconds": 766,
    "duration": "12:46",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 16,
        "time": "0:16",
        "label": "The importance of location"
      },
      {
        "seconds": 38,
        "time": "0:38",
        "label": "Manufacturing firm"
      },
      {
        "seconds": 234,
        "time": "3:54",
        "label": "Service business"
      },
      {
        "seconds": 348,
        "time": "5:48",
        "label": "Retail business"
      },
      {
        "seconds": 487,
        "time": "8:07",
        "label": "Why businesses locate in different countries?"
      },
      {
        "seconds": 563,
        "time": "9:23",
        "label": "Legal controls on location decisions"
      },
      {
        "seconds": 610,
        "time": "10:10",
        "label": "Solved exam questions"
      }
    ]
  },
  "a9gvcNYh3ME": {
    "durationSeconds": 1754,
    "duration": "29:14",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Cartesian and polar equations"
      },
      {
        "seconds": 259,
        "time": "4:19",
        "label": "Polar and Cartesian conversions"
      },
      {
        "seconds": 445,
        "time": "7:25",
        "label": "Simple area calculations"
      },
      {
        "seconds": 718,
        "time": "11:58",
        "label": "Complex area calculations"
      },
      {
        "seconds": 1440,
        "time": "24:00",
        "label": "Tangents to the initial line"
      }
    ]
  },
  "aGDFNZApXXI": {
    "durationSeconds": 383,
    "duration": "6:23"
  },
  "aStaPgdvIdI": {
    "durationSeconds": 839,
    "duration": "13:59",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 45,
        "time": "0:45",
        "label": "Stagflation"
      },
      {
        "seconds": 280,
        "time": "4:40",
        "label": "Punk Rock"
      },
      {
        "seconds": 381,
        "time": "6:21",
        "label": "Gorbachev"
      }
    ]
  },
  "auU_vqRZGQ8": {
    "durationSeconds": 462,
    "duration": "7:42",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "How profit is made"
      },
      {
        "seconds": 43,
        "time": "0:43",
        "label": "Importance of profit"
      },
      {
        "seconds": 97,
        "time": "1:37",
        "label": "Difference between profit and cash"
      },
      {
        "seconds": 145,
        "time": "2:25",
        "label": "Main features of an income statement"
      },
      {
        "seconds": 304,
        "time": "5:04",
        "label": "Using income statements in decision making"
      },
      {
        "seconds": 354,
        "time": "5:54",
        "label": "Solved exam questions"
      }
    ]
  },
  "avAGmV6AzFQ": {
    "durationSeconds": 407,
    "duration": "6:47"
  },
  "avBbuh1RiZw": {
    "durationSeconds": 484,
    "duration": "8:04",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The use of arrays"
      },
      {
        "seconds": 8,
        "time": "0:08",
        "label": "Intro"
      },
      {
        "seconds": 13,
        "time": "0:13",
        "label": "What is an array?"
      },
      {
        "seconds": 99,
        "time": "1:39",
        "label": "One-dimensional arrays (Python)"
      },
      {
        "seconds": 213,
        "time": "3:33",
        "label": "Two-dimensional arrays (Python)"
      },
      {
        "seconds": 277,
        "time": "4:37",
        "label": "Cambridge IGCSE pseudocode"
      },
      {
        "seconds": 317,
        "time": "5:17",
        "label": "Summary"
      },
      {
        "seconds": 328,
        "time": "5:28",
        "label": "Going beyond the IGCSE specification"
      },
      {
        "seconds": 344,
        "time": "5:44",
        "label": "Going beyond a two-dimensional array"
      },
      {
        "seconds": 362,
        "time": "6:02",
        "label": "Three-dimensional array"
      },
      {
        "seconds": 418,
        "time": "6:58",
        "label": "Four-dimensional array"
      },
      {
        "seconds": 440,
        "time": "7:20",
        "label": "Five-dimensional array"
      },
      {
        "seconds": 467,
        "time": "7:47",
        "label": "Outro"
      }
    ]
  },
  "b350ljkYWrU": {
    "durationSeconds": 708,
    "duration": "11:48",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 35,
        "time": "0:35",
        "label": "Modernization Theory"
      },
      {
        "seconds": 63,
        "time": "1:03",
        "label": "Historical Events"
      },
      {
        "seconds": 189,
        "time": "3:09",
        "label": "Modernization"
      },
      {
        "seconds": 300,
        "time": "5:00",
        "label": "Criticism of Modernization"
      },
      {
        "seconds": 360,
        "time": "6:00",
        "label": "Dependency"
      },
      {
        "seconds": 569,
        "time": "9:29",
        "label": "Conclusion"
      }
    ]
  },
  "b7upbQtJeno": {
    "durationSeconds": 698,
    "duration": "11:38",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Relative atomic mass unit"
      },
      {
        "seconds": 143,
        "time": "2:23",
        "label": "Mass defect"
      },
      {
        "seconds": 235,
        "time": "3:55",
        "label": "Binding energy"
      },
      {
        "seconds": 409,
        "time": "6:49",
        "label": "Fission & fusion"
      },
      {
        "seconds": 545,
        "time": "9:05",
        "label": "Binding energy per nucleon"
      }
    ]
  },
  "bFuRt5YrmE0": {
    "durationSeconds": 500,
    "duration": "8:20"
  },
  "bJM8xHKd_Sw": {
    "durationSeconds": 1415,
    "duration": "23:35",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 127,
        "time": "2:07",
        "label": "What the spec says"
      },
      {
        "seconds": 285,
        "time": "4:45",
        "label": "Oxidation of Aldehydes and Ketones"
      },
      {
        "seconds": 355,
        "time": "5:55",
        "label": "Testing for Aldehydes and Ketones"
      },
      {
        "seconds": 642,
        "time": "10:42",
        "label": "Reduction of Aldehydes and Ketones"
      },
      {
        "seconds": 911,
        "time": "15:11",
        "label": "Potassium Cyanide and Carbonyl Group"
      },
      {
        "seconds": 1241,
        "time": "20:41",
        "label": "Using Potassium Cyanide"
      }
    ]
  },
  "bWEtm-7cYzM": {
    "durationSeconds": 359,
    "duration": "5:59",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro to Red Shift & Big Bang"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "The Expanding Universe"
      },
      {
        "seconds": 43,
        "time": "0:43",
        "label": "Absorption Spectra"
      },
      {
        "seconds": 105,
        "time": "1:45",
        "label": "Red Shift Observed in Distant Galaxies"
      },
      {
        "seconds": 123,
        "time": "2:03",
        "label": "Explaining Red Shift: Stretching Light Waves"
      },
      {
        "seconds": 150,
        "time": "2:30",
        "label": "Expanding Space vs Galaxies Moving Through Space"
      },
      {
        "seconds": 188,
        "time": "3:08",
        "label": "Balloon Model of the Expanding Universe"
      },
      {
        "seconds": 233,
        "time": "3:53",
        "label": "Distance and Speed of Galaxies"
      },
      {
        "seconds": 247,
        "time": "4:07",
        "label": "Limitations of the Balloon Model"
      },
      {
        "seconds": 286,
        "time": "4:46",
        "label": "How the Universe Began: The Big Bang Theory"
      }
    ]
  },
  "b_H7jLFKJuU": {
    "durationSeconds": 547,
    "duration": "9:07",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The unexpected accord"
      },
      {
        "seconds": 47,
        "time": "0:47",
        "label": "Road to isolation"
      },
      {
        "seconds": 117,
        "time": "1:57",
        "label": "Failed collective security"
      },
      {
        "seconds": 191,
        "time": "3:11",
        "label": "British and French hesitation"
      },
      {
        "seconds": 239,
        "time": "3:59",
        "label": "The Munich crisis impact"
      },
      {
        "seconds": 287,
        "time": "4:47",
        "label": "Breakdown of final talks"
      },
      {
        "seconds": 380,
        "time": "6:20",
        "label": "The Molotov-Ribbentrop Pact"
      },
      {
        "seconds": 460,
        "time": "7:40",
        "label": "Consequences of the pact"
      }
    ]
  },
  "bg4XDq1_j4s": {
    "durationSeconds": 707,
    "duration": "11:47",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 18,
        "time": "0:18",
        "label": "Reading"
      },
      {
        "seconds": 116,
        "time": "1:56",
        "label": "Sounds"
      },
      {
        "seconds": 593,
        "time": "9:53",
        "label": "Outro"
      }
    ]
  },
  "c1nisKE8ln4": {
    "durationSeconds": 308,
    "duration": "5:08",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Compilers and interpreters"
      },
      {
        "seconds": 5,
        "time": "0:05",
        "label": "Intro"
      },
      {
        "seconds": 10,
        "time": "0:10",
        "label": "From human to machine"
      },
      {
        "seconds": 48,
        "time": "0:48",
        "label": "Translators"
      },
      {
        "seconds": 146,
        "time": "2:26",
        "label": "Compiler"
      },
      {
        "seconds": 185,
        "time": "3:05",
        "label": "Interpreter"
      },
      {
        "seconds": 241,
        "time": "4:01",
        "label": "Translators - Assemblers, compilers and interpreters"
      },
      {
        "seconds": 283,
        "time": "4:43",
        "label": "Summary"
      },
      {
        "seconds": 292,
        "time": "4:52",
        "label": "Outro"
      }
    ]
  },
  "c4pD1sLnSaA": {
    "durationSeconds": 666,
    "duration": "11:06",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 47,
        "time": "0:47",
        "label": "¿Cómo la pasaste?"
      },
      {
        "seconds": 116,
        "time": "1:56",
        "label": "La pasé bien."
      },
      {
        "seconds": 165,
        "time": "2:45",
        "label": "¿La pasaste bien?"
      },
      {
        "seconds": 203,
        "time": "3:23",
        "label": "Nos la pasamos bien."
      },
      {
        "seconds": 223,
        "time": "3:43",
        "label": "¿Qué pasó?"
      },
      {
        "seconds": 267,
        "time": "4:27",
        "label": "¿Qué pasa?"
      },
      {
        "seconds": 292,
        "time": "4:52",
        "label": "Pasé por tu casa."
      },
      {
        "seconds": 332,
        "time": "5:32",
        "label": "Pasé a... vs pasé por..."
      },
      {
        "seconds": 426,
        "time": "7:06",
        "label": "El tiempo pasa muy rápido"
      },
      {
        "seconds": 440,
        "time": "7:20",
        "label": "Pasé mucho frío"
      },
      {
        "seconds": 478,
        "time": "7:58",
        "label": "La pasé con mis amigos"
      },
      {
        "seconds": 504,
        "time": "8:24",
        "label": "Me la paso trabajando."
      },
      {
        "seconds": 518,
        "time": "8:38",
        "label": "Me la paso estudiando."
      },
      {
        "seconds": 525,
        "time": "8:45",
        "label": "Pasé mucho tiempo trabajando"
      },
      {
        "seconds": 534,
        "time": "8:54",
        "label": "Pasé mucho tiempo estudiando."
      },
      {
        "seconds": 542,
        "time": "9:02",
        "label": "Class Review"
      }
    ]
  },
  "cHzwiw_OrBo": {
    "durationSeconds": 452,
    "duration": "7:32",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 28,
        "time": "0:28",
        "label": "Ya"
      },
      {
        "seconds": 106,
        "time": "1:46",
        "label": "Todavía no"
      },
      {
        "seconds": 239,
        "time": "3:59",
        "label": "No + Haber + Participio"
      },
      {
        "seconds": 359,
        "time": "5:59",
        "label": "Using \"todavía no\""
      }
    ]
  },
  "cKlKmTpJ08g": {
    "durationSeconds": 606,
    "duration": "10:06",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 25,
        "time": "0:25",
        "label": "Free market"
      },
      {
        "seconds": 72,
        "time": "1:12",
        "label": "Consumer surplus"
      },
      {
        "seconds": 231,
        "time": "3:51",
        "label": "Producer surplus"
      },
      {
        "seconds": 373,
        "time": "6:13",
        "label": "Price ceiling"
      },
      {
        "seconds": 466,
        "time": "7:46",
        "label": "Price floor"
      },
      {
        "seconds": 555,
        "time": "9:15",
        "label": "Tax"
      }
    ]
  },
  "cgiHpRPqCpo": {
    "durationSeconds": 367,
    "duration": "6:07",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The purpose and functions of operating systems"
      },
      {
        "seconds": 6,
        "time": "0:06",
        "label": "Intro"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "The function of operating systems"
      },
      {
        "seconds": 193,
        "time": "3:13",
        "label": "User interface: Graphical user interface (GUI)"
      },
      {
        "seconds": 240,
        "time": "4:00",
        "label": "User interface: Command line"
      },
      {
        "seconds": 274,
        "time": "4:34",
        "label": "User interface: Menu"
      },
      {
        "seconds": 305,
        "time": "5:05",
        "label": "User interface: Natural language"
      },
      {
        "seconds": 342,
        "time": "5:42",
        "label": "Summary"
      },
      {
        "seconds": 350,
        "time": "5:50",
        "label": "Outro"
      }
    ]
  },
  "cn0WZ8-0Z1Y": {
    "durationSeconds": 530,
    "duration": "8:50",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 127,
        "time": "2:07",
        "label": "Greatness"
      },
      {
        "seconds": 196,
        "time": "3:16",
        "label": "Thought Bubble"
      },
      {
        "seconds": 258,
        "time": "4:18",
        "label": "Nostalgia"
      },
      {
        "seconds": 333,
        "time": "5:33",
        "label": "Prohibition"
      },
      {
        "seconds": 395,
        "time": "6:35",
        "label": "Conclusion"
      }
    ]
  },
  "coYwh7fdTh8": {
    "durationSeconds": 224,
    "duration": "3:44",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Microorganisms and Pathogens"
      },
      {
        "seconds": 49,
        "time": "0:49",
        "label": "How Pathogens Spread"
      },
      {
        "seconds": 106,
        "time": "1:46",
        "label": "How to Stop Pathogens Spreading (Prevention)"
      },
      {
        "seconds": 169,
        "time": "2:49",
        "label": "Summary"
      }
    ]
  },
  "cucQtak-jco": {
    "durationSeconds": 245,
    "duration": "4:05",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Photosynthesis"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "Where Photosynthesis Occurs"
      },
      {
        "seconds": 28,
        "time": "0:28",
        "label": "Photosynthesis Equation"
      },
      {
        "seconds": 50,
        "time": "0:50",
        "label": "Energy Requirements"
      },
      {
        "seconds": 72,
        "time": "1:12",
        "label": "Obtaining Reactants"
      },
      {
        "seconds": 90,
        "time": "1:30",
        "label": "Uses of Glucose"
      },
      {
        "seconds": 193,
        "time": "3:13",
        "label": "Photosynthesis Rate & Plant Growth"
      }
    ]
  },
  "cyUjpE5k1iw": {
    "durationSeconds": 1045,
    "duration": "17:25",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 21,
        "time": "0:21",
        "label": "Fixed costs"
      },
      {
        "seconds": 66,
        "time": "1:06",
        "label": "Variable costs"
      },
      {
        "seconds": 102,
        "time": "1:42",
        "label": "Total costs"
      },
      {
        "seconds": 121,
        "time": "2:01",
        "label": "Average cost"
      },
      {
        "seconds": 147,
        "time": "2:27",
        "label": "Economies of scale"
      },
      {
        "seconds": 166,
        "time": "2:46",
        "label": "Purchasing economies of scale"
      },
      {
        "seconds": 195,
        "time": "3:15",
        "label": "Marketing economies of scale"
      },
      {
        "seconds": 250,
        "time": "4:10",
        "label": "Financial economies of scale"
      },
      {
        "seconds": 286,
        "time": "4:46",
        "label": "Managerial economies of scale"
      },
      {
        "seconds": 308,
        "time": "5:08",
        "label": "Technical economies of scale"
      },
      {
        "seconds": 356,
        "time": "5:56",
        "label": "Diseconomies of scale"
      },
      {
        "seconds": 413,
        "time": "6:53",
        "label": "Break-even"
      },
      {
        "seconds": 473,
        "time": "7:53",
        "label": "Fixed costs"
      },
      {
        "seconds": 501,
        "time": "8:21",
        "label": "Variable costs"
      },
      {
        "seconds": 547,
        "time": "9:07",
        "label": "Total costs"
      },
      {
        "seconds": 606,
        "time": "10:06",
        "label": "Total revenue"
      },
      {
        "seconds": 695,
        "time": "11:35",
        "label": "Benefits of break-even"
      },
      {
        "seconds": 732,
        "time": "12:12",
        "label": "Limitations of break-even"
      },
      {
        "seconds": 774,
        "time": "12:54",
        "label": "Important calculations"
      },
      {
        "seconds": 839,
        "time": "13:59",
        "label": "Solved exam questions"
      }
    ]
  },
  "dBIlCD_JF9Q": {
    "durationSeconds": 833,
    "duration": "13:53",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 36,
        "time": "0:36",
        "label": "Angles in the same segment theorem"
      },
      {
        "seconds": 125,
        "time": "2:05",
        "label": "Angle in a semi circle theorem"
      },
      {
        "seconds": 172,
        "time": "2:52",
        "label": "Angle at the centre theorem"
      },
      {
        "seconds": 211,
        "time": "3:31",
        "label": "Opposite angles in a cyclic quadrilateral theorem"
      },
      {
        "seconds": 271,
        "time": "4:31",
        "label": "A tangent meets a radius theorem"
      },
      {
        "seconds": 295,
        "time": "4:55",
        "label": "Tangents from a point"
      },
      {
        "seconds": 355,
        "time": "5:55",
        "label": "Alternate Segment Theorem"
      },
      {
        "seconds": 404,
        "time": "6:44",
        "label": "All theorems on one page"
      },
      {
        "seconds": 416,
        "time": "6:56",
        "label": "Worked example"
      },
      {
        "seconds": 486,
        "time": "8:06",
        "label": "Second example"
      },
      {
        "seconds": 666,
        "time": "11:06",
        "label": "Third example"
      }
    ]
  },
  "dIeb2ryQ1ko": {
    "durationSeconds": 495,
    "duration": "8:15",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro to Reverse Percentages"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "Example 1: Finding Original Price after Increase"
      },
      {
        "seconds": 169,
        "time": "2:49",
        "label": "Example 2: Finding Original Price after Decrease (Sale)"
      },
      {
        "seconds": 242,
        "time": "4:02",
        "label": "Example 3: Finding Original Price after Decrease (Depreciation)"
      },
      {
        "seconds": 296,
        "time": "4:56",
        "label": "Reverse Percentages Using the Value Change"
      },
      {
        "seconds": 309,
        "time": "5:09",
        "label": "Example 4: Calculating Original and New Price from Increase Value"
      },
      {
        "seconds": 419,
        "time": "6:59",
        "label": "Example 5: Calculating Original Price from Decrease Value"
      }
    ]
  },
  "diZ0yKMm4HA": {
    "durationSeconds": 374,
    "duration": "6:14",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Causes of the revolution"
      },
      {
        "seconds": 109,
        "time": "1:49",
        "label": "The March revolution"
      },
      {
        "seconds": 146,
        "time": "2:26",
        "label": "Lenin and Bolshevik rise"
      },
      {
        "seconds": 230,
        "time": "3:50",
        "label": "Bolsheviks take power"
      },
      {
        "seconds": 263,
        "time": "4:23",
        "label": "The Russian Civil War"
      },
      {
        "seconds": 315,
        "time": "5:15",
        "label": "New economic policy"
      }
    ]
  },
  "dr0T4ey0xhM": {
    "durationSeconds": 580,
    "duration": "9:40",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 53,
        "time": "0:53",
        "label": "Trade in goods"
      },
      {
        "seconds": 79,
        "time": "1:19",
        "label": "Trade in services"
      },
      {
        "seconds": 106,
        "time": "1:46",
        "label": "Primary income"
      },
      {
        "seconds": 133,
        "time": "2:13",
        "label": "Secondary income"
      },
      {
        "seconds": 180,
        "time": "3:00",
        "label": "Lower demand for exports (deficit)"
      },
      {
        "seconds": 207,
        "time": "3:27",
        "label": "higher demand for imports (deficit)"
      },
      {
        "seconds": 239,
        "time": "3:59",
        "label": "Impact on GDP (deficit)"
      },
      {
        "seconds": 257,
        "time": "4:17",
        "label": "Impact on unemployment (deficit)"
      },
      {
        "seconds": 272,
        "time": "4:32",
        "label": "Impact on standards of living (deficit)"
      },
      {
        "seconds": 294,
        "time": "4:54",
        "label": "Impact on borrowing (deficit)"
      },
      {
        "seconds": 319,
        "time": "5:19",
        "label": "Impact on exchange rate and inflation (deficit)"
      },
      {
        "seconds": 349,
        "time": "5:49",
        "label": "Higher demand for exports (surplus)"
      },
      {
        "seconds": 368,
        "time": "6:08",
        "label": "Reduced demand for imports (surplus)"
      },
      {
        "seconds": 397,
        "time": "6:37",
        "label": "Impact on employment and GDP (surplus)"
      },
      {
        "seconds": 421,
        "time": "7:01",
        "label": "Impact on standards of living (surplus)"
      },
      {
        "seconds": 438,
        "time": "7:18",
        "label": "Inflationary pressures (surplus)"
      },
      {
        "seconds": 458,
        "time": "7:38",
        "label": "Higher exchange rate (surplus)"
      },
      {
        "seconds": 476,
        "time": "7:56",
        "label": "Economic growth"
      },
      {
        "seconds": 498,
        "time": "8:18",
        "label": "Fiscal policy"
      },
      {
        "seconds": 517,
        "time": "8:37",
        "label": "Monetary policy"
      },
      {
        "seconds": 536,
        "time": "8:56",
        "label": "Supply-side policies"
      },
      {
        "seconds": 553,
        "time": "9:13",
        "label": "Trade protectionist measures"
      }
    ]
  },
  "dwE8rFjs7SQ": {
    "durationSeconds": 2749,
    "duration": "45:49"
  },
  "e8vzQWjzjm0": {
    "durationSeconds": 337,
    "duration": "5:37",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 20,
        "time": "0:20",
        "label": "What are Food Chains?"
      },
      {
        "seconds": 124,
        "time": "2:04",
        "label": "Energy Loss in Food Chains"
      },
      {
        "seconds": 161,
        "time": "2:41",
        "label": "Predator-Prey Cycles"
      },
      {
        "seconds": 280,
        "time": "4:40",
        "label": "Time Lag in Predator-Prey Cycles"
      }
    ]
  },
  "eD_4jRVCApA": {
    "durationSeconds": 896,
    "duration": "14:56",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 178,
        "time": "2:58",
        "label": "Examples"
      },
      {
        "seconds": 732,
        "time": "12:12",
        "label": "Example SF6"
      }
    ]
  },
  "eSGRpPcJGlA": {
    "durationSeconds": 506,
    "duration": "8:26",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 19,
        "time": "0:19",
        "label": "Role of the Digestive System"
      },
      {
        "seconds": 80,
        "time": "1:20",
        "label": "Organs of the Digestive System"
      },
      {
        "seconds": 111,
        "time": "1:51",
        "label": "Mouth"
      },
      {
        "seconds": 172,
        "time": "2:52",
        "label": "Oesophagus and Stomach"
      },
      {
        "seconds": 214,
        "time": "3:34",
        "label": "Small Intestine, Pancreas & Gallbladder"
      },
      {
        "seconds": 235,
        "time": "3:55",
        "label": "Pancreas Function"
      },
      {
        "seconds": 240,
        "time": "4:00",
        "label": "Gallbladder & Bile Function"
      },
      {
        "seconds": 314,
        "time": "5:14",
        "label": "Small Intestine Function"
      },
      {
        "seconds": 375,
        "time": "6:15",
        "label": "Adaptations of the Small Intestine"
      },
      {
        "seconds": 430,
        "time": "7:10",
        "label": "Large Intestine, Rectum & Anus"
      }
    ]
  },
  "eTvD9Rc8qvM": {
    "durationSeconds": 1834,
    "duration": "30:34",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Calculator probabilities"
      },
      {
        "seconds": 113,
        "time": "1:53",
        "label": "Inverse normal function"
      },
      {
        "seconds": 226,
        "time": "3:46",
        "label": "Finding values between"
      },
      {
        "seconds": 333,
        "time": "5:33",
        "label": "Standardization techniques"
      },
      {
        "seconds": 550,
        "time": "9:10",
        "label": "Solving simultaneous equations"
      },
      {
        "seconds": 740,
        "time": "12:20",
        "label": "Proportion calculations"
      },
      {
        "seconds": 817,
        "time": "13:37",
        "label": "Binomial approximation"
      },
      {
        "seconds": 1060,
        "time": "17:40",
        "label": "Archer example"
      },
      {
        "seconds": 1253,
        "time": "20:53",
        "label": "Hypothesis testing"
      },
      {
        "seconds": 1426,
        "time": "23:46",
        "label": "One-tailed test example"
      },
      {
        "seconds": 1625,
        "time": "27:05",
        "label": "Two-tailed test example"
      }
    ]
  },
  "eUsVH8NogSo": {
    "durationSeconds": 391,
    "duration": "6:31",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Classical Conditioning"
      },
      {
        "seconds": 24,
        "time": "0:24",
        "label": "What is Classical Conditioning? Pavlov's Dogs experiment"
      },
      {
        "seconds": 85,
        "time": "1:25",
        "label": "Key Terms in Classical Conditioning (UCS, UCR, NS, CS, CR)"
      },
      {
        "seconds": 168,
        "time": "2:48",
        "label": "Three Key Processes in Conditioning"
      },
      {
        "seconds": 268,
        "time": "4:28",
        "label": "Discrimination and Generalisation"
      },
      {
        "seconds": 320,
        "time": "5:20",
        "label": "The Little Albert Experiment (Watson & Rayner)"
      }
    ]
  },
  "eWTz3KBCxfg": {
    "durationSeconds": 653,
    "duration": "10:53",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The family life cycle"
      },
      {
        "seconds": 79,
        "time": "1:19",
        "label": "Courtship and marriage"
      },
      {
        "seconds": 202,
        "time": "3:22",
        "label": "Marital stability and divorce"
      },
      {
        "seconds": 350,
        "time": "5:50",
        "label": "Childbearing and rearing"
      },
      {
        "seconds": 487,
        "time": "8:07",
        "label": "Launching and later life"
      },
      {
        "seconds": 527,
        "time": "8:47",
        "label": "Diverse family structures"
      }
    ]
  },
  "e_jqJtObKfI": {
    "durationSeconds": 151,
    "duration": "2:31",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro & Shared Formula"
      },
      {
        "seconds": 28,
        "time": "0:28",
        "label": "Volume of a Cone Formula"
      },
      {
        "seconds": 49,
        "time": "0:49",
        "label": "Volume of a Pyramid Formula"
      },
      {
        "seconds": 82,
        "time": "1:22",
        "label": "Example Measurements"
      },
      {
        "seconds": 92,
        "time": "1:32",
        "label": "Example: Cone Volume Calculation"
      },
      {
        "seconds": 118,
        "time": "1:58",
        "label": "Example: Pyramid Volume Calculation"
      }
    ]
  },
  "eme0m1ABz5M": {
    "durationSeconds": 817,
    "duration": "13:37",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Implement a binary search"
      },
      {
        "seconds": 6,
        "time": "0:06",
        "label": "Intro"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "Checklist"
      },
      {
        "seconds": 34,
        "time": "0:34",
        "label": "What is the binary search algorithm?"
      },
      {
        "seconds": 63,
        "time": "1:03",
        "label": "What are the applications of a binary search?"
      },
      {
        "seconds": 88,
        "time": "1:28",
        "label": "Visualising a binary search"
      },
      {
        "seconds": 102,
        "time": "1:42",
        "label": "Binary search pseudocode"
      },
      {
        "seconds": 306,
        "time": "5:06",
        "label": "Binary search coded in Python"
      },
      {
        "seconds": 647,
        "time": "10:47",
        "label": "Final thoughts"
      },
      {
        "seconds": 719,
        "time": "11:59",
        "label": "Key questions"
      },
      {
        "seconds": 736,
        "time": "12:16",
        "label": "Essential algorithms for A Level Computer Science text book"
      },
      {
        "seconds": 800,
        "time": "13:20",
        "label": "Outro"
      }
    ]
  },
  "fX-KlCQRjqY": {
    "durationSeconds": 710,
    "duration": "11:50",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Gravitational & Electric Fields"
      },
      {
        "seconds": 444,
        "time": "7:24",
        "label": "Satellites"
      },
      {
        "seconds": 557,
        "time": "9:17",
        "label": "Escape Velocity & Distance of Closest Approach"
      },
      {
        "seconds": 619,
        "time": "10:19",
        "label": "Parallel Plates"
      }
    ]
  },
  "fcClmydrgBo": {
    "durationSeconds": 288,
    "duration": "4:48",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 14,
        "time": "0:14",
        "label": "Land"
      },
      {
        "seconds": 38,
        "time": "0:38",
        "label": "Labour"
      },
      {
        "seconds": 64,
        "time": "1:04",
        "label": "Capital"
      },
      {
        "seconds": 85,
        "time": "1:25",
        "label": "Enterprise"
      },
      {
        "seconds": 107,
        "time": "1:47",
        "label": "Labour intensive"
      },
      {
        "seconds": 133,
        "time": "2:13",
        "label": "Capital intensive"
      },
      {
        "seconds": 164,
        "time": "2:44",
        "label": "Primary sector"
      },
      {
        "seconds": 182,
        "time": "3:02",
        "label": "Secondary sector"
      },
      {
        "seconds": 205,
        "time": "3:25",
        "label": "Tertiary sector"
      },
      {
        "seconds": 228,
        "time": "3:48",
        "label": "Changes in the importance"
      }
    ]
  },
  "fwv7e5OyuzA": {
    "durationSeconds": 1041,
    "duration": "17:21",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to reflections"
      },
      {
        "seconds": 198,
        "time": "3:18",
        "label": "Enlargement transformations"
      },
      {
        "seconds": 299,
        "time": "4:59",
        "label": "Rotation basics"
      },
      {
        "seconds": 377,
        "time": "6:17",
        "label": "Translational movement"
      },
      {
        "seconds": 463,
        "time": "7:43",
        "label": "Advanced reflection practice"
      },
      {
        "seconds": 603,
        "time": "10:03",
        "label": "Enlargement with coordinates"
      },
      {
        "seconds": 731,
        "time": "12:11",
        "label": "Composite transformations"
      },
      {
        "seconds": 892,
        "time": "14:52",
        "label": "Negative scale enlargements"
      }
    ]
  },
  "fy2F8yFxqOI": {
    "durationSeconds": 341,
    "duration": "5:41",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 23,
        "time": "0:23",
        "label": "What is DNA?"
      },
      {
        "seconds": 48,
        "time": "0:48",
        "label": "Chromosomes"
      },
      {
        "seconds": 104,
        "time": "1:44",
        "label": "Sex Chromosomes"
      },
      {
        "seconds": 125,
        "time": "2:05",
        "label": "Chromosome Structure"
      },
      {
        "seconds": 148,
        "time": "2:28",
        "label": "What is a Gene?"
      },
      {
        "seconds": 211,
        "time": "3:31",
        "label": "What is a Genome?"
      },
      {
        "seconds": 242,
        "time": "4:02",
        "label": "Applications of Genome Sequencing"
      }
    ]
  },
  "g0vjHlO7n1Y": {
    "durationSeconds": 407,
    "duration": "6:47",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Translators"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "Intro"
      },
      {
        "seconds": 16,
        "time": "0:16",
        "label": "From human to machine"
      },
      {
        "seconds": 61,
        "time": "1:01",
        "label": "Translators"
      },
      {
        "seconds": 232,
        "time": "3:52",
        "label": "Compiler"
      },
      {
        "seconds": 279,
        "time": "4:39",
        "label": "Interpreter"
      },
      {
        "seconds": 360,
        "time": "6:00",
        "label": "Summary"
      },
      {
        "seconds": 379,
        "time": "6:19",
        "label": "Key question"
      },
      {
        "seconds": 390,
        "time": "6:30",
        "label": "Outro"
      }
    ]
  },
  "g7Jnrf0g2tQ": {
    "durationSeconds": 298,
    "duration": "4:58",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 18,
        "time": "0:18",
        "label": "What is class width?"
      },
      {
        "seconds": 63,
        "time": "1:03",
        "label": "What is frequency density?"
      },
      {
        "seconds": 137,
        "time": "2:17",
        "label": "Drawing the histogram"
      },
      {
        "seconds": 255,
        "time": "4:15",
        "label": "Review of steps"
      }
    ]
  },
  "gWnIFIdDeto": {
    "durationSeconds": 426,
    "duration": "7:06",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Kidney Functions"
      },
      {
        "seconds": 24,
        "time": "0:24",
        "label": "Filtering Blood & Removing Waste (Urea)"
      },
      {
        "seconds": 50,
        "time": "0:50",
        "label": "Regulating Ions and Water"
      },
      {
        "seconds": 170,
        "time": "2:50",
        "label": "How Kidneys Work: Filtration & Selective Reabsorption"
      },
      {
        "seconds": 263,
        "time": "4:23",
        "label": "How Water Levels Are Regulated (ADH)"
      },
      {
        "seconds": 373,
        "time": "6:13",
        "label": "Negative Feedback Loop"
      }
    ]
  },
  "gs_gY1K1AMU": {
    "durationSeconds": 632,
    "duration": "10:32",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The definition of the Omni-God"
      },
      {
        "seconds": 93,
        "time": "1:33",
        "label": "Omnipotence and free will"
      },
      {
        "seconds": 177,
        "time": "2:57",
        "label": "Consistency and omniscience"
      },
      {
        "seconds": 274,
        "time": "4:34",
        "label": "Divine impeccability"
      },
      {
        "seconds": 341,
        "time": "5:41",
        "label": "Prayer and the personal God"
      },
      {
        "seconds": 450,
        "time": "7:30",
        "label": "Analogical predication"
      },
      {
        "seconds": 569,
        "time": "9:29",
        "label": "Conclusion"
      }
    ]
  },
  "hDaW8KIeTNw": {
    "durationSeconds": 712,
    "duration": "11:52"
  },
  "hNNvIsQLSV8": {
    "durationSeconds": 348,
    "duration": "5:48",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 23,
        "time": "0:23",
        "label": "Energy Stored in Chemical Bonds"
      },
      {
        "seconds": 64,
        "time": "1:04",
        "label": "Exothermic Reactions"
      },
      {
        "seconds": 155,
        "time": "2:35",
        "label": "Endothermic Reactions"
      },
      {
        "seconds": 215,
        "time": "3:35",
        "label": "Activation Energy"
      },
      {
        "seconds": 300,
        "time": "5:00",
        "label": "Labelling Reaction Profiles"
      }
    ]
  },
  "hNYqklNE158": {
    "durationSeconds": 512,
    "duration": "8:32"
  },
  "hRDjmyEvmBI": {
    "durationSeconds": 758,
    "duration": "12:38"
  },
  "hSzEdvFEVq8": {
    "durationSeconds": 412,
    "duration": "6:52",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Gravity, Mass, Weight and Energy"
      },
      {
        "seconds": 21,
        "time": "0:21",
        "label": "What is Gravity?"
      },
      {
        "seconds": 94,
        "time": "1:34",
        "label": "What is a Gravitational Field?"
      },
      {
        "seconds": 140,
        "time": "2:20",
        "label": "How to Calculate Weight"
      },
      {
        "seconds": 199,
        "time": "3:19",
        "label": "The Difference Between Mass and Weight"
      },
      {
        "seconds": 270,
        "time": "4:30",
        "label": "What is Gravitational Potential Energy?"
      },
      {
        "seconds": 319,
        "time": "5:19",
        "label": "Gravitational Potential Energy Calculation Example"
      }
    ]
  },
  "hYMk3Bk08NA": {
    "durationSeconds": 687,
    "duration": "11:27"
  },
  "hfMmrse_dvM": {
    "durationSeconds": 664,
    "duration": "11:04"
  },
  "hiaejS7bgQQ": {
    "durationSeconds": 394,
    "duration": "6:34",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Procedures, functions and parameters"
      },
      {
        "seconds": 8,
        "time": "0:08",
        "label": "Intro"
      },
      {
        "seconds": 13,
        "time": "0:13",
        "label": "Procedures and functions"
      },
      {
        "seconds": 151,
        "time": "2:31",
        "label": "The advantages of sub-programs"
      },
      {
        "seconds": 198,
        "time": "3:18",
        "label": "Sub-programs in flowcharts"
      },
      {
        "seconds": 223,
        "time": "3:43",
        "label": "Cambridge IGCSE pseudocode"
      },
      {
        "seconds": 368,
        "time": "6:08",
        "label": "Summary"
      },
      {
        "seconds": 377,
        "time": "6:17",
        "label": "Outro"
      }
    ]
  },
  "hkBrw2fG75U": {
    "durationSeconds": 262,
    "duration": "4:22",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 27,
        "time": "0:27",
        "label": "Particle Theory"
      },
      {
        "seconds": 98,
        "time": "1:38",
        "label": "Gases"
      },
      {
        "seconds": 193,
        "time": "3:13",
        "label": "Liquids"
      },
      {
        "seconds": 212,
        "time": "3:32",
        "label": "Summary"
      }
    ]
  },
  "hoo0jyZ4amU": {
    "durationSeconds": 697,
    "duration": "11:37",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 51,
        "time": "0:51",
        "label": "Are you okay?"
      },
      {
        "seconds": 110,
        "time": "1:50",
        "label": "How are you feeling?"
      },
      {
        "seconds": 141,
        "time": "2:21",
        "label": "How are you?"
      },
      {
        "seconds": 247,
        "time": "4:07",
        "label": "¿Tienes miedo? Tengo miedo."
      },
      {
        "seconds": 283,
        "time": "4:43",
        "label": "¿Tienes calor? Tengo calor."
      },
      {
        "seconds": 332,
        "time": "5:32",
        "label": "¿Tienes frío? Tengo frío."
      },
      {
        "seconds": 364,
        "time": "6:04",
        "label": "Me siento mal."
      },
      {
        "seconds": 395,
        "time": "6:35",
        "label": "Tengo prisa."
      },
      {
        "seconds": 410,
        "time": "6:50",
        "label": "Luego platicamos."
      },
      {
        "seconds": 437,
        "time": "7:17",
        "label": "Tengo sueño."
      },
      {
        "seconds": 539,
        "time": "8:59",
        "label": "Review"
      },
      {
        "seconds": 564,
        "time": "9:24",
        "label": "Tengo la culpa."
      },
      {
        "seconds": 578,
        "time": "9:38",
        "label": "Tengo suerte."
      },
      {
        "seconds": 611,
        "time": "10:11",
        "label": "Tengo ganas de..."
      },
      {
        "seconds": 639,
        "time": "10:39",
        "label": "Tengo ganas de ir a..."
      },
      {
        "seconds": 658,
        "time": "10:58",
        "label": "Conclusion"
      }
    ]
  },
  "iHI15xLwbNk": {
    "durationSeconds": 1157,
    "duration": "19:17",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Macbeth exam overview"
      },
      {
        "seconds": 66,
        "time": "1:06",
        "label": "2024 exam analysis"
      },
      {
        "seconds": 201,
        "time": "3:21",
        "label": "2023 exam analysis"
      },
      {
        "seconds": 257,
        "time": "4:17",
        "label": "2022 exam analysis"
      },
      {
        "seconds": 322,
        "time": "5:22",
        "label": "2021 exam analysis"
      },
      {
        "seconds": 431,
        "time": "7:11",
        "label": "2020 exam analysis"
      },
      {
        "seconds": 515,
        "time": "8:35",
        "label": "2019 exam analysis"
      },
      {
        "seconds": 630,
        "time": "10:30",
        "label": "2018 exam analysis"
      },
      {
        "seconds": 723,
        "time": "12:03",
        "label": "2017 exam analysis"
      },
      {
        "seconds": 827,
        "time": "13:47",
        "label": "2025 exam predictions"
      },
      {
        "seconds": 1084,
        "time": "18:04",
        "label": "Masterclass information"
      }
    ]
  },
  "iI2X3s1RVlc": {
    "durationSeconds": 538,
    "duration": "8:58",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 34,
        "time": "0:34",
        "label": "Trade in goods an services"
      },
      {
        "seconds": 70,
        "time": "1:10",
        "label": "Speculation"
      },
      {
        "seconds": 89,
        "time": "1:29",
        "label": "Government intervention"
      },
      {
        "seconds": 111,
        "time": "1:51",
        "label": "Payment between countries"
      },
      {
        "seconds": 139,
        "time": "2:19",
        "label": "Workers remittances"
      },
      {
        "seconds": 165,
        "time": "2:45",
        "label": "Investment in capital goods between countries"
      },
      {
        "seconds": 201,
        "time": "3:21",
        "label": "Floating exchange rate"
      },
      {
        "seconds": 263,
        "time": "4:23",
        "label": "Changes in exports and imports"
      },
      {
        "seconds": 282,
        "time": "4:42",
        "label": "Interest rates"
      },
      {
        "seconds": 301,
        "time": "5:01",
        "label": "Speculation"
      },
      {
        "seconds": 347,
        "time": "5:47",
        "label": "Government intervention"
      },
      {
        "seconds": 390,
        "time": "6:30",
        "label": "Customers"
      },
      {
        "seconds": 407,
        "time": "6:47",
        "label": "Exports"
      },
      {
        "seconds": 423,
        "time": "7:03",
        "label": "Importers"
      },
      {
        "seconds": 443,
        "time": "7:23",
        "label": "Balance of payments"
      },
      {
        "seconds": 457,
        "time": "7:37",
        "label": "Employment"
      },
      {
        "seconds": 486,
        "time": "8:06",
        "label": "Inflation"
      },
      {
        "seconds": 504,
        "time": "8:24",
        "label": "Economic growth"
      }
    ]
  },
  "iSD4ta9gaGU": {
    "durationSeconds": 415,
    "duration": "6:55",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 30,
        "time": "0:30",
        "label": "Ethics"
      },
      {
        "seconds": 77,
        "time": "1:17",
        "label": "Ethical issues"
      },
      {
        "seconds": 155,
        "time": "2:35",
        "label": "Ethical issues applied to Milgram"
      },
      {
        "seconds": 210,
        "time": "3:30",
        "label": "Dealing with ethical issues"
      },
      {
        "seconds": 349,
        "time": "5:49",
        "label": "Outro"
      }
    ]
  },
  "ixLDwUM2s6o": {
    "durationSeconds": 374,
    "duration": "6:14",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 13,
        "time": "0:13",
        "label": "Money supply"
      },
      {
        "seconds": 28,
        "time": "0:28",
        "label": "Monetary policy"
      },
      {
        "seconds": 53,
        "time": "0:53",
        "label": "Changes in the money supply"
      },
      {
        "seconds": 95,
        "time": "1:35",
        "label": "Changes in interest rate"
      },
      {
        "seconds": 135,
        "time": "2:15",
        "label": "Changes in foreign exchange rate"
      },
      {
        "seconds": 180,
        "time": "3:00",
        "label": "Expansionary monetary policy and government aims"
      },
      {
        "seconds": 266,
        "time": "4:26",
        "label": "Contractionary monetary policy and government aims"
      },
      {
        "seconds": 299,
        "time": "4:59",
        "label": "Limitations of monetary policy"
      }
    ]
  },
  "jdXlmDU0tkQ": {
    "durationSeconds": 173,
    "duration": "2:53"
  },
  "jeu7wxVvOn4": {
    "durationSeconds": 488,
    "duration": "8:08",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "What is a statement of financial position?"
      },
      {
        "seconds": 40,
        "time": "0:40",
        "label": "Example"
      },
      {
        "seconds": 105,
        "time": "1:45",
        "label": "Assets"
      },
      {
        "seconds": 163,
        "time": "2:43",
        "label": "Liabilities"
      },
      {
        "seconds": 205,
        "time": "3:25",
        "label": "Working Capital"
      },
      {
        "seconds": 307,
        "time": "5:07",
        "label": "Interpreting a statement of financial position"
      },
      {
        "seconds": 390,
        "time": "6:30",
        "label": "Solved exam question"
      }
    ]
  },
  "jlx4wMrFDds": {
    "durationSeconds": 1027,
    "duration": "17:07",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "Key terms"
      },
      {
        "seconds": 134,
        "time": "2:14",
        "label": "Growth"
      },
      {
        "seconds": 167,
        "time": "2:47",
        "label": "Boom"
      },
      {
        "seconds": 206,
        "time": "3:26",
        "label": "Recession"
      },
      {
        "seconds": 242,
        "time": "4:02",
        "label": "Slump"
      },
      {
        "seconds": 293,
        "time": "4:53",
        "label": "Inflation"
      },
      {
        "seconds": 341,
        "time": "5:41",
        "label": "Unemployment"
      },
      {
        "seconds": 393,
        "time": "6:33",
        "label": "Economic growth"
      },
      {
        "seconds": 467,
        "time": "7:47",
        "label": "Public expenditure"
      },
      {
        "seconds": 541,
        "time": "9:01",
        "label": "Tax"
      },
      {
        "seconds": 622,
        "time": "10:22",
        "label": "Interest rate"
      },
      {
        "seconds": 719,
        "time": "11:59",
        "label": "Business responses"
      },
      {
        "seconds": 750,
        "time": "12:30",
        "label": "Solved examination questions"
      }
    ]
  },
  "jmCiIZ6boaQ": {
    "durationSeconds": 295,
    "duration": "4:55"
  },
  "joDOnTFxbfc": {
    "durationSeconds": 1727,
    "duration": "28:47",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Identifying transformations"
      },
      {
        "seconds": 286,
        "time": "4:46",
        "label": "Describing complex transforms"
      },
      {
        "seconds": 585,
        "time": "9:45",
        "label": "Successive transformations"
      },
      {
        "seconds": 869,
        "time": "14:29",
        "label": "Inversing transformations"
      },
      {
        "seconds": 1087,
        "time": "18:07",
        "label": "Invariant lines and points"
      }
    ]
  },
  "k1oCiR9Y2zQ": {
    "durationSeconds": 298,
    "duration": "4:58",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro to Body's Defence System"
      },
      {
        "seconds": 13,
        "time": "0:13",
        "label": "Barriers vs Immune System"
      },
      {
        "seconds": 28,
        "time": "0:28",
        "label": "Physical & Chemical Barriers: Skin"
      },
      {
        "seconds": 49,
        "time": "0:49",
        "label": "Physical & Chemical Barriers: Nose, Mouth & Airways"
      },
      {
        "seconds": 101,
        "time": "1:41",
        "label": "Physical & Chemical Barriers: Stomach Acid"
      },
      {
        "seconds": 126,
        "time": "2:06",
        "label": "The Immune System: Introduction"
      },
      {
        "seconds": 136,
        "time": "2:16",
        "label": "White Blood Cells"
      },
      {
        "seconds": 147,
        "time": "2:27",
        "label": "Function 1: Phagocytosis"
      },
      {
        "seconds": 169,
        "time": "2:49",
        "label": "Function 2: Producing Antitoxins"
      },
      {
        "seconds": 192,
        "time": "3:12",
        "label": "Function 3: Producing Antibodies"
      },
      {
        "seconds": 235,
        "time": "3:55",
        "label": "Antibody Specificity & Immune Memory"
      }
    ]
  },
  "kBlmEfS_P00": {
    "durationSeconds": 293,
    "duration": "4:53",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 20,
        "time": "0:20",
        "label": "What is a Mole?"
      },
      {
        "seconds": 66,
        "time": "1:06",
        "label": "Avogadro's Constant"
      },
      {
        "seconds": 123,
        "time": "2:03",
        "label": "The Mole Formula"
      },
      {
        "seconds": 160,
        "time": "2:40",
        "label": "Calculating Mass from Moles"
      },
      {
        "seconds": 185,
        "time": "3:05",
        "label": "Mass of an Element in a Compound"
      },
      {
        "seconds": 230,
        "time": "3:50",
        "label": "Moles in Balanced Equations"
      }
    ]
  },
  "kGrVhM_Gi8k": {
    "durationSeconds": 573,
    "duration": "9:33",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 54,
        "time": "0:54",
        "label": "Culture"
      },
      {
        "seconds": 122,
        "time": "2:02",
        "label": "Symbols"
      },
      {
        "seconds": 243,
        "time": "4:03",
        "label": "The SapirWhorf Hypothesis"
      },
      {
        "seconds": 288,
        "time": "4:48",
        "label": "Beliefs"
      },
      {
        "seconds": 330,
        "time": "5:30",
        "label": "Norms"
      }
    ]
  },
  "kSp0624MCe0": {
    "durationSeconds": 355,
    "duration": "5:55",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Obedience"
      },
      {
        "seconds": 23,
        "time": "0:23",
        "label": "What is Obedience?"
      },
      {
        "seconds": 42,
        "time": "0:42",
        "label": "Differences Between Obedience and Conformity"
      },
      {
        "seconds": 81,
        "time": "1:21",
        "label": "Milgram's 1963 Obedience Study"
      },
      {
        "seconds": 233,
        "time": "3:53",
        "label": "Agentic State Explanation for Obedience"
      },
      {
        "seconds": 258,
        "time": "4:18",
        "label": "Legitimacy of Authority Explanation for Obedience"
      },
      {
        "seconds": 279,
        "time": "4:39",
        "label": "Situational Factors Affecting Obedience"
      }
    ]
  },
  "klhSlw72X2U": {
    "durationSeconds": 918,
    "duration": "15:18",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "Organisational structure"
      },
      {
        "seconds": 45,
        "time": "0:45",
        "label": "Span of control"
      },
      {
        "seconds": 69,
        "time": "1:09",
        "label": "Wide span of control"
      },
      {
        "seconds": 119,
        "time": "1:59",
        "label": "Narrow span of control"
      },
      {
        "seconds": 188,
        "time": "3:08",
        "label": "Chain of command"
      },
      {
        "seconds": 207,
        "time": "3:27",
        "label": "Short chain of command"
      },
      {
        "seconds": 253,
        "time": "4:13",
        "label": "Long chain of command"
      },
      {
        "seconds": 293,
        "time": "4:53",
        "label": "Roles of management"
      },
      {
        "seconds": 399,
        "time": "6:39",
        "label": "Delegation"
      },
      {
        "seconds": 473,
        "time": "7:53",
        "label": "Importance of good managers"
      },
      {
        "seconds": 500,
        "time": "8:20",
        "label": "Autocratic leadership"
      },
      {
        "seconds": 549,
        "time": "9:09",
        "label": "Democratic leadership"
      },
      {
        "seconds": 593,
        "time": "9:53",
        "label": "Laissez-faire leadership"
      },
      {
        "seconds": 638,
        "time": "10:38",
        "label": "Trade unions"
      },
      {
        "seconds": 685,
        "time": "11:25",
        "label": "Solved examination questions"
      }
    ]
  },
  "krIeObyk8ac": {
    "durationSeconds": 127,
    "duration": "2:07",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Automated systems - Part 1"
      },
      {
        "seconds": 6,
        "time": "0:06",
        "label": "Intro"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "Automated systems"
      },
      {
        "seconds": 90,
        "time": "1:30",
        "label": "Feedback"
      },
      {
        "seconds": 104,
        "time": "1:44",
        "label": "Summary"
      },
      {
        "seconds": 110,
        "time": "1:50",
        "label": "Outro"
      }
    ]
  },
  "ksEgxij_lNM": {
    "durationSeconds": 696,
    "duration": "11:36",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 14,
        "time": "0:14",
        "label": "Importance of effective communication"
      },
      {
        "seconds": 53,
        "time": "0:53",
        "label": "Internal communication"
      },
      {
        "seconds": 74,
        "time": "1:14",
        "label": "External communication"
      },
      {
        "seconds": 96,
        "time": "1:36",
        "label": "One-way communication"
      },
      {
        "seconds": 108,
        "time": "1:48",
        "label": "Two-way communication"
      },
      {
        "seconds": 126,
        "time": "2:06",
        "label": "Verbal communication"
      },
      {
        "seconds": 155,
        "time": "2:35",
        "label": "Written communication"
      },
      {
        "seconds": 194,
        "time": "3:14",
        "label": "Visual communication"
      },
      {
        "seconds": 224,
        "time": "3:44",
        "label": "Communication circumstances"
      },
      {
        "seconds": 354,
        "time": "5:54",
        "label": "Communication barriers"
      },
      {
        "seconds": 361,
        "time": "6:01",
        "label": "Problems with sender"
      },
      {
        "seconds": 398,
        "time": "6:38",
        "label": "Problems with medium"
      },
      {
        "seconds": 440,
        "time": "7:20",
        "label": "Problem with receiver"
      },
      {
        "seconds": 469,
        "time": "7:49",
        "label": "Problems with feedback"
      },
      {
        "seconds": 494,
        "time": "8:14",
        "label": "Solved examination questions"
      }
    ]
  },
  "l27QDW-i3DY": {
    "durationSeconds": 220,
    "duration": "3:40",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Cybersecurity threats - Forms of attack"
      },
      {
        "seconds": 7,
        "time": "0:07",
        "label": "Intro"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "Cybersecurity threats"
      },
      {
        "seconds": 28,
        "time": "0:28",
        "label": "Malware"
      },
      {
        "seconds": 58,
        "time": "0:58",
        "label": "Social engineering"
      },
      {
        "seconds": 89,
        "time": "1:29",
        "label": "Brute-force attack"
      },
      {
        "seconds": 115,
        "time": "1:55",
        "label": "Hacking"
      },
      {
        "seconds": 128,
        "time": "2:08",
        "label": "Distributed denial-of-service attack (DDoS)"
      },
      {
        "seconds": 161,
        "time": "2:41",
        "label": "Data interception and theft"
      },
      {
        "seconds": 197,
        "time": "3:17",
        "label": "Summary"
      },
      {
        "seconds": 203,
        "time": "3:23",
        "label": "Outro"
      }
    ]
  },
  "lAVWNzQwYus": {
    "durationSeconds": 86,
    "duration": "1:26"
  },
  "lGu-fydVdLQ": {
    "durationSeconds": 709,
    "duration": "11:49",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 14,
        "time": "0:14",
        "label": "Business ownership"
      },
      {
        "seconds": 21,
        "time": "0:21",
        "label": "Sole trader"
      },
      {
        "seconds": 103,
        "time": "1:43",
        "label": "Partnership"
      },
      {
        "seconds": 168,
        "time": "2:48",
        "label": "Franchise"
      },
      {
        "seconds": 224,
        "time": "3:44",
        "label": "Joint venture"
      },
      {
        "seconds": 287,
        "time": "4:47",
        "label": "Private limited company"
      },
      {
        "seconds": 355,
        "time": "5:55",
        "label": "Public limited company"
      },
      {
        "seconds": 440,
        "time": "7:20",
        "label": "Unincorporated business"
      },
      {
        "seconds": 476,
        "time": "7:56",
        "label": "Incorporated business"
      },
      {
        "seconds": 510,
        "time": "8:30",
        "label": "Public corporation"
      },
      {
        "seconds": 560,
        "time": "9:20",
        "label": "Solved exam questions"
      }
    ]
  },
  "lU3a3pk_9MY": {
    "durationSeconds": 705,
    "duration": "11:45",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 29,
        "time": "0:29",
        "label": "Measuring of Economic growth"
      },
      {
        "seconds": 119,
        "time": "1:59",
        "label": "Difficulty measuring real GDP"
      },
      {
        "seconds": 167,
        "time": "2:47",
        "label": "Causes of economic growth"
      },
      {
        "seconds": 248,
        "time": "4:08",
        "label": "Advantages of economic growth"
      },
      {
        "seconds": 300,
        "time": "5:00",
        "label": "Disadvantages of economic growth"
      },
      {
        "seconds": 360,
        "time": "6:00",
        "label": "Causes of recession"
      },
      {
        "seconds": 572,
        "time": "9:32",
        "label": "Policies to promote economic growth"
      }
    ]
  },
  "lVBYtXxuZiM": {
    "durationSeconds": 504,
    "duration": "8:24",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Bubble sort"
      },
      {
        "seconds": 5,
        "time": "0:05",
        "label": "Intro"
      },
      {
        "seconds": 10,
        "time": "0:10",
        "label": "Bubble sort"
      },
      {
        "seconds": 65,
        "time": "1:05",
        "label": "Breakfast cereal example"
      },
      {
        "seconds": 236,
        "time": "3:56",
        "label": "Pseudocode"
      },
      {
        "seconds": 405,
        "time": "6:45",
        "label": "Cambridge IGCSE Pseudocode"
      },
      {
        "seconds": 418,
        "time": "6:58",
        "label": "Essential algorithms and data structures textbook"
      },
      {
        "seconds": 487,
        "time": "8:07",
        "label": "Outro"
      }
    ]
  },
  "ltZkOdmGLc4": {
    "durationSeconds": 180,
    "duration": "3:00",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 54,
        "time": "0:54",
        "label": "The British offer"
      },
      {
        "seconds": 75,
        "time": "1:15",
        "label": "No support"
      },
      {
        "seconds": 103,
        "time": "1:43",
        "label": "Low relations"
      },
      {
        "seconds": 132,
        "time": "2:12",
        "label": "Conclusion"
      }
    ]
  },
  "lxHMJaXOzP4": {
    "durationSeconds": 318,
    "duration": "5:18",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 22,
        "time": "0:22",
        "label": "What is Diffusion?"
      },
      {
        "seconds": 103,
        "time": "1:43",
        "label": "Diffusion in Gases and Liquids"
      },
      {
        "seconds": 125,
        "time": "2:05",
        "label": "Diffusion Across Membranes"
      },
      {
        "seconds": 180,
        "time": "3:00",
        "label": "Diffusion is Passive"
      },
      {
        "seconds": 196,
        "time": "3:16",
        "label": "Factors Affecting Diffusion Rate: Concentration Gradient"
      },
      {
        "seconds": 245,
        "time": "4:05",
        "label": "Factors Affecting Diffusion Rate: Temperature"
      },
      {
        "seconds": 265,
        "time": "4:25",
        "label": "Factors Affecting Diffusion Rate: Surface Area"
      }
    ]
  },
  "m-9U3Yj3DkY": {
    "durationSeconds": 668,
    "duration": "11:08",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 28,
        "time": "0:28",
        "label": "medio día vs mediodía"
      },
      {
        "seconds": 87,
        "time": "1:27",
        "label": "tan bien vs también"
      },
      {
        "seconds": 184,
        "time": "3:04",
        "label": "si no vs sino"
      },
      {
        "seconds": 293,
        "time": "4:53",
        "label": "aparte vs a parte"
      },
      {
        "seconds": 456,
        "time": "7:36",
        "label": "por qué vs porque"
      },
      {
        "seconds": 559,
        "time": "9:19",
        "label": "acerca vs cerca"
      }
    ]
  },
  "m0sc8-F2PmI": {
    "durationSeconds": 272,
    "duration": "4:32"
  },
  "m6aY9Wr-xjI": {
    "durationSeconds": 477,
    "duration": "7:57",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Eyewitness Testimony"
      },
      {
        "seconds": 67,
        "time": "1:07",
        "label": "How Schemas Affect Memory"
      },
      {
        "seconds": 131,
        "time": "2:11",
        "label": "How Leading Questions Distort Memory"
      },
      {
        "seconds": 153,
        "time": "2:33",
        "label": "Loftus & Palmer (1974) Car Crash Study"
      },
      {
        "seconds": 253,
        "time": "4:13",
        "label": "Post-Event Information and the Misinformation Effect"
      },
      {
        "seconds": 300,
        "time": "5:00",
        "label": "How Anxiety and Stress Affect Accuracy"
      },
      {
        "seconds": 348,
        "time": "5:48",
        "label": "Johnson & Scott (1976) Weapon Focus Study"
      }
    ]
  },
  "mGgWaPGpGz4": {
    "durationSeconds": 433,
    "duration": "7:13",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Amos"
      },
      {
        "seconds": 66,
        "time": "1:06",
        "label": "Structure of the Book"
      },
      {
        "seconds": 85,
        "time": "1:25",
        "label": "Messages to Nations"
      },
      {
        "seconds": 148,
        "time": "2:28",
        "label": "Israel's Responsibility"
      },
      {
        "seconds": 245,
        "time": "4:05",
        "label": "Hypocrisy and Idolatry"
      },
      {
        "seconds": 329,
        "time": "5:29",
        "label": "Visions of Judgment"
      },
      {
        "seconds": 361,
        "time": "6:01",
        "label": "Hope and Restoration"
      }
    ]
  },
  "mHnQypDGBzQ": {
    "durationSeconds": 1530,
    "duration": "25:30",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 63,
        "time": "1:03",
        "label": "What the spec says"
      },
      {
        "seconds": 79,
        "time": "1:19",
        "label": "Reversible Reactions"
      },
      {
        "seconds": 305,
        "time": "5:05",
        "label": "Le Chatelier's Principle - Changing Concentration"
      },
      {
        "seconds": 397,
        "time": "6:37",
        "label": "Le Chatelier's Principle - Changing Pressure"
      },
      {
        "seconds": 562,
        "time": "9:22",
        "label": "Le Chatelier's Principle - Catalysts"
      },
      {
        "seconds": 598,
        "time": "9:58",
        "label": "Le Chatelier's Principle Making Ethanol"
      },
      {
        "seconds": 716,
        "time": "11:56",
        "label": "Kc - The Equilibrium Constant"
      },
      {
        "seconds": 905,
        "time": "15:05",
        "label": "Kc - Equilibrium Concentrations"
      },
      {
        "seconds": 1217,
        "time": "20:17",
        "label": "Using Kc to find equilibrium concentrations"
      },
      {
        "seconds": 1346,
        "time": "22:26",
        "label": "What affects the value of Kc? You need to know the effect of temperature, concentration and catalysts"
      }
    ]
  },
  "maejPmUzqpM": {
    "durationSeconds": 327,
    "duration": "5:27",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro: The Quadratic Formula"
      },
      {
        "seconds": 10,
        "time": "0:10",
        "label": "Identifying Coefficients a, b, and c"
      },
      {
        "seconds": 21,
        "time": "0:21",
        "label": "Example 1: Substituting Values"
      },
      {
        "seconds": 47,
        "time": "0:47",
        "label": "Two Answers from the ± Sign"
      },
      {
        "seconds": 60,
        "time": "1:00",
        "label": "Example 1: Calculation Steps"
      },
      {
        "seconds": 89,
        "time": "1:29",
        "label": "Calculating Rounded Decimal Answers"
      },
      {
        "seconds": 124,
        "time": "2:04",
        "label": "Calculating Exact (Surd) Answers"
      },
      {
        "seconds": 206,
        "time": "3:26",
        "label": "Example 2: Problem"
      },
      {
        "seconds": 219,
        "time": "3:39",
        "label": "Example 2: Identifying Coefficients"
      },
      {
        "seconds": 241,
        "time": "4:01",
        "label": "Example 2: Substituting Values"
      },
      {
        "seconds": 262,
        "time": "4:22",
        "label": "Example 2: Simplifying the Formula"
      },
      {
        "seconds": 285,
        "time": "4:45",
        "label": "Example 2: Final Rounded Answers"
      }
    ]
  },
  "me19WmGg8Dw": {
    "durationSeconds": 363,
    "duration": "6:03",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Electrolysis Recap & Intro to Electrolysis of Aqueous Solutions"
      },
      {
        "seconds": 51,
        "time": "0:51",
        "label": "Electrolysis Setup & Ions in Aqueous Solutions"
      },
      {
        "seconds": 99,
        "time": "1:39",
        "label": "Rules for Ion Discharge"
      },
      {
        "seconds": 104,
        "time": "1:44",
        "label": "Rule 1: Discharge at the Cathode (Reactivity)"
      },
      {
        "seconds": 149,
        "time": "2:29",
        "label": "Rule 2: Discharge at the Anode (Halides)"
      },
      {
        "seconds": 185,
        "time": "3:05",
        "label": "Example 1: Electrolysis of Copper(II) Sulphate (aq)"
      },
      {
        "seconds": 282,
        "time": "4:42",
        "label": "Example 2: Electrolysis of Sodium Chloride (aq)"
      }
    ]
  },
  "mhRI7x6XEu8": {
    "durationSeconds": 1316,
    "duration": "21:56",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 91,
        "time": "1:31",
        "label": "First reading and analysis"
      },
      {
        "seconds": 287,
        "time": "4:47",
        "label": "Vocabulary and grammar"
      },
      {
        "seconds": 612,
        "time": "10:12",
        "label": "Sponsor message"
      },
      {
        "seconds": 659,
        "time": "10:59",
        "label": "Text breakdown and usage"
      },
      {
        "seconds": 1000,
        "time": "16:40",
        "label": "Final review and conclusion"
      }
    ]
  },
  "mjeOuh0G-gw": {
    "durationSeconds": 453,
    "duration": "7:33",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Momentum"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "How to Calculate Momentum (p = mv)"
      },
      {
        "seconds": 58,
        "time": "0:58",
        "label": "Momentum as a Vector Quantity"
      },
      {
        "seconds": 83,
        "time": "1:23",
        "label": "The Principle of Conservation of Momentum"
      },
      {
        "seconds": 122,
        "time": "2:02",
        "label": "Conservation of Momentum Collision Example"
      },
      {
        "seconds": 227,
        "time": "3:47",
        "label": "Recoil and Explosions"
      },
      {
        "seconds": 304,
        "time": "5:04",
        "label": "Recoil Velocity Calculation Example"
      },
      {
        "seconds": 404,
        "time": "6:44",
        "label": "Symbol for Momentum"
      }
    ]
  },
  "mkbcKQLdX18": {
    "durationSeconds": 380,
    "duration": "6:20",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 68,
        "time": "1:08",
        "label": "Section 1"
      },
      {
        "seconds": 157,
        "time": "2:37",
        "label": "Section 2"
      },
      {
        "seconds": 230,
        "time": "3:50",
        "label": "Section 3"
      }
    ]
  },
  "mpm8-pTEmJ4": {
    "durationSeconds": 803,
    "duration": "13:23",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 38,
        "time": "0:38",
        "label": "Three key words"
      },
      {
        "seconds": 103,
        "time": "1:43",
        "label": "Is it accurate"
      },
      {
        "seconds": 185,
        "time": "3:05",
        "label": "Formula"
      },
      {
        "seconds": 263,
        "time": "4:23",
        "label": "Worked example"
      },
      {
        "seconds": 502,
        "time": "8:22",
        "label": "Second example"
      }
    ]
  },
  "mw5CkPDrlKg": {
    "durationSeconds": 1846,
    "duration": "30:46"
  },
  "n-8x9wbCJj4": {
    "durationSeconds": 287,
    "duration": "4:47"
  },
  "n9He_FK6nao": {
    "durationSeconds": 217,
    "duration": "3:37",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro: Factors Affecting Enzymes"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "How Temperature Affects Enzyme Activity"
      },
      {
        "seconds": 42,
        "time": "0:42",
        "label": "Optimum Temperature"
      },
      {
        "seconds": 47,
        "time": "0:47",
        "label": "Denaturation by High Temperature"
      },
      {
        "seconds": 103,
        "time": "1:43",
        "label": "How pH Affects Enzyme Activity"
      },
      {
        "seconds": 120,
        "time": "2:00",
        "label": "Denaturation by Extreme pH"
      },
      {
        "seconds": 150,
        "time": "2:30",
        "label": "Optimum pH"
      }
    ]
  },
  "nAbLDiytl2M": {
    "durationSeconds": 583,
    "duration": "9:43",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Assembly language and LMC language"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "Intro"
      },
      {
        "seconds": 16,
        "time": "0:16",
        "label": "What is assembly language?"
      },
      {
        "seconds": 66,
        "time": "1:06",
        "label": "Little Man Computer (LMC) instruction set"
      },
      {
        "seconds": 99,
        "time": "1:39",
        "label": "Little Man Computer simulators"
      },
      {
        "seconds": 116,
        "time": "1:56",
        "label": "In RAM"
      },
      {
        "seconds": 133,
        "time": "2:13",
        "label": "Inside the CPU"
      },
      {
        "seconds": 177,
        "time": "2:57",
        "label": "Input Tray"
      },
      {
        "seconds": 183,
        "time": "3:03",
        "label": "Output Area"
      },
      {
        "seconds": 190,
        "time": "3:10",
        "label": "Program counter and accumulator"
      },
      {
        "seconds": 209,
        "time": "3:29",
        "label": "Mnemonics"
      },
      {
        "seconds": 232,
        "time": "3:52",
        "label": "Labels"
      },
      {
        "seconds": 281,
        "time": "4:41",
        "label": "Input and intermediate output boxes"
      },
      {
        "seconds": 297,
        "time": "4:57",
        "label": "LMC code"
      },
      {
        "seconds": 336,
        "time": "5:36",
        "label": "LMC simulation"
      },
      {
        "seconds": 364,
        "time": "6:04",
        "label": "Things to notice"
      },
      {
        "seconds": 407,
        "time": "6:47",
        "label": "What does this program do?"
      },
      {
        "seconds": 417,
        "time": "6:57",
        "label": "The answer"
      },
      {
        "seconds": 556,
        "time": "9:16",
        "label": "Key question"
      },
      {
        "seconds": 566,
        "time": "9:26",
        "label": "Outro"
      }
    ]
  },
  "nCAcVqSqOxg": {
    "durationSeconds": 328,
    "duration": "5:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 10,
        "time": "0:10",
        "label": "Forms of money"
      },
      {
        "seconds": 100,
        "time": "1:40",
        "label": "Functions of money"
      }
    ]
  },
  "nDCohlKUufs": {
    "durationSeconds": 662,
    "duration": "11:02",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 77,
        "time": "1:17",
        "label": "Thought Bubble"
      },
      {
        "seconds": 138,
        "time": "2:18",
        "label": "Ophelia"
      },
      {
        "seconds": 247,
        "time": "4:07",
        "label": "Gertrude"
      },
      {
        "seconds": 379,
        "time": "6:19",
        "label": "Heroism"
      }
    ]
  },
  "nRAwve3OVp4": {
    "durationSeconds": 333,
    "duration": "5:33",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Meiosis"
      },
      {
        "seconds": 16,
        "time": "0:16",
        "label": "Sexual Reproduction and Gametes (Haploid Cells)"
      },
      {
        "seconds": 39,
        "time": "0:39",
        "label": "Diploid Cells and Fertilisation"
      },
      {
        "seconds": 64,
        "time": "1:04",
        "label": "Chromosomes Recap"
      },
      {
        "seconds": 124,
        "time": "2:04",
        "label": "Step 1: DNA Replication"
      },
      {
        "seconds": 151,
        "time": "2:31",
        "label": "Step 2: Chromosomes Line Up (First Division)"
      },
      {
        "seconds": 198,
        "time": "3:18",
        "label": "Step 3: First Cell Division (Random Distribution)"
      },
      {
        "seconds": 227,
        "time": "3:47",
        "label": "Step 4: Second Cell Division"
      },
      {
        "seconds": 261,
        "time": "4:21",
        "label": "Outcome: Four Genetically Unique Gametes"
      },
      {
        "seconds": 283,
        "time": "4:43",
        "label": "Fertilisation and Development via Mitosis"
      }
    ]
  },
  "nZiNTQ_qQmA": {
    "durationSeconds": 272,
    "duration": "4:32",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "The effect on changes in demand"
      },
      {
        "seconds": 46,
        "time": "0:46",
        "label": "Demand diagram"
      },
      {
        "seconds": 81,
        "time": "1:21",
        "label": "The effect on changes in supply"
      },
      {
        "seconds": 112,
        "time": "1:52",
        "label": "Supply diagram"
      },
      {
        "seconds": 155,
        "time": "2:35",
        "label": "Consequences of price changes"
      }
    ]
  },
  "nzGDeZS2FF0": {
    "durationSeconds": 512,
    "duration": "8:32"
  },
  "o2qU2Qzig40": {
    "durationSeconds": 228,
    "duration": "3:48",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "Why use economic assumptions?"
      },
      {
        "seconds": 27,
        "time": "0:27",
        "label": "Consumers aim to maximise benefit"
      },
      {
        "seconds": 62,
        "time": "1:02",
        "label": "Businesses aim to maximise benefit"
      },
      {
        "seconds": 77,
        "time": "1:17",
        "label": "Rationality"
      },
      {
        "seconds": 97,
        "time": "1:37",
        "label": "Why consumers may not maximise their benefit"
      },
      {
        "seconds": 169,
        "time": "2:49",
        "label": "Why businesses may not maximise their profit"
      }
    ]
  },
  "o2sePCvNAA4": {
    "durationSeconds": 996,
    "duration": "16:36",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to the lesson"
      },
      {
        "seconds": 64,
        "time": "1:04",
        "label": "Initial passage reading"
      },
      {
        "seconds": 137,
        "time": "2:17",
        "label": "Analyzing pet preferences"
      },
      {
        "seconds": 264,
        "time": "4:24",
        "label": "Understanding pet ownership"
      },
      {
        "seconds": 376,
        "time": "6:16",
        "label": "Adjectives and course info"
      },
      {
        "seconds": 522,
        "time": "8:42",
        "label": "Detailed grammar breakdown"
      }
    ]
  },
  "o4-EhhO59oQ": {
    "durationSeconds": 381,
    "duration": "6:21"
  },
  "p30tWWEElxU": {
    "durationSeconds": 720,
    "duration": "12:00"
  },
  "pQXjL3LQ_h4": {
    "durationSeconds": 679,
    "duration": "11:19",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 95,
        "time": "1:35",
        "label": "Worked example"
      },
      {
        "seconds": 390,
        "time": "6:30",
        "label": "Feasibility"
      }
    ]
  },
  "pRnj-paJA2g": {
    "durationSeconds": 339,
    "duration": "5:39",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Developing a line of argument"
      },
      {
        "seconds": 113,
        "time": "1:53",
        "label": "Anthology poetry strategies"
      },
      {
        "seconds": 271,
        "time": "4:31",
        "label": "Unseen poetry and exam tips"
      }
    ]
  },
  "pTGa1okRH-w": {
    "durationSeconds": 717,
    "duration": "11:57",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 70,
        "time": "1:10",
        "label": "Conjugation of ir -voy, vas, va, vamos, van"
      },
      {
        "seconds": 120,
        "time": "2:00",
        "label": "Voy en.. - using ir and the mode of transportantion"
      },
      {
        "seconds": 128,
        "time": "2:08",
        "label": "Voy en bici - I am going by bycicle"
      },
      {
        "seconds": 154,
        "time": "2:34",
        "label": "Voy en moto - I am going by motorcycle"
      },
      {
        "seconds": 162,
        "time": "2:42",
        "label": "Voy en coche -I am going by car"
      },
      {
        "seconds": 165,
        "time": "2:45",
        "label": "Voy en patineta - I am going by skateboard"
      },
      {
        "seconds": 176,
        "time": "2:56",
        "label": "Voy en taxi - I am going by taxi"
      },
      {
        "seconds": 178,
        "time": "2:58",
        "label": "Voy en metro - I am going by subway"
      },
      {
        "seconds": 182,
        "time": "3:02",
        "label": "Voy en avión - I am going by plane"
      },
      {
        "seconds": 185,
        "time": "3:05",
        "label": "Voy en autobús - I am going by bus"
      },
      {
        "seconds": 203,
        "time": "3:23",
        "label": "Voy en tren - I am going by train"
      },
      {
        "seconds": 230,
        "time": "3:50",
        "label": "Voy caminando - I am walking"
      },
      {
        "seconds": 240,
        "time": "4:00",
        "label": "Voy a pie - I am going by foot"
      },
      {
        "seconds": 245,
        "time": "4:05",
        "label": "Voy volando - I am flying"
      },
      {
        "seconds": 299,
        "time": "4:59",
        "label": "Voy a - I am goint to (a destination)"
      },
      {
        "seconds": 326,
        "time": "5:26",
        "label": "Voy a (ciudad, país) - I am going to (a country, a city)"
      },
      {
        "seconds": 352,
        "time": "5:52",
        "label": "Voy a (lugar cercano) - I am going to (a place close by)"
      },
      {
        "seconds": 391,
        "time": "6:31",
        "label": "Voy a + verb - voy a correr - I am goint to run"
      },
      {
        "seconds": 418,
        "time": "6:58",
        "label": "Voy con (una persona) - I am going with (with a person)"
      },
      {
        "seconds": 452,
        "time": "7:32",
        "label": "Explanation of the name Jesús in Spanish"
      },
      {
        "seconds": 502,
        "time": "8:22",
        "label": "Voy con + someone's place - Voy con Rosy, menaing to Rosy's place"
      },
      {
        "seconds": 586,
        "time": "9:46",
        "label": "Voy en camino - I am on my way"
      },
      {
        "seconds": 622,
        "time": "10:22",
        "label": "Review of the lesson"
      },
      {
        "seconds": 682,
        "time": "11:22",
        "label": "Conclusion"
      }
    ]
  },
  "pWhLny_5iM4": {
    "durationSeconds": 249,
    "duration": "4:09",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to coastal processes"
      },
      {
        "seconds": 39,
        "time": "0:39",
        "label": "Wave energy and transportation"
      },
      {
        "seconds": 60,
        "time": "1:00",
        "label": "Traction"
      },
      {
        "seconds": 86,
        "time": "1:26",
        "label": "Saltation"
      },
      {
        "seconds": 110,
        "time": "1:50",
        "label": "Suspension"
      },
      {
        "seconds": 131,
        "time": "2:11",
        "label": "Solution"
      },
      {
        "seconds": 163,
        "time": "2:43",
        "label": "Longshore drift"
      },
      {
        "seconds": 202,
        "time": "3:22",
        "label": "Conclusion and quiz"
      }
    ]
  },
  "pvcHbtRErgk": {
    "durationSeconds": 166,
    "duration": "2:46",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "The market"
      },
      {
        "seconds": 53,
        "time": "0:53",
        "label": "Planned economic system"
      },
      {
        "seconds": 90,
        "time": "1:30",
        "label": "The market system"
      },
      {
        "seconds": 132,
        "time": "2:12",
        "label": "The role of buyers and sellers"
      }
    ]
  },
  "qBryX5K-XHY": {
    "durationSeconds": 199,
    "duration": "3:19",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 53,
        "time": "0:53",
        "label": "Original Plan"
      },
      {
        "seconds": 98,
        "time": "1:38",
        "label": "Brazil"
      },
      {
        "seconds": 124,
        "time": "2:04",
        "label": "France"
      }
    ]
  },
  "qEmrXu8d1ys": {
    "durationSeconds": 844,
    "duration": "14:04",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Development methodologies Part 1"
      },
      {
        "seconds": 6,
        "time": "0:06",
        "label": "Intro"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "Software development lifecycle (SDLC)"
      },
      {
        "seconds": 39,
        "time": "0:39",
        "label": "Feasibility"
      },
      {
        "seconds": 65,
        "time": "1:05",
        "label": "Requirements"
      },
      {
        "seconds": 78,
        "time": "1:18",
        "label": "Analysis and design"
      },
      {
        "seconds": 89,
        "time": "1:29",
        "label": "Implementation"
      },
      {
        "seconds": 99,
        "time": "1:39",
        "label": "Testing"
      },
      {
        "seconds": 108,
        "time": "1:48",
        "label": "Deployment"
      },
      {
        "seconds": 117,
        "time": "1:57",
        "label": "Evaluation"
      },
      {
        "seconds": 131,
        "time": "2:11",
        "label": "Maintenance"
      },
      {
        "seconds": 154,
        "time": "2:34",
        "label": "Software development methodologies"
      },
      {
        "seconds": 170,
        "time": "2:50",
        "label": "Waterfall lifecycle"
      },
      {
        "seconds": 204,
        "time": "3:24",
        "label": "Rapid application development (RAD)"
      },
      {
        "seconds": 263,
        "time": "4:23",
        "label": "Spiral model"
      },
      {
        "seconds": 522,
        "time": "8:42",
        "label": "Agile methodology"
      },
      {
        "seconds": 594,
        "time": "9:54",
        "label": "Extreme programming"
      },
      {
        "seconds": 705,
        "time": "11:45",
        "label": "Key question"
      },
      {
        "seconds": 716,
        "time": "11:56",
        "label": "Going beyond the specification"
      },
      {
        "seconds": 731,
        "time": "12:11",
        "label": "How many stages does the SDLC have?"
      },
      {
        "seconds": 749,
        "time": "12:29",
        "label": "Five stage version"
      },
      {
        "seconds": 765,
        "time": "12:45",
        "label": "Three stage version"
      },
      {
        "seconds": 795,
        "time": "13:15",
        "label": "Twelve stage version"
      },
      {
        "seconds": 828,
        "time": "13:48",
        "label": "Outro"
      }
    ]
  },
  "qHkUOlC8Nbo": {
    "durationSeconds": 409,
    "duration": "6:49",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro: Overview of Cells (Animal, Plant, Bacteria)"
      },
      {
        "seconds": 40,
        "time": "0:40",
        "label": "What Cells Are"
      },
      {
        "seconds": 117,
        "time": "1:57",
        "label": "Subcellular Structures (Organelles)"
      },
      {
        "seconds": 121,
        "time": "2:01",
        "label": "Animal vs Plant Cells"
      },
      {
        "seconds": 143,
        "time": "2:23",
        "label": "Cell Membrane"
      },
      {
        "seconds": 157,
        "time": "2:37",
        "label": "Nucleus"
      },
      {
        "seconds": 167,
        "time": "2:47",
        "label": "Cytoplasm"
      },
      {
        "seconds": 187,
        "time": "3:07",
        "label": "Mitochondria"
      },
      {
        "seconds": 207,
        "time": "3:27",
        "label": "Ribosomes"
      },
      {
        "seconds": 230,
        "time": "3:50",
        "label": "Rigid Cell Wall (Plants)"
      },
      {
        "seconds": 250,
        "time": "4:10",
        "label": "Permanent Vacuole (Plants)"
      },
      {
        "seconds": 268,
        "time": "4:28",
        "label": "Chloroplasts (Plants)"
      },
      {
        "seconds": 300,
        "time": "5:00",
        "label": "Bacterial Cells (Prokaryotes)"
      },
      {
        "seconds": 317,
        "time": "5:17",
        "label": "Bacterial Cell Structure"
      },
      {
        "seconds": 327,
        "time": "5:27",
        "label": "Differences from Eukaryotes"
      },
      {
        "seconds": 337,
        "time": "5:37",
        "label": "Bacterial DNA"
      },
      {
        "seconds": 372,
        "time": "6:12",
        "label": "Flagella"
      }
    ]
  },
  "qJhQoLLSo28": {
    "durationSeconds": 399,
    "duration": "6:39"
  },
  "qTiaDr5GDa8": {
    "durationSeconds": 366,
    "duration": "6:06",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to logic gates and logic circuits"
      },
      {
        "seconds": 7,
        "time": "0:07",
        "label": "Intro"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "Half adder: An example of a logic diagram"
      },
      {
        "seconds": 40,
        "time": "0:40",
        "label": "Logic gates and truth tables: NOT"
      },
      {
        "seconds": 70,
        "time": "1:10",
        "label": "AND"
      },
      {
        "seconds": 105,
        "time": "1:45",
        "label": "OR"
      },
      {
        "seconds": 140,
        "time": "2:20",
        "label": "NAND"
      },
      {
        "seconds": 173,
        "time": "2:53",
        "label": "NOR"
      },
      {
        "seconds": 210,
        "time": "3:30",
        "label": "XOR"
      },
      {
        "seconds": 248,
        "time": "4:08",
        "label": "Summary"
      },
      {
        "seconds": 270,
        "time": "4:30",
        "label": "How to remember the different logic gate symbols"
      },
      {
        "seconds": 349,
        "time": "5:49",
        "label": "Outro"
      }
    ]
  },
  "qUMODotn0mE": {
    "durationSeconds": 1500,
    "duration": "25:00",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to series"
      },
      {
        "seconds": 80,
        "time": "1:20",
        "label": "Differentiation example"
      },
      {
        "seconds": 471,
        "time": "7:51",
        "label": "Composite functions"
      },
      {
        "seconds": 514,
        "time": "8:34",
        "label": "Using standard results"
      },
      {
        "seconds": 765,
        "time": "12:45",
        "label": "Approximation with integration"
      },
      {
        "seconds": 885,
        "time": "14:45",
        "label": "Complex derivatives"
      }
    ]
  },
  "qZuQzd1GB9U": {
    "durationSeconds": 395,
    "duration": "6:35",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "Price elasticity of supply"
      },
      {
        "seconds": 48,
        "time": "0:48",
        "label": "Price elastic"
      },
      {
        "seconds": 69,
        "time": "1:09",
        "label": "Price elastic diagram"
      },
      {
        "seconds": 92,
        "time": "1:32",
        "label": "Price inelastic"
      },
      {
        "seconds": 120,
        "time": "2:00",
        "label": "Price inelastic diagram"
      },
      {
        "seconds": 142,
        "time": "2:22",
        "label": "Unitary price elastic"
      },
      {
        "seconds": 155,
        "time": "2:35",
        "label": "Unitary price elastic diagram"
      },
      {
        "seconds": 186,
        "time": "3:06",
        "label": "Perfectly elastic"
      },
      {
        "seconds": 206,
        "time": "3:26",
        "label": "Perfectly elastic diagram"
      },
      {
        "seconds": 214,
        "time": "3:34",
        "label": "Perfectly inelastic"
      },
      {
        "seconds": 238,
        "time": "3:58",
        "label": "Perfectly inelastic diagram"
      },
      {
        "seconds": 257,
        "time": "4:17",
        "label": "Determinant 1 - Time"
      },
      {
        "seconds": 280,
        "time": "4:40",
        "label": "Determinant 2 - Unused capacity"
      },
      {
        "seconds": 315,
        "time": "5:15",
        "label": "Determinant 3 - Storage"
      },
      {
        "seconds": 334,
        "time": "5:34",
        "label": "Decision making by consumers"
      },
      {
        "seconds": 354,
        "time": "5:54",
        "label": "Decision making for producers"
      },
      {
        "seconds": 373,
        "time": "6:13",
        "label": "Decision making for governments"
      }
    ]
  },
  "qsKQASmFCyk": {
    "durationSeconds": 1162,
    "duration": "19:22",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 7,
        "time": "0:07",
        "label": "Wage factors"
      },
      {
        "seconds": 94,
        "time": "1:34",
        "label": "Non wage factors"
      },
      {
        "seconds": 357,
        "time": "5:57",
        "label": "Wage determination"
      },
      {
        "seconds": 752,
        "time": "12:32",
        "label": "Reasons for differences in wages"
      },
      {
        "seconds": 920,
        "time": "15:20",
        "label": "Mobility of labour"
      },
      {
        "seconds": 1109,
        "time": "18:29",
        "label": "Division of labour"
      }
    ]
  },
  "r8zVXKbtbFs": {
    "durationSeconds": 291,
    "duration": "4:51",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Blood Glucose Control"
      },
      {
        "seconds": 19,
        "time": "0:19",
        "label": "What is Blood Glucose Concentration?"
      },
      {
        "seconds": 47,
        "time": "0:47",
        "label": "High Blood Glucose & Insulin Response"
      },
      {
        "seconds": 95,
        "time": "1:35",
        "label": "How Insulin Lowers Blood Glucose"
      },
      {
        "seconds": 110,
        "time": "1:50",
        "label": "Role of Liver & Muscle Cells"
      },
      {
        "seconds": 138,
        "time": "2:18",
        "label": "Fixing Low Blood Glucose: Glucagon"
      },
      {
        "seconds": 159,
        "time": "2:39",
        "label": "Glucagon vs Glycogen"
      },
      {
        "seconds": 172,
        "time": "2:52",
        "label": "Low Blood Glucose & Glucagon Response"
      },
      {
        "seconds": 197,
        "time": "3:17",
        "label": "How Glucagon Raises Blood Glucose"
      },
      {
        "seconds": 216,
        "time": "3:36",
        "label": "Negative Feedback Loop Summary"
      }
    ]
  },
  "r9bZAgzotbg": {
    "durationSeconds": 1028,
    "duration": "17:08",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Paper 2 overview"
      },
      {
        "seconds": 64,
        "time": "1:04",
        "label": "Understanding AO1"
      },
      {
        "seconds": 317,
        "time": "5:17",
        "label": "Analyzing methods (AO2)"
      },
      {
        "seconds": 770,
        "time": "12:50",
        "label": "Context and AO3"
      },
      {
        "seconds": 899,
        "time": "14:59",
        "label": "Accuracy and AO4"
      },
      {
        "seconds": 925,
        "time": "15:25",
        "label": "Choosing your question"
      }
    ]
  },
  "rBthb6EM5Qc": {
    "durationSeconds": 431,
    "duration": "7:11",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Gas Exchange in Fish"
      },
      {
        "seconds": 27,
        "time": "0:27",
        "label": "Why Fish Need Specialised Gas Exchange Surfaces"
      },
      {
        "seconds": 87,
        "time": "1:27",
        "label": "Structure and Adaptations of Fish Gills"
      },
      {
        "seconds": 170,
        "time": "2:50",
        "label": "The Countercurrent Exchange System"
      },
      {
        "seconds": 325,
        "time": "5:25",
        "label": "How Fish Ventilate Their Gills"
      }
    ]
  },
  "rE00609d-f4": {
    "durationSeconds": 109,
    "duration": "1:49",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Artificial intelligence (AI)"
      },
      {
        "seconds": 5,
        "time": "0:05",
        "label": "Intro"
      },
      {
        "seconds": 10,
        "time": "0:10",
        "label": "Artificial intelligence"
      },
      {
        "seconds": 48,
        "time": "0:48",
        "label": "Main characteristics of artificial intelligence"
      },
      {
        "seconds": 75,
        "time": "1:15",
        "label": "Artificial intelligence in action"
      },
      {
        "seconds": 85,
        "time": "1:25",
        "label": "Summary"
      },
      {
        "seconds": 92,
        "time": "1:32",
        "label": "Outro"
      }
    ]
  },
  "rUnABMRPzvg": {
    "durationSeconds": 271,
    "duration": "4:31",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Heat Transfer"
      },
      {
        "seconds": 24,
        "time": "0:24",
        "label": "Conduction Explained"
      },
      {
        "seconds": 130,
        "time": "2:10",
        "label": "Convection Currents Explained"
      },
      {
        "seconds": 197,
        "time": "3:17",
        "label": "Radiation Explained"
      }
    ]
  },
  "rxV9Jx7fx3c": {
    "durationSeconds": 491,
    "duration": "8:11",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Napoleon's rise and goals"
      },
      {
        "seconds": 52,
        "time": "0:52",
        "label": "The conflict with Britain"
      },
      {
        "seconds": 133,
        "time": "2:13",
        "label": "The War of the Second Coalition"
      },
      {
        "seconds": 192,
        "time": "3:12",
        "label": "Cycle of war and expansion"
      },
      {
        "seconds": 275,
        "time": "4:35",
        "label": "Political isolation of France"
      },
      {
        "seconds": 336,
        "time": "5:36",
        "label": "Failed alliances and Russia"
      },
      {
        "seconds": 374,
        "time": "6:14",
        "label": "Defeat and total collapse"
      },
      {
        "seconds": 430,
        "time": "7:10",
        "label": "Final exile and legacy"
      }
    ]
  },
  "s06FvGH3QJo": {
    "durationSeconds": 317,
    "duration": "5:17",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Mass Transport Systems"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "Translocation (Sugar Transport)"
      },
      {
        "seconds": 36,
        "time": "0:36",
        "label": "Phloem Structure and Function"
      },
      {
        "seconds": 86,
        "time": "1:26",
        "label": "Xylem Structure and Function"
      },
      {
        "seconds": 115,
        "time": "1:55",
        "label": "Transpiration and the Transpiration Stream"
      },
      {
        "seconds": 167,
        "time": "2:47",
        "label": "Factors Affecting Transpiration Rate"
      },
      {
        "seconds": 179,
        "time": "2:59",
        "label": "Light Intensity"
      },
      {
        "seconds": 206,
        "time": "3:26",
        "label": "Temperature"
      },
      {
        "seconds": 219,
        "time": "3:39",
        "label": "Air Flow and Humidity"
      }
    ]
  },
  "s5jwuqKQiPg": {
    "durationSeconds": 536,
    "duration": "8:56"
  },
  "s9wZkP64rAc": {
    "durationSeconds": 308,
    "duration": "5:08",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "What are Sound Waves?"
      },
      {
        "seconds": 51,
        "time": "0:51",
        "label": "How Sound Travels Through Solids"
      },
      {
        "seconds": 77,
        "time": "1:17",
        "label": "Sound Transmission and Speed in Different Media"
      },
      {
        "seconds": 109,
        "time": "1:49",
        "label": "Sound Wave Properties When Changing Media"
      },
      {
        "seconds": 158,
        "time": "2:38",
        "label": "Refraction, Reflection & Absorption"
      },
      {
        "seconds": 181,
        "time": "3:01",
        "label": "How Human Hearing Works"
      },
      {
        "seconds": 261,
        "time": "4:21",
        "label": "Human Hearing Range"
      }
    ]
  },
  "sCmV9fZRmpU": {
    "durationSeconds": 448,
    "duration": "7:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 23,
        "time": "0:23",
        "label": "What is an ecosystem?"
      },
      {
        "seconds": 39,
        "time": "0:39",
        "label": "Ecosystem scales"
      },
      {
        "seconds": 56,
        "time": "0:56",
        "label": "Biomes"
      },
      {
        "seconds": 84,
        "time": "1:24",
        "label": "Biotic and abiotic features"
      },
      {
        "seconds": 137,
        "time": "2:17",
        "label": "The flow of energy"
      },
      {
        "seconds": 151,
        "time": "2:31",
        "label": "Producers"
      },
      {
        "seconds": 169,
        "time": "2:49",
        "label": "Primary consumers"
      },
      {
        "seconds": 181,
        "time": "3:01",
        "label": "Primary consumers"
      },
      {
        "seconds": 194,
        "time": "3:14",
        "label": "Food chains"
      },
      {
        "seconds": 223,
        "time": "3:43",
        "label": "Food webs"
      },
      {
        "seconds": 271,
        "time": "4:31",
        "label": "Decomposers"
      },
      {
        "seconds": 342,
        "time": "5:42",
        "label": "The Nutrient Cycle"
      },
      {
        "seconds": 423,
        "time": "7:03",
        "label": "Quiz"
      }
    ]
  },
  "sWWFOvcfi3E": {
    "durationSeconds": 254,
    "duration": "4:14",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to waves"
      },
      {
        "seconds": 27,
        "time": "0:27",
        "label": "What causes waves"
      },
      {
        "seconds": 89,
        "time": "1:29",
        "label": "Factors affecting wave size"
      },
      {
        "seconds": 132,
        "time": "2:12",
        "label": "Wave structure and breaking"
      },
      {
        "seconds": 186,
        "time": "3:06",
        "label": "Swash, backwash, and summary"
      }
    ]
  },
  "tMwFNMfjFuU": {
    "durationSeconds": 780,
    "duration": "13:00",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The loss of glaciers"
      },
      {
        "seconds": 35,
        "time": "0:35",
        "label": "Understanding emissions"
      },
      {
        "seconds": 79,
        "time": "1:19",
        "label": "Geographical changes"
      },
      {
        "seconds": 174,
        "time": "2:54",
        "label": "Climate change vs warming"
      },
      {
        "seconds": 268,
        "time": "4:28",
        "label": "Studying paleoclimates"
      },
      {
        "seconds": 404,
        "time": "6:44",
        "label": "Drivers of climate change"
      },
      {
        "seconds": 512,
        "time": "8:32",
        "label": "Anthropogenic global warming"
      },
      {
        "seconds": 587,
        "time": "9:47",
        "label": "Impacts and solutions"
      },
      {
        "seconds": 729,
        "time": "12:09",
        "label": "Land acknowledgment and conclusion"
      }
    ]
  },
  "tNb3RdGEmYA": {
    "durationSeconds": 495,
    "duration": "8:15",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Question 4 overview"
      },
      {
        "seconds": 18,
        "time": "0:18",
        "label": "Question requirements"
      },
      {
        "seconds": 69,
        "time": "1:09",
        "label": "Avoiding common mistakes"
      },
      {
        "seconds": 116,
        "time": "1:56",
        "label": "Analyzing methods"
      },
      {
        "seconds": 182,
        "time": "3:02",
        "label": "Strategic comparison"
      },
      {
        "seconds": 262,
        "time": "4:22",
        "label": "Three-step approach"
      },
      {
        "seconds": 330,
        "time": "5:30",
        "label": "Precision and detail"
      },
      {
        "seconds": 386,
        "time": "6:26",
        "label": "Sample answer analysis"
      },
      {
        "seconds": 472,
        "time": "7:52",
        "label": "Resources and conclusion"
      }
    ]
  },
  "tXxIwT6ZSwQ": {
    "durationSeconds": 320,
    "duration": "5:20",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro to Perpendicular Lines"
      },
      {
        "seconds": 42,
        "time": "0:42",
        "label": "The Gradient Product Rule for Perpendicular Lines"
      },
      {
        "seconds": 106,
        "time": "1:46",
        "label": "Example: Checking if Lines are Perpendicular"
      },
      {
        "seconds": 202,
        "time": "3:22",
        "label": "How to Find the Gradient of a Perpendicular Line"
      },
      {
        "seconds": 265,
        "time": "4:25",
        "label": "Finding the Equation of a Perpendicular Line (Overview)"
      }
    ]
  },
  "tcqjISYlr8w": {
    "durationSeconds": 147,
    "duration": "2:27",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Packet and Circuit Switching"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "Intro"
      },
      {
        "seconds": 14,
        "time": "0:14",
        "label": "Circuit switching"
      },
      {
        "seconds": 50,
        "time": "0:50",
        "label": "Packet switching"
      },
      {
        "seconds": 91,
        "time": "1:31",
        "label": "Circuit switching vs packet switching"
      },
      {
        "seconds": 121,
        "time": "2:01",
        "label": "Key question"
      },
      {
        "seconds": 131,
        "time": "2:11",
        "label": "Outro"
      }
    ]
  },
  "td8WR_FOQc0": {
    "durationSeconds": 315,
    "duration": "5:15",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Potable Water"
      },
      {
        "seconds": 25,
        "time": "0:25",
        "label": "Pure Water vs Potable Water"
      },
      {
        "seconds": 46,
        "time": "0:46",
        "label": "Criteria for Potable Water"
      },
      {
        "seconds": 76,
        "time": "1:16",
        "label": "Sources of Fresh Water"
      },
      {
        "seconds": 147,
        "time": "2:27",
        "label": "Treating Fresh Water"
      },
      {
        "seconds": 159,
        "time": "2:39",
        "label": "Filtration and Sedimentation"
      },
      {
        "seconds": 176,
        "time": "2:56",
        "label": "Sterilisation of Fresh Water"
      },
      {
        "seconds": 194,
        "time": "3:14",
        "label": "What is Desalination?"
      },
      {
        "seconds": 220,
        "time": "3:40",
        "label": "Desalination by Distillation"
      },
      {
        "seconds": 260,
        "time": "4:20",
        "label": "Desalination by Reverse Osmosis"
      }
    ]
  },
  "tqUEriXGELI": {
    "durationSeconds": 530,
    "duration": "8:50",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to measurement"
      },
      {
        "seconds": 23,
        "time": "0:23",
        "label": "Resolution and uncertainty"
      },
      {
        "seconds": 124,
        "time": "2:04",
        "label": "Random errors and averages"
      },
      {
        "seconds": 266,
        "time": "4:26",
        "label": "Parallax error"
      },
      {
        "seconds": 313,
        "time": "5:13",
        "label": "Systematic and zero errors"
      },
      {
        "seconds": 446,
        "time": "7:26",
        "label": "Importance of accuracy"
      }
    ]
  },
  "u2gOKRYZFGw": {
    "durationSeconds": 693,
    "duration": "11:33",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 160,
        "time": "2:40",
        "label": "Electron configurations"
      },
      {
        "seconds": 500,
        "time": "8:20",
        "label": "Chemical properties"
      }
    ]
  },
  "u8EawjnkfpA": {
    "durationSeconds": 243,
    "duration": "4:03",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 45,
        "time": "0:45",
        "label": "Market equilibrium"
      },
      {
        "seconds": 71,
        "time": "1:11",
        "label": "Interpreting a demand and supply schedule"
      },
      {
        "seconds": 105,
        "time": "1:45",
        "label": "Market equilibrium diagram"
      },
      {
        "seconds": 125,
        "time": "2:05",
        "label": "Market disequilibrium"
      },
      {
        "seconds": 143,
        "time": "2:23",
        "label": "Demand and supply schedule"
      },
      {
        "seconds": 173,
        "time": "2:53",
        "label": "Excess demand (diagram)"
      },
      {
        "seconds": 202,
        "time": "3:22",
        "label": "Excess supply (diagram)"
      }
    ]
  },
  "u9BDnMylPS4": {
    "durationSeconds": 527,
    "duration": "8:47",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 20,
        "time": "0:20",
        "label": "Motivating workers"
      },
      {
        "seconds": 39,
        "time": "0:39",
        "label": "Benefits of a well-motivated workforce"
      },
      {
        "seconds": 72,
        "time": "1:12",
        "label": "Maslow hierarchy of needs"
      },
      {
        "seconds": 171,
        "time": "2:51",
        "label": "Taylor"
      },
      {
        "seconds": 200,
        "time": "3:20",
        "label": "Herzberg"
      },
      {
        "seconds": 249,
        "time": "4:09",
        "label": "Financial"
      },
      {
        "seconds": 292,
        "time": "4:52",
        "label": "Non - Financial"
      },
      {
        "seconds": 330,
        "time": "5:30",
        "label": "Fringe benefits"
      },
      {
        "seconds": 350,
        "time": "5:50",
        "label": "Solved examination questions"
      }
    ]
  },
  "uMzxI-7M3RY": {
    "durationSeconds": 374,
    "duration": "6:14"
  },
  "uOMx1g7mYhY": {
    "durationSeconds": 766,
    "duration": "12:46",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 13,
        "time": "0:13",
        "label": "Why cash is important to a business"
      },
      {
        "seconds": 76,
        "time": "1:16",
        "label": "Inflows and outflows"
      },
      {
        "seconds": 120,
        "time": "2:00",
        "label": "Cash is not profit"
      },
      {
        "seconds": 180,
        "time": "3:00",
        "label": "Interpreting a cash-flow forecast"
      },
      {
        "seconds": 442,
        "time": "7:22",
        "label": "Methods to overcome short-term cash flow problems"
      },
      {
        "seconds": 528,
        "time": "8:48",
        "label": "Working capital"
      },
      {
        "seconds": 635,
        "time": "10:35",
        "label": "Solved exam question"
      }
    ]
  },
  "uYubwlPRdCs": {
    "durationSeconds": 319,
    "duration": "5:19",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 23,
        "time": "0:23",
        "label": "Properties of the Halogens"
      },
      {
        "seconds": 65,
        "time": "1:05",
        "label": "Covalent Bonding in Halogens"
      },
      {
        "seconds": 110,
        "time": "1:50",
        "label": "Trends in the Halogens"
      },
      {
        "seconds": 157,
        "time": "2:37",
        "label": "Halide Ions & Ionic Bonding"
      },
      {
        "seconds": 198,
        "time": "3:18",
        "label": "Displacement Reactions"
      },
      {
        "seconds": 247,
        "time": "4:07",
        "label": "Properties of the Noble Gases"
      },
      {
        "seconds": 278,
        "time": "4:38",
        "label": "Trends in the Noble Gases"
      }
    ]
  },
  "ueBn0HZ-tUo": {
    "durationSeconds": 643,
    "duration": "10:43",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 45,
        "time": "0:45",
        "label": "Variables"
      },
      {
        "seconds": 320,
        "time": "5:20",
        "label": "control of extraneous variables"
      },
      {
        "seconds": 475,
        "time": "7:55",
        "label": "Peer review"
      },
      {
        "seconds": 570,
        "time": "9:30",
        "label": "Outro"
      }
    ]
  },
  "uj06meqOpqo": {
    "durationSeconds": 167,
    "duration": "2:47",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "HTTP and HTTPS"
      },
      {
        "seconds": 10,
        "time": "0:10",
        "label": "Intro"
      },
      {
        "seconds": 15,
        "time": "0:15",
        "label": "What is a Protocol?"
      },
      {
        "seconds": 82,
        "time": "1:22",
        "label": "The parts of a URL"
      },
      {
        "seconds": 108,
        "time": "1:48",
        "label": "HTTP and HTTPS"
      },
      {
        "seconds": 144,
        "time": "2:24",
        "label": "Summary"
      },
      {
        "seconds": 150,
        "time": "2:30",
        "label": "Outro"
      }
    ]
  },
  "v9G32Y1Aa9E": {
    "durationSeconds": 2658,
    "duration": "44:18"
  },
  "vCJVXYmXkzM": {
    "durationSeconds": 264,
    "duration": "4:24",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 21,
        "time": "0:21",
        "label": "Diffusion Recap"
      },
      {
        "seconds": 52,
        "time": "0:52",
        "label": "What is Osmosis?"
      },
      {
        "seconds": 77,
        "time": "1:17",
        "label": "Water Concentration"
      },
      {
        "seconds": 164,
        "time": "2:44",
        "label": "Osmosis in Cells"
      }
    ]
  },
  "vLcKRiE6sHE": {
    "durationSeconds": 550,
    "duration": "9:10",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to photosynthesis"
      },
      {
        "seconds": 93,
        "time": "1:33",
        "label": "Photoionization"
      },
      {
        "seconds": 153,
        "time": "2:33",
        "label": "Photolysis of water"
      },
      {
        "seconds": 230,
        "time": "3:50",
        "label": "Chemiosmosis and ATP"
      },
      {
        "seconds": 471,
        "time": "7:51",
        "label": "Summary of the process"
      }
    ]
  },
  "vO-_HXO7HwY": {
    "durationSeconds": 600,
    "duration": "10:00",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Aftermath of the Great War"
      },
      {
        "seconds": 35,
        "time": "0:35",
        "label": "The Weimar Republic structure"
      },
      {
        "seconds": 75,
        "time": "1:15",
        "label": "Early political turmoil"
      },
      {
        "seconds": 96,
        "time": "1:36",
        "label": "Hyperinflation and crisis"
      },
      {
        "seconds": 136,
        "time": "2:16",
        "label": "Hitler's failed revolution"
      },
      {
        "seconds": 160,
        "time": "2:40",
        "label": "The Weimar Republic survives"
      },
      {
        "seconds": 185,
        "time": "3:05",
        "label": "The Great Depression"
      },
      {
        "seconds": 223,
        "time": "3:43",
        "label": "The Nazi rise to power"
      },
      {
        "seconds": 257,
        "time": "4:17",
        "label": "Establishing dictatorship"
      },
      {
        "seconds": 282,
        "time": "4:42",
        "label": "Consolidating Nazi control"
      },
      {
        "seconds": 317,
        "time": "5:17",
        "label": "Life under the Nazi regime"
      },
      {
        "seconds": 370,
        "time": "6:10",
        "label": "Rearmament and expansion"
      },
      {
        "seconds": 414,
        "time": "6:54",
        "label": "Beginning of World War II"
      },
      {
        "seconds": 442,
        "time": "7:22",
        "label": "War economy and forced labor"
      },
      {
        "seconds": 484,
        "time": "8:04",
        "label": "The Holocaust"
      },
      {
        "seconds": 526,
        "time": "8:46",
        "label": "Downfall of the Third Reich"
      },
      {
        "seconds": 556,
        "time": "9:16",
        "label": "Occupation and division"
      },
      {
        "seconds": 574,
        "time": "9:34",
        "label": "The legacy of Nazi Germany"
      }
    ]
  },
  "vO0yDhQFdAM": {
    "durationSeconds": 448,
    "duration": "7:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 9,
        "time": "0:09",
        "label": "What is epigenetics"
      },
      {
        "seconds": 46,
        "time": "0:46",
        "label": "Environmental factors"
      },
      {
        "seconds": 86,
        "time": "1:26",
        "label": "The epigenome"
      },
      {
        "seconds": 146,
        "time": "2:26",
        "label": "Methylation and acetylation"
      },
      {
        "seconds": 264,
        "time": "4:24",
        "label": "Summary of controls"
      },
      {
        "seconds": 284,
        "time": "4:44",
        "label": "Epigenetics and cancer"
      },
      {
        "seconds": 413,
        "time": "6:53",
        "label": "Conclusion"
      }
    ]
  },
  "vlVVaZhRAEA": {
    "durationSeconds": 669,
    "duration": "11:09",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to geography"
      },
      {
        "seconds": 76,
        "time": "1:16",
        "label": "Earth's systems"
      },
      {
        "seconds": 130,
        "time": "2:10",
        "label": "Four spheres and ecosystems"
      },
      {
        "seconds": 180,
        "time": "3:00",
        "label": "Great Barrier Reef case study"
      },
      {
        "seconds": 266,
        "time": "4:26",
        "label": "Driving forces of interaction"
      },
      {
        "seconds": 325,
        "time": "5:25",
        "label": "Physical geography of Iceland"
      },
      {
        "seconds": 571,
        "time": "9:31",
        "label": "Spatial patterns and conclusion"
      }
    ]
  },
  "w39p0obJaEU": {
    "durationSeconds": 1214,
    "duration": "20:14"
  },
  "wRHBwxC8b8I": {
    "durationSeconds": 542,
    "duration": "9:02",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 141,
        "time": "2:21",
        "label": "The Euthyphro Problem"
      },
      {
        "seconds": 281,
        "time": "4:41",
        "label": "The Thought Bubble"
      },
      {
        "seconds": 350,
        "time": "5:50",
        "label": "The Problems"
      },
      {
        "seconds": 486,
        "time": "8:06",
        "label": "Conclusion"
      }
    ]
  },
  "wSNSGcOqb38": {
    "durationSeconds": 319,
    "duration": "5:19",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 57,
        "time": "0:57",
        "label": "Overview of Water and Carbon Cycles"
      },
      {
        "seconds": 65,
        "time": "1:05",
        "label": "The Water Cycle"
      },
      {
        "seconds": 148,
        "time": "2:28",
        "label": "The Carbon Cycle"
      }
    ]
  },
  "wUzlaJkCXrw": {
    "durationSeconds": 857,
    "duration": "14:17",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction and basics"
      },
      {
        "seconds": 81,
        "time": "1:21",
        "label": "Van der Waals forces"
      },
      {
        "seconds": 371,
        "time": "6:11",
        "label": "Dipole-dipole forces"
      },
      {
        "seconds": 467,
        "time": "7:47",
        "label": "Hydrogen bonding"
      },
      {
        "seconds": 705,
        "time": "11:45",
        "label": "Force impact on boiling points"
      }
    ]
  },
  "wvgT52mwM3Y": {
    "durationSeconds": 408,
    "duration": "6:48",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Radioactive Decay"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "What are Unstable Isotopes?"
      },
      {
        "seconds": 64,
        "time": "1:04",
        "label": "What is Activity?"
      },
      {
        "seconds": 93,
        "time": "1:33",
        "label": "What is Half-life?"
      },
      {
        "seconds": 126,
        "time": "2:06",
        "label": "The Random Nature of Radioactive Decay"
      },
      {
        "seconds": 200,
        "time": "3:20",
        "label": "Understanding Radioactive Decay Curves"
      },
      {
        "seconds": 224,
        "time": "3:44",
        "label": "Calculating Half-life from a Graph"
      },
      {
        "seconds": 255,
        "time": "4:15",
        "label": "Comparing Different Radioactive Samples"
      },
      {
        "seconds": 280,
        "time": "4:40",
        "label": "How to Measure Activity"
      },
      {
        "seconds": 314,
        "time": "5:14",
        "label": "Half-Life Calculation Example"
      }
    ]
  },
  "wzAotwNPhm8": {
    "durationSeconds": 337,
    "duration": "5:37",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction & What are Surds?"
      },
      {
        "seconds": 72,
        "time": "1:12",
        "label": "Square Numbers"
      },
      {
        "seconds": 88,
        "time": "1:28",
        "label": "Multiplying Surds"
      },
      {
        "seconds": 109,
        "time": "1:49",
        "label": "Splitting Surds using Factors"
      },
      {
        "seconds": 133,
        "time": "2:13",
        "label": "Multiplication/ Division Rule Limitation"
      },
      {
        "seconds": 170,
        "time": "2:50",
        "label": "How to Simplify Surds"
      },
      {
        "seconds": 206,
        "time": "3:26",
        "label": "Simplify √27"
      },
      {
        "seconds": 251,
        "time": "4:11",
        "label": "Simplify √200"
      },
      {
        "seconds": 304,
        "time": "5:04",
        "label": "Simplify √48"
      }
    ]
  },
  "xPPBM7MM8-I": {
    "durationSeconds": 1079,
    "duration": "17:59",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to Venn diagrams"
      },
      {
        "seconds": 142,
        "time": "2:22",
        "label": "Probability and set notation"
      },
      {
        "seconds": 347,
        "time": "5:47",
        "label": "Three-circle Venn diagrams"
      },
      {
        "seconds": 644,
        "time": "10:44",
        "label": "Practice questions and solutions"
      }
    ]
  },
  "xROOAwT6JEA": {
    "durationSeconds": 410,
    "duration": "6:50"
  },
  "xiGhLGFkJjo": {
    "durationSeconds": 656,
    "duration": "10:56",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 67,
        "time": "1:07",
        "label": "Potatoes"
      },
      {
        "seconds": 114,
        "time": "1:54",
        "label": "Climate"
      },
      {
        "seconds": 164,
        "time": "2:44",
        "label": "Mountain Climate"
      },
      {
        "seconds": 276,
        "time": "4:36",
        "label": "Geoliteracy"
      },
      {
        "seconds": 332,
        "time": "5:32",
        "label": "Thought Bubble"
      },
      {
        "seconds": 419,
        "time": "6:59",
        "label": "Geography in Action"
      },
      {
        "seconds": 464,
        "time": "7:44",
        "label": "Koppen Climate Classification"
      },
      {
        "seconds": 577,
        "time": "9:37",
        "label": "Conclusion"
      }
    ]
  },
  "xsKIq-zZJ5I": {
    "durationSeconds": 1557,
    "duration": "25:57",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to functions"
      },
      {
        "seconds": 86,
        "time": "1:26",
        "label": "Proving identities"
      },
      {
        "seconds": 329,
        "time": "5:29",
        "label": "Inverse functions"
      },
      {
        "seconds": 697,
        "time": "11:37",
        "label": "Solving simple equations"
      },
      {
        "seconds": 843,
        "time": "14:03",
        "label": "Using identities and Osborn"
      },
      {
        "seconds": 1195,
        "time": "19:55",
        "label": "Exponential form equations"
      }
    ]
  },
  "xw9Au9OoN88": {
    "durationSeconds": 703,
    "duration": "11:43",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 92,
        "time": "1:32",
        "label": "Chapter 1 Characters"
      },
      {
        "seconds": 250,
        "time": "4:10",
        "label": "Chapter 3 The Open Letter"
      },
      {
        "seconds": 335,
        "time": "5:35",
        "label": "Chapter 4 The Thought"
      },
      {
        "seconds": 453,
        "time": "7:33",
        "label": "Chapter 5 Symbolism"
      }
    ]
  },
  "xzDAZUZido0": {
    "durationSeconds": 316,
    "duration": "5:16",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 28,
        "time": "0:28",
        "label": "What Respiration Is"
      },
      {
        "seconds": 88,
        "time": "1:28",
        "label": "How Organisms Use Energy"
      },
      {
        "seconds": 129,
        "time": "2:09",
        "label": "Two Types of Respiration"
      },
      {
        "seconds": 139,
        "time": "2:19",
        "label": "Aerobic Respiration"
      },
      {
        "seconds": 191,
        "time": "3:11",
        "label": "Anaerobic Respiration"
      },
      {
        "seconds": 210,
        "time": "3:30",
        "label": "Anaerobic Respiration in Humans"
      },
      {
        "seconds": 243,
        "time": "4:03",
        "label": "Anaerobic Respiration in Plants & Yeast"
      }
    ]
  },
  "xzWL2XPBHMk": {
    "durationSeconds": 888,
    "duration": "14:48",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Post-war societal recovery"
      },
      {
        "seconds": 92,
        "time": "1:32",
        "label": "Industrial growth and shifts"
      },
      {
        "seconds": 204,
        "time": "3:24",
        "label": "Changing culture and sports"
      },
      {
        "seconds": 313,
        "time": "5:13",
        "label": "Economic crisis and resistance"
      },
      {
        "seconds": 391,
        "time": "6:31",
        "label": "Rise of fascism in Italy"
      },
      {
        "seconds": 508,
        "time": "8:28",
        "label": "Rebuilding new European nations"
      },
      {
        "seconds": 576,
        "time": "9:36",
        "label": "Weimar crisis and Nazi rise"
      }
    ]
  },
  "y8mo6u7kF9E": {
    "durationSeconds": 754,
    "duration": "12:34",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Binary positive integers"
      },
      {
        "seconds": 7,
        "time": "0:07",
        "label": "Intro"
      },
      {
        "seconds": 12,
        "time": "0:12",
        "label": "Living in an analogue world"
      },
      {
        "seconds": 64,
        "time": "1:04",
        "label": "What is binary?"
      },
      {
        "seconds": 81,
        "time": "1:21",
        "label": "Random-access memory (RAM)"
      },
      {
        "seconds": 102,
        "time": "1:42",
        "label": "Hard disk"
      },
      {
        "seconds": 113,
        "time": "1:53",
        "label": "Optical disks: DVD-RW"
      },
      {
        "seconds": 124,
        "time": "2:04",
        "label": "Solid-state memory"
      },
      {
        "seconds": 134,
        "time": "2:14",
        "label": "Bit patterns"
      },
      {
        "seconds": 250,
        "time": "4:10",
        "label": "Number bases: Denary (base 10)"
      },
      {
        "seconds": 408,
        "time": "6:48",
        "label": "Number bases"
      },
      {
        "seconds": 429,
        "time": "7:09",
        "label": "Converting from binary (base 2) to denary (base 10)"
      },
      {
        "seconds": 587,
        "time": "9:47",
        "label": "Converting from denary (base 10) to binary (base 2)"
      },
      {
        "seconds": 728,
        "time": "12:08",
        "label": "Key question"
      },
      {
        "seconds": 737,
        "time": "12:17",
        "label": "Outro"
      }
    ]
  },
  "yKZ_Tr2Y-CE": {
    "durationSeconds": 274,
    "duration": "4:34",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to question 1"
      },
      {
        "seconds": 33,
        "time": "0:33",
        "label": "Examining a typical question"
      },
      {
        "seconds": 59,
        "time": "0:59",
        "label": "Tips for managing the text"
      },
      {
        "seconds": 80,
        "time": "1:20",
        "label": "Literal vs implicit answers"
      },
      {
        "seconds": 144,
        "time": "2:24",
        "label": "Avoiding common pitfalls"
      },
      {
        "seconds": 201,
        "time": "3:21",
        "label": "Time management and final tips"
      },
      {
        "seconds": 262,
        "time": "4:22",
        "label": "Conclusion"
      }
    ]
  },
  "yOWX9LVUt2w": {
    "durationSeconds": 189,
    "duration": "3:09",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "The occupation of Japan"
      },
      {
        "seconds": 21,
        "time": "0:21",
        "label": "Original partition plans"
      },
      {
        "seconds": 47,
        "time": "0:47",
        "label": "American unilateral control"
      },
      {
        "seconds": 74,
        "time": "1:14",
        "label": "Soviet and French roles"
      },
      {
        "seconds": 93,
        "time": "1:33",
        "label": "Allied perspectives"
      },
      {
        "seconds": 113,
        "time": "1:53",
        "label": "British involvement"
      },
      {
        "seconds": 131,
        "time": "2:11",
        "label": "Sole US occupation"
      }
    ]
  },
  "yQiE2qyawD0": {
    "durationSeconds": 693,
    "duration": "11:33",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 16,
        "time": "0:16",
        "label": "Importance of Objectives"
      },
      {
        "seconds": 31,
        "time": "0:31",
        "label": "Why Set Objectives?"
      },
      {
        "seconds": 66,
        "time": "1:06",
        "label": "Survival"
      },
      {
        "seconds": 115,
        "time": "1:55",
        "label": "Growth"
      },
      {
        "seconds": 160,
        "time": "2:40",
        "label": "Market Share"
      },
      {
        "seconds": 176,
        "time": "2:56",
        "label": "Serve Society"
      },
      {
        "seconds": 201,
        "time": "3:21",
        "label": "Profit"
      },
      {
        "seconds": 228,
        "time": "3:48",
        "label": "Why Do Objectives Change?"
      },
      {
        "seconds": 326,
        "time": "5:26",
        "label": "The Role of Stakeholder Groups"
      },
      {
        "seconds": 499,
        "time": "8:19",
        "label": "The Public Sector’s Objective"
      },
      {
        "seconds": 540,
        "time": "9:00",
        "label": "Stakeholder Conflicts"
      },
      {
        "seconds": 584,
        "time": "9:44",
        "label": "Solved Exam Questions"
      }
    ]
  },
  "yaeiCEro0iU": {
    "durationSeconds": 659,
    "duration": "10:59",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Defining family"
      },
      {
        "seconds": 36,
        "time": "0:36",
        "label": "Types of family"
      },
      {
        "seconds": 129,
        "time": "2:09",
        "label": "Family structures and roles"
      },
      {
        "seconds": 184,
        "time": "3:04",
        "label": "Marriage and mate selection"
      },
      {
        "seconds": 305,
        "time": "5:05",
        "label": "Residential and descent patterns"
      },
      {
        "seconds": 426,
        "time": "7:06",
        "label": "Sociological theories of family"
      },
      {
        "seconds": 553,
        "time": "9:13",
        "label": "Interactionist view and conclusion"
      }
    ]
  },
  "yo0Msk5aonI": {
    "durationSeconds": 162,
    "duration": "2:42"
  },
  "ys0Dxj-jKTk": {
    "durationSeconds": 268,
    "duration": "4:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro: How to Find the Equation of a Line"
      },
      {
        "seconds": 14,
        "time": "0:14",
        "label": "The Equation y = mx + c Explained"
      },
      {
        "seconds": 42,
        "time": "0:42",
        "label": "Example 1: Finding the Equation"
      },
      {
        "seconds": 52,
        "time": "0:52",
        "label": "Example 1: Identifying the Y-intercept (c)"
      },
      {
        "seconds": 62,
        "time": "1:02",
        "label": "Example 1: Calculating the Gradient (m)"
      },
      {
        "seconds": 138,
        "time": "2:18",
        "label": "Example 1: Forming the Final Equation"
      },
      {
        "seconds": 157,
        "time": "2:37",
        "label": "Example 2: Finding the Equation"
      },
      {
        "seconds": 173,
        "time": "2:53",
        "label": "Example 2: Identifying the Y-intercept (c)"
      },
      {
        "seconds": 184,
        "time": "3:04",
        "label": "Example 2: Calculating the Gradient (m)"
      },
      {
        "seconds": 233,
        "time": "3:53",
        "label": "Example 2: Forming the Final Equation"
      }
    ]
  },
  "ytPNQnoctko": {
    "durationSeconds": 2202,
    "duration": "36:42",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 37,
        "time": "0:37",
        "label": "First order equations"
      },
      {
        "seconds": 271,
        "time": "4:31",
        "label": "Integrating factors"
      },
      {
        "seconds": 550,
        "time": "9:10",
        "label": "Second order homogeneous"
      },
      {
        "seconds": 905,
        "time": "15:05",
        "label": "Particular solutions"
      },
      {
        "seconds": 1133,
        "time": "18:53",
        "label": "Non-homogeneous equations"
      },
      {
        "seconds": 1642,
        "time": "27:22",
        "label": "Advanced P.I. cases"
      }
    ]
  },
  "yw3CFPHFJTk": {
    "durationSeconds": 928,
    "duration": "15:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction"
      },
      {
        "seconds": 388,
        "time": "6:28",
        "label": "Research"
      },
      {
        "seconds": 729,
        "time": "12:09",
        "label": "Evaluations"
      }
    ]
  },
  "z4kccxhR53k": {
    "durationSeconds": 1456,
    "duration": "24:16",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to testing"
      },
      {
        "seconds": 122,
        "time": "2:02",
        "label": "One-tailed test example"
      },
      {
        "seconds": 415,
        "time": "6:55",
        "label": "Two-tailed test example"
      },
      {
        "seconds": 675,
        "time": "11:15",
        "label": "Critical regions explained"
      },
      {
        "seconds": 827,
        "time": "13:47",
        "label": "Critical region test"
      },
      {
        "seconds": 1094,
        "time": "18:14",
        "label": "Two-tailed critical region"
      }
    ]
  },
  "z9JlSDzSy3c": {
    "durationSeconds": 154,
    "duration": "2:34",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Defining Directly Proportional"
      },
      {
        "seconds": 14,
        "time": "0:14",
        "label": "Example: Hours Worked vs Amount Earned"
      },
      {
        "seconds": 55,
        "time": "0:55",
        "label": "Graphical Representation"
      },
      {
        "seconds": 65,
        "time": "1:05",
        "label": "Key Features of the Graph"
      },
      {
        "seconds": 77,
        "time": "1:17",
        "label": "Reading Values from the Graph"
      },
      {
        "seconds": 111,
        "time": "1:51",
        "label": "Summary"
      }
    ]
  },
  "zEtvEsm7vVk": {
    "durationSeconds": 299,
    "duration": "4:59",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 21,
        "time": "0:21",
        "label": "Allocative efficiency"
      },
      {
        "seconds": 45,
        "time": "0:45",
        "label": "Price ceiling"
      },
      {
        "seconds": 176,
        "time": "2:56",
        "label": "Price floor"
      },
      {
        "seconds": 262,
        "time": "4:22",
        "label": "Price floor + intervention"
      }
    ]
  },
  "zG9sKIIML7g": {
    "durationSeconds": 148,
    "duration": "2:28",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to deposition"
      },
      {
        "seconds": 23,
        "time": "0:23",
        "label": "What is coastal deposition"
      },
      {
        "seconds": 52,
        "time": "0:52",
        "label": "Energy loss in waves"
      },
      {
        "seconds": 75,
        "time": "1:15",
        "label": "Sediment load arrival"
      },
      {
        "seconds": 101,
        "time": "1:41",
        "label": "Human impact on deposition"
      },
      {
        "seconds": 113,
        "time": "1:53",
        "label": "Summary and quiz"
      }
    ]
  },
  "zRHuTNF1x9c": {
    "durationSeconds": 1233,
    "duration": "20:33",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Introduction to induction"
      },
      {
        "seconds": 77,
        "time": "1:17",
        "label": "Series proof example"
      },
      {
        "seconds": 351,
        "time": "5:51",
        "label": "Matrix proof example"
      },
      {
        "seconds": 745,
        "time": "12:25",
        "label": "Divisibility proof example"
      }
    ]
  },
  "zV7WypyLy2g": {
    "durationSeconds": 162,
    "duration": "2:42"
  },
  "zeguRo7fjmw": {
    "durationSeconds": 481,
    "duration": "8:01",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 20,
        "time": "0:20",
        "label": "Main features of an oligopoly"
      },
      {
        "seconds": 237,
        "time": "3:57",
        "label": "Advantages & Disadvantages"
      }
    ]
  },
  "zfEn6WfX2XU": {
    "durationSeconds": 1136,
    "duration": "18:56"
  },
  "zuQ469vjwgo": {
    "durationSeconds": 469,
    "duration": "7:49",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "What are Atoms?"
      },
      {
        "seconds": 34,
        "time": "0:34",
        "label": "Basic Atomic Structure: Nucleus and Electron Shells"
      },
      {
        "seconds": 61,
        "time": "1:01",
        "label": "Protons, Neutrons, and Electrons"
      },
      {
        "seconds": 78,
        "time": "1:18",
        "label": "Relative Mass"
      },
      {
        "seconds": 98,
        "time": "1:38",
        "label": "Relative Charge"
      },
      {
        "seconds": 153,
        "time": "2:33",
        "label": "Atomic Dimensions"
      },
      {
        "seconds": 209,
        "time": "3:29",
        "label": "Atoms & Ions"
      },
      {
        "seconds": 302,
        "time": "5:02",
        "label": "Periodic Table & Nuclear Symbols"
      },
      {
        "seconds": 363,
        "time": "6:03",
        "label": "Calculating No. of Protons, Neutrons, and Electrons"
      }
    ]
  },
  "zvDwNd_aKsk": {
    "durationSeconds": 370,
    "duration": "6:10",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "What is Homeostasis?"
      },
      {
        "seconds": 17,
        "time": "0:17",
        "label": "Why Homeostasis is Important for Cells"
      },
      {
        "seconds": 36,
        "time": "0:36",
        "label": "How the Body Regulates Conditions"
      },
      {
        "seconds": 54,
        "time": "0:54",
        "label": "Definition of Homeostasis"
      },
      {
        "seconds": 70,
        "time": "1:10",
        "label": "Responding to Internal and External Changes"
      },
      {
        "seconds": 95,
        "time": "1:35",
        "label": "Automatic Control Systems"
      },
      {
        "seconds": 115,
        "time": "1:55",
        "label": "Components of Control Systems (Receptors, Coordination Centres, Effectors)"
      },
      {
        "seconds": 151,
        "time": "2:31",
        "label": "Communication via Nervous & Endocrine Systems"
      },
      {
        "seconds": 212,
        "time": "3:32",
        "label": "The Negative Feedback Mechanism"
      },
      {
        "seconds": 244,
        "time": "4:04",
        "label": "Negative Feedback Example: Body Temperature"
      }
    ]
  },
  "zzrhZk7imGk": {
    "durationSeconds": 656,
    "duration": "10:56",
    "chapters": [
      {
        "seconds": 0,
        "time": "0:00",
        "label": "Intro"
      },
      {
        "seconds": 11,
        "time": "0:11",
        "label": "Business impacts on the environment"
      },
      {
        "seconds": 34,
        "time": "0:34",
        "label": "Private costs / benefits"
      },
      {
        "seconds": 61,
        "time": "1:01",
        "label": "External costs / benefits"
      },
      {
        "seconds": 104,
        "time": "1:44",
        "label": "Sustainable development"
      },
      {
        "seconds": 148,
        "time": "2:28",
        "label": "Sustainable decisions"
      },
      {
        "seconds": 193,
        "time": "3:13",
        "label": "Pressure groups"
      },
      {
        "seconds": 234,
        "time": "3:54",
        "label": "Legal controls"
      },
      {
        "seconds": 295,
        "time": "4:55",
        "label": "Ethical issues"
      },
      {
        "seconds": 351,
        "time": "5:51",
        "label": "Ethical decisions"
      },
      {
        "seconds": 384,
        "time": "6:24",
        "label": "Solved examination questions"
      }
    ]
  }
};
