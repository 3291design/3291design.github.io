/* =========================================================
   Gear Calculator v.3.3 "Master Mechanic Edition" - TechLab
   Added: Strict Brand Ecosystem Profiling (Siloed Specs)
   Tabbed Navigation, Compatibility Guard, Compare Bay & Print Suite
   ========================================================= */

/* ----- TABLE OF CONTENTS ----- 
    1. GLOBAL MODAL CONTROLS 
    2. PRESET LIBRARY: WHEELS & TYRES 
    3. PRESET LIBRARY: BRAND ECOSYSTEMS (Strict Manufacturer Specs)
    4. DIAGNOSTIC ENGINE: COMPATIBILITY GUARD (The core math)
    5. MAIN ENGINE: TAB ROUTER & GLOBAL STATE 
    6. MAIN ENGINE: CALCULATOR INITIALIZATION (Steps 1 through 5)
    7. MODULE: PRINT ENGINE
    8. MODULE: GHOST TIP ENGINE
    9. MODULE: COMPARISON BAY
----- */

/*============================================================== */
/* --- 1. GLOBAL MODAL CONTROLS --- */
/*============================================================== */

window.openModal = function(modalId) { 
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = "block"; 
};

window.closeModal = function(modalId) { 
    const modal = document.getElementById(modalId);
    if (modal) modal.style.display = "none"; 
};

// Oakdale-style backdrop click-to-close handler
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('bcalc-modal')) {
        event.target.style.display = "none";
    }
});

/*============================================================== */
/* --- 2. PRESET LIBRARY: WHEELS & TYRES --- */
/*============================================================== */

const WHEEL_PRESETS = [
  {
    label: "Road (700c / 622mm ISO)",
    disciplines: ["road", "urban", "touring"],
    options: [
      { text: '700c x 25mm', value: '26.5' },
      { text: '700c x 28mm', value: '26.7' },
      { text: '700c x 30mm', value: '26.9' },
      { text: '700c x 32mm', value: '27.1' }
    ]
  },
  {
    label: "Gravel & CX (700c / 622mm ISO)",
    disciplines: ["gravel", "touring", "urban"],
    options: [
      { text: '700c x 35mm', value: '27.3' },
      { text: '700c x 38mm', value: '27.5' },
      { text: '700c x 40mm', value: '27.7' },
      { text: '700c x 42mm', value: '27.8' },
      { text: '700c x 45mm', value: '28.0' },
      { text: '700c x 50mm (29" x 2.0")', value: '28.4' }
    ]
  },
  {
    label: "Road Plus & Gravel (650b / 584mm ISO)",
    disciplines: ["gravel", "touring", "urban"],
    options: [
      { text: '650b x 42mm', value: '26.3' },
      { text: '650b x 45mm', value: '26.5' },
      { text: '650b x 47mm', value: '26.7' },
      { text: '650b x 50mm (27.5" x 2.0")', value: '26.9' }
    ]
  },
  {
    label: "Modern MTB (29er / 622mm ISO)",
    disciplines: ["mtb"],
    options: [
      { text: '29" x 2.1"', value: '28.7' },
      { text: '29" x 2.25"', value: '29.0' },
      { text: '29" x 2.4"', value: '29.3' },
      { text: '29" x 2.5" / 2.6"', value: '29.5' }
    ]
  },
  {
    label: 'Modern MTB & Plus (27.5" / 584mm ISO)',
    disciplines: ["mtb"],
    options: [
      { text: '27.5" x 2.25"', value: '27.3' },
      { text: '27.5" x 2.4"', value: '27.6' },
      { text: '27.5" x 2.8" (Plus Size)', value: '28.0' }
    ]
  },
  {
    label: 'Classic 26" Standards (559mm ISO)',
    disciplines: ["mtb", "touring", "urban"],
    options: [
      { text: '26" x 1.5"', value: '25.0' },
      { text: '26" x 1.75"', value: '25.5' },
      { text: '26" x 2.0"', value: '26.0' },
      { text: '26" x 2.2"', value: '26.4' },
      { text: '26" x 2.4"', value: '26.8' }
    ]
  },
  {
    label: "Vintage & Retro Standards",
    disciplines: ["road", "touring", "urban"],
    options: [
      { text: '26" x 1-3/8" (Three-Speed Standard / 590mm ISO)', value: '27.0' },
      { text: '27" x 1-1/4" (Vintage 70-80s Road / 630mm ISO)', value: '27.2' }
    ]
  }
];

/*============================================================== */
/* --- 3. PRESET LIBRARY: BRAND ECOSYSTEMS (Strict Specs) --- */
/*============================================================== */

const MICROSHIFT_ECOSYSTEM = {
  id: "microshift",
  label: "microSHIFT",
  families: [

    // ==========================================
    // 1. MICROSHIFT SWORD SERIES (Gravel & Adventure Touring)
    // ==========================================
    {
      id: "sword_2x10",
      name: "Sword (2x10)",
      disciplines: ["gravel", "touring"],
      cranksets: [
        { label: "46/30T Sword Adventure Double", rings: [46, 30] },
        { label: "46/29T Sword Adventure Double", rings: [46, 29] }
      ],
      cassettes: [
        { label: "11-38T Sword 10-Speed Wide", speeds: 10, cogs: [11, 13, 15, 17, 19, 21, 24, 28, 32, 38] }
      ]
    },
    {
      id: "sword_black_1x9",
      name: "Sword Black (1x9)",
      disciplines: ["gravel", "urban"],
      cranksets: [
        { label: "40T Sword Black 1x", rings: [40] },
        { label: "42T Sword Black 1x", rings: [42] }
      ],
      cassettes: [
        { label: "11-42T Sword Black 9-Speed Wide", speeds: 9, cogs: [11, 13, 15, 18, 21, 24, 28, 33, 37, 42] },
        { label: "11-46T Sword Black 9-Speed Extreme", speeds: 9, cogs: [11, 13, 15, 18, 21, 24, 30, 37, 46] }
      ]
    },
    {
      id: "sword_black_2x9",
      name: "Sword Black (2x9)",
      disciplines: ["gravel", "touring"],
      cranksets: [
        { label: "46/29T Sword Black 2x", rings: [46, 29] }
      ],
      cassettes: [
        { label: "11-38T Sword Black 9-Speed Wide", speeds: 9, cogs: [11, 13, 15, 17, 19, 21, 24, 28, 32, 38] }
      ]
    },

    // ==========================================
    // 2. MICROSHIFT ADVENT X SERIES (10-Speed Mountain & Gravel)
    // ==========================================
    {
      id: "advent_x_1x10",
      name: "Advent X (1x10)",
      disciplines: ["mtb", "gravel"],
      cranksets: [
        { label: "30T Advent X Trail MTB", rings: [30] },
        { label: "32T Advent X Standard MTB", rings: [32] },
        { label: "34T Advent X XC Pace", rings: [34] }
      ],
      cassettes: [
        { label: "11-48T Advent X 10-Speed Max", speeds: 10, cogs: [11, 13, 15, 18, 21, 24, 28, 34, 40, 48] }
      ]
    },

    // ==========================================
    // 3. MICROSHIFT ADVENT SERIES (9-Speed Wide Range MTB)
    // ==========================================
    {
      id: "advent_1x9",
      name: "Advent 9-Speed (1x9)",
      disciplines: ["mtb", "urban", "touring"],
      cranksets: [
        { label: "32T Advent Steel 1x", rings: [32] },
        { label: "38T Advent Commuter 1x", rings: [38] }
      ],
      cassettes: [
        { label: "11-42T Advent 9-Speed Wide", speeds: 9, cogs: [11, 13, 15, 18, 21, 24, 28, 34, 42] },
        { label: "11-46T Advent 9-Speed Extreme", speeds: 9, cogs: [11, 13, 15, 18, 21, 24, 30, 37, 46] }
      ]
    },

    // ==========================================
    // 4. MICROSHIFT ACOLYTE SERIES (8-Speed Entry / Commuter)
    // ==========================================
    {
      id: "acolyte_1x8",
      name: "Acolyte 8-Speed (1x8)",
      disciplines: ["mtb", "urban"],
      cranksets: [
        { label: "30T Acolyte 1x", rings: [30] },
        { label: "34T Acolyte 1x", rings: [34] }
      ],
      cassettes: [
        { label: "12-42T Acolyte Wide Range", speeds: 8, cogs: [12, 14, 16, 18, 21, 28, 34, 42] },
        { label: "12-46T Acolyte Mega Range", speeds: 8, cogs: [12, 15, 18, 21, 24, 30, 38, 46] }
      ]
    },

    // ==========================================
    // 5. MICROSHIFT CENTOS SERIES (11-Speed Road)
    // ==========================================
    {
      id: "centos_2x11",
      name: "Centos (11-Speed Road)",
      disciplines: ["road", "urban"],
      cranksets: [
        { label: "50/34T Centos Compact", rings: [50, 34] },
        { label: "52/36T Centos Mid-Compact", rings: [52, 36] }
      ],
      cassettes: [
        { label: "11-28T Centos Close Ratio", speeds: 11, cogs: [11, 12, 13, 14, 15, 17, 19, 21, 23, 25, 28] },
        { label: "11-32T Centos Performance", speeds: 11, cogs: [11, 12, 13, 14, 16, 18, 20, 22, 25, 28, 32] },
        { label: "11-34T Centos Wide Range", speeds: 11, cogs: [11, 13, 15, 17, 19, 21, 23, 25, 27, 30, 34] }
      ]
    }

  ]
};

const SHIMANO_ECOSYSTEM = {
  id: "shimano",
  label: "Shimano",
  families: [

    // ==========================================
    // 1. SHIMANO 8-SPEED (Entry Road & Commuter)
    // ==========================================
    {
      id: "shimano_road_2x8",
      name: "Road 8-Speed (Claris R2000)",
      disciplines: ["road", "urban", "touring"],
      cranksets: [
        { label: "50/34T Compact Double", rings: [50, 34] },
        { label: "52/36T Mid-Compact Double", rings: [52, 36] },
        { label: "53/39T Standard Double", rings: [53, 39] } 
      ],
      cassettes: [
        { label: "11-28T Standard", speeds: 8, cogs: [11, 13, 15, 17, 19, 21, 24, 28] },
        { label: "11-30T Climbing", speeds: 8, cogs: [11, 13, 15, 17, 20, 23, 26, 30] },
        { label: "11-32T Wide Range", speeds: 8, cogs: [11, 13, 15, 18, 21, 24, 28, 32] },
        { label: "11-34T Ultra Wide", speeds: 8, cogs: [11, 13, 15, 18, 21, 24, 29, 34] }
      ]
    },

    // ==========================================
    // 2. SHIMANO 9-SPEED (Sora, Trekking, & CUES U4000)
    // ==========================================
    {
      id: "shimano_road_2x9",
      name: "Road 9-Speed (Sora R3000)",
      disciplines: ["road", "urban", "touring"],
      cranksets: [
        { label: "50/34T Compact Double", rings: [50, 34] },
        { label: "52/36T Mid-Compact Double", rings: [52, 36] },
        { label: "53/39T Standard Double", rings: [53, 39] }
      ],
      cassettes: [
        { label: "11-25T Close Ratio", speeds: 9, cogs: [11, 12, 13, 15, 17, 19, 21, 23, 25] },
        { label: "11-32T Wide Range", speeds: 9, cogs: [11, 12, 14, 16, 18, 21, 24, 28, 32] },
        { label: "11-34T Ultra Wide", speeds: 9, cogs: [11, 13, 15, 17, 20, 23, 26, 30, 34] }
      ]
    },
    {
      id: "shimano_trekking_3x9",
      name: "Trekking 9-Speed (Alivio / Acera 3x9)",
      disciplines: ["touring", "urban", "mtb"],
      cranksets: [
        { label: "40/30/22T Trekking Triple", rings: [40, 30, 22] },
        { label: "44/32/22T Classic MTB Triple", rings: [44, 32, 22] },
        { label: "44/34/24T Sub-Compact Triple", rings: [44, 34, 24] },
        { label: "48/36/26T Touring Triple", rings: [48, 36, 26] },
        { label: "48/38/28T Classic Touring Triple", rings: [48, 38, 28] }
      ],
      cassettes: [
        { label: "11-32T Standard", speeds: 9, cogs: [11, 12, 14, 16, 18, 21, 24, 28, 32] },
        { label: "11-34T Wide Range", speeds: 9, cogs: [11, 13, 15, 17, 20, 23, 26, 30, 34] },
        { label: "11-36T Mega Range", speeds: 9, cogs: [11, 13, 15, 17, 20, 23, 26, 30, 36] },
        { label: "12-36T Touring Climbing", speeds: 9, cogs: [12, 14, 16, 18, 21, 24, 28, 32, 36] }
      ]
    },
    {
      id: "shimano_cues_9spd",
      name: "CUES 9-Speed (U4000)",
      disciplines: ["mtb", "touring", "urban"],
      cranksets: [
        { label: "32T CUES 1x", rings: [32] },
        { label: "40T CUES 1x Trekking", rings: [40] },
        { label: "36/22T CUES 2x", rings: [36, 22] },
        { label: "46/30T CUES 2x", rings: [46, 30] }
      ],
      cassettes: [
        { label: "11-36T Linkglide", speeds: 9, cogs: [11, 13, 15, 17, 20, 23, 26, 30, 36] },
        { label: "11-41T Linkglide", speeds: 9, cogs: [11, 13, 15, 17, 20, 23, 28, 34, 41] },
        { label: "11-46T Linkglide Wide", speeds: 9, cogs: [11, 13, 15, 17, 20, 23, 28, 36, 46] }
      ]
    },

    // ==========================================
    // 3. SHIMANO 10-SPEED (Tiagra, GRX 400, Deore, & CUES U6000)
    // ==========================================
    {
      id: "shimano_road_2x10",
      name: "Road 10-Speed (Tiagra 4700)",
      disciplines: ["road", "urban", "touring"],
      cranksets: [
        { label: "50/34T Compact Double", rings: [50, 34] },
        { label: "52/36T Mid-Compact Double", rings: [52, 36] },
        { label: "53/39T Standard Double", rings: [53, 39] }
      ],
      cassettes: [
        { label: "11-25T Close Ratio", speeds: 10, cogs: [11, 12, 13, 14, 15, 17, 19, 21, 23, 25] },
        { label: "11-28T Standard", speeds: 10, cogs: [11, 12, 13, 14, 15, 17, 19, 21, 24, 28] },
        { label: "11-32T Wide Range", speeds: 10, cogs: [11, 12, 14, 16, 18, 20, 22, 25, 28, 32] },
        { label: "11-34T Ultra Wide", speeds: 10, cogs: [11, 13, 15, 17, 19, 21, 23, 26, 30, 34] }
      ]
    },
    {
      id: "grx_rx400_2x10",
      name: "GRX 10-Speed (2x10)",
      disciplines: ["gravel", "touring"],
      cranksets: [
        { label: "46/30T GRX RX600-10 Double", rings: [46, 30] }
      ],
      cassettes: [
        { label: "11-32T Standard", speeds: 10, cogs: [11, 12, 14, 16, 18, 20, 22, 25, 28, 32] },
        { label: "11-34T Wide Range", speeds: 10, cogs: [11, 13, 15, 17, 19, 21, 23, 26, 30, 34] },
        { label: "11-36T Ultra Wide", speeds: 10, cogs: [11, 13, 15, 17, 19, 21, 24, 28, 32, 36] }
      ]
    },
    {
      id: "shimano_mtb_1x10",
      name: "MTB 10-Speed (Deore M4100)",
      disciplines: ["mtb", "touring"],
      cranksets: [
        { label: "30T MTB 1x", rings: [30] },
        { label: "32T MTB 1x", rings: [32] }
      ],
      cassettes: [
        { label: "11-42T Standard Range", speeds: 10, cogs: [11, 13, 15, 18, 21, 24, 28, 32, 37, 42] },
        { label: "11-46T Wide Range", speeds: 10, cogs: [11, 13, 15, 18, 21, 24, 28, 32, 37, 46] }
      ]
    },
    {
      id: "shimano_cues_10spd",
      name: "CUES 10-Speed (U6000)",
      disciplines: ["mtb", "touring", "urban"],
      cranksets: [
        { label: "30T CUES 1x", rings: [30] },
        { label: "32T CUES 1x", rings: [32] },
        { label: "40T CUES 1x Trekking", rings: [40] },
        { label: "46/32T CUES 2x", rings: [46, 32] }
      ],
      cassettes: [
        { label: "11-39T Linkglide", speeds: 10, cogs: [11, 13, 15, 17, 20, 23, 26, 30, 34, 39] },
        { label: "11-48T Linkglide Wide", speeds: 10, cogs: [11, 13, 15, 17, 20, 23, 28, 34, 41, 48] }
      ]
    },

    // ==========================================
    // 4. SHIMANO 11-SPEED (Ultegra, GRX 810, MTB Deore/XT, & CUES)
    // ==========================================
    {
      id: "shimano_road_2x11",
      name: "Road 11-Speed (Ultegra R8000 / 105 R7000)",
      disciplines: ["road"],
      cranksets: [
        { label: "50/34T Compact Double", rings: [50, 34] },
        { label: "52/36T Mid-Compact Double", rings: [52, 36] },
        { label: "53/39T Standard Double", rings: [53, 39] }
      ],
      cassettes: [
        { label: "11-28T Standard", speeds: 11, cogs: [11, 12, 13, 14, 15, 17, 19, 21, 23, 25, 28] },
        { label: "11-30T Climbing", speeds: 11, cogs: [11, 12, 13, 14, 15, 17, 19, 21, 24, 27, 30] },
        { label: "11-32T Wide Range", speeds: 11, cogs: [11, 12, 13, 14, 16, 18, 20, 22, 25, 28, 32] },
        { label: "11-34T Ultra Wide", speeds: 11, cogs: [11, 13, 15, 17, 19, 21, 23, 25, 27, 30, 34] }
      ]
    },
    {
      id: "grx_rx810_2x11",
      name: "GRX 11-Speed (2x11)",
      disciplines: ["gravel", "touring"],
      cranksets: [
        { label: "48/31T GRX RX810 Double", rings: [48, 31] },
        { label: "46/30T GRX RX600 Double", rings: [46, 30] }
      ],
      cassettes: [
        { label: "11-30T Road Crossover", speeds: 11, cogs: [11, 12, 13, 14, 15, 17, 19, 21, 24, 27, 30] },
        { label: "11-32T Standard", speeds: 11, cogs: [11, 12, 13, 14, 16, 18, 20, 22, 25, 28, 32] },
        { label: "11-34T Wide Range", speeds: 11, cogs: [11, 13, 15, 17, 19, 21, 23, 25, 27, 30, 34] }
      ]
    },
    {
      id: "grx_rx812_1x11",
      name: "GRX 11-Speed (1x11)",
      disciplines: ["gravel", "urban"],
      cranksets: [
        { label: "40T GRX 1x", rings: [40] },
        { label: "42T GRX 1x", rings: [42] }
      ],
      cassettes: [
        { label: "11-40T Wide", speeds: 11, cogs: [11, 13, 15, 17, 19, 21, 24, 27, 31, 35, 40] },
        { label: "11-42T Ultra Wide", speeds: 11, cogs: [11, 13, 15, 17, 19, 21, 24, 28, 32, 37, 42] }
      ]
    },
    {
      id: "shimano_mtb_1x11",
      name: "MTB 11-Speed (Deore / XT)",
      disciplines: ["mtb", "touring"],
      cranksets: [
        { label: "30T MTB 1x", rings: [30] },
        { label: "32T MTB 1x", rings: [32] },
        { label: "34T MTB 1x", rings: [34] }
      ],
      cassettes: [
        { label: "11-42T Standard Range", speeds: 11, cogs: [11, 13, 15, 17, 19, 21, 24, 28, 32, 37, 42] },
        { label: "11-46T Wide Range", speeds: 11, cogs: [11, 13, 15, 17, 19, 21, 24, 28, 32, 37, 46] },
        { label: "11-51T Deore Max Range", speeds: 11, cogs: [11, 13, 15, 18, 21, 24, 28, 33, 39, 45, 51] }
      ]
    },
    {
      id: "shimano_cues_1x11",
      name: "CUES 11-Speed (U6000 / U8000)",
      disciplines: ["mtb", "touring", "urban"],
      cranksets: [
        { label: "30T CUES 1x", rings: [30] },
        { label: "32T CUES 1x", rings: [32] },
        { label: "40T CUES 1x Trekking", rings: [40] },
        { label: "42T CUES 1x Trekking", rings: [42] }
      ],
      cassettes: [
        { label: "11-45T Linkglide", speeds: 11, cogs: [11, 13, 15, 17, 20, 23, 26, 30, 34, 39, 45] },
        { label: "11-50T Linkglide Wide", speeds: 11, cogs: [11, 13, 15, 17, 20, 23, 26, 30, 36, 43, 50] }
      ]
    },
    {
      id: "shimano_cues_2x11",
      name: "CUES 11-Speed Double",
      disciplines: ["touring", "urban", "mtb"],
      cranksets: [
        { label: "36/22T CUES Double", rings: [36, 22] },
        { label: "46/32T CUES Trekking Double", rings: [46, 32] }
      ],
      cassettes: [
        { label: "11-45T Linkglide", speeds: 11, cogs: [11, 13, 15, 17, 20, 23, 26, 30, 34, 39, 45] }
      ]
    },

    // ==========================================
    // 5. SHIMANO 12-SPEED (Dura-Ace, Ultegra, 105, GRX, & MTB XT)
    // ==========================================
    {
      id: "shimano_road_2x12",
      name: "Road 12-Speed (Dura-Ace / Ultegra / 105)",
      disciplines: ["road"],
      cranksets: [
        { label: "50/34T Compact Double", rings: [50, 34] },
        { label: "52/36T Mid-Compact Double", rings: [52, 36] },
        { label: "54/40T Pro Double", rings: [54, 40] }
      ],
      cassettes: [
        { label: "11-30T Standard", speeds: 12, cogs: [11, 12, 13, 14, 15, 16, 17, 19, 21, 24, 27, 30] },
        { label: "11-34T Wide Range", speeds: 12, cogs: [11, 12, 13, 14, 15, 17, 19, 21, 24, 27, 30, 34] },
        { label: "11-36T 105 Endurance", speeds: 12, cogs: [11, 12, 13, 14, 15, 17, 19, 21, 24, 28, 32, 36] }
      ]
    },
    {
      id: "grx_rx820_2x12",
      name: "GRX RX820 (2x12)",
      disciplines: ["gravel", "touring"],
      cranksets: [
        { label: "48/31T GRX Gravel Double", rings: [48, 31] }
      ],
      cassettes: [
        { label: "11-34T Standard", speeds: 12, cogs: [11, 12, 13, 14, 15, 17, 19, 21, 24, 27, 30, 34] },
        { label: "11-36T Wide Range", speeds: 12, cogs: [11, 12, 13, 14, 15, 17, 19, 21, 24, 28, 32, 36] }
      ]
    },
    {
      id: "grx_rx822_1x12",
      name: "GRX RX822 (1x12)",
      disciplines: ["gravel", "touring", "urban"],
      cranksets: [
        { label: "40T GRX Gravel 1x", rings: [40] },
        { label: "42T GRX Gravel 1x", rings: [42] }
      ],
      cassettes: [
        { label: "10-45T Rhythm Step (Micro Spline)", speeds: 12, cogs: [10, 12, 14, 16, 18, 21, 24, 28, 32, 36, 40, 45] },
        { label: "10-51T Wide Range (Micro Spline)", speeds: 12, cogs: [10, 12, 14, 16, 18, 21, 24, 28, 33, 39, 45, 51] }
      ]
    },
    {
      id: "shimano_mtb_1x12",
      name: "MTB 12-Speed (Deore / SLX / XT)",
      disciplines: ["mtb", "touring"],
      cranksets: [
        { label: "30T MTB 1x", rings: [30] },
        { label: "32T MTB 1x", rings: [32] },
        { label: "34T MTB 1x", rings: [34] },
        { label: "36T MTB 1x", rings: [36] }
      ],
      cassettes: [
        { label: "10-51T Hyperglide+ Wide Range", speeds: 12, cogs: [10, 12, 14, 16, 18, 21, 24, 28, 33, 39, 45, 51] },
        { label: "10-45T Hyperglide+ Rhythm Step", speeds: 12, cogs: [10, 12, 14, 16, 18, 21, 24, 28, 32, 36, 40, 45] }
      ]
    }

  ]
};

const SRAM_ECOSYSTEM = {
  id: "sram",
  label: "SRAM",
  families: [

    // ==========================================
    // 1. SRAM 12-SPEED GRAVEL & ROAD (AXS & Mechanical XPLR)
    // ==========================================
    {
      id: "sram_xplr_1x12",
      name: "SRAM XPLR 1x12 (Apex / Rival / Force)",
      disciplines: ["gravel", "road", "touring", "urban"],
      cranksets: [
        { label: "40T SRAM 1x Wide", rings: [40] },
        { label: "42T SRAM 1x Wide", rings: [42] },
        { label: "44T SRAM 1x Aero", rings: [44] }
      ],
      cassettes: [
        { label: "10-44T XPLR (XDR Driver)", speeds: 12, cogs: [10, 11, 13, 15, 17, 19, 21, 24, 28, 32, 38, 44] },
        { label: "11-44T XPLR (Splined)", speeds: 12, cogs: [11, 12, 13, 15, 17, 19, 21, 24, 28, 32, 38, 44] }
      ]
    },
    {
      id: "sram_road_2x12",
      name: "SRAM Road 2x12 (Rival / Force / Red)",
      disciplines: ["road"],
      cranksets: [
        { label: "46/33T SRAM Double", rings: [46, 33] },
        { label: "48/35T SRAM Double", rings: [48, 35] },
        { label: "50/37T SRAM Pro Double", rings: [50, 37] }
      ],
      cassettes: [
        { label: "10-28T Close Ratio", speeds: 12, cogs: [10, 11, 12, 13, 14, 15, 16, 17, 19, 21, 24, 28] },
        { label: "10-30T Standard Range", speeds: 12, cogs: [10, 11, 12, 13, 14, 15, 17, 19, 21, 24, 27, 30] },
        { label: "10-33T Wide Range", speeds: 12, cogs: [10, 11, 12, 13, 14, 15, 17, 19, 21, 24, 28, 33] },
        { label: "10-36T Endurance Range", speeds: 12, cogs: [10, 11, 12, 13, 15, 17, 19, 21, 24, 28, 32, 36] }
      ]
    },

    // ==========================================
    // 2. SRAM 12-SPEED MOUNTAIN (Eagle NX / GX / X01)
    // ==========================================
    {
      id: "sram_eagle_1x12",
      name: "SRAM Eagle 1x12",
      disciplines: ["mtb", "touring"],
      cranksets: [
        { label: "30T Eagle 1x", rings: [30] },
        { label: "32T Eagle 1x", rings: [32] },
        { label: "34T Eagle 1x", rings: [34] }
      ],
      cassettes: [
        { label: "11-50T NX Eagle (Splined)", speeds: 12, cogs: [11, 13, 15, 17, 19, 22, 25, 28, 32, 36, 42, 50] },
        { label: "10-52T GX/X01 Eagle (XD Driver)", speeds: 12, cogs: [10, 12, 14, 16, 18, 21, 24, 28, 32, 36, 42, 52] }
      ]
    },

    // ==========================================
    // 3. SRAM 11-SPEED (Apex 1, Rival 1, NX)
    // ==========================================
    {
      id: "sram_1x11",
      name: "SRAM 1x11 (Apex / Rival / NX)",
      disciplines: ["gravel", "mtb", "urban", "touring"],
      cranksets: [
        { label: "38T SRAM 1x", rings: [38] },
        { label: "40T SRAM 1x", rings: [40] },
        { label: "42T SRAM 1x", rings: [42] }
      ],
      cassettes: [
        { label: "11-36T Standard Range", speeds: 11, cogs: [11, 12, 13, 15, 17, 19, 22, 25, 28, 32, 36] },
        { label: "11-42T Wide Range", speeds: 11, cogs: [11, 13, 15, 17, 19, 22, 25, 28, 32, 36, 42] }
      ]
    }

  ]
};

const CAMPAGNOLO_ECOSYSTEM = {
  id: "campagnolo",
  label: "Campagnolo",
  families: [

    // ==========================================
    // 1. CAMPAGNOLO 10-SPEED (Veloce / Classic)
    // ==========================================
    {
      id: "campa_road_2x10",
      name: "Road 10-Speed (Veloce / Record)",
      disciplines: ["road", "touring"],
      cranksets: [
        { label: "50/34T Compact Double", rings: [50, 34] },
        { label: "53/39T Standard Double", rings: [53, 39] }
      ],
      cassettes: [
        { label: "12-27T Standard", speeds: 10, cogs: [12, 13, 14, 15, 17, 19, 21, 23, 25, 27] },
        { label: "12-30T Centaur Climbing", speeds: 10, cogs: [12, 13, 14, 15, 17, 19, 21, 24, 27, 30] },
        { label: "13-29T Classic Wide", speeds: 10, cogs: [13, 14, 15, 16, 17, 19, 21, 23, 26, 29] }
      ]
    },

    // ==========================================
    // 2. CAMPAGNOLO 11-SPEED (Centaur / Potenza)
    // ==========================================
    {
      id: "campa_road_2x11",
      name: "Road 11-Speed (Centaur / Potenza)",
      disciplines: ["road", "touring"],
      cranksets: [
        { label: "50/34T Compact Double", rings: [50, 34] },
        { label: "52/36T Mid-Compact Double", rings: [52, 36] }
      ],
      cassettes: [
        { label: "11-29T Standard", speeds: 11, cogs: [11, 12, 13, 14, 15, 17, 19, 21, 23, 26, 29] },
        { label: "11-32T Wide Range", speeds: 11, cogs: [11, 12, 13, 14, 15, 17, 19, 22, 25, 28, 32] },
        { label: "12-32T Centaur Custom", speeds: 11, cogs: [12, 13, 14, 15, 16, 17, 19, 22, 25, 28, 32] }
      ]
    },

    // ==========================================
    // 3. CAMPAGNOLO 12-SPEED (Super Record / Record / Chorus)
    // ==========================================
    {
      id: "campa_road_2x12",
      name: "Road 12-Speed (Super Record / Chorus)",
      disciplines: ["road"],
      cranksets: [
        { label: "50/34T Compact Double", rings: [50, 34] },
        { label: "52/36T Mid-Compact Double", rings: [52, 36] },
        { label: "53/39T Standard Double", rings: [53, 39] }
      ],
      cassettes: [
        { label: "11-29T Standard", speeds: 12, cogs: [11, 12, 13, 14, 15, 16, 17, 19, 21, 23, 26, 29] },
        { label: "11-32T Climbing", speeds: 12, cogs: [11, 12, 13, 14, 15, 16, 17, 19, 22, 25, 28, 32] },
        { label: "11-34T Chorus Wide", speeds: 12, cogs: [11, 12, 13, 14, 15, 16, 17, 19, 22, 25, 29, 34] }
      ]
    },

    // ==========================================
    // 4. CAMPAGNOLO 13-SPEED (Ekar Gravel)
    // ==========================================
    {
      id: "campa_ekar_1x13",
      name: "Ekar 1x13 (Gravel)",
      disciplines: ["gravel", "touring"],
      cranksets: [
        { label: "38T Ekar 1x", rings: [38] },
        { label: "40T Ekar 1x", rings: [40] },
        { label: "42T Ekar 1x", rings: [42] }
      ],
      cassettes: [
        { label: "9-36T Endurance (N3W)", speeds: 13, cogs: [9, 10, 11, 12, 13, 14, 16, 18, 20, 23, 27, 31, 36] },
        { label: "9-42T Gravel Race (N3W)", speeds: 13, cogs: [9, 10, 11, 12, 13, 14, 16, 18, 21, 25, 30, 36, 42] },
        { label: "10-44T Gravel Adventure", speeds: 13, cogs: [10, 11, 12, 13, 14, 15, 17, 19, 22, 26, 32, 39, 44] }
      ]
    }

  ]
};

// The ultimate fallback for restorations, frankenbikes, and parts-bin builds
const LEGACY_CUSTOM_ECOSYSTEM = { id: "legacy", label: "Vintage / Custom / Mixed Components", families: [] };

// The Master Registry that the dropdowns will scan
const MASTER_ECOSYSTEMS = [
    MICROSHIFT_ECOSYSTEM, 
    SHIMANO_ECOSYSTEM, 
    SRAM_ECOSYSTEM, 
    CAMPAGNOLO_ECOSYSTEM, 
    LEGACY_CUSTOM_ECOSYSTEM
];

/*============================================================== */
/* --- 4. DIAGNOSTIC ENGINE: COMPATIBILITY GUARD --- */
/*============================================================== */

function runCompatibilityCheck(chainrings, cassetteCogs, speedCount) {
    const bigRing = Math.max(...chainrings);
    const smallRing = Math.min(...chainrings);
    const bigCog = Math.max(...cassetteCogs);
    const smallCog = Math.min(...cassetteCogs);

    const totalCapacity = (bigRing - smallRing) + (bigCog - smallCog);
    const isOneBy = chainrings.length === 1;
    const isDouble = chainrings.length === 2;
    const isTriple = chainrings.length === 3;

    let status = "optimal";
    let message = "🟢 Factory Spec: Setup is safely within standard drivetrain tolerances.";

    // 4.1. -- Absolute safety limit check
    if (bigCog > 52) {
        status = "warning";
        message = "🔴 Critical Warning: Max cog exceeds 52T. Verify frame clearance and hanger extensions.";
    } 
    // 4.2. -- 1x / Single Chainring Rules
    else if (isOneBy) {
        const ring = chainrings[0];
        const capacity1x = bigCog - smallCog;
        
        if (speedCount <= 8) {
            status = "warning";
            message = "🔴 Chain Width Alert: Most modern 1x chainrings use a narrow-wide profile for 9-12 speed chains. A " + speedCount + "-speed chain is too wide and will cause chain drops.";
        } else if (ring >= 46 && bigCog > 36) {
            status = "custom";
            message = "🟡 1x Wide-Range Alert: Large aero/gravel chainring paired with a wide cassette. Ensure you are using a 1x-specific Gravel or Mullet derailleur with a clutch.";
        } else if (capacity1x > 42) {
            status = "custom";
            message = "🟡 1x Extended Range: Rear capacity exceeds 42T. Requires a long-cage (SGS) or wide-range gravel derailleur.";
        }
    } 
    // 4.3. -- 2x / Double Chainring Rules
    else if (isDouble) {
        const frontJump = bigRing - smallRing;
        
        if (speedCount >= 11 && (bigRing === 52 || bigRing === 53) && frontJump >= 13) {
            status = "warning";
            message = "🔴 Cross-Era Mismatch: A narrow " + speedCount + "-speed chain on a classic road double (e.g., 52/39T) can skate over the teeth or wedge between the rings.";
        } else if (frontJump > 18) {
            status = "warning";
            message = "🔴 Front Shift Limit: The jump between chainrings is " + frontJump + "T. Standard front derailleurs max out around 16–18T difference.";
        } else if (bigRing >= 50 && bigCog > 36) {
            status = "warning";
            message = "🔴 Road Drivetrain Limit: Pairing a road double with an oversized cog (>36T) exceeds standard road rear derailleur capacity.";
        } else if (totalCapacity > 43) {
            status = "custom";
            message = "🟡 Wide Range Double: Capacity is " + totalCapacity + "T. Ensure you are using a wide-range or GRX clutch rear derailleur.";
        }
    } 
    // 4.4. -- 3x / Triple Chainring Rules
    else if (isTriple) {
        if (speedCount >= 11) {
            status = "warning";
            message = "🔴 Chain Pitch Hazard: Modern " + speedCount + "-speed chains are extremely narrow and can fall into the gaps between classic triple chainrings, causing severe jamming.";
        } else if (totalCapacity > 43) {
            status = "custom";
            message = "🟡 Touring Triple Alert: High chain wrap capacity (" + totalCapacity + "T). Watch chain length in Big-Big combos and ensure a long-cage rear mech.";
        }
    } 
    // 4.5. -- Catch-all general capacity limit
    else if (totalCapacity > 47) {
        status = "custom";
        message = "🟡 Extended Range: Capacity exceeds 47T. Requires a Long Cage (SGS) or Wide Clutch Derailleur.";
    }

    return { status, totalCapacity, bigCog, message };
}

/*============================================================== */
/* --- 5. MAIN ENGINE: TAB ROUTER & GLOBAL STATE --- */
/*============================================================== */

let currentActiveTab = 'road'; 

function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    const crankTypeSel = document.getElementById('bcalc-crank-type-select');
    const crankTypeLabel = crankTypeSel ? crankTypeSel.previousElementSibling : null;
    const ecoSel = document.getElementById('bcalc-ecosystem-select');
    const ecoLabel = ecoSel ? ecoSel.previousElementSibling : null;
    const bikeTypeHeader = document.getElementById('bike-type');

    if (tabs.length === 0) return;

    function buildWheelDropdown() {
        const wheelSel = document.getElementById('bcalc-wheel-size');
        if (!wheelSel) return;
        
        wheelSel.innerHTML = '<option value="" selected disabled>choose below...</option>';
        
        WHEEL_PRESETS.forEach(group => {
            if (group.disciplines && group.disciplines.includes(currentActiveTab)) {
                const optgroup = document.createElement('optgroup');
                optgroup.label = group.label;
                
                group.options.forEach(optData => {
                    const opt = document.createElement('option');
                    opt.value = optData.value;
                    opt.text = optData.text;
                    optgroup.appendChild(opt);
                });
                
                wheelSel.appendChild(optgroup);
            }
        });

        // Always force it back to "choose below" on tab switch
        wheelSel.value = "";
        wheelSel.dispatchEvent(new Event('change'));
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            tabs.forEach(t => t.classList.remove('active'));
            
            const selectedTab = e.currentTarget; 
            selectedTab.classList.add('active');
            currentActiveTab = selectedTab.dataset.tab;

            buildWheelDropdown();

            if (bikeTypeHeader) {
                if (currentActiveTab === 'mtb') {
                    bikeTypeHeader.innerText = "Mountain Bike (MTB)";
                } else {
                    bikeTypeHeader.innerText = selectedTab.textContent + " Bike";
                }
            }

            // Ensure UI containers are visible
            if (crankTypeSel) crankTypeSel.style.display = 'block';
            if (crankTypeLabel) crankTypeLabel.style.display = 'block';
            if (ecoSel) ecoSel.style.display = 'block';
            if (ecoLabel) ecoLabel.style.display = 'block';

            // 1. Reset and Fire Chainset Type (Step 6.1)
            if (crankTypeSel) {
                crankTypeSel.value = ""; 
                crankTypeSel.dispatchEvent(new Event('change'));
            }

            // 2. Clear Groupset and Fire (Step 6.2)
            if (ecoSel) {
                ecoSel.value = ""; 
                ecoSel.dispatchEvent(new Event('change'));
            }
        });
    });

    // Trigger initial tab selection on load
    const activeTab = document.querySelector('.tab-btn.active');
    if (activeTab) {
        activeTab.click();
    }
}

/*============================================================== */
/* --- 6. MAIN ENGINE: CALCULATOR INITIALIZATION --- */
/*============================================================== */

function initCalculator() {
    const wheelSel = document.getElementById('bcalc-wheel-size'), 
          ecoSel = document.getElementById('bcalc-ecosystem-select'), // <-- This is your Groupset Dropdown!
          speedSel = document.getElementById('bcalc-speed-select'), 
          crankTypeSel = document.getElementById('bcalc-crank-type-select'), 
          crankPresetSel = document.getElementById('bcalc-crank-preset-select'), 
          customCrankWrap = document.getElementById('bcalc-custom-crankset-wrap'), 
          customCrankInput = document.getElementById('bcalc-custom-crankset-input'), 
          cogCont = document.getElementById('bcalc-cog-container'), 
          runBtn = document.getElementById('bcalc-run'), 
          radioModes = document.getElementsByName('bcalc-mode'), 
          cadVal = document.getElementById('bcalc-cadence-val'),
          cadWrap = document.getElementById('bcalc-cadence-wrap'),
          presetWrap = document.getElementById('bcalc-preset-wrap'),
          presetSel = document.getElementById('bcalc-preset-select'),
          progressionText = document.getElementById('bcalc-progression-text'),
          compatToggle = document.getElementById('bcalc-compatibility-toggle');

    let hasCalculated = false;
    let isToggleRefresh = false;

    function triggerStale() { 
        if(hasCalculated) { 
            runBtn.innerText = "Recalculate Gear Chart"; 
            runBtn.classList.add('bcalc-btn-stale'); 
            
            const compareBtn = document.getElementById('bcalc-add-compare');
            if (compareBtn) {
                compareBtn.innerText = "Recalculate to Compare";
                compareBtn.style.opacity = "0.5";
                compareBtn.style.pointerEvents = "none";
                compareBtn.classList.remove('bcalc-btn-stale'); 
            }
        } 
    }

    function getLegacyPresets(speeds) {
        switch(speeds) {
            case 5: return [
                { label: "14-28T Classic 5-Speed (Suntour/Shimano)", cogs: [14, 17, 20, 24, 28] }
            ];
            case 6: return [
                { label: "13-28T Classic 6-Speed", cogs: [13, 15, 17, 20, 24, 28] },
                { label: "14-32T Alpine Touring 6-Speed", cogs: [14, 17, 20, 24, 28, 32] }
            ];
            case 7: return [
                { label: "13-28T Standard 7-Speed", cogs: [13, 15, 17, 19, 21, 24, 28] },
                { label: "14-34T MegaRange 7-Speed", cogs: [14, 16, 18, 20, 22, 24, 34] }
            ];
            case 8: return [
                { label: "12-28T Standard 8-Speed", cogs: [12, 13, 15, 17, 19, 21, 24, 28] },
                { label: "11-32T Wide 8-Speed", cogs: [11, 13, 15, 18, 21, 24, 28, 32] }
            ];
            case 9: return [
                { label: "11-32T Standard 9-Speed", cogs: [11, 12, 14, 16, 18, 21, 24, 28, 32] },
                { label: "12-36T Touring 9-Speed", cogs: [12, 14, 16, 18, 21, 24, 28, 32, 36] }
            ];
            case 10: return [{ label: "11-32T Standard 10-Speed", cogs: [11, 12, 14, 16, 18, 20, 22, 25, 28, 32] }];
            case 11: return [{ label: "11-34T Wide 11-Speed", cogs: [11, 13, 15, 17, 19, 21, 23, 25, 27, 30, 34] }];
            case 12: return [{ label: "11-36T Standard 12-Speed", cogs: [11, 12, 13, 14, 15, 17, 19, 21, 24, 28, 32, 36] }];
            default: return [];
        }
    }

    const liveUpdate = function() { triggerStale(); };
    if(wheelSel) wheelSel.onchange = liveUpdate;
    if(cadVal) cadVal.oninput = liveUpdate;
    if(customCrankInput) customCrankInput.oninput = liveUpdate;
    
    if(compatToggle) compatToggle.onchange = () => {
        if(hasCalculated && runBtn) {
            isToggleRefresh = true; 
            runBtn.click();
            isToggleRefresh = false; 
        }
    };

    Array.from(radioModes).forEach(r => {
        r.onchange = function() {
            cadWrap.style.display = (this.value === 'speed') ? 'flex' : 'none';
            if(hasCalculated) runBtn.click();
        };
    });

    // --- STEP 6.1: DRIVETRAIN STYLE (1x, 2x, 3x, or Custom) ---
    if (crankTypeSel) {
        crankTypeSel.onchange = function() {
            const val = this.value; 
            const crankPresetContainer = document.getElementById('bcalc-crank-preset-wrap');
            
            if (val === 'custom') {
                if (crankPresetContainer) crankPresetContainer.style.display = 'none';
                if (customCrankWrap) customCrankWrap.style.display = 'block';
                if (ecoSel) { 
                    ecoSel.innerHTML = '<option value="" disabled selected>N/A for Custom</option>'; 
                    ecoSel.disabled = true; 
                }
            } else {
                if (customCrankWrap) customCrankWrap.style.display = 'none';
                if (crankPresetContainer) crankPresetContainer.style.display = 'block';
                
                if (ecoSel) {
                    ecoSel.disabled = false;
                    ecoSel.innerHTML = '<option value="" disabled selected>choose below</option>';
                    
                    MASTER_ECOSYSTEMS.forEach(brand => {
                        if (brand.id === 'legacy') return;

                        const validFamilies = brand.families.filter(family => {
                            const matchesDiscipline = family.disciplines && family.disciplines.includes(currentActiveTab);
                            
                            // Check if this family has at least one crankset matching the selected type (1x, 2x, or 3x)
                            const matchesType = family.cranksets && family.cranksets.some(crank => {
                                if (val === '1x') return crank.rings.length === 1;
                                if (val === '2x') return crank.rings.length === 2;
                                if (val === '3x') return crank.rings.length === 3;
                                return false;
                            });

                            return matchesDiscipline && matchesType;
                        });

                        if (validFamilies.length > 0) {
                            const optgroup = document.createElement('optgroup');
                            optgroup.label = brand.label;
                            
                            validFamilies.forEach(family => {
                                const opt = document.createElement('option');
                                opt.value = family.id;
                                opt.text = family.name;
                                optgroup.appendChild(opt);
                            });
                            
                            ecoSel.appendChild(optgroup);
                        }
                    });

                   const legacyOpt = document.createElement('option');
                    legacyOpt.value = 'legacy';
                    legacyOpt.text = '★ Vintage / Custom / Mixed Components';
                    legacyOpt.style.fontWeight = 'bold';
                    legacyOpt.style.color = '#2d3748'; // Slight color pop
                    ecoSel.appendChild(legacyOpt);
                }
                
                if (crankPresetSel) {
                    crankPresetSel.innerHTML = '<option value="" disabled selected>choose below</option>';
                    crankPresetSel.disabled = true;
                }
            }
            
            if (speedSel) { speedSel.innerHTML = '<option value="" disabled selected>choose below</option>'; speedSel.disabled = true; }
            if (presetSel) { presetSel.innerHTML = '<option value="" disabled selected>choose below</option>'; presetSel.disabled = true; }
            
            liveUpdate();
        };
    }
    /* --- STEP 6.1 ENDS HERE --- */

    // --- STEP 6.2: GROUPSET ROUTING & FILTERING ---
    if (ecoSel) {
        ecoSel.onchange = function() {
            const selectedFamilyId = this.value;
            
            if (selectedFamilyId === 'legacy') {
                if (crankPresetSel) {
                    crankPresetSel.innerHTML = '<option value="" disabled selected>choose below</option>';
                    const customOpt = document.createElement('option');
                    customOpt.value = 'custom';
                    customOpt.text = 'Custom Setup...';
                    crankPresetSel.appendChild(customOpt);
                    crankPresetSel.disabled = false;
                }
                if (speedSel) {
                    speedSel.innerHTML = '<option value="" disabled selected>choose below</option>';
                    [5,6,7,8,9,10,11,12].forEach(s => {
                        const opt = document.createElement('option');
                        opt.value = s;
                        opt.text = s + "-Speed";
                        speedSel.appendChild(opt);
                    });
                    speedSel.disabled = false;
                }
                liveUpdate();
                return;
            }

            let activeFamily = null;
            for (const brand of MASTER_ECOSYSTEMS) {
                if (brand.families) {
                    const found = brand.families.find(f => f.id === selectedFamilyId);
                    if (found) {
                        activeFamily = found;
                        break;
                    }
                }
            }

            if (!activeFamily) return;

            if (crankPresetSel && activeFamily.cranksets) {
                crankPresetSel.innerHTML = '<option value="" disabled selected>choose below</option>';
                crankPresetSel.disabled = false;
                
                activeFamily.cranksets.forEach((crank, idx) => {
                    const opt = document.createElement('option');
                    opt.value = idx; 
                    opt.text = crank.label;
                    crankPresetSel.appendChild(opt);
                });

                const customOpt = document.createElement('option');
                customOpt.value = 'custom';
                customOpt.text = 'Custom Chainring...';
                crankPresetSel.appendChild(customOpt);
            }

            if (speedSel && activeFamily.cassettes) {
                speedSel.innerHTML = '<option value="" disabled selected>choose below</option>';
                speedSel.disabled = false;
                
                const availableSpeeds = [...new Set(activeFamily.cassettes.map(c => c.speeds))].sort((a,b) => a-b);
                
                availableSpeeds.forEach(speed => {
                    const opt = document.createElement('option');
                    opt.value = speed;
                    opt.text = speed + "-Speed";
                    speedSel.appendChild(opt);
                });

                if (availableSpeeds.length === 1) {
                    speedSel.value = availableSpeeds[0];
                    setTimeout(() => speedSel.dispatchEvent(new Event('change')), 10);
                }
            }
            
            if (presetSel) {
                presetSel.innerHTML = '<option value="" disabled selected>choose below</option>';
                presetSel.disabled = true;
            }
            
            const customCrankWrap = document.getElementById('bcalc-custom-crankset-wrap');
            if (customCrankWrap) customCrankWrap.style.display = 'none';
            
            liveUpdate();
        };
    }
    /* --- STEP 6.2 ENDS HERE --- */

    // --- STEP 6.3: CHAINSET GEARING SELECTION & CUSTOM INPUT GENERATOR ---
    if (crankPresetSel) {
        crankPresetSel.onchange = function() {
            const val = this.value;
            const customCrankWrap = document.getElementById('bcalc-custom-crankset-wrap');
            const flexContainer = document.getElementById('bcalc-custom-inputs-flex');
            const crankType = crankTypeSel ? crankTypeSel.value : '2x';
            
            if (val === 'custom') {
                if (customCrankWrap) customCrankWrap.style.display = 'block';
                if (flexContainer) {
                    flexContainer.innerHTML = '';
                    
                    const defaults = (crankType === '3x') ? [48, 38, 28] : [50, 34];
                    
                    defaults.forEach((defaultVal) => {
                        const input = document.createElement('input');
                        input.type = 'number';
                        input.className = 'bcalc-custom-ring-input bcalc-input';
                        input.value = defaultVal;
                        input.min = '20';
                        input.max = '70';
                        input.step = '1';
                        input.style.cssText = 'padding: 8px; font-size: 15px; width: 100%; box-sizing: border-box; text-align: center;';
                        
                        input.oninput = function() { liveUpdate(); };
                        flexContainer.appendChild(input);
                    });
                }
            } else {
                if (customCrankWrap) customCrankWrap.style.display = 'none';
            }
            liveUpdate();
        };
    }
    /* --- STEP 6.3 ENDS HERE --- */

    // --- STEP 6.4: CASSETTE SPEEDS & GEARING PRESETS ---
    if (speedSel) {
        speedSel.onchange = function() {
            const val = parseInt(this.value); // Selected speed (e.g., 10)
            
            if (cogCont) {
                cogCont.innerHTML = '';
                cogCont.style.display = 'none';
            }
            if (progressionText) {
                progressionText.style.display = 'none';
            }

            if (!val) {
                if (presetSel) {
                    presetSel.innerHTML = '<option value="" disabled selected>choose below</option>';
                    presetSel.disabled = true;
                }
                liveUpdate();
                return;
            }

            if (presetSel) {
                presetSel.disabled = false;
                presetSel.innerHTML = '<option value="" disabled selected>choose below</option>';

                const selectedEcoId = ecoSel ? ecoSel.value : '';

                if (selectedEcoId === 'legacy') {
                    // Pull accurate vintage cassettes based on the selected speed
                    const legacyPresets = getLegacyPresets(val);
                    legacyPresets.forEach((p, idx) => {
                        const opt = document.createElement('option');
                        opt.value = idx;
                        opt.text = p.label;
                        presetSel.appendChild(opt);
                    });
                } else {
                    // V3.3 Ecosystem Lookup: Find the active family and its approved cassettes
                    let activeFamily = null;
                    for (const brand of MASTER_ECOSYSTEMS) {
                        if (brand.families) {
                            const found = brand.families.find(f => f.id === selectedEcoId);
                            if (found) {
                                activeFamily = found;
                                break;
                            }
                        }
                    }

                    if (activeFamily && activeFamily.cassettes) {
                        activeFamily.cassettes.forEach((cas, idx) => {
                            if (cas.speeds === val) {
                                const opt = document.createElement('option');
                                opt.value = idx;
                                opt.text = cas.label;
                                presetSel.appendChild(opt);
                            }
                        });
                    }
                }

                const customOpt = document.createElement('option');
                customOpt.value = 'custom';
                customOpt.text = 'Custom Setup...';
                presetSel.appendChild(customOpt);
            }

            liveUpdate();
        };
    }
    /* --- STEP 6.4 ENDS HERE --- */

    // --- STEP 6.5: CALCULATION & EXECUTION ENGINE ---
    if(runBtn) {
        runBtn.onclick = function() {
            let missing = [];
            if (!wheelSel || !wheelSel.value) missing.push("Wheel & Tyre Size");
            if (!crankTypeSel || !crankTypeSel.value) missing.push("Chainset Type");
            
            if (crankTypeSel && crankTypeSel.value === 'custom' && (!customCrankInput || !customCrankInput.value)) {
                missing.push("Custom Chainring Sizes");
            } else if (crankTypeSel && crankTypeSel.value !== 'custom' && (!crankPresetSel || !crankPresetSel.value)) {
                missing.push("Chainset Gearing Preset");
            }

            if (!speedSel || !speedSel.value) missing.push("Cassette Speeds");
            if (!presetSel || !presetSel.value) missing.push("Cassette Gearing Preset");

            if (missing.length > 0) {
                alert("Please select:\n\n- " + missing.join("\n- ")); 
                return;
            }

            hasCalculated = true; 
            runBtn.classList.remove('bcalc-btn-stale'); 
            runBtn.innerText = "Calculate Gear Chart";
            
            const compareBtn = document.getElementById('bcalc-add-compare');
            if (compareBtn) {
                compareBtn.innerText = "Add to Comparison Bay";
                compareBtn.style.opacity = "1";
                compareBtn.style.pointerEvents = "auto";
                compareBtn.classList.add('bcalc-btn-stale');
            }
            
            const mode = Array.from(radioModes).find(r => r.checked).value;
            const wheel = parseFloat(wheelSel.value);
            
            let rings = [];
            let ringDescription = "";
            
            if (crankPresetSel.value === 'custom') {
                const ringInputs = document.querySelectorAll('.bcalc-custom-ring-input');
                rings = Array.from(ringInputs).map(input => parseFloat(input.value)).filter(n => !isNaN(n)).sort((a,b) => a-b);
                ringDescription = rings.slice().reverse().join('/') + 'T (Custom)';
            } else {
                const presetIndex = parseInt(crankPresetSel.value);
                const selectedEcoId = ecoSel ? ecoSel.value : '';
                
                let activeFamily = null;
                for (const brand of MASTER_ECOSYSTEMS) {
                    if (brand.families) {
                        const found = brand.families.find(f => f.id === selectedEcoId);
                        if (found) {
                            activeFamily = found;
                            break;
                        }
                    }
                }
                
                if (activeFamily && activeFamily.cranksets && activeFamily.cranksets[presetIndex]) {
                    const preset = activeFamily.cranksets[presetIndex];
                    rings = [...preset.rings].sort((a,b) => a-b);
                    ringDescription = preset.label;
                } else {
                    // Fallback for legacy
                    rings = [50, 34];
                    ringDescription = "Standard Double";
                }
            }
            
            let cogs = [];
            let cassetteDescription = "";

            if (presetSel.value === 'custom') {
                cogs = Array.from(document.querySelectorAll('.bcalc-cog-item')).map(n => parseFloat(n.value)).sort((a,b)=>b-a);
                cassetteDescription = speedSel.options[speedSel.selectedIndex].text + " Custom";
            } else {
                const presetIndex = parseInt(presetSel.value);
                const selectedEcoId = ecoSel ? ecoSel.value : '';
                
                if (selectedEcoId === 'legacy') {
                    const currentSpeeds = parseInt(speedSel.value);
                    const legacyPresets = getLegacyPresets(currentSpeeds);
                    const selectedPreset = legacyPresets[presetIndex] || legacyPresets[0];
                    cogs = [...selectedPreset.cogs].sort((a,b)=>b-a);
                    cassetteDescription = selectedPreset.label;
                } else {
                    let activeFamily = null;
                    for (const brand of MASTER_ECOSYSTEMS) {
                        if (brand.families) {
                            const found = brand.families.find(f => f.id === selectedEcoId);
                            if (found) {
                                activeFamily = found;
                                break;
                            }
                        }
                    }
                    
                    if (activeFamily && activeFamily.cassettes && activeFamily.cassettes[presetIndex]) {
                        const selectedPreset = activeFamily.cassettes[presetIndex];
                        cogs = [...selectedPreset.cogs].sort((a,b)=>b-a);
                        cassetteDescription = selectedPreset.label;
                    } else {
                        cogs = [11, 13, 15, 17, 19, 21, 24, 28, 32, 38];
                        cassetteDescription = "Standard Cassette";
                    }
                }
            }

            document.getElementById('snap-wheel').innerText = wheelSel.options[wheelSel.selectedIndex].text;
            document.getElementById('snap-rings').innerText = ringDescription;
            document.getElementById('snap-cogs').innerText = cassetteDescription + ' (' + cogs[cogs.length-1] + '-' + cogs[0] + 'T)';
            
            const ringDiff = (rings.length > 1) ? (rings[rings.length-1]-rings[0]) : 0;
            document.getElementById('res-cap').innerText = ringDiff + (cogs[0]-cogs[cogs.length-1]) + 'T';
            document.getElementById('res-range').innerText = Math.round(((rings[rings.length-1]/cogs[cogs.length-1])/(rings[0]/cogs[0]))*100) + '%';

            let h = '<table class="bcalc-table"><thead><tr><th style="width:75px;">Cog</th>'+rings.map(r=>`<th>${r}T</th>`).join('')+'</tr></thead><tbody>';
            
            cogs.forEach((c, cIndex) => {
                h += `<tr><td style="background:#edf2f7;">${c}T</td>`;
                rings.forEach((r, rIndex) => {
                    const gi = (r/c)*wheel;
                    let v = gi.toFixed(1);
                    if(mode==='speed') { v = ((gi * Math.PI * parseFloat(cadVal.value) * 60) / 63360).toFixed(1); }
                    
                    let isCrossed = false;
                    if (rings.length > 1) {
                        const isSmallRing = (rIndex === 0);
                        const isBigRing = (rIndex === rings.length - 1);
                        const isSmallestCogs = (cIndex >= cogs.length - 2); 
                        const isLargestCogs = (cIndex <= 1);               
                        
                        if (isSmallRing && isSmallestCogs) isCrossed = true;
                        if (isBigRing && isLargestCogs) isCrossed = true;
                    }

                    const col = isCrossed ? '#cbd5e0' : (gi < 30)?'#b2dafa':(gi < 55)?'#c6f0d7':(gi < 85)?'#fde6b6':'#fecaca';
                    const textWeight = isCrossed ? 'normal' : 'bold';
                    const textStyle = isCrossed ? 'italic' : 'normal';
                    const textColor = isCrossed ? 'rgba(0,0,0,0.4)' : '#000000';
                    
                    h += `<td style="background-color:${col} !important; color:${textColor}; font-weight:${textWeight}; font-style:${textStyle};">${v}${mode==='inches'?'"':''}</td>`;
                });
                h += '</tr>';
            });
            document.getElementById('bcalc-result-area').innerHTML = h + '</tbody></table>';
            document.querySelectorAll('.bcalc-snapshot, .bcalc-table-wrap, .bcalc-legend, #bcalc-actions, #bcalc-lab-launcher').forEach(e => e.style.display = 'block');
            document.getElementById('bcalc-actions').style.display = 'flex';

            let badge = document.getElementById('bcalc-diagnostic-badge');
            
            if (!badge) {
                badge = document.createElement('div');
                badge.id = 'bcalc-diagnostic-badge';
                badge.style.padding = '12px';
                badge.style.marginBottom = '20px';
                badge.style.borderRadius = '6px';
                badge.style.fontWeight = 'bold';
                badge.style.border = '1px solid #cbd5e0';
                
                const snap = document.getElementById('bcalc-snapshot');
                if (snap) snap.parentNode.insertBefore(badge, snap);
            }

            if (compatToggle && compatToggle.checked) {
                const currentSpeeds = parseInt(speedSel.value);
                const diag = runCompatibilityCheck(rings, cogs, currentSpeeds);
                badge.textContent = diag.message;
                
                if (diag.status === 'warning') {
                    badge.style.backgroundColor = '#fed7d7';
                    badge.style.color = '#742a2a';
                } else if (diag.status === 'custom') {
                    badge.style.backgroundColor = '#feebc8';
                    badge.style.color = '#7b341e';
                } else {
                    badge.style.backgroundColor = '#c6f6d5';
                    badge.style.color = '#22543d';
                }
                
                badge.style.display = 'block';
            } else if (badge) {
                badge.style.display = 'none';
            }

            if (!isToggleRefresh) {
                if (compatToggle && compatToggle.checked && badge && badge.style.display === 'block') {
                    badge.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    const snapshotEl = document.querySelector('.bcalc-snapshot');
                    if (snapshotEl) {
                        snapshotEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            }
        }; 
    }
    /* --- STEP 6.5 ENDS HERE --- */

    // --- TRIGGER INITIAL UPDATES ---
    if (speedSel && speedSel.value) speedSel.dispatchEvent(new Event('change'));
    if (crankTypeSel && crankTypeSel.value) crankTypeSel.dispatchEvent(new Event('change'));

    // --- CALL INIT TABS LAST SO ALL LISTENERS EXIST ---
    initTabs();
} // <--- THIS BRACE CLOSES THE ENTIRE initCalculator() FUNCTION

// =====================================================================
// --- FIRE THE ENGINE ON PAGE LOAD ---
// =====================================================================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCalculator);
} else {
    initCalculator();
}

/*============================================================== */
/* --- 7. MODULE: PRINT ENGINE --- */
/*============================================================== */

(function() {
    const printBtn = document.getElementById('bcalc-print');
    if(printBtn) {
        printBtn.onclick = function() {
            const oldTitle = document.title;
            document.title = "Bike-Wales-Gear-Chart";
            const allChildren = Array.from(document.body.children);
            allChildren.forEach(child => { 
                child.setAttribute('data-old-display', child.style.display); 
                child.style.display = 'none'; 
            });

            const printWrap = document.createElement('div');
            printWrap.id = 'temp-print-wrap';
            printWrap.style.cssText = "max-width:800px; margin:0 auto; padding:30px; background:white; font-family:sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact;";

            const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

            printWrap.innerHTML = `
                <div style="text-align:center; margin-bottom:20px;">
                    <img id="print-logo" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjCu6zOjq3G4wcuX8aomv7gPZIOKafIPj3OqQQE5MnIeCOx7O-rXc87qLL5SWxfWycB67twJgnFjDdHbGIHhUcpsDNHXbrp3IU5SWWoxZb-6DeQMFbhm8o0YsR2HGZgcP_2GJV5qklYMcH-pwsEz2HWQjMZur2TL5VRcxrobCRq2xO84FKhwQl6baFY8lc/s1600/bikewales_NEW-master-logo_02%28text-only%29.png" style="width:340px;">
                    <div style="font-size:14px; color:#485175; margin-top:10px; font-weight:bold;">${today}</div>
                    <div style="margin: 15px auto 0; width: 340px; font-size:15px; font-weight:bold; color:#4a5568; text-align: center;">
                        Project / Bike: ___________________________
                    </div>
                </div>
                <div id="print-grid-container" style="display: flex; justify-content: center; flex-direction: column; align-items: center;"></div>
            `;

            const gridContainer = printWrap.querySelector('#print-grid-container');

            const wheel = document.getElementById('snap-wheel').innerText;
            const rings = document.getElementById('snap-rings').innerText;
            const cogs = document.getElementById('snap-cogs').innerText;
            const capacity = document.getElementById('res-cap').innerText;
            const range = document.getElementById('res-range').innerText;
            const tableHtml = document.getElementById('bcalc-result-area').innerHTML;

            const cardBlock = document.createElement('div');
            cardBlock.style.cssText = `page-break-inside: avoid; border: 1px solid #cbd5e0; border-radius: 8px; padding: 15px; box-sizing: border-box; width: 100%; max-width: 380px;`;
            
            cardBlock.innerHTML = `
                <style>
                    .print-compact-table table { width: 100% !important; font-size: 11px !important; }
                    .print-compact-table th, .print-compact-table td { padding: 5px 4px !important; font-size: 10px !important; }
                </style>
                <h3 style="margin-top:0; color:#2b6cb0; border-bottom:1px solid #edf2f7; padding-bottom:8px; font-size: 14px;">Gearing Setup</h3>
                <div style="margin-bottom: 12px; font-size: 11px; color: #2d3748;">
                    <p><strong>Wheel:</strong> ${wheel}</p>
                    <p><strong>Crankset:</strong> ${rings} | <strong>Cassette:</strong> ${cogs}</p>
                    <p><strong>Capacity:</strong> ${capacity} | <strong>Range:</strong> ${range}</p>
                </div>
                <div class="print-compact-table">${tableHtml}</div>
            `;
            
            gridContainer.appendChild(cardBlock);

            const legendClone = document.querySelector('.bcalc-legend').cloneNode(true);
            legendClone.style.display = 'block'; 
            legendClone.style.marginTop = '20px';
            legendClone.style.maxWidth = '360px'; 
            legendClone.style.lineHeight = '2.0em';
            
            gridContainer.appendChild(legendClone);

            const footer = document.createElement('div');
            footer.style.cssText = "text-align:center; margin-top:20px; font-size:11px; color:#777;";
            footer.innerText = "© Copyright 2012 - 2026 Muse Kidd & Bike Wales. All Rights Reserved.";
            printWrap.appendChild(footer);

            document.body.appendChild(printWrap);
            
            const img = document.getElementById('print-logo');
            const finalPrint = () => { 
                window.print(); 
                document.body.removeChild(printWrap); 
                allChildren.forEach(child => child.style.display = child.getAttribute('data-old-display') || ''); 
                document.title = oldTitle; 
                
                const snapshotEl = document.querySelector('.bcalc-snapshot');
                if (snapshotEl) {
                    snapshotEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            };
            
            if(img.complete) finalPrint(); else img.onload = finalPrint;
        };
    }

    const resetAllBtn = document.getElementById('bcalc-reset-all');
    if(resetAllBtn) resetAllBtn.onclick = () => window.location.reload();
    
    const resetTableBtn = document.getElementById('bcalc-reset-table');
    if(resetTableBtn) resetTableBtn.onclick = () => window.location.reload();
})();

/*============================================================== */
/* --- 8. MODULE: GHOST TIP ENGINE --- */
/*============================================================== */

(function() {
    const ghost = document.createElement('div'); 
    ghost.className = 'bcalc-ghost-tip'; 
    if (document.body) { document.body.appendChild(ghost); } 
    else { window.addEventListener('DOMContentLoaded', () => document.body.appendChild(ghost)); }

    document.addEventListener('mousemove', (e) => {
        const t = e.target.closest('.help-term');
        if (t) {
            ghost.innerHTML = t.getAttribute('data-ghost-tip'); 
            ghost.style.display = 'block';
            let x = e.clientX + 20; let y = e.clientY + 20;
            if (x + ghost.offsetWidth > window.innerWidth) x = e.clientX - ghost.offsetWidth - 20;
            if (y + ghost.offsetHeight > window.innerHeight) y = e.clientY - ghost.offsetHeight - 20;
            ghost.style.left = x + 'px'; ghost.style.top = y + 'px';
        } else { ghost.style.display = 'none'; }
    });
})();

/*============================================================== */
/* --- 9. MODULE: COMPARISON BAY --- */
/*============================================================== */

(function() {
    let compareGarage = [];
    const MAX_GARAGE_SIZE = 4;
    
    const addCompareBtn = document.getElementById('bcalc-add-compare');
    const comparePanel = document.getElementById('bcalc-compare-panel');
    
    if (addCompareBtn) {
        addCompareBtn.onclick = function() {
            const resultArea = document.getElementById('bcalc-result-area');
            
            if (!resultArea.innerHTML || resultArea.innerHTML.trim() === '') {
                alert("Please calculate a gear chart first before comparing.");
                return;
            }
            
            if (compareGarage.length >= MAX_GARAGE_SIZE) {
                alert("The Comparison Bay is full! You can hold a maximum of 4 setups. Please remove one to add a new comparison.");
                return;
            }

            const currentWheel = document.getElementById('snap-wheel').innerText;
            const currentRings = document.getElementById('snap-rings').innerText;
            const currentCogs = document.getElementById('snap-cogs').innerText;

            const isDuplicate = compareGarage.some(setup => 
                setup.wheel === currentWheel && 
                setup.rings === currentRings && 
                setup.cogs === currentCogs
            );

            if (isDuplicate) {
                alert("This exact gearing setup is already in your Comparison Bay!");
                return;
            }
            
            const snapshot = {
                id: Date.now(),
                wheel: currentWheel,
                rings: currentRings,
                cogs: currentCogs,
                capacity: document.getElementById('res-cap').innerText,
                range: document.getElementById('res-range').innerText,
                tableHtml: resultArea.innerHTML,
                printSelected: true
            };
            
            compareGarage.push(snapshot);
            renderCompareGarage();
        };
    }
    
    if (comparePanel) {
        comparePanel.addEventListener('click', function(e) {
            
            if (e.target.classList.contains('bcalc-remove-compare')) {
                const idToRemove = parseInt(e.target.getAttribute('data-id'));
                compareGarage = compareGarage.filter(item => item.id !== idToRemove);
                renderCompareGarage();
            }
            
            if (e.target.id === 'bcalc-garage-add-another') {
                document.querySelectorAll('.bcalc-snapshot, .bcalc-table-wrap, .bcalc-legend, #bcalc-actions, #bcalc-lab-launcher').forEach(el => el.style.display = 'none');
                document.getElementById('bcalc-result-area').innerHTML = '';
                
                const runBtn = document.getElementById('bcalc-run');
                if (runBtn) {
                    runBtn.innerText = "Recalculate Gear Chart";
                    runBtn.classList.add('bcalc-btn-stale');
                }
                
                const mainContainer = document.getElementById('bcalc-main-container');
                if (mainContainer) {
                    mainContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }

            if (e.target.id === 'bcalc-bay-remove-all') {
                window.location.reload();
            }
            
            if (e.target.id === 'bcalc-garage-print-btn') {
                const selectedItems = compareGarage.filter(item => item.printSelected);
                
                if (selectedItems.length === 0) {
                    alert("Please select at least one setup to print using the checkboxes.");
                    return;
                }
                
                executeGaragePrint(selectedItems);
            }
        });

        comparePanel.addEventListener('change', function(e) {
            if (e.target.classList.contains('bcalc-print-cb')) {
                const idToUpdate = parseInt(e.target.getAttribute('data-id'));
                const configIndex = compareGarage.findIndex(item => item.id === idToUpdate);
                if (configIndex > -1) {
                    compareGarage[configIndex].printSelected = e.target.checked;
                }
            }
        });
    }
    
    function executeGaragePrint(itemsToPrint) {
        const oldTitle = document.title;
        document.title = "Bike-Wales-Comparison-Report";
        
        const allChildren = Array.from(document.body.children);
        allChildren.forEach(child => { 
            child.setAttribute('data-old-display', child.style.display); 
            child.style.display = 'none'; 
        });

        const printWrap = document.createElement('div');
        printWrap.id = 'temp-print-wrap';
        printWrap.style.cssText = "max-width:800px; margin:0 auto; padding:30px; background:white; font-family:sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact;";

        const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

        const containerLayout = itemsToPrint.length === 1 
            ? "display: flex; justify-content: center;" 
            : "display: grid; grid-template-columns: 1fr 1fr; gap: 20px;";

        printWrap.innerHTML = `
            <div style="text-align:center; margin-bottom:20px;">
                <img id="print-garage-logo" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjCu6zOjq3G4wcuX8aomv7gPZIOKafIPj3OqQQE5MnIeCOx7O-rXc87qLL5SWxfWycB67twJgnFjDdHbGIHhUcpsDNHXbrp3IU5SWWoxZb-6DeQMFbhm8o0YsR2HGZgcP_2GJV5qklYMcH-pwsEz2HWQjMZur2TL5VRcxrobCRq2xO84FKhwQl6baFY8lc/s1600/bikewales_NEW-master-logo_02%28text-only%29.png" style="width:340px;">
                <div style="font-size:14px; color:#485175; margin-top:10px; font-weight:bold;">Comparison Report — ${today}</div>
                <div style="margin-top:15px; font-size:15px; font-weight:bold; color:#4a5568;">
                    Project / Bike: _____________________________________
                </div>
            </div>
            <div style="border-top: 2px solid #edf2f7; margin-top:20px; padding-bottom:20px;"></div>
            
            <div id="print-grid-container" style="${containerLayout}"></div>
        `;

        const gridContainer = printWrap.querySelector('#print-grid-container');

        itemsToPrint.forEach((item, idx) => {
            const cardBlock = document.createElement('div');
            
            const widthLimit = itemsToPrint.length === 1 ? "width: 100%; max-width: 380px;" : "width: 100%;";
            
            cardBlock.style.cssText = `page-break-inside: avoid; border: 1px solid #cbd5e0; border-radius: 8px; padding: 15px; box-sizing: border-box; ${widthLimit}`;
            
            cardBlock.innerHTML = `
                <style>
                    .print-compact-table table { width: 100% !important; font-size: 11px !important; }
                    .print-compact-table th, .print-compact-table td { padding: 5px 4px !important; font-size: 10px !important; }
                </style>
                <h3 style="margin-top:0; color:#2b6cb0; border-bottom:1px solid #edf2f7; padding-bottom:8px; font-size: 14px;">Gearing Setup #${idx + 1}</h3>
                <div style="margin-bottom: 12px; font-size: 11px; color: #2d3748;">
                    <div><strong>Wheel:</strong> ${item.wheel}</div>
                    <div><strong>Crankset:</strong> ${item.rings} | <strong>Cassette:</strong> ${item.cogs}</div>
                    <div style="margin-top:4px;"><strong>Capacity:</strong> ${item.capacity} | <strong>Range:</strong> ${item.range}</div>
                </div>
                <div class="print-compact-table">${item.tableHtml}</div>
            `;
            gridContainer.appendChild(cardBlock); 
        });

        const footer = document.createElement('div');
        footer.style.cssText = "text-align:center; margin-top:40px; font-size:11px; color:#718096; border-top:1px solid #edf2f7; padding-top:20px;";
        footer.innerText = "© Copyright 2012 - 2026 Muse Kidd & Bike Wales. All Rights Reserved.";
        printWrap.appendChild(footer);

        document.body.appendChild(printWrap);
        
        const img = document.getElementById('print-garage-logo');
        const finalPrint = () => { 
            window.print(); 
            document.body.removeChild(printWrap); 
            allChildren.forEach(child => child.style.display = child.getAttribute('data-old-display') || ''); 
            document.title = oldTitle; 
            
            const comparePanel = document.getElementById('bcalc-compare-panel');
            if (comparePanel) {
                comparePanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        };
        
        if(img.complete) finalPrint(); else img.onload = finalPrint;
    }

    function renderCompareGarage() {
        if (!comparePanel) return;
        
        if (compareGarage.length === 0) {
            comparePanel.style.display = 'none';
            return;
        }
        
        comparePanel.style.display = 'grid';
        comparePanel.innerHTML = '';
        
        const instructions = document.createElement('div');
        instructions.className = 'bcalc-garage-span bcalc-garage-instructions';
        instructions.innerHTML = `<strong>Comparison Bay:</strong> You can hold up to ${MAX_GARAGE_SIZE} drivetrains here side-by-side. Use the checkboxes to select specific charts, then use the master action bar at the bottom to add another setup or print your selection.`;
        comparePanel.appendChild(instructions);
        
        compareGarage.forEach((config, index) => {
            const card = document.createElement('div');
            card.className = 'bcalc-compare-card'; 
            
            const isChecked = config.printSelected ? 'checked' : '';
            
            card.innerHTML = `
                <div class="bcalc-compare-card-header">
                    <h4 class="bcalc-compare-card-title">Gearing Setup #${index + 1}</h4>
                    <button class="bcalc-remove-compare" data-id="${config.id}">&times; Remove</button>
                </div>
                <div class="bcalc-compare-stats">
                    <div><strong>Wheel:</strong> ${config.wheel}</div>
                    <div><strong>Crankset:</strong> ${config.rings}</div>
                    <div><strong>Cassette:</strong> ${config.cogs}</div>
                    <div><strong>Capacity:</strong> ${config.capacity} | <strong>Range:</strong> ${config.range}</div>
                </div>
                <div class="bcalc-compare-table-wrap">
                    ${config.tableHtml}
                </div>
                <div class="bcalc-compare-card-footer">
                    <label class="bcalc-print-label">
                        <input type="checkbox" class="bcalc-print-cb" data-id="${config.id}" ${isChecked}>
                        Include in Print
                    </label>
                </div>
            `;
            
            comparePanel.appendChild(card);
        });
        
        const actionRow = document.createElement('div');
        actionRow.className = 'bcalc-garage-span';
        actionRow.style.cssText = "display: flex; justify-content: center; gap: 12px; margin-top: 15px; flex-wrap: wrap;";
        
        actionRow.innerHTML = `
            <button id="bcalc-bay-remove-all" class="bcalc-btn-sec" style="flex: 1; max-width: 270px;">Remove All</button>
            <button id="bcalc-garage-add-another" class="bcalc-btn-sec" style="flex: 1; max-width: 270px;">+ Add Another Setup</button>
            <button id="bcalc-garage-print-btn" class="bcalc-btn-pri" style="flex: 1; max-width: 270px;">Print Selected Comparisons</button>
        `;
        comparePanel.appendChild(actionRow);
        
        if (compareGarage.length > 0) {
            comparePanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    }
})();
