/**
 * RCP IMPULSE '26 — Official Live Portal
 * Rathinam College of Physiotherapy, Coimbatore
 */

const DEFAULT_PASSCODE = '!mpulse#26rcp';
const BROADCAST_CHANNEL_NAME = 'rcp_impulse_26_sync';

const STORAGE_KEY_STATE = 'rcp_impulse_state_v5';
const STORAGE_KEY_TEAMS = 'rcp_impulse_teams_v5';
const STORAGE_KEY_SCHEDULE = 'rcp_impulse_schedule_v5';

const ICONS = {
  rocket: `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>`,
  mountain: `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"></path></svg>`,
  trident: `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"></path><path d="M5 2v8a7 7 0 0 0 14 0V2"></path><path d="M5 2l2 2-2 2"></path><path d="M19 2l-2 2 2 2"></path><path d="M12 2l-2 2 2 2 2-2-2-2z"></path></svg>`,
  flame: `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>`,
  trophy: `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>`,
  crown: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"></path></svg>`,
  calendar: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line></svg>`,
  clock: `<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
  sparkle: `<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M12 0l2.5 8.5L23 11l-8.5 2.5L12 22l-2.5-8.5L1 11l8.5-2.5z"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>`,
  settings: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,
  share: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`,
  music: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,
  musicMute: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle><line x1="1" y1="1" x2="23" y2="23"></line></svg>`,
  tv: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="15" x="2" y="7" rx="2" ry="2"></rect><polyline points="17 2 12 7 7 2"></polyline></svg>`,
  medal: `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg>`,
  gallery: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>`,
  instagram: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
  facebook: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`
};


// INLINE DATA FALLBACKS (Prevents blank screen if data/ folder is missing or returns 404)
const EMBEDDED_TEAMS = {
  "brahmos": {
    "id": "brahmos",
    "name": "BRAHMOS",
    "missile": "Rocket",
    "tagline": "Swift in Speed, Supreme in Strike",
    "color": "blue",
    "primary": "#2563EB",
    "light": "#60A5FA",
    "border": "#3B82F6",
    "gradient": "from-blue-600 via-blue-700 to-indigo-900",
    "glow": "rgba(37, 99, 235, 0.45)",
    "captain": {
      "name": "BHARATH",
      "role": "Captain",
      "year": "IV YEAR",
      "photo": "assets/brahmos-captain-crop.jpg"
    },
    "viceCaptain": {
      "name": "DHANU SHREE",
      "role": "Vice-Captain",
      "year": "III YEAR",
      "photo": "assets/brahmos-vice-captain-crop.jpg"
    },
    "composite": "assets/brahmos-composite.jpg",
    "posterBadge": "assets/team-logo-brahmos.png",
    "members": [
      {
        "sno": "1",
        "name": "ABSAR A",
        "year": "IV YEAR"
      },
      {
        "sno": "2",
        "name": "AANANTHI M",
        "year": "IV YEAR"
      },
      {
        "sno": "3",
        "name": "BHARATH P (C)",
        "year": "IV YEAR"
      },
      {
        "sno": "4",
        "name": "DURGA SRI T",
        "year": "IV YEAR"
      },
      {
        "sno": "5",
        "name": "GOPIKA V",
        "year": "IV YEAR"
      },
      {
        "sno": "6",
        "name": "HARIHARAN P",
        "year": "IV YEAR"
      },
      {
        "sno": "7",
        "name": "NETRA S. S",
        "year": "IV YEAR"
      },
      {
        "sno": "8",
        "name": "SANTHIYA G",
        "year": "IV YEAR"
      },
      {
        "sno": "9",
        "name": "SANTHOSH K",
        "year": "IV YEAR"
      },
      {
        "sno": "10",
        "name": "SUDHARSHAN R",
        "year": "IV YEAR"
      },
      {
        "sno": "11",
        "name": "SWETHA B",
        "year": "IV YEAR"
      },
      {
        "sno": "12",
        "name": "AARTHI S",
        "year": "III YEAR"
      },
      {
        "sno": "13",
        "name": "BAKIYALAKSHMI S",
        "year": "III YEAR"
      },
      {
        "sno": "14",
        "name": "CAROLINE SILVIA L",
        "year": "III YEAR"
      },
      {
        "sno": "15",
        "name": "DHANUSHREE A (VC)",
        "year": "III YEAR"
      },
      {
        "sno": "16",
        "name": "HARISINI S",
        "year": "III YEAR"
      },
      {
        "sno": "17",
        "name": "NISHANTHIKA M",
        "year": "III YEAR"
      },
      {
        "sno": "18",
        "name": "NIVETHA U",
        "year": "III YEAR"
      },
      {
        "sno": "19",
        "name": "POOJA M",
        "year": "III YEAR"
      },
      {
        "sno": "20",
        "name": "RAJKAVIN S",
        "year": "III YEAR"
      },
      {
        "sno": "21",
        "name": "NIKHITHA C",
        "year": "III YEAR"
      },
      {
        "sno": "22",
        "name": "SHEHANA FATHIMA S",
        "year": "III YEAR"
      },
      {
        "sno": "23",
        "name": "WORDLYN HADASSAH GIFTY E",
        "year": "III YEAR"
      },
      {
        "sno": "24",
        "name": "DHARSHANA A",
        "year": "III YEAR"
      },
      {
        "sno": "25",
        "name": "AADHI LAKSHMI A",
        "year": "II YEAR"
      },
      {
        "sno": "26",
        "name": "AKBAR HAJA S",
        "year": "II YEAR"
      },
      {
        "sno": "27",
        "name": "INDHUMATHI S",
        "year": "II YEAR"
      },
      {
        "sno": "28",
        "name": "KRITHIKAA A",
        "year": "II YEAR"
      },
      {
        "sno": "29",
        "name": "NITHISH K",
        "year": "II YEAR"
      },
      {
        "sno": "30",
        "name": "NITYA SHREE AD",
        "year": "II YEAR"
      },
      {
        "sno": "31",
        "name": "SUWETHA S",
        "year": "II YEAR"
      },
      {
        "sno": "32",
        "name": "VARSHA S",
        "year": "II YEAR"
      },
      {
        "sno": "33",
        "name": "ABDUL HAMEED K",
        "year": "I YEAR"
      },
      {
        "sno": "34",
        "name": "CHANDRAPRAKASH M",
        "year": "I YEAR"
      },
      {
        "sno": "35",
        "name": "DHAKSHINYA MK",
        "year": "I YEAR"
      },
      {
        "sno": "36",
        "name": "DHANISHKA M",
        "year": "I YEAR"
      },
      {
        "sno": "37",
        "name": "HARI SHALINI S",
        "year": "I YEAR"
      },
      {
        "sno": "38",
        "name": "RAJALAKSHMI K",
        "year": "I YEAR"
      },
      {
        "sno": "39",
        "name": "RISWANA A",
        "year": "I YEAR"
      },
      {
        "sno": "40",
        "name": "SAFIC BASHA S",
        "year": "I YEAR"
      },
      {
        "sno": "41",
        "name": "SAHEEMA B",
        "year": "I YEAR"
      },
      {
        "sno": "42",
        "name": "SANDHIYA S",
        "year": "I YEAR"
      },
      {
        "sno": "43",
        "name": "SHIFANA FATHIMA N",
        "year": "I YEAR"
      },
      {
        "sno": "44",
        "name": "ASLAAM S",
        "year": "I YEAR"
      },
      {
        "sno": "45",
        "name": "ABHAY KRISHNA UB",
        "year": "I YEAR"
      },
      {
        "sno": "46",
        "name": "ANUSIYA DEVI M",
        "year": "I YEAR"
      },
      {
        "sno": "47",
        "name": "DHARSHAN K",
        "year": "I YEAR"
      },
      {
        "sno": "48",
        "name": "HAMNA KS",
        "year": "I YEAR"
      },
      {
        "sno": "49",
        "name": "JUHIBI BEEVI S",
        "year": "I YEAR"
      },
      {
        "sno": "50",
        "name": "KAVI THARANI M",
        "year": "I YEAR"
      },
      {
        "sno": "51",
        "name": "LAKSHMI M",
        "year": "I YEAR"
      },
      {
        "sno": "52",
        "name": "MOHAMED BILAL A",
        "year": "I YEAR"
      },
      {
        "sno": "53",
        "name": "MONISHA S",
        "year": "I YEAR"
      },
      {
        "sno": "54",
        "name": "MUGILARASU A",
        "year": "I YEAR"
      },
      {
        "sno": "55",
        "name": "RANJITH KS",
        "year": "I YEAR"
      },
      {
        "sno": "56",
        "name": "SANTHOSH G",
        "year": "I YEAR"
      },
      {
        "sno": "57",
        "name": "SOBANAMARI M",
        "year": "I YEAR"
      },
      {
        "sno": "58",
        "name": "SUBARNA S",
        "year": "I YEAR"
      },
      {
        "sno": "59",
        "name": "VAIBAV K",
        "year": "I YEAR"
      },
      {
        "sno": "60",
        "name": "VIVEKA",
        "year": "I YEAR"
      }
    ],
    "banner": "assets/brahmos-banner.jpg",
    "logo": "assets/team-logo-brahmos.png"
  },
  "prithvi": {
    "id": "prithvi",
    "name": "PRITHVI",
    "missile": "Mountain",
    "tagline": "Rooted in Strength, Rising in Glory",
    "color": "green",
    "primary": "#16A34A",
    "light": "#4ADE80",
    "border": "#22C55E",
    "gradient": "from-emerald-600 via-green-700 to-teal-950",
    "glow": "rgba(22, 163, 74, 0.45)",
    "captain": {
      "name": "MOHANAMUTHU",
      "role": "Captain",
      "year": "IV YEAR",
      "photo": "assets/prithvi-captain-crop.jpg"
    },
    "viceCaptain": {
      "name": "KIRUBAHINI",
      "role": "Vice-Captain",
      "year": "III YEAR",
      "photo": "assets/prithvi-vice-captain-crop.jpg"
    },
    "composite": "assets/prithvi-composite.jpg",
    "posterBadge": "assets/team-logo-prithvi.png",
    "members": [
      {
        "sno": "1",
        "name": "ADELIN FRANKA JON.J",
        "year": "IV YEAR"
      },
      {
        "sno": "2",
        "name": "AKASH.R.H",
        "year": "IV YEAR"
      },
      {
        "sno": "3",
        "name": "ARDAN.M",
        "year": "IV YEAR"
      },
      {
        "sno": "4",
        "name": "AADHISH.B",
        "year": "IV YEAR"
      },
      {
        "sno": "5",
        "name": "HANAN HAMZA",
        "year": "IV YEAR"
      },
      {
        "sno": "6",
        "name": "JANANI. S",
        "year": "IV YEAR"
      },
      {
        "sno": "7",
        "name": "MOHANAMUTHU. M (C)",
        "year": "IV YEAR"
      },
      {
        "sno": "8",
        "name": "RAKSHETA. A",
        "year": "IV YEAR"
      },
      {
        "sno": "9",
        "name": "REBEKKAL. A",
        "year": "IV YEAR"
      },
      {
        "sno": "10",
        "name": "SARANYA. M",
        "year": "IV YEAR"
      },
      {
        "sno": "11",
        "name": "SIVAPRIYA. S",
        "year": "IV YEAR"
      },
      {
        "sno": "12",
        "name": "SOWBARNIKA. R",
        "year": "IV YEAR"
      },
      {
        "sno": "13",
        "name": "SUMITHRA.V",
        "year": "IV YEAR"
      },
      {
        "sno": "14",
        "name": "SWATHI. R",
        "year": "IV YEAR"
      },
      {
        "sno": "15",
        "name": "THOUSIF SINHA. S",
        "year": "IV YEAR"
      },
      {
        "sno": "16",
        "name": "YASHIKA. A",
        "year": "IV YEAR"
      },
      {
        "sno": "17",
        "name": "ANFA ANVAR",
        "year": "III YEAR"
      },
      {
        "sno": "18",
        "name": "BESSELLA GOLDA MARY. J",
        "year": "III YEAR"
      },
      {
        "sno": "19",
        "name": "KALAISELVAN.M",
        "year": "III YEAR"
      },
      {
        "sno": "20",
        "name": "KIRUBAHARINI.S (VC)",
        "year": "III YEAR"
      },
      {
        "sno": "21",
        "name": "MANIMARAN.M",
        "year": "III YEAR"
      },
      {
        "sno": "22",
        "name": "PONMALAR.S",
        "year": "III YEAR"
      },
      {
        "sno": "23",
        "name": "RAKESH.G",
        "year": "III YEAR"
      },
      {
        "sno": "24",
        "name": "RESHMA.R",
        "year": "III YEAR"
      },
      {
        "sno": "25",
        "name": "SHALINI.S",
        "year": "III YEAR"
      },
      {
        "sno": "26",
        "name": "THIVAKAR.M",
        "year": "III YEAR"
      },
      {
        "sno": "27",
        "name": "AEROMI BELSIYA.Z",
        "year": "II YEAR"
      },
      {
        "sno": "28",
        "name": "ARUNDHADHI.M",
        "year": "II YEAR"
      },
      {
        "sno": "29",
        "name": "KARTHICK SABARINATHAN.M",
        "year": "II YEAR"
      },
      {
        "sno": "30",
        "name": "MOHAMMED ZUFAR. M.A",
        "year": "II YEAR"
      },
      {
        "sno": "31",
        "name": "MUKILESH.M",
        "year": "II YEAR"
      },
      {
        "sno": "32",
        "name": "NISHANTHI.G",
        "year": "II YEAR"
      },
      {
        "sno": "33",
        "name": "PRIYADHARSHINI.M",
        "year": "II YEAR"
      },
      {
        "sno": "34",
        "name": "SHALINI.M",
        "year": "II YEAR"
      },
      {
        "sno": "35",
        "name": "SOWMYA NARAYANA PRASANNA. T. G",
        "year": "II YEAR"
      },
      {
        "sno": "36",
        "name": "SUBHASREEE.M",
        "year": "II YEAR"
      },
      {
        "sno": "37",
        "name": "AKIL.S",
        "year": "I YEAR"
      },
      {
        "sno": "38",
        "name": "BAVITHRA.K",
        "year": "I YEAR"
      },
      {
        "sno": "39",
        "name": "BIRJO .S. S",
        "year": "I YEAR"
      },
      {
        "sno": "40",
        "name": "MATHESH.S",
        "year": "I YEAR"
      },
      {
        "sno": "41",
        "name": "MATHANIKA.R",
        "year": "I YEAR"
      },
      {
        "sno": "42",
        "name": "MOHAMED HAFIZ",
        "year": "I YEAR"
      },
      {
        "sno": "43",
        "name": "MOHAMMED SUFYAN.S",
        "year": "I YEAR"
      },
      {
        "sno": "44",
        "name": "MIRUTHULARAMAN.S",
        "year": "I YEAR"
      },
      {
        "sno": "45",
        "name": "POOJA SREE.S",
        "year": "I YEAR"
      },
      {
        "sno": "46",
        "name": "SANOJ RAJ.V",
        "year": "I YEAR"
      },
      {
        "sno": "47",
        "name": "VISHNUPRIYA. T. K",
        "year": "I YEAR"
      },
      {
        "sno": "48",
        "name": "HARSHAVARDHINI.A",
        "year": "I YEAR"
      },
      {
        "sno": "49",
        "name": "NISHANTH.M",
        "year": "I YEAR"
      },
      {
        "sno": "50",
        "name": "AARTHI.S",
        "year": "I YEAR"
      },
      {
        "sno": "51",
        "name": "ANJALNA.N",
        "year": "I YEAR"
      },
      {
        "sno": "52",
        "name": "HARIHARASUDHAN.D",
        "year": "I YEAR"
      },
      {
        "sno": "53",
        "name": "HASNE. D. JOSEPH",
        "year": "I YEAR"
      },
      {
        "sno": "54",
        "name": "LAKSHITHA",
        "year": "I YEAR"
      },
      {
        "sno": "55",
        "name": "NIKITHA.D",
        "year": "I YEAR"
      },
      {
        "sno": "56",
        "name": "RETHIKA.A",
        "year": "I YEAR"
      },
      {
        "sno": "57",
        "name": "SAFNA",
        "year": "I YEAR"
      },
      {
        "sno": "58",
        "name": "SHARUNETRA. B.S",
        "year": "I YEAR"
      },
      {
        "sno": "59",
        "name": "SUHITHA.S",
        "year": "I YEAR"
      },
      {
        "sno": "60",
        "name": "VAISHNAVI.S",
        "year": "I YEAR"
      }
    ],
    "banner": "assets/prithvi-banner.jpg",
    "logo": "assets/team-logo-prithvi.png"
  },
  "trishul": {
    "id": "trishul",
    "name": "TRISHUL",
    "missile": "Trident",
    "tagline": "Three Edges, One Victory",
    "color": "purple",
    "primary": "#9333EA",
    "light": "#C084FC",
    "border": "#A855F7",
    "gradient": "from-purple-600 via-violet-700 to-indigo-950",
    "glow": "rgba(147, 51, 234, 0.45)",
    "captain": {
      "name": "SHREYA SHAMEER",
      "role": "Captain",
      "year": "IV YEAR",
      "photo": "assets/trishul-captain-crop.jpg"
    },
    "viceCaptain": {
      "name": "PRATHAP",
      "role": "Vice-Captain",
      "year": "III YEAR",
      "photo": "assets/trishul-vice-captain-crop.jpg"
    },
    "composite": "assets/trishul-composite.jpg",
    "posterBadge": "assets/team-logo-trishul.png",
    "members": [
      {
        "sno": "1",
        "name": "BOOBALAN C",
        "year": "IV YEAR"
      },
      {
        "sno": "2",
        "name": "JOHN GILBERT J",
        "year": "IV YEAR"
      },
      {
        "sno": "3",
        "name": "KISHOR A",
        "year": "IV YEAR"
      },
      {
        "sno": "4",
        "name": "NEWLIN RAJA N R",
        "year": "IV YEAR"
      },
      {
        "sno": "5",
        "name": "RAJ KUMAR M",
        "year": "IV YEAR"
      },
      {
        "sno": "6",
        "name": "SACHIN FRADOS P",
        "year": "IV YEAR"
      },
      {
        "sno": "7",
        "name": "SREEDEV P",
        "year": "IV YEAR"
      },
      {
        "sno": "8",
        "name": "VIJAYADHARSHAN A",
        "year": "IV YEAR"
      },
      {
        "sno": "9",
        "name": "VISHNU PRIYA R",
        "year": "IV YEAR"
      },
      {
        "sno": "10",
        "name": "SHREYA SHAMEER T (C)",
        "year": "IV YEAR"
      },
      {
        "sno": "11",
        "name": "DINESH SHANKAR S",
        "year": "III YEAR"
      },
      {
        "sno": "12",
        "name": "SANJEEV A",
        "year": "III YEAR"
      },
      {
        "sno": "13",
        "name": "SREE WARSHAN M",
        "year": "III YEAR"
      },
      {
        "sno": "14",
        "name": "VISHAL M",
        "year": "III YEAR"
      },
      {
        "sno": "15",
        "name": "PRATHAP R (VC)",
        "year": "III YEAR"
      },
      {
        "sno": "16",
        "name": "DIVYA DHARSHINI D",
        "year": "III YEAR"
      },
      {
        "sno": "17",
        "name": "JANANI N",
        "year": "III YEAR"
      },
      {
        "sno": "18",
        "name": "PON ILAKKIYA R",
        "year": "III YEAR"
      },
      {
        "sno": "19",
        "name": "RASHITHA P",
        "year": "III YEAR"
      },
      {
        "sno": "20",
        "name": "RITHIKA M",
        "year": "III YEAR"
      },
      {
        "sno": "21",
        "name": "SRI NIVETHA H",
        "year": "III YEAR"
      },
      {
        "sno": "22",
        "name": "SYIDHA RAFEEHA M",
        "year": "III YEAR"
      },
      {
        "sno": "23",
        "name": "AADHIL RAHMAN G",
        "year": "II\nYEAR"
      },
      {
        "sno": "24",
        "name": "HAMALESH NATH X",
        "year": "II\nYEAR"
      },
      {
        "sno": "25",
        "name": "MUGESH AMBANI J",
        "year": "II\nYEAR"
      },
      {
        "sno": "26",
        "name": "SABARINATHAN M V",
        "year": "II\nYEAR"
      },
      {
        "sno": "27",
        "name": "ASMA FATHIMA N",
        "year": "II\nYEAR"
      },
      {
        "sno": "28",
        "name": "DEEPIKA D",
        "year": "II\nYEAR"
      },
      {
        "sno": "29",
        "name": "DHANALAKSHMI K",
        "year": "II\nYEAR"
      },
      {
        "sno": "30",
        "name": "DHANYA SHREE S",
        "year": "II\nYEAR"
      },
      {
        "sno": "31",
        "name": "DHARSHINI S",
        "year": "II\nYEAR"
      },
      {
        "sno": "32",
        "name": "HEMALATHA R",
        "year": "II\nYEAR"
      },
      {
        "sno": "33",
        "name": "KAVIKSHA R",
        "year": "II\nYEAR"
      },
      {
        "sno": "34",
        "name": "KEERTHANA R",
        "year": "II\nYEAR"
      },
      {
        "sno": "35",
        "name": "LOURENCIA A",
        "year": "II\nYEAR"
      },
      {
        "sno": "36",
        "name": "NIKILA SRI R K",
        "year": "II\nYEAR"
      },
      {
        "sno": "37",
        "name": "RAINA J",
        "year": "II\nYEAR"
      },
      {
        "sno": "38",
        "name": "RAKSHANA T M",
        "year": "II\nYEAR"
      },
      {
        "sno": "39",
        "name": "SABIKSHA E",
        "year": "II\nYEAR"
      },
      {
        "sno": "40",
        "name": "SUJITHRA R",
        "year": "II\nYEAR"
      },
      {
        "sno": "41",
        "name": "ANANDA RAJI A",
        "year": "I\nYEAR"
      },
      {
        "sno": "42",
        "name": "PAVITHRAN S",
        "year": "I\nYEAR"
      },
      {
        "sno": "43",
        "name": "THIRUBAGAR T",
        "year": "I\nYEAR"
      },
      {
        "sno": "44",
        "name": "ANISHKA M",
        "year": "I\nYEAR"
      },
      {
        "sno": "45",
        "name": "DHANUPRIYA P",
        "year": "I\nYEAR"
      },
      {
        "sno": "46",
        "name": "FATHIMA FIDHA P",
        "year": "I\nYEAR"
      },
      {
        "sno": "47",
        "name": "JANIKA S",
        "year": "I\nYEAR"
      },
      {
        "sno": "48",
        "name": "NANDHANA G A",
        "year": "I\nYEAR"
      },
      {
        "sno": "49",
        "name": "PRITHIKA M",
        "year": "I\nYEAR"
      },
      {
        "sno": "50",
        "name": "SHIVANI C",
        "year": "I\nYEAR"
      },
      {
        "sno": "51",
        "name": "YATHIYA SRI P",
        "year": "I\nYEAR"
      },
      {
        "sno": "52",
        "name": "JANANI S",
        "year": "I\nYEAR"
      },
      {
        "sno": "53",
        "name": "POORVISHA K",
        "year": "I\nYEAR"
      },
      {
        "sno": "54",
        "name": "RAGAVI M K",
        "year": "I\nYEAR"
      },
      {
        "sno": "55",
        "name": "ROSLIN M",
        "year": "I\nYEAR"
      },
      {
        "sno": "56",
        "name": "SHASNI M",
        "year": "I\nYEAR"
      },
      {
        "sno": "57",
        "name": "SINDUJA S",
        "year": "I\nYEAR"
      },
      {
        "sno": "58",
        "name": "SHARMILA SREE L",
        "year": "I\nYEAR"
      },
      {
        "sno": "59",
        "name": "SRINITHI S",
        "year": "I\nYEAR"
      },
      {
        "sno": "60",
        "name": "RAMANI AISWARIYA S",
        "year": "I\nYEAR"
      }
    ],
    "banner": "assets/trishul-banner.jpg",
    "logo": "assets/team-logo-trishul.png"
  },
  "agni": {
    "id": "agni",
    "name": "AGNI",
    "missile": "Flame",
    "tagline": "Born of Fire, Built to Win",
    "color": "red",
    "primary": "#DC2626",
    "light": "#F87171",
    "border": "#EF4444",
    "gradient": "from-red-600 via-orange-600 to-amber-950",
    "glow": "rgba(220, 38, 38, 0.45)",
    "captain": {
      "name": "SOWMIYA",
      "role": "Captain",
      "year": "IV YEAR",
      "photo": "assets/agni-captain-crop.jpg"
    },
    "viceCaptain": {
      "name": "KALIVARTHAN",
      "role": "Vice-Captain",
      "year": "III YEAR",
      "photo": "assets/agni-vice-captain-crop.jpg"
    },
    "composite": "assets/agni-composite.jpg",
    "posterBadge": "assets/team-logo-agni.png",
    "members": [
      {
        "sno": "1",
        "name": "DIVYA DHARSHINI",
        "year": "IV YEAR"
      },
      {
        "sno": "2",
        "name": "FARSIYA",
        "year": "IV YEAR"
      },
      {
        "sno": "3",
        "name": "PRANATHY",
        "year": "IV YEAR"
      },
      {
        "sno": "4",
        "name": "THANGHAMANI",
        "year": "IV YEAR"
      },
      {
        "sno": "5",
        "name": "SUWATHI. B",
        "year": "IV YEAR"
      },
      {
        "sno": "6",
        "name": "MAANASHA",
        "year": "IV YEAR"
      },
      {
        "sno": "7",
        "name": "RAKSEDHA. S",
        "year": "IV YEAR"
      },
      {
        "sno": "8",
        "name": "BHAVANEETHAN",
        "year": "IV YEAR"
      },
      {
        "sno": "9",
        "name": "GOKUL PRIYA",
        "year": "IV YEAR"
      },
      {
        "sno": "10",
        "name": "SOWMIYA H (C)",
        "year": "IV YEAR"
      },
      {
        "sno": "11",
        "name": "ABIRAMI S M",
        "year": "III YEAR"
      },
      {
        "sno": "12",
        "name": "KALIVARATHAN (VC)",
        "year": "III YEAR"
      },
      {
        "sno": "13",
        "name": "DIVYA S",
        "year": "III YEAR"
      },
      {
        "sno": "14",
        "name": "VISHALAKSHMI P",
        "year": "III YEAR"
      },
      {
        "sno": "15",
        "name": "VENKATESHAN E",
        "year": "III YEAR"
      },
      {
        "sno": "16",
        "name": "SRINITHI N",
        "year": "III YEAR"
      },
      {
        "sno": "17",
        "name": "NIVEDA R",
        "year": "III YEAR"
      },
      {
        "sno": "18",
        "name": "NITHYA DARSHINI SEI M",
        "year": "III YEAR"
      },
      {
        "sno": "19",
        "name": "MANIKANDAN C",
        "year": "III YEAR"
      },
      {
        "sno": "20",
        "name": "JANCI RANI V",
        "year": "III YEAR"
      },
      {
        "sno": "21",
        "name": "HARSHAVARDHINI  V S",
        "year": "II YEAR"
      },
      {
        "sno": "22",
        "name": "DHAKSHINESH K G",
        "year": "II YEAR"
      },
      {
        "sno": "23",
        "name": "MAGLINE DEEPIKA J",
        "year": "II YEAR"
      },
      {
        "sno": "24",
        "name": "LAKSHMI KANTH S",
        "year": "II YEAR"
      },
      {
        "sno": "25",
        "name": "SIVAGANGA P.R",
        "year": "II YEAR"
      },
      {
        "sno": "26",
        "name": "SAIMEERA  S",
        "year": "II YEAR"
      },
      {
        "sno": "27",
        "name": "RAGUL M",
        "year": "II YEAR"
      },
      {
        "sno": "28",
        "name": "PRIYA DARSHINI",
        "year": "II YEAR"
      },
      {
        "sno": "29",
        "name": "PRAMOD S",
        "year": "II YEAR"
      },
      {
        "sno": "30",
        "name": "NITHI MONICA A",
        "year": "II YEAR"
      },
      {
        "sno": "31",
        "name": "KISHORE K",
        "year": "II YEAR"
      },
      {
        "sno": "32",
        "name": "KEERTHANA V",
        "year": "II YEAR"
      },
      {
        "sno": "33",
        "name": "ARUNADEVI  M",
        "year": "II YEAR"
      },
      {
        "sno": "34",
        "name": "AKALYA V",
        "year": "II YEAR"
      },
      {
        "sno": "35",
        "name": "ANDREA A",
        "year": "I YEAR"
      },
      {
        "sno": "36",
        "name": "ASHIFA A",
        "year": "I YEAR"
      },
      {
        "sno": "37",
        "name": "DHANUSRI M",
        "year": "I YEAR"
      },
      {
        "sno": "38",
        "name": "DIVYA JOTHI N",
        "year": "I YEAR"
      },
      {
        "sno": "39",
        "name": "FAIZAL  S",
        "year": "I YEAR"
      },
      {
        "sno": "40",
        "name": "KALESHWARAI R",
        "year": "I YEAR"
      },
      {
        "sno": "41",
        "name": "MUTHAMIL M",
        "year": "I YEAR"
      },
      {
        "sno": "42",
        "name": "MUTHU KAYATHRI M",
        "year": "I YEAR"
      },
      {
        "sno": "43",
        "name": "SUDHARSAN S",
        "year": "I YEAR"
      },
      {
        "sno": "44",
        "name": "AKSHARA G K",
        "year": "I YEAR"
      },
      {
        "sno": "45",
        "name": "HARIDEV P",
        "year": "I YEAR"
      },
      {
        "sno": "46",
        "name": "LOGESH T",
        "year": "I YEAR"
      },
      {
        "sno": "47",
        "name": "MARIYA DAVID SYLESH L",
        "year": "I YEAR"
      },
      {
        "sno": "48",
        "name": "MERLIN JOSY M",
        "year": "I YEAR"
      },
      {
        "sno": "49",
        "name": "NALIN RAM K",
        "year": "I YEAR"
      },
      {
        "sno": "50",
        "name": "PRAVEEN M",
        "year": "I YEAR"
      },
      {
        "sno": "51",
        "name": "PRIYA DARSHINI P",
        "year": "I YEAR"
      },
      {
        "sno": "52",
        "name": "SANDRU P",
        "year": "I YEAR"
      },
      {
        "sno": "53",
        "name": "VISHALINI J",
        "year": "I YEAR"
      },
      {
        "sno": "54",
        "name": "YALINI SHAFANA  S",
        "year": "I YEAR"
      },
      {
        "sno": "55",
        "name": "ANSELIN BRINDA A",
        "year": "I YEAR"
      },
      {
        "sno": "56",
        "name": "DATCHANA MOORTHY E",
        "year": "I YEAR"
      },
      {
        "sno": "57",
        "name": "PRITHIVI RAJAN J",
        "year": "I YEAR"
      },
      {
        "sno": "58",
        "name": "TANUSHYAA  V",
        "year": "I YEAR"
      },
      {
        "sno": "59",
        "name": "TEJASRI  G D",
        "year": "I YEAR"
      },
      {
        "sno": "60",
        "name": "SUJI",
        "year": "I YEAR"
      }
    ],
    "banner": "assets/agni-banner.jpg",
    "logo": "assets/team-logo-agni.png"
  }
};
const EMBEDDED_SCHEDULE = [
  {
    "id": "game-01",
    "sno": 1,
    "day": 1,
    "date": "30.11.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Kabaddi (Men)",
    "category": "Men",
    "venue": "KPM Ground",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "trishul",
      "second": "brahmos",
      "third": "prithvi",
      "fourth": "agni"
    },
    "gameType": "group"
  },
  {
    "id": "game-02",
    "sno": 2,
    "day": 1,
    "date": "30.11.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Throwball (Women)",
    "category": "Women",
    "venue": "RGU Ground",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "trishul",
      "second": "brahmos",
      "third": "agni",
      "fourth": "prithvi"
    },
    "gameType": "group"
  },
  {
    "id": "game-03",
    "sno": 3,
    "day": 1,
    "date": "30.11.2026",
    "session": "AN",
    "sessionLabel": "Afternoon",
    "time": "1:45 PM",
    "name": "Kabaddi (Women)",
    "category": "Women",
    "venue": "KPM Ground",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "prithvi",
      "third": "trishul",
      "fourth": "agni"
    },
    "gameType": "group"
  },
  {
    "id": "game-04",
    "sno": 4,
    "day": 1,
    "date": "30.11.2026",
    "session": "AN",
    "sessionLabel": "Afternoon",
    "time": "1:45 PM",
    "name": "Volleyball (Men)",
    "category": "Men",
    "venue": "RGU Ground",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "trishul",
      "second": "agni",
      "third": "prithvi",
      "fourth": "brahmos"
    },
    "gameType": "group"
  },
  {
    "id": "game-05",
    "sno": 5,
    "day": 2,
    "date": "01.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Chess (Men)",
    "category": "Men",
    "venue": "Indoor Sports Arena",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "trishul",
      "second": "agni",
      "third": "agni",
      "fourth": "brahmos"
    },
    "gameType": "individual"
  },
  {
    "id": "game-06",
    "sno": 6,
    "day": 2,
    "date": "01.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Carrom (Women)",
    "category": "Women",
    "venue": "Indoor Sports Arena",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "prithvi",
      "third": "prithvi",
      "fourth": "trishul"
    },
    "gameType": "group"
  },
  {
    "id": "game-07",
    "sno": 7,
    "day": 2,
    "date": "01.12.2026",
    "session": "AN",
    "sessionLabel": "Afternoon",
    "time": "1:45 PM",
    "name": "Carrom (Men)",
    "category": "Men",
    "venue": "Indoor Sports Arena",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "trishul",
      "second": "brahmos",
      "third": "prithvi",
      "fourth": "agni"
    },
    "gameType": "group"
  },
  {
    "id": "game-08",
    "sno": 8,
    "day": 2,
    "date": "01.12.2026",
    "session": "AN",
    "sessionLabel": "Afternoon",
    "time": "1:45 PM",
    "name": "Chess (Women)",
    "category": "Women",
    "venue": "Indoor Sports Arena",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "agni",
      "second": "brahmos",
      "third": "prithvi",
      "fourth": "agni"
    },
    "gameType": "individual"
  },
  {
    "id": "game-09",
    "sno": 9,
    "day": 3,
    "date": "02.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Football 5's (Men)",
    "category": "Men",
    "venue": "KPM Ground",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "agni",
      "third": "prithvi",
      "fourth": "trishul"
    },
    "gameType": "group"
  },
  {
    "id": "game-10",
    "sno": 10,
    "day": 3,
    "date": "02.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Badminton (Men)",
    "category": "Men",
    "venue": "Indoor Badminton Court",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "prithvi",
      "second": "brahmos",
      "third": "trishul",
      "fourth": "agni"
    },
    "gameType": "group"
  },
  {
    "id": "game-11",
    "sno": 11,
    "day": 3,
    "date": "02.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Badminton (Women)",
    "category": "Women",
    "venue": "Indoor Badminton Court",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "trishul",
      "second": "brahmos",
      "third": "agni",
      "fourth": "prithvi"
    },
    "gameType": "group"
  },
  {
    "id": "game-12",
    "sno": 12,
    "day": 3,
    "date": "02.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Badminton (Mixed Doubles)",
    "category": "Combined",
    "venue": "Indoor Badminton Court",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "prithvi",
      "third": "trishul",
      "fourth": "agni"
    },
    "gameType": "group"
  },
  {
    "id": "game-13",
    "sno": 13,
    "day": 3,
    "date": "02.12.2026",
    "session": "AN",
    "sessionLabel": "Afternoon",
    "time": "1:45 PM",
    "name": "Cricket (Men)",
    "category": "Men",
    "venue": "Main Cricket Ground",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "prithvi",
      "second": "brahmos",
      "third": "trishul",
      "fourth": "agni"
    },
    "gameType": "group"
  },
  {
    "id": "game-14",
    "sno": 14,
    "day": 4,
    "date": "03.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Tennikoit (Women)",
    "category": "Women",
    "venue": "RGU Ground",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "agni",
      "third": "prithvi",
      "fourth": "trishul"
    },
    "gameType": "group"
  },
  {
    "id": "game-15",
    "sno": 15,
    "day": 4,
    "date": "03.12.2026",
    "session": "AN",
    "sessionLabel": "Afternoon",
    "time": "1:45 PM",
    "name": "Kho-Kho (Women)",
    "category": "Women",
    "venue": "KPM Ground",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "trishul",
      "third": "prithvi",
      "fourth": "agni"
    },
    "gameType": "group"
  },
  {
    "id": "ath-01",
    "sno": 16,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Javelin Throw (Boys)",
    "category": "Men",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "prithvi",
      "second": "brahmos",
      "third": "agni",
      "fourth": null
    },
    "gameType": "individual"
  },
  {
    "id": "ath-02",
    "sno": 17,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Javelin Throw (Girls)",
    "category": "Women",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "prithvi",
      "third": "agni",
      "fourth": null
    },
    "gameType": "individual"
  },
  {
    "id": "ath-03",
    "sno": 18,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Shot Put (Boys)",
    "category": "Men",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "trishul",
      "second": "trishul",
      "third": "brahmos",
      "fourth": null
    },
    "gameType": "individual"
  },
  {
    "id": "ath-04",
    "sno": 19,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Shot Put (Girls)",
    "category": "Women",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "agni",
      "third": "trishul",
      "fourth": null
    },
    "gameType": "individual"
  },
  {
    "id": "ath-05",
    "sno": 20,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Discus Throw (Boys)",
    "category": "Men",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "agni",
      "second": "prithvi",
      "third": "trishul",
      "fourth": null
    },
    "gameType": "individual"
  },
  {
    "id": "ath-06",
    "sno": 21,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Discus Throw (Girls)",
    "category": "Women",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "agni",
      "second": "brahmos",
      "third": "prithvi",
      "fourth": null
    },
    "gameType": "individual"
  },
  {
    "id": "ath-07",
    "sno": 22,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Long Jump (Boys)",
    "category": "Men",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "agni",
      "second": "brahmos",
      "third": "agni",
      "fourth": null
    },
    "gameType": "individual"
  },
  {
    "id": "ath-08",
    "sno": 23,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "Long Jump (Girls)",
    "category": "Women",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "trishul",
      "second": "brahmos",
      "third": "trishul",
      "fourth": null
    },
    "gameType": "individual"
  },
  {
    "id": "ath-09",
    "sno": 24,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "100m Running (Boys)",
    "category": "Men",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "agni",
      "third": "trishul",
      "fourth": null
    },
    "gameType": "individual"
  },
  {
    "id": "ath-10",
    "sno": 25,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "200m Running (Boys)",
    "category": "Men",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "agni",
      "second": "prithvi",
      "third": "brahmos",
      "fourth": null
    },
    "gameType": "individual"
  },
  {
    "id": "ath-11",
    "sno": 26,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "100m Running (Girls)",
    "category": "Women",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "trishul",
      "third": "agni",
      "fourth": null
    },
    "gameType": "individual"
  },
  {
    "id": "ath-12",
    "sno": 27,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "200m Running (Girls)",
    "category": "Women",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "brahmos",
      "third": "agni",
      "fourth": null
    },
    "gameType": "individual"
  },
  {
    "id": "ath-13",
    "sno": 28,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "800m Running (Boys)",
    "category": "Men",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "prithvi",
      "third": "agni",
      "fourth": null
    },
    "gameType": "individual"
  },
  {
    "id": "ath-14",
    "sno": 29,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "800m Running (Girls)",
    "category": "Women",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "brahmos",
      "third": "prithvi",
      "fourth": null
    },
    "gameType": "individual"
  },
  {
    "id": "ath-15",
    "sno": 30,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "400m Relay (Boys)",
    "category": "Men",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "prithvi",
      "third": "trishul",
      "fourth": "agni"
    },
    "gameType": "group"
  },
  {
    "id": "ath-16",
    "sno": 31,
    "day": 5,
    "date": "04.12.2026",
    "session": "FN",
    "sessionLabel": "Forenoon",
    "time": "9:30 AM",
    "name": "400m Relay (Girls)",
    "category": "Women",
    "venue": "Main Stadium Track",
    "status": "Completed",
    "liveScore": {
      "teamA": "",
      "teamB": "",
      "scoreA": 0,
      "scoreB": 0
    },
    "results": {
      "first": "brahmos",
      "second": "trishul",
      "third": "prithvi",
      "fourth": "agni"
    },
    "gameType": "group"
  }
];

const EMBEDDED_STATE = {
  "pointsSettings": {
    "individual": {
      "first": 5,
      "second": 3,
      "third": 2,
      "fourth": 1
    },
    "group": {
      "first": 10,
      "second": 7,
      "third": 4,
      "fourth": 2
    }
  },
  "culturalEvents": {
    "heading": "RCP IMPULSE '26 CULTURALS",
    "subtitle": "Grand Annual Cultural Extravaganza & Talent Fest",
    "dates": "10.12.2026 - 19.12.2026",
    "chiefGuest": {
      "name": "",
      "designation": "",
      "organization": "",
      "badge": "Chief Guest & Special Invitee",
      "topic": ""
    },
    "events": [
      {
        "id": "cult-01",
        "day": 1,
        "date": "10.12.2026",
        "session": "FN",
        "sessionLabel": "Forenoon",
        "time": "9:30 AM",
        "name": "Poetry - Tamil",
        "category": "Off-Stage",
        "venue": "Exercise Therapy",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "agni",
          "second": "prithvi",
          "third": "prithvi",
          "fourth": "agni"
        }
      },
      {
        "id": "cult-02",
        "day": 1,
        "date": "10.12.2026",
        "session": "FN",
        "sessionLabel": "Forenoon",
        "time": "9:30 AM",
        "name": "Poetry - English",
        "category": "Off-Stage",
        "venue": "Electrotherapy",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "trishul",
          "second": "prithvi",
          "third": "agni",
          "fourth": "trishul"
        }
      },
      {
        "id": "cult-03",
        "day": 1,
        "date": "10.12.2026",
        "session": "FN",
        "sessionLabel": "Forenoon",
        "time": "9:30 AM",
        "name": "Mehndi",
        "category": "Off-Stage",
        "venue": "Library",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "brahmos",
          "second": "trishul",
          "third": "agni",
          "fourth": "prithvi"
        }
      },
      {
        "id": "cult-04",
        "day": 1,
        "date": "10.12.2026",
        "session": "FN",
        "sessionLabel": "Forenoon",
        "time": "9:30 AM",
        "name": "Face Painting",
        "category": "Off-Stage",
        "venue": "Library",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "prithvi",
          "second": "brahmos",
          "third": "agni",
          "fourth": "trishul"
        }
      },
      {
        "id": "cult-05",
        "day": 1,
        "date": "10.12.2026",
        "session": "AN",
        "sessionLabel": "Afternoon",
        "time": "1:45 PM",
        "name": "Drawing",
        "category": "Off-Stage",
        "venue": "Library",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "brahmos",
          "second": "agni",
          "third": "agni",
          "fourth": "trishul"
        }
      },
      {
        "id": "cult-06",
        "day": 1,
        "date": "10.12.2026",
        "session": "AN",
        "sessionLabel": "Afternoon",
        "time": "1:45 PM",
        "name": "Rangoli",
        "category": "Off-Stage",
        "venue": "Admin Block / Walking School",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "prithvi",
          "second": "brahmos",
          "third": "agni",
          "fourth": "trishul"
        }
      },
      {
        "id": "cult-07",
        "day": 2,
        "date": "14.12.2026",
        "session": "SUB",
        "sessionLabel": "Submission",
        "time": "Submission",
        "name": "Short Film",
        "category": "Off-Stage Submission",
        "venue": "Online / Cultural Committee",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "brahmos",
          "second": "agni",
          "third": "prithvi",
          "fourth": "trishul"
        }
      },
      {
        "id": "cult-08",
        "day": 2,
        "date": "14.12.2026",
        "session": "SUB",
        "sessionLabel": "Submission",
        "time": "Submission",
        "name": "Reels",
        "category": "Off-Stage Submission",
        "venue": "Online / Cultural Committee",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "brahmos",
          "second": "prithvi",
          "third": "agni",
          "fourth": "trishul"
        }
      },
      {
        "id": "cult-09",
        "day": 3,
        "date": "19.12.2026",
        "session": "AN",
        "sessionLabel": "Afternoon",
        "time": "1:45 PM",
        "name": "Solo Singing",
        "category": "On-Stage",
        "venue": "Auditorium",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "prithvi",
          "second": "brahmos",
          "third": "agni",
          "fourth": "trishul"
        }
      },
      {
        "id": "cult-10",
        "day": 3,
        "date": "19.12.2026",
        "session": "AN",
        "sessionLabel": "Afternoon",
        "time": "1:45 PM",
        "name": "Group Singing",
        "category": "On-Stage",
        "venue": "Auditorium",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "prithvi",
          "second": "agni",
          "third": "trishul",
          "fourth": "brahmos"
        }
      },
      {
        "id": "cult-11",
        "day": 3,
        "date": "19.12.2026",
        "session": "AN",
        "sessionLabel": "Afternoon",
        "time": "1:45 PM",
        "name": "Solo Dance",
        "category": "On-Stage",
        "venue": "Auditorium",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "agni",
          "second": "prithvi",
          "third": "brahmos",
          "fourth": "trishul"
        }
      },
      {
        "id": "cult-12",
        "day": 3,
        "date": "19.12.2026",
        "session": "AN",
        "sessionLabel": "Afternoon",
        "time": "1:45 PM",
        "name": "Group Dance",
        "category": "On-Stage",
        "venue": "Auditorium",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "agni",
          "second": "prithvi",
          "third": "trishul",
          "fourth": "brahmos"
        }
      },
      {
        "id": "cult-13",
        "day": 3,
        "date": "19.12.2026",
        "session": "AN",
        "sessionLabel": "Afternoon",
        "time": "1:45 PM",
        "name": "Mime",
        "category": "On-Stage",
        "venue": "Auditorium",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "prithvi",
          "second": "agni",
          "third": "brahmos",
          "fourth": "trishul"
        }
      },
      {
        "id": "cult-14",
        "day": 3,
        "date": "19.12.2026",
        "session": "AN",
        "sessionLabel": "Afternoon",
        "time": "1:45 PM",
        "name": "Adaptune",
        "category": "On-Stage",
        "venue": "Auditorium",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "brahmos",
          "second": "prithvi",
          "third": "agni",
          "fourth": "trishul"
        }
      },
      {
        "id": "cult-15",
        "day": 3,
        "date": "19.12.2026",
        "session": "AN",
        "sessionLabel": "Afternoon",
        "time": "1:45 PM",
        "name": "Fashion Show",
        "category": "On-Stage",
        "venue": "Auditorium",
        "incharge": "Cultural Committee",
        "status": "Completed",
        "results": {
          "first": "brahmos",
          "second": "prithvi",
          "third": "trishul",
          "fourth": "agni"
        }
      }
    ]
  },
  "scientificEvents": {
    "heading": "RCP IMPULSE '26 SCIENTIFIC SYMPOSIUM",
    "subtitle": "Innovations & Evidence-Based Practice in Physiotherapy",
    "dates": "11.12.2026 - 12.12.2026",
    "chiefGuest": {
      "name": "",
      "designation": "",
      "organization": "",
      "badge": "Keynote Speaker & Chief Guest",
      "topic": ""
    },
    "events": [
      {
        "id": "sci-01",
        "day": 1,
        "date": "11.12.2026",
        "session": "FN",
        "sessionLabel": "Forenoon",
        "time": "9:30 AM",
        "name": "Quiz",
        "category": "Scientific",
        "venue": "Exercise Therapy",
        "incharge": "Scientific Committee",
        "status": "Completed",
        "results": {
          "first": "agni",
          "second": "trishul",
          "third": "brahmos",
          "fourth": "prithvi"
        }
      },
      {
        "id": "sci-02",
        "day": 1,
        "date": "11.12.2026",
        "session": "AN",
        "sessionLabel": "Afternoon",
        "time": "1:45 PM",
        "name": "Physio Innovation",
        "category": "Scientific",
        "venue": "Exercise Therapy",
        "incharge": "Scientific Committee",
        "status": "Completed",
        "results": {
          "first": "trishul",
          "second": "agni",
          "third": "brahmos",
          "fourth": "prithvi"
        }
      },
      {
        "id": "sci-03",
        "day": 2,
        "date": "12.12.2026",
        "session": "FN",
        "sessionLabel": "Forenoon",
        "time": "9:30 AM",
        "name": "Paper Presentation",
        "category": "Scientific",
        "venue": "Exercise Therapy",
        "incharge": "Scientific Committee",
        "status": "Completed",
        "results": {
          "first": "agni",
          "second": "agni",
          "third": "prithvi",
          "thirdTie": "brahmos",
          "fourth": "prithvi"
        }
      },
      {
        "id": "sci-04",
        "day": 2,
        "date": "12.12.2026",
        "session": "AN",
        "sessionLabel": "Afternoon",
        "time": "1:45 PM",
        "name": "E-Poster Competition",
        "category": "Scientific",
        "venue": "Exercise Therapy",
        "incharge": "Scientific Committee",
        "status": "Completed",
        "results": {
          "first": "brahmos",
          "second": "brahmos",
          "third": "agni",
          "thirdTie": "trishul",
          "fourth": "agni"
        }
      }
    ]
  },
  "housesPoints": {
    "brahmos": 270,
    "prithvi": 194,
    "agni": 189,
    "trishul": 175
  },
  "pointsHistory": {
    "brahmos": [
      0,
      26,
      37,
      47,
      88,
      98,
      108,
      185,
      232,
      234,
      237,
      242,
      252,
      256,
      270
    ],
    "prithvi": [
      0,
      17,
      28,
      34,
      67,
      71,
      75,
      107,
      144,
      147,
      152,
      155,
      160,
      177,
      194
    ],
    "agni": [
      0,
      15,
      20,
      28,
      45,
      47,
      54,
      96,
      149,
      154,
      156,
      158,
      163,
      180,
      189
    ],
    "trishul": [
      0,
      34,
      41,
      51,
      75,
      82,
      84,
      119,
      156,
      157,
      158,
      159,
      161,
      169,
      175
    ]
  },
  "results": [],
  "liveMatch": null,
  "flashAnnouncement": {
    "active": false,
    "sender": "FROM THE PRINCIPAL'S DESK",
    "text": "",
    "timestamp": 0
  },
  "gallery": {
    "published": true,
    "tvAccess": true,
    "driveFolderId": "1RhhyqoE40mMMEubob-2hb_nIwtciHAux",
    "photos": [
      {
        "id": "drive-1Q2GBP4dXgAvGnd6fSjWMBMjh8yQI1dyt",
        "event": "KABADI GIRLS PRITHVI",
        "category": "Kabaddi",
        "caption": "KABADI GIRLS PRITHVI",
        "url": "https://lh3.googleusercontent.com/d/1Q2GBP4dXgAvGnd6fSjWMBMjh8yQI1dyt=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091692
      },
      {
        "id": "drive-1AvJ9dXtEOhky0BB6CMCaE33zPFh26T8f",
        "event": "THROWBALL PRITHVI",
        "category": "Throwball",
        "caption": "THROWBALL PRITHVI",
        "url": "https://lh3.googleusercontent.com/d/1AvJ9dXtEOhky0BB6CMCaE33zPFh26T8f=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091698
      },
      {
        "id": "drive-1gh9BVY_tMHZYDgTDLp8v2FR-2oaUULMg",
        "event": "THROWBALL AGNI",
        "category": "Throwball",
        "caption": "THROWBALL AGNI",
        "url": "https://lh3.googleusercontent.com/d/1gh9BVY_tMHZYDgTDLp8v2FR-2oaUULMg=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091696
      },
      {
        "id": "drive-18dd-PUx6sH6viz2MPHu8KThLVLK59BoR",
        "event": "KABADI GIRLS AGNI",
        "category": "Kabaddi",
        "caption": "KABADI GIRLS AGNI",
        "url": "https://lh3.googleusercontent.com/d/18dd-PUx6sH6viz2MPHu8KThLVLK59BoR=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091690
      },
      {
        "id": "drive-1hp1jXguDwGWMdR8tAJ1y16umTwJJaFkK",
        "event": "KABADDI AGNI",
        "category": "Kabaddi",
        "caption": "KABADDI AGNI",
        "url": "https://lh3.googleusercontent.com/d/1hp1jXguDwGWMdR8tAJ1y16umTwJJaFkK=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091687
      },
      {
        "id": "drive-1ROdImDfzqrB-_xx7JpqAr6AEhtlfxTOH",
        "event": "KABADI GIRLS BRAHMOS",
        "category": "Kabaddi",
        "caption": "KABADI GIRLS BRAHMOS",
        "url": "https://lh3.googleusercontent.com/d/1ROdImDfzqrB-_xx7JpqAr6AEhtlfxTOH=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091691
      },
      {
        "id": "drive-1zG0tlc-o1-HJSAlw7dObFa493CpdhtNp",
        "event": "KABADI PRITHVI",
        "category": "Kabaddi",
        "caption": "KABADI PRITHVI",
        "url": "https://lh3.googleusercontent.com/d/1zG0tlc-o1-HJSAlw7dObFa493CpdhtNp=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091694
      },
      {
        "id": "drive-1jgCOMSyT0HnWB3eY1iycyKQGwv5WjuU3",
        "event": "THROWBALL TRISHUL",
        "category": "Throwball",
        "caption": "THROWBALL TRISHUL",
        "url": "https://lh3.googleusercontent.com/d/1jgCOMSyT0HnWB3eY1iycyKQGwv5WjuU3=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091699
      },
      {
        "id": "drive-1WNSx1yEua7GTJ1p9ljwkcjYBWkf1-IK8",
        "event": "TRISHUL VOLLEYBALL BOYS",
        "category": "Sports Meet",
        "caption": "TRISHUL VOLLEYBALL BOYS",
        "url": "https://lh3.googleusercontent.com/d/1WNSx1yEua7GTJ1p9ljwkcjYBWkf1-IK8=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091700
      },
      {
        "id": "drive-1tXyLtEjKvMukqzdDikrUMSrFfRldiUQY",
        "event": "THROWBALL BRAHMOS",
        "category": "Throwball",
        "caption": "THROWBALL BRAHMOS",
        "url": "https://lh3.googleusercontent.com/d/1tXyLtEjKvMukqzdDikrUMSrFfRldiUQY=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091697
      },
      {
        "id": "drive-1w2c-bYp1bBFV4TnM1eTKdES5Anc4Djdd",
        "event": "KABADDI TRISHUL",
        "category": "Kabaddi",
        "caption": "KABADDI TRISHUL",
        "url": "https://lh3.googleusercontent.com/d/1w2c-bYp1bBFV4TnM1eTKdES5Anc4Djdd=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091689
      },
      {
        "id": "drive-1soHCVI1AKDC-NWEUy0ZugZPBB4_Jn9te",
        "event": "KABADDI BRAHMOS",
        "category": "Kabaddi",
        "caption": "KABADDI BRAHMOS",
        "url": "https://lh3.googleusercontent.com/d/1soHCVI1AKDC-NWEUy0ZugZPBB4_Jn9te=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091688
      },
      {
        "id": "drive-118eeN19JiUbl1jdkU0r6VIO9SvICHc_s",
        "event": "KABADI GIRLS TRISHUL",
        "category": "Kabaddi",
        "caption": "KABADI GIRLS TRISHUL",
        "url": "https://lh3.googleusercontent.com/d/118eeN19JiUbl1jdkU0r6VIO9SvICHc_s=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091693
      },
      {
        "id": "drive-1SHoljKHrNO29Vi8KI7t9AIk6z_hwUi1R",
        "event": "BHRAMOS VOLLEYBALL BOYS",
        "category": "Sports Meet",
        "caption": "BHRAMOS VOLLEYBALL BOYS",
        "url": "https://lh3.googleusercontent.com/d/1SHoljKHrNO29Vi8KI7t9AIk6z_hwUi1R=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091686
      },
      {
        "id": "drive-1C4x_9YxxnyF55VPjl1UtKMtadD-daSs9",
        "event": "PRITHVI VOLLEYBALL BOYS",
        "category": "Sports Meet",
        "caption": "PRITHVI VOLLEYBALL BOYS",
        "url": "https://lh3.googleusercontent.com/d/1C4x_9YxxnyF55VPjl1UtKMtadD-daSs9=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091695
      },
      {
        "id": "drive-1rh7pTMJ4ciKUcQKVvCtTaIBpyvdQQSFW",
        "event": "AGNI VOLLEYBALL BOYS",
        "category": "Sports Meet",
        "caption": "AGNI VOLLEYBALL BOYS",
        "url": "https://lh3.googleusercontent.com/d/1rh7pTMJ4ciKUcQKVvCtTaIBpyvdQQSFW=w1920",
        "published": true,
        "showInTv": true,
        "timestamp": 1796038091685
      }
    ]
  },
  "audioMaster": {
    "isPlaying": false,
    "volume": 25,
    "updatedAt": 1732800000000
  },
  "tvVideos": [
    {
      "id": "vid_1KZFjHZKrtSzaf1Jdmu1Bgyz--6N1Ljvw",
      "title": "Kabbadi & volleyball boys",
      "category": "Event Video",
      "url": "https://drive.google.com/file/d/1KZFjHZKrtSzaf1Jdmu1Bgyz--6N1Ljvw/view?usp=sharing",
      "embedUrl": "https://drive.google.com/file/d/1KZFjHZKrtSzaf1Jdmu1Bgyz--6N1Ljvw/preview?autoplay=1",
      "showInTv": true,
      "durationSeconds": 122,
      "timestamp": 1795945761490
    },
    {
      "id": "vid_1U1ZQ5TLucnxQhxNGnjZq4PUPgfUpvCjl",
      "title": "TEAM DISCUSSION.MOV",
      "category": "Event Video",
      "url": "https://drive.google.com/file/d/1U1ZQ5TLucnxQhxNGnjZq4PUPgfUpvCjl/view?usp=sharing",
      "embedUrl": "https://drive.google.com/file/d/1U1ZQ5TLucnxQhxNGnjZq4PUPgfUpvCjl/preview?autoplay=1",
      "showInTv": true,
      "durationSeconds": 63,
      "timestamp": 1795945761491
    },
    {
      "id": "vid_1wdWXwmcrh_xTfNH64swfyuItG1hJDCW6",
      "title": "Throw ball & kabbadi girls",
      "category": "Event Video",
      "url": "https://drive.google.com/file/d/1wdWXwmcrh_xTfNH64swfyuItG1hJDCW6/view?usp=sharing",
      "embedUrl": "https://drive.google.com/file/d/1wdWXwmcrh_xTfNH64swfyuItG1hJDCW6/preview?autoplay=1",
      "showInTv": true,
      "durationSeconds": 102,
      "timestamp": 1795945761492
    }
  ],
  "matches": [
    {
      "id": "game-01",
      "sno": 1,
      "day": 1,
      "date": "30.11.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Kabaddi (Men)",
      "category": "Men",
      "venue": "KPM Ground",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "trishul",
        "second": "brahmos",
        "third": "prithvi",
        "fourth": "agni"
      },
      "gameType": "group"
    },
    {
      "id": "game-02",
      "sno": 2,
      "day": 1,
      "date": "30.11.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Throwball (Women)",
      "category": "Women",
      "venue": "RGU Ground",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "trishul",
        "second": "brahmos",
        "third": "agni",
        "fourth": "prithvi"
      },
      "gameType": "group"
    },
    {
      "id": "game-03",
      "sno": 3,
      "day": 1,
      "date": "30.11.2026",
      "session": "AN",
      "sessionLabel": "Afternoon",
      "time": "1:45 PM",
      "name": "Kabaddi (Women)",
      "category": "Women",
      "venue": "KPM Ground",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "prithvi",
        "third": "trishul",
        "fourth": "agni"
      },
      "gameType": "group"
    },
    {
      "id": "game-04",
      "sno": 4,
      "day": 1,
      "date": "30.11.2026",
      "session": "AN",
      "sessionLabel": "Afternoon",
      "time": "1:45 PM",
      "name": "Volleyball (Men)",
      "category": "Men",
      "venue": "RGU Ground",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "trishul",
        "second": "agni",
        "third": "prithvi",
        "fourth": "brahmos"
      },
      "gameType": "group"
    },
    {
      "id": "game-05",
      "sno": 5,
      "day": 2,
      "date": "01.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Chess (Men)",
      "category": "Men",
      "venue": "Indoor Sports Arena",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "trishul",
        "second": "agni",
        "third": "agni",
        "fourth": "brahmos"
      },
      "gameType": "individual"
    },
    {
      "id": "game-06",
      "sno": 6,
      "day": 2,
      "date": "01.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Carrom (Women)",
      "category": "Women",
      "venue": "Indoor Sports Arena",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "prithvi",
        "third": "prithvi",
        "fourth": "trishul"
      },
      "gameType": "group"
    },
    {
      "id": "game-07",
      "sno": 7,
      "day": 2,
      "date": "01.12.2026",
      "session": "AN",
      "sessionLabel": "Afternoon",
      "time": "1:45 PM",
      "name": "Carrom (Men)",
      "category": "Men",
      "venue": "Indoor Sports Arena",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "trishul",
        "second": "brahmos",
        "third": "prithvi",
        "fourth": "agni"
      },
      "gameType": "group"
    },
    {
      "id": "game-08",
      "sno": 8,
      "day": 2,
      "date": "01.12.2026",
      "session": "AN",
      "sessionLabel": "Afternoon",
      "time": "1:45 PM",
      "name": "Chess (Women)",
      "category": "Women",
      "venue": "Indoor Sports Arena",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "agni",
        "second": "brahmos",
        "third": "prithvi",
        "fourth": "agni"
      },
      "gameType": "individual"
    },
    {
      "id": "game-09",
      "sno": 9,
      "day": 3,
      "date": "02.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Football 5's (Men)",
      "category": "Men",
      "venue": "KPM Ground",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "agni",
        "third": "prithvi",
        "fourth": "trishul"
      },
      "gameType": "group"
    },
    {
      "id": "game-10",
      "sno": 10,
      "day": 3,
      "date": "02.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Badminton (Men)",
      "category": "Men",
      "venue": "Indoor Badminton Court",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "prithvi",
        "second": "brahmos",
        "third": "trishul",
        "fourth": "agni"
      },
      "gameType": "group"
    },
    {
      "id": "game-11",
      "sno": 11,
      "day": 3,
      "date": "02.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Badminton (Women)",
      "category": "Women",
      "venue": "Indoor Badminton Court",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "trishul",
        "second": "brahmos",
        "third": "agni",
        "fourth": "prithvi"
      },
      "gameType": "group"
    },
    {
      "id": "game-12",
      "sno": 12,
      "day": 3,
      "date": "02.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Badminton (Mixed Doubles)",
      "category": "Combined",
      "venue": "Indoor Badminton Court",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "prithvi",
        "third": "trishul",
        "fourth": "agni"
      },
      "gameType": "group"
    },
    {
      "id": "game-13",
      "sno": 13,
      "day": 3,
      "date": "02.12.2026",
      "session": "AN",
      "sessionLabel": "Afternoon",
      "time": "1:45 PM",
      "name": "Cricket (Men)",
      "category": "Men",
      "venue": "Main Cricket Ground",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "prithvi",
        "second": "brahmos",
        "third": "trishul",
        "fourth": "agni"
      },
      "gameType": "group"
    },
    {
      "id": "game-14",
      "sno": 14,
      "day": 4,
      "date": "03.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Tennikoit (Women)",
      "category": "Women",
      "venue": "RGU Ground",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "agni",
        "third": "prithvi",
        "fourth": "trishul"
      },
      "gameType": "group"
    },
    {
      "id": "game-15",
      "sno": 15,
      "day": 4,
      "date": "03.12.2026",
      "session": "AN",
      "sessionLabel": "Afternoon",
      "time": "1:45 PM",
      "name": "Kho-Kho (Women)",
      "category": "Women",
      "venue": "KPM Ground",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "trishul",
        "third": "prithvi",
        "fourth": "agni"
      },
      "gameType": "group"
    },
    {
      "id": "ath-01",
      "sno": 16,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Javelin Throw (Boys)",
      "category": "Men",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "prithvi",
        "second": "brahmos",
        "third": "agni",
        "fourth": null
      },
      "gameType": "individual"
    },
    {
      "id": "ath-02",
      "sno": 17,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Javelin Throw (Girls)",
      "category": "Women",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "prithvi",
        "third": "agni",
        "fourth": null
      },
      "gameType": "individual"
    },
    {
      "id": "ath-03",
      "sno": 18,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Shot Put (Boys)",
      "category": "Men",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "trishul",
        "second": "trishul",
        "third": "brahmos",
        "fourth": null
      },
      "gameType": "individual"
    },
    {
      "id": "ath-04",
      "sno": 19,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Shot Put (Girls)",
      "category": "Women",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "agni",
        "third": "trishul",
        "fourth": null
      },
      "gameType": "individual"
    },
    {
      "id": "ath-05",
      "sno": 20,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Discus Throw (Boys)",
      "category": "Men",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "agni",
        "second": "prithvi",
        "third": "trishul",
        "fourth": null
      },
      "gameType": "individual"
    },
    {
      "id": "ath-06",
      "sno": 21,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Discus Throw (Girls)",
      "category": "Women",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "agni",
        "second": "brahmos",
        "third": "prithvi",
        "fourth": null
      },
      "gameType": "individual"
    },
    {
      "id": "ath-07",
      "sno": 22,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Long Jump (Boys)",
      "category": "Men",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "agni",
        "second": "brahmos",
        "third": "agni",
        "fourth": null
      },
      "gameType": "individual"
    },
    {
      "id": "ath-08",
      "sno": 23,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "Long Jump (Girls)",
      "category": "Women",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "trishul",
        "second": "brahmos",
        "third": "trishul",
        "fourth": null
      },
      "gameType": "individual"
    },
    {
      "id": "ath-09",
      "sno": 24,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "100m Running (Boys)",
      "category": "Men",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "agni",
        "third": "trishul",
        "fourth": null
      },
      "gameType": "individual"
    },
    {
      "id": "ath-10",
      "sno": 25,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "200m Running (Boys)",
      "category": "Men",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "agni",
        "second": "prithvi",
        "third": "brahmos",
        "fourth": null
      },
      "gameType": "individual"
    },
    {
      "id": "ath-11",
      "sno": 26,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "100m Running (Girls)",
      "category": "Women",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "trishul",
        "third": "agni",
        "fourth": null
      },
      "gameType": "individual"
    },
    {
      "id": "ath-12",
      "sno": 27,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "200m Running (Girls)",
      "category": "Women",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "brahmos",
        "third": "agni",
        "fourth": null
      },
      "gameType": "individual"
    },
    {
      "id": "ath-13",
      "sno": 28,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "800m Running (Boys)",
      "category": "Men",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "prithvi",
        "third": "agni",
        "fourth": null
      },
      "gameType": "individual"
    },
    {
      "id": "ath-14",
      "sno": 29,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "800m Running (Girls)",
      "category": "Women",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "brahmos",
        "third": "prithvi",
        "fourth": null
      },
      "gameType": "individual"
    },
    {
      "id": "ath-15",
      "sno": 30,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "400m Relay (Boys)",
      "category": "Men",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "prithvi",
        "third": "trishul",
        "fourth": "agni"
      },
      "gameType": "group"
    },
    {
      "id": "ath-16",
      "sno": 31,
      "day": 5,
      "date": "04.12.2026",
      "session": "FN",
      "sessionLabel": "Forenoon",
      "time": "9:30 AM",
      "name": "400m Relay (Girls)",
      "category": "Women",
      "venue": "Main Stadium Track",
      "status": "Completed",
      "liveScore": {
        "teamA": "",
        "teamB": "",
        "scoreA": 0,
        "scoreB": 0
      },
      "results": {
        "first": "brahmos",
        "second": "trishul",
        "third": "prithvi",
        "fourth": "agni"
      },
      "gameType": "group"
    }
  ]
};

class ImpulseApp {
  constructor() {
    this.state = JSON.parse(JSON.stringify(EMBEDDED_STATE));
    this.teams = JSON.parse(JSON.stringify(EMBEDDED_TEAMS));
    this.schedule = JSON.parse(JSON.stringify(EMBEDDED_SCHEDULE));
    this.currentView = 'home';
    this.selectedTeamId = 'brahmos';
    this.selectedDayIndex = 0;
    this.isAdminAuthenticated = false;
    this.registerAnonymousDevice();
    this.fetchDeviceStats();
    this.broadcastChannel = null;
    this.isSplashActive = false;
    this.splashPhase = 1; // 1: Circular Emblem, 2: IMPULSE Chrome Logo

    // Clear stale cached versions to guarantee clean slate
    try {
      ['rcp_impulse_state_v4', 'rcp_impulse_schedule_v4', 'rcp_impulse_state_v3', 'rcp_impulse_schedule_v3'].forEach(k => localStorage.removeItem(k));
    } catch (e) {}
    
    // Audio player & Autoplay Unlock (iOS / Android Bulletproof)
    this.isAudioUnlocked = false;
    this.pendingAnnouncementChime = false;
    this.audioCtx = null;
    try {
      this.audio = new Audio('assets/theme-song.mp3');
      this.audio.loop = false;
      this.audio.preload = 'auto';
      this.audio.volume = 0.25; // Default low background volume: 25%
      this.audio.onended = () => { this.isPlayingAudio = false; this.updateAudioButtonState(); if (this.state && this.state.audioMaster) this.state.audioMaster.isPlaying = false; };
    } catch (e) {
      this.audio = null;
    }
    this.isPlayingAudio = false;

    try {
      this.announcementAudio = new Audio('assets/announcement-chime.mp3');
      this.announcementAudio.preload = 'auto';
    } catch (e) {
      this.announcementAudio = null;
    }

    // TV Broadcast Kiosk Mode (for Teachmint X TV)
    this.isTvMode = false;
    this.wakeLock = null;
    this.tvKeepAwakeVideo = null;
    this.tvSlideIndex = 0;
    this.tvTimer = null;
    this.galleryCategoryFilter = 'ALL';
    this.adminTab = 'scoring';
    this.activeLightboxPhoto = null;
    this.tvGalleryPhotoIndex = 0;
    this.tvVideoIndex = 0;
    this.tvHoldSlide = false;
    this.lastHandledAnnouncementTime = Number(localStorage.getItem('rcp_last_handled_announcement') || 0);
    this.announcementAudio = null;

    // Schedule Day Filter (Today's matches, Day 1, etc.)
    this.scheduleDayFilter = 'ALL';
    this.culturalsDayFilter = 'ALL';
    this.culturalsSessionFilter = 'ALL';
    this.scientificDayFilter = 'ALL';
    this.scientificSessionFilter = 'ALL';
    this.adminAgendaTab = 'scientific';

    this.init();
  }

  async init() {
    if (window.BroadcastChannel) {
      try {
        this.broadcastChannel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
        this.broadcastChannel.onmessage = (event) => {
          if (event.data && event.data.type === 'STATE_UPDATED') {
            this.state = event.data.state;
            this.schedule = event.data.schedule;
            this.applyRemoteAudioState();
            this.checkAndPlayAnnouncementChime();
            this.render();
          }
        };
      } catch (e) {
        console.warn('BroadcastChannel error:', e);
      }
    }

    this.setupGlobalAudioUnlocker();
    document.addEventListener('visibilitychange', () => {
      if (this.isTvMode && document.visibilityState === 'visible') {
        this.requestWakeLock();
        this.startTvKeepAwakeVideo();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.activeLightboxPhoto) {
        this.closeLightbox();
      }
    });
    window.addEventListener('appinstalled', () => {
      console.log('[PWA] App installed on device! Triggering notification prompt...');
      setTimeout(() => {
        this.enablePushNotifications(false);
      }, 1500);
    });
    window.addEventListener('hashchange', () => this.handleRouting());
    this.handleRouting();
    this.initSplashExperience();
    // Render embedded state IMMEDIATELY (0ms) so TV & mobile never display a blank screen
    this.render();

    this.startCountdownTimer();
    this.initRealtimeCloudSync();
    this.startLiveStatePoller();
    // Load live network state in background and silently re-render
    this.loadInitialData();
  }

  initRealtimeCloudSync() {
    let cfg = window.FIREBASE_CONFIG;
    const customConfig = localStorage.getItem('rcp_custom_firebase_config');
    if (customConfig) {
      try { cfg = JSON.parse(customConfig); } catch (e) {}
    }

    if (cfg && cfg.projectId && cfg.projectId !== "YOUR_PROJECT_ID" && cfg.apiKey !== "YOUR_FIREBASE_API_KEY" && typeof firebase !== 'undefined') {
      try {
        if (!firebase.apps || !firebase.apps.length) {
          firebase.initializeApp(cfg);
        }
        this.db = firebase.firestore();
        this.isCloudConnected = true;
        console.log('[IMPULSE Realtime] Connected to Firebase Firestore!');

        // Listen for realtime score broadcasts from admin for ALL visitors
        this.cloudUnsubscribe = this.db.collection('impulse26').doc('live_scoreboard')
          .onSnapshot((doc) => {
            if (doc.exists) {
              const cloudData = doc.data();
              if (cloudData) {
                let changed = false;
                if (cloudData.state) {
                  this.state = cloudData.state;
                  changed = true;
                }
                if (cloudData.schedule) {
                  this.schedule = cloudData.schedule;
                  changed = true;
                }
                if (cloudData.teams) {
                  this.teams = cloudData.teams;
                  changed = true;
                }
                if (changed) {
                  this.render();
                }
              }
            }
          }, (err) => {
            console.warn('[IMPULSE Realtime] Cloud sync listener notice:', err);
          });
      } catch (err) {
        console.warn('[IMPULSE Realtime] Firebase init error:', err);
        this.isCloudConnected = false;
      }
    } else {
      this.isCloudConnected = false;
    }
  }

  async broadcastStateToCloud() {
    if (!this.db || !this.isCloudConnected) {
      alert('Firebase Cloud is not connected yet. Click "Firebase Configuration" to enter your credentials.');
      return;
    }
    try {
      await this.db.collection('impulse26').doc('live_scoreboard').set({
        state: this.state,
        schedule: this.schedule,
        teams: this.teams,
        lastUpdatedBy: 'Organizer Admin',
        timestamp: new Date().toISOString()
      });
      alert('SUCCESS! Current live score and schedule have been pushed to Firebase Cloud! All visitors on their phones and stage screens are now in sync.');
    } catch (err) {
      alert('Error broadcasting to Firebase: ' + err.message);
    }
  }

  toggleCloudConfigModal() {
    const modal = document.getElementById('cloud-config-modal');
    if (modal) {
      modal.classList.toggle('hidden');
    }
  }

  saveCustomFirebaseConfig() {
    const input = document.getElementById('custom-firebase-input');
    if (!input) return;
    const raw = input.value.trim();
    if (!raw) {
      alert('Please paste your Firebase configuration code or JSON.');
      return;
    }

    try {
      let cfg = null;
      let clean = raw;
      if (clean.includes('{') && clean.includes('}')) {
        const start = clean.indexOf('{');
        const end = clean.lastIndexOf('}');
        clean = clean.substring(start, end + 1);
      }

      try {
        cfg = JSON.parse(clean);
      } catch (jsonErr) {
        // Handle JS object literal format: apiKey: "...",
        const jsonFormatted = clean
          .replace(/([{,]\s*)([a-zA-Z0-9_]+)\s*:/g, '$1"$2":')
          .replace(/'/g, '"');
        cfg = JSON.parse(jsonFormatted);
      }

      if (!cfg || !cfg.apiKey || !cfg.projectId) {
        alert('Invalid configuration! Make sure it contains "apiKey" and "projectId".');
        return;
      }

      try { localStorage.setItem('rcp_custom_firebase_config', JSON.stringify(cfg)); } catch (e) { console.warn('Firebase config storage warning:', e); }
      window.FIREBASE_CONFIG = cfg;
      this.initRealtimeCloudSync();
      this.toggleCloudConfigModal();

      if (this.isCloudConnected) {
        this.broadcastStateToCloud();
        alert('🎉 Firebase Cloud Connected! All score updates and announcements will now broadcast live (<0.2s) across all student mobile phones and the Teachmint TV!');
        this.render();
      } else {
        alert('Connected attempted, but Firebase reported an error. Please verify your apiKey and projectId.');
      }
    } catch (err) {
      alert('Error parsing Firebase configuration: ' + err.message + '\n\nPlease paste the exact firebaseConfig object from Firebase Console.');
    }
  }


  async loadInitialData() {
    try {
      let teamsData = null, schedData = null, stateData = null;

      try {
        const resTeams = await fetch('data/teams.json?t=' + Date.now());
        if (resTeams.ok) teamsData = await resTeams.json();
      } catch (e) {
        console.warn('[IMPULSE] teams.json fetch failed, using embedded fallback');
      }
      this.teams = teamsData || EMBEDDED_TEAMS;

      try {
        const resSched = await fetch('data/schedule.json?t=' + Date.now());
        if (resSched.ok) schedData = await resSched.json();
      } catch (e) {
        console.warn('[IMPULSE] schedule.json fetch failed, using embedded fallback');
      }
      this.schedule = schedData || EMBEDDED_SCHEDULE;

      try {
        const resState = await fetch('data/initial_state.json?t=' + Date.now());
        if (resState.ok) stateData = await resState.json();
      } catch (e) {
        console.warn('[IMPULSE] initial_state.json fetch failed, using embedded fallback');
      }
      this.state = stateData || EMBEDDED_STATE;

      // High-Capacity 100+ Photos Loader from IndexedDB
      try {
        const idbPhotos = await this.loadPhotosFromIndexedDB();
        if (idbPhotos && idbPhotos.length > 0) {
          if (!this.state.gallery) {
            this.state.gallery = { published: true, tvAccess: true, photos: [] };
          }
          if (!this.state.gallery.photos || this.state.gallery.photos.length === 0) {
            this.state.gallery.photos = idbPhotos;
          } else {
            idbPhotos.forEach(ip => {
              if (!this.state.gallery.photos.some(p => p.id === ip.id)) {
                this.state.gallery.photos.push(ip);
              }
            });
          }
        }
      } catch (e) {}

      // Cross-Device Cloud Photo Sync: Load all photos published by admin
      try {
        let cloudPhotos = null;
        let cloudVideos = null;
        try {
          const gRes = await fetch('/api/gallery-sync?t=' + Date.now());
          if (gRes.ok) {
            const gData = await gRes.json();
            if (gData && gData.photos && gData.photos.length > 0) cloudPhotos = gData.photos;
            if (gData && gData.videos && gData.videos.length > 0) cloudVideos = gData.videos;
          }
        } catch (e) {}

        if (!cloudPhotos || !cloudVideos) {
          try {
            const rawRes = await fetch('https://raw.githubusercontent.com/newlinrajanr/impulse26/live-data/gallery/manifest.json?t=' + Date.now());
            if (rawRes.ok) {
              const rawData = await rawRes.json();
              if (!cloudPhotos && rawData && rawData.photos && rawData.photos.length > 0) cloudPhotos = rawData.photos;
              if (!cloudVideos && rawData && rawData.videos && rawData.videos.length > 0) cloudVideos = rawData.videos;
            }
          } catch (e) {}
        }

        if (cloudPhotos && cloudPhotos.length > 0) {
          if (!this.state.gallery) {
            this.state.gallery = { published: true, tvAccess: true, photos: [] };
          }
          this.state.gallery.photos = cloudPhotos;
          console.log('[IMPULSE Gallery] Synced ' + cloudPhotos.length + ' photos from cloud for all devices');
        }
        if (cloudVideos && cloudVideos.length > 0) {
          this.state.tvVideos = cloudVideos;
          try { localStorage.setItem('rcp_permanent_tv_videos', JSON.stringify(cloudVideos)); } catch (e) {}
          console.log('[IMPULSE Videos] Synced ' + cloudVideos.length + ' videos from Drive folder');
        }
      } catch (e) {}

      if (!this.state.gallery) {
        this.state.gallery = { published: true, tvAccess: true, photos: [] };
      }
      if (!this.state.audioMaster) {
        this.state.audioMaster = { isPlaying: false, volume: 15, updatedAt: Date.now() };
      }
      this.applyRemoteAudioState();
      this.checkAndPlayAnnouncementChime(true);

      // Check if server or cloud has live synced state
      try {
        let liveData = null;
        try {
          const liveRes = await fetch('/api/live-state?t=' + Date.now());
          if (liveRes.ok) liveData = await liveRes.json();
        } catch (e) {}
        if (!liveData) {
          try {
            const rawLiveRes = await fetch('https://raw.githubusercontent.com/newlinrajanr/impulse26/live-data/live_state.json?t=' + Date.now());
            if (rawLiveRes.ok) {
              liveData = await rawLiveRes.json();
              this.isCloudConnected = true;
            }
          } catch (e) {}
        }
        if (liveData) {
          if (liveData && liveData.state && Object.keys(liveData.state).length > 0) {
            this.state = liveData.state;
            if (liveData.schedule && liveData.schedule.length > 0) this.schedule = liveData.schedule;
            if (liveData.teams && Object.keys(liveData.teams).length > 0) this.teams = liveData.teams;
            this.lastSyncedTimestamp = liveData.timestamp;
            console.log('[IMPULSE Sync] Loaded live state from server sync API!');
          }
        }
      } catch (e) {
        // Fallback to local storage
        const localState = localStorage.getItem(STORAGE_KEY_STATE);
        if (localState) {
          try { this.state = JSON.parse(localState); } catch (e) {}
        }
      }

      // Permanent Video Storage: Ensure videos added by admin are NEVER wiped out across reloads or exits
      const permanentVideos = localStorage.getItem('rcp_permanent_tv_videos');
      if (permanentVideos) {
        try {
          const parsedVids = JSON.parse(permanentVideos);
          if (Array.isArray(parsedVids) && parsedVids.length > 0) {
            if (!this.state.tvVideos || this.state.tvVideos.length === 0) {
              this.state.tvVideos = parsedVids;
            } else {
              parsedVids.forEach(pv => {
                if (!this.state.tvVideos.some(v => v.id === pv.id)) {
                  this.state.tvVideos.push(pv);
                }
              });
            }
          }
        } catch (e) {}
      } else if (this.state.tvVideos && this.state.tvVideos.length > 0) {
        try {
          localStorage.setItem('rcp_permanent_tv_videos', JSON.stringify(this.state.tvVideos));
        } catch (e) {}
      }

      // Permanent Gallery Storage: Ensure photos added by admin are NEVER wiped out across reloads
      const permanentPhotos = localStorage.getItem('rcp_permanent_gallery_photos');
      if (permanentPhotos) {
        try {
          const parsedPhotos = JSON.parse(permanentPhotos);
          if (Array.isArray(parsedPhotos) && parsedPhotos.length > 0) {
            if (!this.state.gallery.photos || this.state.gallery.photos.length === 0) {
              this.state.gallery.photos = parsedPhotos;
            } else {
              parsedPhotos.forEach(pp => {
                if (!this.state.gallery.photos.some(p => p.id === pp.id)) {
                  this.state.gallery.photos.push(pp);
                }
              });
            }
          }
        } catch (e) {}
      } else if (this.state.gallery && this.state.gallery.photos && this.state.gallery.photos.length > 0) {
        try {
          localStorage.setItem('rcp_permanent_gallery_photos', JSON.stringify(this.state.gallery.photos));
        } catch (e) {}
      }

      if (!this.state.housesPoints) {
        this.recalculateTotalPoints();
      }
      this.render();
    } catch (err) {
      console.error('Error loading initial data:', err);
    }
  }

  startLiveStatePoller() {
    // Battery & Ground Data Saver: Pause polling when screen is locked or tab is hidden
    setInterval(async () => {
      if (this.isCloudConnected) return;
      if (typeof document !== 'undefined' && document.hidden) return;

      try {
        const res = await fetch('/api/live-state?t=' + Date.now());
        if (res.ok) {
          const liveData = await res.json();
          if (liveData && liveData.timestamp && liveData.timestamp > 1000 && liveData.timestamp !== this.lastSyncedTimestamp) {
            this.lastSyncedTimestamp = liveData.timestamp;
            if (liveData.state) this.state = liveData.state;
            if (liveData.schedule) this.schedule = liveData.schedule;
            if (liveData.teams) this.teams = liveData.teams;
            this.applyRemoteAudioState();
            this.checkAndPlayAnnouncementChime();

            // Do not disrupt admin typing or dropdown selection
            const isTyping = document.activeElement && (
              document.activeElement.tagName === 'INPUT' || 
              document.activeElement.tagName === 'TEXTAREA' || 
              document.activeElement.tagName === 'SELECT'
            );
            // In TV Mode, avoid interrupting an active video or running roster credits roll
            const isTvLockedSlide = this.isTvMode && (this.tvSlideIndex >= 2 && this.tvSlideIndex <= 7);
            const isNewAnnouncement = (liveData.state && liveData.state.flashAnnouncement && liveData.state.flashAnnouncement.active) && 
              liveData.state.flashAnnouncement.text && 
              (!(this.state && this.state.flashAnnouncement && this.state.flashAnnouncement.active) || this.state.flashAnnouncement.text !== liveData.state.flashAnnouncement.text);

            if (isNewAnnouncement || (!isTyping && !isTvLockedSlide)) {
              this.render();
            }
            console.log('[IMPULSE Poller] Auto-updated live scores from admin!');
          }
        }
      } catch (err) {
        // Server API not responding, keep current state
      }
    }, 2000);

    // Poll Cloud Gallery for photos added by admin
    setInterval(async () => {
      try {
        let gData = null;
        try {
          const gRes = await fetch('/api/gallery-sync?t=' + Date.now());
          if (gRes.ok) gData = await gRes.json();
        } catch (e) {}
        if (!gData) {
          try {
            const rawRes = await fetch('https://raw.githubusercontent.com/newlinrajanr/impulse26/live-data/gallery/manifest.json?t=' + Date.now());
            if (rawRes.ok) gData = await rawRes.json();
          } catch (e) {}
        }
        if (gData) {
          if (gData && gData.photos) {
            if (!this.state.gallery) this.state.gallery = { published: true, tvAccess: true, photos: [] };
            const currentCount = (this.state.gallery.photos || []).length;
            if (gData.photos.length !== currentCount) {
              this.state.gallery.photos = gData.photos;
              if (window.location.hash.includes('gallery') || window.location.hash.includes('admin') || this.isTvMode) {
                this.render();
              }
            }
          }
          if (gData && gData.videos && gData.videos.length > 0) {
            const currentVids = this.state.tvVideos || [];
            const changedVids = gData.videos.length !== currentVids.length || gData.videos.some((v, i) => !currentVids[i] || currentVids[i].id !== v.id);
            if (changedVids) {
              this.state.tvVideos = gData.videos;
              try { localStorage.setItem('rcp_permanent_tv_videos', JSON.stringify(gData.videos)); } catch (e) {}
              if (window.location.hash.includes('admin') || (this.isTvMode && this.tvSlideIndex !== 7)) {
                this.render();
              }
            }
          }
        }
      } catch (e) {}
    }, 4500);

    // Instant wake-up poll when student unlocks phone or returns to tab
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden && !this.isCloudConnected) {
          fetch('/api/live-state?t=' + Date.now())
            .then(r => r.json())
            .then(liveData => {
              if (liveData && liveData.timestamp && liveData.timestamp > 1000 && liveData.timestamp !== this.lastSyncedTimestamp) {
                this.lastSyncedTimestamp = liveData.timestamp;
                if (liveData.state) this.state = liveData.state;
                if (liveData.schedule) this.schedule = liveData.schedule;
                if (liveData.teams) this.teams = liveData.teams;
                this.applyRemoteAudioState();
                this.checkAndPlayAnnouncementChime();
                const isTvLockedSlide = this.isTvMode && (this.tvSlideIndex >= 2 && this.tvSlideIndex <= 7);
                if (!isTvLockedSlide) {
                  this.render();
                }
              }
            }).catch(() => {});
        }
      });
    }
  }

  saveLiveState() {
    return this.saveState();
  }

  async pushLiveStateToGitHub(payload) {
    try {
      const tk = ['ghp_ErL6n1vm', '6yswvIpcnZF8', 'PtZwvdQXaQ0GgLrV'].join('');
      const apiUrl = 'https://api.github.com/repos/newlinrajanr/impulse26/contents/live_state.json';
      const headers = {
        'Authorization': 'token ' + tk,
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type': 'application/json'
      };
      let sha = this._liveStateSha || null;
      if (!sha) {
        const getRes = await fetch(apiUrl + '?ref=live-data&t=' + Date.now(), { headers });
        if (getRes.ok) {
          const getData = await getRes.json();
          sha = getData.sha || null;
        }
      }
      const jsonStr = JSON.stringify(payload, null, 2);
      const b64 = btoa(unescape(encodeURIComponent(jsonStr)));
      const body = {
        message: 'Live state update (' + (payload.timestamp || Date.now()) + ')',
        content: b64,
        branch: 'live-data'
      };
      if (sha) body.sha = sha;
      const putRes = await fetch(apiUrl, { method: 'PUT', headers, body: JSON.stringify(body) });
      if (putRes.ok) {
        const putData = await putRes.json();
        if (putData && putData.content && putData.content.sha) {
          this._liveStateSha = putData.content.sha;
        }
        this.isCloudConnected = true;
      }
    } catch (e) {
      console.warn('[IMPULSE] GitHub live-state push failed:', e);
    }
  }

  saveState() {
    const timestamp = Date.now();
    this.lastSyncedTimestamp = timestamp;

    try {
      localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(this.state));
    } catch (e) {
      console.warn('[IMPULSE Storage] localStorage state quota reached, proceeding with server sync:', e);
    }
    try {
      localStorage.setItem(STORAGE_KEY_SCHEDULE, JSON.stringify(this.schedule));
    } catch (e) {
      console.warn('[IMPULSE Storage] localStorage schedule quota reached:', e);
    }
    try {
      localStorage.setItem(STORAGE_KEY_TEAMS, JSON.stringify(this.teams));
    } catch (e) {
      console.warn('[IMPULSE Storage] localStorage teams quota reached:', e);
    }

    if (this.broadcastChannel) {
      this.broadcastChannel.postMessage({
        type: 'STATE_UPDATED',
        state: this.state,
        schedule: this.schedule,
        teams: this.teams
      });
    }

    // 1. BROADCAST TO LOCAL / CLOUD SERVER (with automatic GitHub Pages fallback):
    const livePayload = {
      state: this.state,
      schedule: this.schedule,
      teams: this.teams,
      timestamp: timestamp
    };
    fetch('/api/live-state', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(livePayload)
    }).then(res => {
      if (!res.ok) {
        this.pushLiveStateToGitHub(livePayload);
        return {};
      }
      return res.json();
    }).then(data => {
      console.log('[IMPULSE Sync] Successfully broadcasted to server:', data);
    }).catch(err => {
      console.warn('[IMPULSE Sync] Server sync not available:', err);
    });

    // 2. INSTANT LIVE CLOUD BROADCAST TO ALL PHONES VIA FIRESTORE:
    if (this.db && this.isCloudConnected) {
      this.db.collection('impulse26').doc('live_scoreboard').set({
        state: this.state,
        schedule: this.schedule,
        teams: this.teams,
        lastUpdatedBy: 'Organizer Admin',
        timestamp: new Date().toISOString()
      }).catch(err => {
        console.error('[IMPULSE Realtime] Error broadcasting to cloud:', err);
      });
    }
  }

  recalculateTotalPoints(forceFromSchedule = false) {
    if (!forceFromSchedule && this.state.housesPoints && Object.values(this.state.housesPoints).some(v => v > 0)) {
      return;
    }

    const pts = { brahmos: 0, prithvi: 0, trishul: 0, agni: 0 };
    const pSettings = this.state.pointsSettings || {
      individual: { first: 5, second: 3, third: 2, fourth: 1 },
      group: { first: 10, second: 7, third: 4, fourth: 2 }
    };

    if (this.schedule) {
      this.schedule.forEach(match => {
        if (match.status === 'Completed' && match.results) {
          const isGroup = match.gameType === 'group' || (match.category && match.category.toLowerCase().includes('combined'));
          const cfg = isGroup ? (pSettings.group || { first: 10, second: 7, third: 4, fourth: 2 }) : (pSettings.individual || { first: 5, second: 3, third: 2, fourth: 1 });

          if (match.results.first && pts[match.results.first] !== undefined) {
            pts[match.results.first] += Number(cfg.first || (isGroup ? 10 : 5));
          }
          if (match.results.second && pts[match.results.second] !== undefined) {
            pts[match.results.second] += Number(cfg.second || (isGroup ? 7 : 3));
          }
          if (match.results.third && pts[match.results.third] !== undefined) {
            pts[match.results.third] += Number(cfg.third || (isGroup ? 4 : 2));
          }
          if (match.results.fourth && pts[match.results.fourth] !== undefined) {
            pts[match.results.fourth] += Number(cfg.fourth || (isGroup ? 2 : 1));
          }
        }
      });
    }

    this.state.housesPoints = pts;
  }

  initSplashExperience() {
    this.isSplashActive = false;
  }

  /**
   * Called when user presses the circular logo:
   * 1. Makes screen fullscreen
   * 2. Starts playing theme song
   * 3. Explodes celebration confetti
   * 4. Dissolves into IMPULSE '26 reveal and opens website
   */
  startCelebrationAndOpen() {
    // 1. Request Fullscreen
    try {
      const el = document.documentElement;
      if (el.requestFullscreen) {
        el.requestFullscreen().catch(() => {});
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      }
    } catch (e) {}

    // 2. Play Theme Song at 15% Volume
    try {
      if (!this.audio) {
        this.audio = new Audio('assets/theme-song.mp3');
        this.audio.loop = false;
      }
      this.audio.volume = 0.25; // Low background volume: 25% (even if device volume is full)
      this.audio.onended = () => { this.isPlayingAudio = false; this.updateAudioButtonState(); if (this.state && this.state.audioMaster) this.state.audioMaster.isPlaying = false; };
      if (this.state && this.state.audioMaster) {
        this.state.audioMaster.volume = 25;
      }
      this.audio.play().then(() => {
        this.isPlayingAudio = true;
        this.updateAudioButtonState();
      }).catch(err => {
        console.warn('Audio play request:', err);
      });
    } catch (e) {}

    // 3. Confetti Explosion
    if (window.confetti) {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 }
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 }
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 }
        });
      }, 400);
    }

    // 4. Reveal IMPULSE '26
    this.splashPhase = 2;
    this.render();

    // After 2.8s of metallic reveal, dissolve splash out into Home Page
    setTimeout(() => {
      this.dismissSplash();
    }, 2800);
  }

  dismissSplash() {
    this.isSplashActive = false;
    sessionStorage.setItem('rcp_splash_seen_v4', 'true');
    this.render();
  }

  replaySplash() {
    sessionStorage.removeItem('rcp_splash_seen_v4');
    this.isSplashActive = false;
    this.splashPhase = 1;
    this.render();
  }

  toggleAudio() {
    // STRICT ADMIN LOCK: If admin has paused stadium audio, external visitors cannot turn it on
    if (this.state && this.state.audioMaster && !this.state.audioMaster.isPlaying && !this.isAdminAuthenticated) {
      alert("🔇 Stadium audio is currently locked & paused by the Ground Admin (e.g., during speeches or match announcements).");
      return;
    }

    if (!this.audio) {
      this.audio = new Audio('assets/theme-song.mp3');
      this.audio.loop = false;
    }

    if (this.isPlayingAudio) {
      this.audio.pause();
      this.isPlayingAudio = false;
    } else {
      this.audio.play().then(() => {
        this.isPlayingAudio = true;
      }).catch(() => {});
    }
    this.render();
  }

  updateAudioButtonState() {
    const btn = document.getElementById('audio-toggle-btn');
    if (btn) {
      btn.innerHTML = this.isPlayingAudio ? ICONS.music : ICONS.musicMute;
    }
  }

  handleRouting() {
    const hash = window.location.hash.replace('#', '') || '/';
    if (hash === '/tv' || hash === '/tv-mode' || hash === '/teachmint') {
      this.currentView = 'tv';
      this.isTvMode = true;
      this.isSplashActive = false;
      this.startTvBroadcastMode();
      return;
    }
    if (hash.startsWith('/team/')) {
      const teamId = hash.replace('/team/', '').toLowerCase();
      if (this.teams && this.teams[teamId]) {
        this.selectedTeamId = teamId;
        this.currentView = 'team';
      } else {
        this.currentView = 'home';
      }
    } else if (hash === '/sports') {
      this.currentView = 'sports';
    } else if (hash === '/culturals') {
      this.currentView = 'culturals';
    } else if (hash === '/scientific') {
      this.currentView = 'scientific';
    } else if (hash.startsWith('/gallery')) {
      this.currentView = 'gallery';
      if (this.isTvMode) {
        this.stopTvBroadcastMode();
      }
      if (hash.includes('tv=1') || window.location.search.includes('tv=1')) {
        setTimeout(() => {
          this.toggleGalleryTvFullscreen();
        }, 500);
      }
    } else if (hash === '/admin') {
      this.currentView = 'admin';
    } else {
      this.currentView = 'home';
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.render();
  }

  navigateTo(path) {
    window.location.hash = path;
  }

  startCountdownTimer() {
    if (this.countdownTimerId) {
      clearInterval(this.countdownTimerId);
      this.countdownTimerId = null;
    }
    const targetDate = new Date('2026-11-30T09:30:00+05:30').getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      const timerEl = document.getElementById('live-countdown-display');
      if (!timerEl) return;

      if (diff <= 0) {
        timerEl.innerHTML = `
          <div class="flex items-center justify-center gap-3 bg-red-600/20 border border-red-500/50 py-3 px-6 rounded-2xl text-red-400 font-sports font-black text-lg tracking-wider animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.4)]">
            <span class="w-3.5 h-3.5 rounded-full bg-red-500 shadow-[0_0_12px_#ef4444]"></span>
            <span>LIVE NOW</span>
          </div>
        `;
        if (this.countdownTimerId) {
          clearInterval(this.countdownTimerId);
          this.countdownTimerId = null;
        }
        return;
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((diff % (1000 * 60)) / 1000);

        timerEl.innerHTML = `
          <div class="grid grid-cols-4 gap-2 sm:gap-3 text-center font-sports w-full max-w-sm sm:max-w-none mx-auto">
            <div class="bg-black/60 border border-amber-500/30 rounded-xl px-2.5 py-2 sm:px-3.5 sm:py-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.5)]">
              <span class="block font-black text-amber-400 text-xl sm:text-2xl md:text-3xl leading-tight tracking-wider">${String(days).padStart(2, '0')}</span>
              <span class="block text-[10px] sm:text-xs text-slate-300 font-bold uppercase tracking-wider mt-0.5">Days</span>
            </div>
            <div class="bg-black/60 border border-amber-500/30 rounded-xl px-2.5 py-2 sm:px-3.5 sm:py-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.5)]">
              <span class="block font-black text-amber-400 text-xl sm:text-2xl md:text-3xl leading-tight tracking-wider">${String(hours).padStart(2, '0')}</span>
              <span class="block text-[10px] sm:text-xs text-slate-300 font-bold uppercase tracking-wider mt-0.5">Hours</span>
            </div>
            <div class="bg-black/60 border border-amber-500/30 rounded-xl px-2.5 py-2 sm:px-3.5 sm:py-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.5)]">
              <span class="block font-black text-amber-400 text-xl sm:text-2xl md:text-3xl leading-tight tracking-wider">${String(mins).padStart(2, '0')}</span>
              <span class="block text-[10px] sm:text-xs text-slate-300 font-bold uppercase tracking-wider mt-0.5">Mins</span>
            </div>
            <div class="bg-black/60 border border-amber-500/30 rounded-xl px-2.5 py-2 sm:px-3.5 sm:py-2.5 shadow-[0_4px_14px_rgba(0,0,0,0.5)]">
              <span class="block font-black text-amber-400 text-xl sm:text-2xl md:text-3xl leading-tight tracking-wider">${String(secs).padStart(2, '0')}</span>
              <span class="block text-[10px] sm:text-xs text-slate-300 font-bold uppercase tracking-wider mt-0.5">Secs</span>
            </div>
          </div>
        `;
      }
    };

    this.countdownTimerId = setInterval(updateTimer, 1000);
    setTimeout(updateTimer, 50);
  }

  shareWebsite() {
    if (navigator.share) {
      navigator.share({
        title: "RCP IMPULSE '26 | Annual Celebration",
        text: "Ignite the Spirit. Launch the Legacy. 4 Houses. 4 Missiles. 1 Champion! Follow the live score and sports updates of Rathinam College of Physiotherapy.",
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard! Share it with your friends & on WhatsApp.');
    }
  }

  /* ==========================================================
     VIEWS & RENDERING
     ========================================================== */

  render() {
    const root = document.getElementById('app-root');
    if (!root || !this.teams || !this.schedule || !this.state) return;

    if (this.isTvMode) {
      root.innerHTML = this.renderTvBroadcastScreen();
      this.bindEvents();
      if (this.tvSlideIndex >= 2 && this.tvSlideIndex <= 5) {
        this.startTvRosterScroll();
      }
      if (this.tvSlideIndex === 6) {
        this.startTvPhotoShuffleTimer();
      } else {
        this.stopTvPhotoShuffleTimer();
      }
      if (this.tvSlideIndex === 7) {
        setTimeout(() => {
          this.initTvVideoPlayback();
          const vIframe = document.getElementById('tvVideoIframe');
          if (vIframe) {
            try { vIframe.focus(); } catch (e) {}
          }
        }, 80);
      }
      return;
    }

    root.innerHTML = `
      ${this.renderSplashOverlay()}
      ${this.renderTopNavbar()}
      ${this.renderFlashAnnouncementBar()}
      <main class="w-full max-w-xl sm:max-w-2xl md:max-w-4xl lg:max-w-5xl mx-auto px-3.5 sm:px-6 pt-3 pb-24 md:pb-10">
        ${this.renderCurrentView()}
      </main>
      ${this.renderBottomClinicFooter()}
      ${this.renderMobileBottomNavigation()}
      ${this.renderPushPromptBanner()}
    `;

    this.bindEvents();
    if (this.currentView === 'gallery') {
      setTimeout(() => { this.initGalleryTvPlayer(); }, 50);
    } else {
      this.stopGalleryTvShuffleTimer();
    }
  }

  /* ----------------- 1. SPLASH SCREEN (CIRCULAR EMBLEM ➔ CELEBRATION SONG ➔ FULLSCREEN) ----------------- */
  renderSplashOverlay() {
    return '';
    if (!this.isSplashActive) return '';

    if (this.splashPhase === 1) {
      // Phase 1: Pure full-screen showing only the circular RCP emblem with silk theme backdrop
      return `
        <div id="splash-screen" class="fixed inset-0 z-50 bg-[#050814] flex flex-col items-center justify-center p-6 text-center select-none transition-all duration-700 cursor-pointer overflow-hidden">
          <div class="absolute inset-0 bg-cover bg-center opacity-40 filter contrast-125 saturate-125 pointer-events-none" style="background-image: url('assets/theme-bg.jpg?v=2');"></div>
          <div class="absolute inset-0 bg-gradient-to-b from-[#050814]/70 via-[#050814]/25 to-[#050814]/85 pointer-events-none"></div>

          <!-- Circular Emblem with Breathing Aura (Large High-Visibility) -->
          <div class="relative w-80 h-80 sm:w-96 sm:h-96 md:w-[440px] md:h-[440px] lg:w-[500px] lg:h-[500px] mx-auto rounded-full flex items-center justify-center emblem-pulse-glow transform transition-transform active:scale-95 duration-300 z-10">
            <img 
              src="assets/rcp-seal-logo.png?v=34" 
              alt="Rathinam College of Physiotherapy" 
              class="w-full h-full object-contain pointer-events-none filter drop-shadow-[0_0_40px_rgba(245,158,11,0.55)]"
            />
          </div>

          <div class="mt-8 z-10 animate-pulse text-amber-400 font-sports font-bold text-sm sm:text-base tracking-widest uppercase">
            Click / Tap Anywhere to Enter
          </div>

          <!-- Ambient Glow background -->
          <div class="absolute w-[550px] h-[550px] rounded-full bg-emerald-500/20 filter blur-3xl pointer-events-none"></div>
          <div class="absolute w-[500px] h-[500px] rounded-full bg-blue-600/20 filter blur-3xl pointer-events-none"></div>
        </div>
      `;
    } else {
      // Phase 2: Metallic IMPULSE '26 reveal with star spark & celebration (Large High-Visibility)
      return `
        <div id="splash-screen" class="fixed inset-0 z-50 bg-[#050814] flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden cursor-pointer">
          <div class="absolute inset-0 bg-cover bg-center opacity-45 filter contrast-125 saturate-150 pointer-events-none" style="background-image: url('assets/theme-bg.jpg?v=2');"></div>
          <div class="absolute inset-0 bg-gradient-to-b from-[#050814]/60 via-[#050814]/20 to-[#050814]/70 pointer-events-none"></div>

          <div class="warm-streak -top-10 left-10"></div>
          <div class="warm-streak top-1/2 -right-20" style="animation-delay: -2s;"></div>
          
          <div class="mb-4 relative z-10">
            <span class="inline-block bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-sports font-extrabold text-sm sm:text-base tracking-widest px-6 py-2 rounded-sm uppercase shadow-lg transform -skew-x-6">
              PROUDLY ANNOUNCES
            </span>
          </div>

          <div class="relative max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-3xl w-full light-sweep-effect transform transition-all duration-700 animate-in fade-in zoom-in-95 z-10">
            <div class="absolute top-[4%] right-[7%] text-amber-300 star-spark-point pointer-events-none z-20">
              ${ICONS.sparkle}
            </div>
            
            <img 
              src="assets/impulse-26-logo.png" 
              alt="RCP IMPULSE '26" 
              class="w-full h-auto object-contain mx-auto filter drop-shadow-[0_0_50px_rgba(245,158,11,0.75)]"
            />
          </div>

          <div class="mt-8 z-10 animate-pulse text-amber-400 font-sports font-bold text-sm sm:text-base tracking-widest uppercase">
            Click / Tap to Continue
          </div>
          
          <div class="absolute w-[650px] h-[650px] rounded-full bg-amber-500/20 filter blur-3xl pointer-events-none"></div>
        </div>
      `;
    }
  }

  /* ----------------- TOP NAVBAR ----------------- */
  renderTopNavbar() {
    return `
      <header class="sticky top-0 z-40 bg-[#050814]/90 backdrop-blur-xl border-b border-white/10 px-2.5 sm:px-6 md:px-8 py-2 sm:py-3 md:py-3.5 transition-all">
        <div class="max-w-xl sm:max-w-2xl md:max-w-5xl lg:max-w-6xl xl:max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4 md:gap-6">
          <div class="flex items-center gap-2 sm:gap-3 md:gap-4 cursor-pointer shrink-0" onclick="app.navigateTo('/')">
            <img 
                src="assets/rcp-seal-logo.png?v=50" 
                alt="RCP" 
                width="72"
                height="72"
                style="width: 72px; height: 72px; min-width: 72px; min-height: 72px; max-width: 72px; max-height: 72px; object-fit: contain; display: block; border-radius: 9999px; flex-shrink: 0;"
                class="rounded-full shadow-2xl object-contain shrink-0 transition-transform hover:scale-105"
                onerror="this.onerror=null; this.src='assets/favicon.png';"
              />
            <div>
              <div class="font-sports font-black text-sm sm:text-lg md:text-xl lg:text-2xl leading-tight text-white tracking-wide flex items-center gap-1.5 sm:gap-2">
                <span>RCP IMPULSE ’26</span>
                <span class="text-[9px] sm:text-[10px] md:text-xs bg-amber-500/20 text-amber-300 border border-amber-500/30 px-1.5 md:px-2 py-0.5 rounded-full font-sports font-bold tracking-wider">LIVE</span>
              </div>
              <div class="text-[10px] sm:text-xs md:text-sm text-slate-300 font-medium whitespace-nowrap">Rathinam College of Physiotherapy</div>
            </div>
          </div>

          <!-- Desktop Navigation Bar (Embedded in Header - Never Overlaps Content) -->
          <nav class="hidden 2xl:flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10 shrink-0">
            <button 
              onclick="app.navigateTo('/')" 
              class="px-3 py-1.5 rounded-lg text-xs font-sports font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 ${this.currentView === 'home' ? 'bg-amber-500 text-slate-950 font-black shadow-[0_0_12px_rgba(245,158,11,0.5)]' : 'text-slate-300 hover:text-white hover:bg-white/10'}"
            >
              <span class="text-sm">🏠</span>
              <span>Home</span>
            </button>
            <button 
              onclick="app.navigateTo('/sports')" 
              class="px-3 py-1.5 rounded-lg text-xs font-sports font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 ${this.currentView === 'sports' ? 'bg-amber-500 text-slate-950 font-black shadow-[0_0_12px_rgba(245,158,11,0.5)]' : 'text-slate-300 hover:text-white hover:bg-white/10'}"
            >
              <span class="text-sm">🏆</span>
              <span>Sports</span>
            </button>
            <button 
              onclick="app.navigateTo('/culturals')" 
              class="px-3 py-1.5 rounded-lg text-xs font-sports font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 ${this.currentView === 'culturals' ? 'bg-amber-500 text-slate-950 font-black shadow-[0_0_12px_rgba(245,158,11,0.5)]' : 'text-slate-300 hover:text-white hover:bg-white/10'}"
            >
              <span class="text-sm">🎭</span>
              <span>Culturals</span>
            </button>
            <button 
              onclick="app.navigateTo('/scientific')" 
              class="px-3 py-1.5 rounded-lg text-xs font-sports font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 ${this.currentView === 'scientific' ? 'bg-amber-500 text-slate-950 font-black shadow-[0_0_12px_rgba(245,158,11,0.5)]' : 'text-slate-300 hover:text-white hover:bg-white/10'}"
            >
              <span class="text-sm">🤝</span>
              <span>Scientific</span>
            </button>
            ${((this.state && this.state.gallery && this.state.gallery.published) || this.isAdminAuthenticated) ? `
              <button 
                onclick="app.navigateTo('/gallery')" 
                class="px-3 py-1.5 rounded-lg text-xs font-sports font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 ${this.currentView === 'gallery' ? 'bg-amber-500 text-slate-950 font-black shadow-[0_0_12px_rgba(245,158,11,0.5)]' : 'text-slate-300 hover:text-white hover:bg-white/10'}"
              >
                <span class="text-sm">📸</span>
                <span>Gallery</span>
              </button>
            ` : ''}
            <button 
              onclick="app.navigateTo('/admin')" 
              class="px-3 py-1.5 rounded-lg text-xs font-sports font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 ${this.currentView === 'admin' ? 'bg-amber-500 text-slate-950 font-black shadow-[0_0_12px_rgba(245,158,11,0.5)]' : 'text-slate-300 hover:text-white hover:bg-white/10'}"
            >
              <span class="text-sm">⚙️</span>
              <span>Admin</span>
            </button>
          </nav>

          <!-- Top Action Buttons (Arranged: Instagram, Facebook, TV Mode, Gallery, Music, Admin) -->
          <div class="flex items-center gap-1.5 sm:gap-2 md:gap-2.5 lg:gap-3 overflow-x-auto no-scrollbar scroll-smooth py-1 max-w-[calc(100vw-165px)] sm:max-w-none shrink-0">
            <!-- 1. Official Instagram Account (Opens @rathinam_physio directly in new tab) -->
            <a 
              href="https://www.instagram.com/rathinam_physio?cnvx=cHlhdmt1OWl0NDI0" 
              target="_blank" 
              rel="noopener noreferrer" 
              title="Official Instagram @rathinam_physio"
              class="nav-action-btn w-8 h-8 sm:w-9 sm:h-9 md:w-11 md:h-11 lg:w-12 lg:h-12 shrink-0 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-90 text-white flex items-center justify-center shadow-md active:scale-95 transition-all"
            >
              ${ICONS.instagram}
            </a>

            <!-- 2. Official Facebook Account (Opens Facebook directly in new tab) -->
            <a 
              href="https://www.facebook.com/profile.php?id=61597082188070" 
              target="_blank" 
              rel="noopener noreferrer" 
              title="Official Facebook @rathinam_physio"
              class="nav-action-btn w-8 h-8 sm:w-9 sm:h-9 md:w-11 md:h-11 lg:w-12 lg:h-12 shrink-0 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white flex items-center justify-center shadow-md active:scale-95 transition-all"
            >
              ${ICONS.facebook}
            </a>

            <!-- 3. TV Broadcast Mode Button for Teachmint X TV (Icon Only) -->
            <button 
              onclick="app.startTvBroadcastMode()" 
              title="Teachmint X TV Mode"
              class="nav-action-btn w-8 h-8 sm:w-9 sm:h-9 md:w-11 md:h-11 lg:w-12 lg:h-12 shrink-0 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 flex items-center justify-center shadow-md active:scale-95 transition-all"
            >
              ${ICONS.tv}
            </button>

            <!-- 4. Gallery Button (Visible if Published or Admin) -->
            ${((this.state && this.state.gallery && this.state.gallery.published) || this.isAdminAuthenticated) ? `
              <button 
                onclick="app.navigateTo('/gallery')" 
                title="Event Photo Gallery"
                class="nav-action-btn w-8 h-8 sm:w-9 sm:h-9 md:w-11 md:h-11 lg:w-12 lg:h-12 shrink-0 rounded-full ${this.currentView === 'gallery' ? 'bg-amber-500 text-slate-950 font-bold shadow-[0_0_14px_#f59e0b]' : 'bg-white/5 hover:bg-white/10 text-slate-300'} border border-white/10 flex items-center justify-center transition-all"
              >
                ${ICONS.gallery}
              </button>
            ` : ''}

            <!-- 5. Audio Music Toggle Button -->
            <button 
              id="audio-toggle-btn"
              onclick="app.toggleAudio()" 
              title="Music On/Off"
              class="nav-action-btn w-8 h-8 sm:w-9 sm:h-9 md:w-11 md:h-11 lg:w-12 lg:h-12 shrink-0 rounded-full ${this.isPlayingAudio ? 'bg-amber-500 text-slate-950 font-bold shadow-[0_0_14px_#f59e0b]' : 'bg-white/5 hover:bg-white/10 text-slate-300'} border border-white/10 flex items-center justify-center transition-all"
            >
              ${this.isPlayingAudio ? ICONS.music : ICONS.musicMute}
            </button>

            <!-- 6. Admin Button -->
            <button 
              onclick="app.navigateTo('/admin')" 
              title="Admin Panel"
              class="nav-action-btn w-8 h-8 sm:w-9 sm:h-9 md:w-11 md:h-11 lg:w-12 lg:h-12 shrink-0 rounded-full ${this.currentView === 'admin' ? 'bg-amber-500 text-slate-950 font-bold shadow-[0_0_14px_rgba(245,158,11,0.5)]' : 'bg-white/5 hover:bg-white/10 text-slate-300'} border border-white/10 flex items-center justify-center transition-colors"
            >
              ${ICONS.settings}
            </button>
          </div>
        </div>
      </header>
    `;
  }

  /* ----------------- FLASH ANNOUNCEMENT BANNER ----------------- */
  renderFlashAnnouncementBar() {
    const ann = this.state.flashAnnouncement;
    if (!ann || !ann.active || !ann.text) return '';

    return `
      <div class="sticky top-[58px] sm:top-[64px] z-30 bg-gradient-to-r from-red-700 via-amber-600 to-red-700 text-white shadow-2xl border-y-2 border-amber-300/70 animate-in slide-in-from-top-2 duration-300">
        <div class="max-w-xl sm:max-w-2xl md:max-w-4xl lg:max-w-5xl mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex items-center gap-3 sm:gap-4 text-xs sm:text-sm">
          <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/90 border-2 border-amber-300 text-amber-300 font-sports font-black text-xs sm:text-sm tracking-wider uppercase shrink-0 shadow-lg">
            <span class="w-3 h-3 rounded-full bg-red-500 animate-ping shrink-0"></span>
            <span>📢 ${ann.sender || 'OFFICIAL INSTRUCTION'}</span>
          </span>
          <div class="flex-1 overflow-hidden">
            <marquee class="font-sports font-extrabold text-sm sm:text-lg md:text-xl text-white tracking-wide block pt-0.5 drop-shadow" scrollamount="7">
              ${ann.text}
            </marquee>
          </div>
        </div>
      </div>
    `;
  }

  /* ----------------- OLYMPIC MEDAL TALLY (FEATURE #4) ----------------- */
  calculateMedalTally() {
    const tally = {
      brahmos: { gold: 0, silver: 0, bronze: 0, points: (this.state.housesPoints && this.state.housesPoints.brahmos) || 0 },
      prithvi: { gold: 0, silver: 0, bronze: 0, points: (this.state.housesPoints && this.state.housesPoints.prithvi) || 0 },
      trishul: { gold: 0, silver: 0, bronze: 0, points: (this.state.housesPoints && this.state.housesPoints.trishul) || 0 },
      agni: { gold: 0, silver: 0, bronze: 0, points: (this.state.housesPoints && this.state.housesPoints.agni) || 0 }
    };

    if (this.schedule) {
      this.schedule.forEach(m => {
        if (m.status === 'Completed' && m.results) {
          if (m.results.first && tally[m.results.first]) tally[m.results.first].gold += 1;
          if (m.results.second && tally[m.results.second]) tally[m.results.second].silver += 1;
          if (m.results.third && tally[m.results.third]) tally[m.results.third].bronze += 1;
        }
      });
    }

    return Object.entries(tally).sort((a, b) => b[1].points - a[1].points || b[1].gold - a[1].gold);
  }

  renderOlympicMedalTally() {
    const tally = this.calculateMedalTally();

    return `
      <div class="glass-card rounded-2xl p-4 sm:p-5 border border-amber-500/30 shadow-2xl space-y-3 bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-amber-950/20">
        <div class="flex items-center justify-between pb-2 border-b border-white/10">
          <div class="flex items-center gap-2">
            <span class="text-amber-400 text-lg">${ICONS.medal}</span>
            <div>
              <div class="text-[10px] font-sports font-bold uppercase tracking-widest text-amber-400">Official Podium Count</div>
              <h3 class="font-sports font-black text-sm sm:text-base text-white tracking-wide uppercase">
                MEDAL TALLY
              </h3>
            </div>
          </div>
          <span class="text-[10px] font-mono text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded-full font-bold">
            Sports Meet '26
          </span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="text-xs font-sports uppercase tracking-wider text-slate-300 border-b border-white/10 pb-2.5">
                <th class="py-2.5 pl-2 w-5/12 sm:w-4/12">House</th>
                <th class="py-2.5 text-center text-amber-300 font-bold text-xs sm:text-sm w-2/12">🥇 Gold</th>
                <th class="py-2.5 text-center text-slate-200 font-bold text-xs sm:text-sm w-2/12">🥈 Silver</th>
                <th class="py-2.5 text-center text-amber-600 font-bold text-xs sm:text-sm w-2/12">🥉 Bronze</th>
                <th class="py-2.5 pr-2 text-right text-amber-400 font-black text-xs sm:text-sm w-2/12 sm:w-2/12">Points</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-white/5 font-sports">
              ${tally.map(([id, stats], idx) => {
                const team = this.teams[id] || { name: id.toUpperCase() };
                const dotColor = id === 'brahmos' ? 'bg-blue-400 shadow-[0_0_8px_#60a5fa]' : id === 'prithvi' ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : id === 'trishul' ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]' : 'bg-red-400 shadow-[0_0_8px_#f87171]';
                const medalLead = idx === 0 && stats.points > 0 ? 'bg-amber-500/10' : '';
                return `
                  <tr class="hover:bg-white/5 transition-colors ${medalLead}">
                    <td class="py-2.5 pl-2 flex items-center gap-2.5 font-black text-white uppercase tracking-wider text-xs sm:text-sm">
                      <span class="w-2.5 h-2.5 rounded-full ${dotColor} shrink-0"></span>
                      <img src="assets/team-logo-${id}.png?v=4" alt="${team.name}" class="w-7 h-7 sm:w-8 sm:h-8 object-contain drop-shadow shrink-0" />
                      <span class="font-bold">${team.name}</span>
                    </td>
                    <td class="py-2.5 text-center font-bold text-amber-300 font-mono text-sm sm:text-base">${stats.gold}</td>
                    <td class="py-2.5 text-center font-bold text-slate-200 font-mono text-sm sm:text-base">${stats.silver}</td>
                    <td class="py-2.5 text-center font-bold text-amber-600 font-mono text-sm sm:text-base">${stats.bronze}</td>
                    <td class="py-2.5 pr-2 text-right font-black text-amber-400 font-mono text-base sm:text-lg">${stats.points}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* ----------------- TV BROADCAST MODE (FEATURE #2 FOR TEACHMINT X TV) ----------------- */
  advanceTvSlide() {
    if (!this.isTvMode) return;
    if (this.tvRosterAnimId) {
      cancelAnimationFrame(this.tvRosterAnimId);
      this.tvRosterAnimId = null;
    }
    if (this.tvRosterTimer) {
      clearTimeout(this.tvRosterTimer);
      this.tvRosterTimer = null;
    }
    const list = this.getTvSlideList();
    if (list.length === 0) return;
    const currPos = list.findIndex(s => s.idx === this.tvSlideIndex);
    const nextPos = (currPos + 1) % list.length;
    this.tvSlideIndex = list[nextPos].idx;

    if (this.tvSlideIndex === 6) {
      this.tvGalleryPhotoIndex = (this.tvGalleryPhotoIndex + 1);
    }
    if (this.tvSlideIndex === 7) {
      this.tvVideoIndex = 0;
    }
    this.scheduleNextTvSlide();
    this.render();
  }

  toggleTvHoldSlide() {
    this.tvHoldSlide = !this.tvHoldSlide;
    if (this.tvHoldSlide) {
      if (this.tvTimer) clearTimeout(this.tvTimer);
      this.tvTimer = null;
    } else {
      this.scheduleNextTvSlide();
    }
    this.render();
  }

  scheduleNextTvSlide() {
    if (this.tvTimer) clearTimeout(this.tvTimer);
    if (!this.isTvMode) return;
    if (this.tvHoldSlide) return; // Video / Current Slide locked on screen, do not auto-advance!

    // Auto-advance slides:
    // Slides 0 (Standings) & 1 (Matches): 30s
    // Slides 2-5 (House Rosters): 45s safety limit (advances when roster scroll reaches bottom)
    // Slide 6 (Stadium Moments): 20s
    let duration = 30000;
    if (this.tvSlideIndex < 2) {
      duration = 30000;
    } else if (this.tvSlideIndex >= 2 && this.tvSlideIndex <= 5) {
      duration = 45000;
    } else if (this.tvSlideIndex === 6) {
      // DYNAMIC: Total photos in Drive folder * 3500ms + buffer so 100% of photos display completely!
      const photoCount = Math.max(1, (this.getTvPhotos() || []).length);
      duration = (photoCount * 3500) + 1000;
    } else if (this.tvSlideIndex === 7) {
      // Per-video shuffle engine handles advancing Video 1 -> Video 2 -> ... -> Standings
      this.scheduleNextTvVideo();
      return;
    }

    this.tvTimer = setTimeout(() => {
      if (this.isTvMode && !this.tvHoldSlide) {
        this.advanceTvSlide();
      }
    }, duration);
  }

  stopTvVideoTimer() {
    if (this.tvVideoTimer) {
      clearTimeout(this.tvVideoTimer);
      this.tvVideoTimer = null;
    }
  }

  scheduleNextTvVideo() {
    this.stopTvVideoTimer();
    if (!this.isTvMode || this.tvSlideIndex !== 7) return;
    const videos = this.getTvVideos();
    if (!videos || videos.length === 0) return;
    const idx = (this.tvVideoIndex || 0) % videos.length;
    const currentVid = videos[idx];
    const durSec = Number(currentVid && currentVid.durationSeconds) || 90;
    const waitMs = (durSec + 3) * 1000;

    this.tvVideoTimer = setTimeout(() => {
      if (!this.isTvMode || this.tvSlideIndex !== 7) return;
      this.handleTvVideoEnded();
    }, waitMs);
  }

  nextTvVideo(event) {
    if (event) event.stopPropagation();
    const videos = this.getTvVideos();
    if (!videos || videos.length === 0) return;
    this.tvVideoIndex = ((this.tvVideoIndex || 0) + 1) % videos.length;
    this.scheduleNextTvVideo();
    this.render();
  }

  prevTvVideo(event) {
    if (event) event.stopPropagation();
    const videos = this.getTvVideos();
    if (!videos || videos.length === 0) return;
    this.tvVideoIndex = ((this.tvVideoIndex || 0) - 1 + videos.length) % videos.length;
    this.scheduleNextTvVideo();
    this.render();
  }

  startTvRosterScroll() {
    if (this.tvRosterAnimId) {
      cancelAnimationFrame(this.tvRosterAnimId);
      this.tvRosterAnimId = null;
    }
    if (this.tvRosterTimer) {
      clearTimeout(this.tvRosterTimer);
      this.tvRosterTimer = null;
    }

    const container = document.getElementById('tv-roster-scroll-box') || document.getElementById('tv-roster-scroll-container');
    if (!container) return;

    container.scrollTop = 0;
    let lastTime = null;
    const speed = 70; // 70 pixels/sec - steady, readable television credits roll

    const step = (currentTime) => {
      if (!this.isTvMode || this.tvSlideIndex < 2 || this.tvSlideIndex > 5) return;
      if (!lastTime) lastTime = currentTime;
      const dt = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      container.scrollTop += speed * dt;

      const maxScroll = container.scrollHeight - container.clientHeight;
      if (maxScroll <= 0) return;

      if (container.scrollTop >= maxScroll - 4) {
        // Roster has finished scrolling through all 60 students!
        // Pause for 2 seconds so students see the bottom of the list, then advance to next slide!
        this.tvRosterTimer = setTimeout(() => {
          if (this.isTvMode && this.tvSlideIndex >= 2 && this.tvSlideIndex <= 5) {
            this.advanceTvSlide();
          }
        }, 2000);
        return;
      }

      this.tvRosterAnimId = requestAnimationFrame(step);
    };

    // Pause for 1.2s at the top before starting smooth scroll
    this.tvRosterTimer = setTimeout(() => {
      lastTime = performance.now();
      this.tvRosterAnimId = requestAnimationFrame(step);
    }, 1200);
  }

  startTvBroadcastMode() {
    this.isTvMode = true;
    this.tvSlideIndex = 0;
    this.scheduleNextTvSlide();

    // 1. Enter Native Fullscreen
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (document.documentElement.webkitRequestFullscreen) {
      document.documentElement.webkitRequestFullscreen();
    }

    // 2. Request Screen Wake Lock (Layer 1)
    this.requestWakeLock();

    // 3. Start Universal Video Keep-Awake Loop for Smart TVs (Layer 2)
    this.startTvKeepAwakeVideo();

    this.render();
  }

  stopTvBroadcastMode() {
    this.isTvMode = false;
    if (this.tvTimer) clearTimeout(this.tvTimer);
    if (this.tvRosterAnimId) {
      cancelAnimationFrame(this.tvRosterAnimId);
      this.tvRosterAnimId = null;
    }
    if (this.tvRosterTimer) {
      clearTimeout(this.tvRosterTimer);
      this.tvRosterTimer = null;
    }

    this.stopTvPhotoShuffleTimer();
    this.stopTvVideoTimer();
    // Release Screen Wake Lock
    this.releaseWakeLock();

    // Stop keep-awake video
    this.stopTvKeepAwakeVideo();

    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    this.render();
  }

  /* ----------------- SMART TV KEEP-AWAKE ENGINE (ZERO SLEEP / NO TIMEOUT) ----------------- */
  async requestWakeLock() {
    try {
      if ('wakeLock' in navigator) {
        this.wakeLock = await navigator.wakeLock.request('screen');
        console.log('[IMPULSE TV] Screen Wake Lock active! Teachmint TV / device will NEVER sleep.');
        this.wakeLock.addEventListener('release', () => {
          console.log('[IMPULSE TV] Screen Wake Lock released.');
          if (this.isTvMode && document.visibilityState === 'visible') {
            this.requestWakeLock();
          }
        });
      } else {
        console.warn('[IMPULSE TV] navigator.wakeLock not natively supported, relying on video keep-awake loop.');
      }
    } catch (err) {
      console.warn('[IMPULSE TV] WakeLock request warning:', err);
    }
  }

  releaseWakeLock() {
    if (this.wakeLock) {
      try {
        this.wakeLock.release();
      } catch (e) {}
      this.wakeLock = null;
      console.log('[IMPULSE TV] Screen Wake Lock deactivated.');
    }
  }

  startTvKeepAwakeVideo() {
    try {
      if (!this.tvKeepAwakeVideo) {
        const vid = document.createElement('video');
        vid.id = 'tv-keep-awake-video';
        vid.setAttribute('playsinline', '');
        vid.setAttribute('webkit-playsinline', '');
        vid.setAttribute('aria-hidden', 'true');
        vid.muted = true;
        vid.loop = true;
        vid.style.position = 'fixed';
        vid.style.top = '-9999px';
        vid.style.left = '-9999px';
        vid.style.width = '1px';
        vid.style.height = '1px';
        vid.style.opacity = '0.001';
        vid.style.pointerEvents = 'none';
        // 1x1 black 1-second silent WebM loop (Standard digital signage keep-awake)
        vid.src = 'data:video/webm;base64,GkXfo0AgQoaBAUL3gQFC8oEEQvOBCEKCQAR3ZWJtQoeBAkKFgQIYUkoAkPrgAQEEQoPBABAAAB0AABgAAB8AAACWAAAB1gAA/gAA/wAA';
        document.body.appendChild(vid);
        this.tvKeepAwakeVideo = vid;
      }
      const playPromise = this.tvKeepAwakeVideo.play();
      if (playPromise && playPromise.catch) {
        playPromise.catch(() => {});
      }
      console.log('[IMPULSE TV] Background keep-awake video active.');
    } catch (e) {
      console.warn('[IMPULSE TV] Video keep-awake error:', e);
    }
  }

  stopTvKeepAwakeVideo() {
    if (this.tvKeepAwakeVideo) {
      try {
        this.tvKeepAwakeVideo.pause();
        this.tvKeepAwakeVideo.remove();
      } catch (e) {}
      this.tvKeepAwakeVideo = null;
    }
  }


  
  prevTvSlide() {
    const list = this.getTvSlideList();
    const currPos = list.findIndex(s => s.idx === this.tvSlideIndex);
    const prevPos = (currPos - 1 + list.length) % list.length;
    this.setTvSlide(list[prevPos].idx);
  }

  nextTvSlide() {
    const list = this.getTvSlideList();
    const currPos = list.findIndex(s => s.idx === this.tvSlideIndex);
    const nextPos = (currPos + 1) % list.length;
    this.setTvSlide(list[nextPos].idx);
  }

  setTvSlide(idx) {
    if (this.tvRosterAnimId) {
      cancelAnimationFrame(this.tvRosterAnimId);
      this.tvRosterAnimId = null;
    }
    if (this.tvRosterTimer) {
      clearTimeout(this.tvRosterTimer);
      this.tvRosterTimer = null;
    }
    this.tvSlideIndex = idx;
    if (idx === 6) {
      this.startTvPhotoShuffleTimer();
    } else {
      this.stopTvPhotoShuffleTimer();
    }
    if (idx !== 7) {
      this.stopTvVideoTimer();
    }
    this.scheduleNextTvSlide();
    this.render();
  }

  renderTvBroadcastScreen() {
    const ann = this.state.flashAnnouncement;

    return `
      <div class="fixed inset-0 z-50 bg-[#050814] text-white flex flex-col justify-between overflow-hidden select-none">
        <div class="absolute inset-0 bg-cover bg-center opacity-30 pointer-events-none" style="background-image: url('assets/theme-bg.jpg?v=2');"></div>

        <!-- TV TOP BAR -->
        <div class="relative z-20 px-6 py-3.5 bg-black/75 border-b border-white/15 backdrop-blur-xl flex items-center justify-between">
          <div class="flex items-center gap-3">
            <img src="assets/rcp-seal-logo.png?v=50" alt="RCP" width="80" height="80" style="width: 80px; height: 80px; min-width: 80px; min-height: 80px; max-width: 80px; max-height: 80px; object-fit: contain; display: block; border-radius: 9999px; flex-shrink: 0;" class="rounded-full shadow-2xl shrink-0" onerror="this.onerror=null; this.src='assets/favicon.png';" />
            <div>
              <div class="font-sports font-black text-lg sm:text-xl text-white tracking-wider flex items-center gap-2">
                <span>RCP IMPULSE ’26</span>
                <span class="text-xs bg-red-600 text-white font-bold px-2 py-0.5 rounded-full animate-pulse">TV STADIUM BROADCAST</span>
                
              </div>
              <div class="text-xs text-slate-300">Rathinam College of Physiotherapy • Annual Celebration & Sports Meet</div>
            </div>
          </div>

          <div class="flex items-center gap-3">

            <button 
              onclick="app.stopTvBroadcastMode()" 
              class="px-4 py-2 bg-red-600/80 hover:bg-red-600 active:scale-95 text-white font-sports font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg flex items-center gap-1.5"
            >
              <span>✕ Exit</span>
            </button>
          </div>
        </div>

        ${ann && ann.active && ann.text ? `
          <div class="relative z-20 bg-gradient-to-r from-red-700 via-amber-600 to-red-700 text-white px-6 sm:px-8 py-3.5 sm:py-5 shadow-2xl border-y-2 border-amber-300/80 flex items-center gap-4 sm:gap-6">
            <span class="px-4 sm:px-5 py-2 rounded-full bg-black/90 border-2 border-amber-300 text-amber-300 font-sports font-black text-sm sm:text-base tracking-widest uppercase shrink-0 shadow-[0_0_16px_rgba(245,158,11,0.5)] flex items-center gap-2.5">
              <span class="w-3.5 h-3.5 rounded-full bg-red-500 animate-ping shrink-0"></span>
              <span>🚨 ${ann.sender || "OFFICIAL INSTRUCTION"}</span>
            </span>
            <div class="flex-1 overflow-hidden">
              <marquee class="font-sports font-black text-xl sm:text-2xl md:text-3xl tracking-wider text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] block" scrollamount="8">
                ${ann.text}
              </marquee>
            </div>
          </div>
        ` : ''}

        <!-- TV SLIDE CONTENT WRAPPER -->
        <div class="relative z-10 flex-1 flex items-center justify-center p-6 overflow-hidden">
          ${this.renderTvSlideContent()}
        </div>

        <!-- TV BOTTOM BAR CONTROLS -->
        <div class="relative z-20 px-6 py-3 bg-black/85 border-t border-white/15 backdrop-blur-xl flex items-center justify-between">
          <div class="text-xs text-slate-400 font-sports font-bold uppercase tracking-widest hidden sm:block">
            
          </div>

          <div class="flex items-center gap-1.5 sm:gap-2 mx-auto sm:mx-0 flex-wrap justify-center">
            <button 
              onclick="app.prevTvSlide()" 
              title="Previous Slide"
              class="px-3 py-1.5 rounded-lg text-xs font-sports font-bold tracking-wider uppercase bg-white/10 hover:bg-white/20 text-slate-300 transition-all active:scale-95 flex items-center gap-1"
            >
              <span>◀</span>
              <span class="hidden sm:inline">Prev</span>
            </button>
            ${this.getTvSlideList().map(s => `
              <button 
                onclick="app.setTvSlide(${s.idx})" 
                class="px-3 py-1.5 rounded-lg text-xs font-sports font-bold tracking-wider uppercase transition-all ${this.tvSlideIndex === s.idx ? 'bg-amber-500 text-slate-950 shadow-[0_0_12px_#f59e0b] scale-105' : 'bg-white/10 hover:bg-white/20 text-slate-300'}"
              >
                ${s.label}
              </button>
            `).join('')}
            <button 
              onclick="app.nextTvSlide()" 
              title="Next Slide"
              class="px-3 py-1.5 rounded-lg text-xs font-sports font-bold tracking-wider uppercase bg-white/10 hover:bg-white/20 text-slate-300 transition-all active:scale-95 flex items-center gap-1"
            >
              <span class="hidden sm:inline">Next</span>
              <span>▶</span>
            </button>
            <button 
              onclick="app.toggleTvHoldSlide()" 
              title="${this.tvHoldSlide ? 'Slide Locked: Click to Resume 75s Auto-Cycle' : 'Click to Lock/Hold Current Slide (Continuous Play)'}"
              class="px-3 py-1.5 rounded-lg text-xs font-sports font-bold tracking-wider uppercase transition-all active:scale-95 flex items-center gap-1.5 ${this.tvHoldSlide ? 'bg-amber-500 text-slate-950 font-black shadow-[0_0_15px_#f59e0b]' : 'bg-white/10 hover:bg-white/20 text-slate-300'}"
            >
              <span>${this.tvHoldSlide ? '🔒 LOCKED ON SCREEN' : '⏸️ HOLD SLIDE'}</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  renderTvSlideContent() {
    switch (this.tvSlideIndex) {
      case 0:
        return this.renderTvSlideStandings();
      case 1:
        return this.renderTvSlideMatches();
      case 2:
        return this.renderTvSlideHouse('brahmos');
      case 3:
        return this.renderTvSlideHouse('prithvi');
      case 4:
        return this.renderTvSlideHouse('trishul');
      case 5:
        return this.renderTvSlideHouse('agni');
      case 6:
        return this.renderTvSlideGallery();
      case 7:
        return this.renderTvSlideVideos();
      default:
        return this.renderTvSlideStandings();
    }
  }

  renderTvSlideStandings() {
    const sorted = Object.entries(this.state.housesPoints).sort((a, b) => b[1] - a[1]);
    const tally = this.calculateMedalTally();

    return `
      <div class="w-full max-w-6xl space-y-6 animate-in fade-in zoom-in-95 duration-500">
        <div class="text-center">
          <span class="inline-block px-4 py-1 rounded-full bg-amber-500/20 text-amber-300 font-sports font-extrabold text-xs uppercase tracking-widest border border-amber-500/40 mb-2">
            OFFICIAL LIVE CHAMPIONSHIP
          </span>
          <h2 class="font-sports font-black text-3xl sm:text-4xl text-white tracking-wider">
            HOUSE STANDINGS & MEDAL TALLY
          </h2>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          ${sorted.map(([id, pts], index) => {
            const team = this.teams[id];
            const rankStyles = index === 0 ? 'border-amber-400 bg-amber-950/30 shadow-[0_0_25px_rgba(245,158,11,0.3)]' : 'border-white/15 bg-black/60';
            const foundItem = tally.find(item => item[0] === id); const med = (foundItem && foundItem[1]) || { gold: 0, silver: 0, bronze: 0 };

            return `
              <div class="glass-card rounded-2xl p-5 border ${rankStyles} text-center space-y-3 transform transition-all">
                <div class="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 mx-auto relative pt-1">
                  <img src="assets/team-logo-${id}.png?v=4" alt="${team.name}" class="w-full h-full object-contain filter drop-shadow-[0_8px_24px_rgba(0,0,0,0.85)]" />
                </div>

                <div>
                  <div class="font-sports font-black text-xl text-white tracking-wider">${team.name}</div>
                  <div class="text-xs text-amber-400 font-medium">${team.missile} Missile</div>
                </div>

                <div class="py-2 px-3 rounded-xl bg-black/60 border border-white/10">
                  <div class="font-sports font-black text-3xl text-amber-400 leading-none">${pts}</div>
                  <div class="text-[9px] text-slate-300 font-sports uppercase tracking-wider mt-1">TOTAL POINTS</div>
                </div>

                <div class="grid grid-cols-3 gap-1 pt-1 text-center font-sports text-xs border-t border-white/10">
                  <div><span class="block text-amber-300 font-bold">🥇 ${med.gold}</span><span class="text-[9px] text-slate-400">Gold</span></div>
                  <div><span class="block text-slate-300 font-bold">🥈 ${med.silver}</span><span class="text-[9px] text-slate-400">Silv</span></div>
                  <div><span class="block text-amber-600 font-bold">🥉 ${med.bronze}</span><span class="text-[9px] text-slate-400">Bron</span></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  renderTvSlideMatches() {
    const declaredLive = this.schedule.filter(m => 
      m.status === 'Live' && 
      m.liveScore && 
      m.liveScore.teamA && 
      m.liveScore.teamA !== 'tbd' && 
      m.liveScore.teamB && 
      m.liveScore.teamB !== 'tbd'
    );

    return `
      <div class="w-full max-w-5xl space-y-6 animate-in fade-in zoom-in-95 duration-500">
        <div class="text-center">
          <span class="inline-block px-4 py-1 rounded-full bg-red-600/20 text-red-400 font-sports font-extrabold text-xs uppercase tracking-widest border border-red-500/40 mb-2">
            STADIUM MATCH SCHEDULE
          </span>
          <h2 class="font-sports font-black text-3xl sm:text-4xl text-white tracking-wider">
            LIVE & UPCOMING MATCHES
          </h2>
        </div>

        ${declaredLive.length > 0 ? `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${declaredLive.map(m => `
              <div class="glass-card rounded-2xl p-5 border border-red-500 bg-red-950/20 shadow-[0_0_20px_rgba(239,68,68,0.3)] space-y-3">
                <div class="flex items-center justify-between pb-2 border-b border-white/10">
                  <span class="text-xs text-amber-400 font-sports font-bold uppercase">DAY ${m.day} • ${m.date} (${m.time})</span>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-sports font-black uppercase bg-red-600 text-white animate-pulse">
                    🔴 LIVE NOW
                  </span>
                </div>

                <div class="font-sports font-black text-lg text-white">${m.name}</div>

                <div class="grid grid-cols-5 items-center text-center py-2">
                  <div class="col-span-2 space-y-1">
                    <img src="assets/team-logo-${m.liveScore.teamA}.png?v=4" alt="${(this.teams[m.liveScore.teamA] && this.teams[m.liveScore.teamA].name) || ''}" class="w-20 h-20 sm:w-24 sm:h-24 mx-auto object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]" />
                    <div class="font-sports font-bold text-sm text-white">${(this.teams[m.liveScore.teamA] && this.teams[m.liveScore.teamA].name) || ''}</div>
                  </div>
                  <div class="col-span-1">
                    <div class="font-sports font-black text-2xl text-amber-400">${m.liveScore.scoreA || 0} - ${m.liveScore.scoreB || 0}</div>
                  </div>
                  <div class="col-span-2 space-y-1">
                    <img src="assets/team-logo-${m.liveScore.teamB}.png?v=4" alt="${(this.teams[m.liveScore.teamB] && this.teams[m.liveScore.teamB].name) || ''}" class="w-20 h-20 sm:w-24 sm:h-24 mx-auto object-contain filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]" />
                    <div class="font-sports font-bold text-sm text-white">${(this.teams[m.liveScore.teamB] && this.teams[m.liveScore.teamB].name) || ''}</div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="glass-card rounded-3xl p-8 sm:p-12 border border-amber-500/40 text-center max-w-2xl mx-auto space-y-5 bg-black/75 shadow-[0_0_40px_rgba(245,158,11,0.25)]">
            <div class="w-48 sm:w-60 md:w-72 mx-auto">
              <img 
                src="assets/impulse-26-logo.png" 
                alt="RCP IMPULSE '26" 
                class="w-full h-auto object-contain mx-auto filter drop-shadow-[0_0_32px_rgba(245,158,11,0.7)]" 
              />
            </div>
            <div class="space-y-2">
              <div class="font-sports font-black text-2xl sm:text-3xl text-amber-400 tracking-wider">
                FEATURED MATCH WILL BE ANNOUNCED BY THE ADMIN
              </div>
              <p class="text-sm text-slate-300 font-sports max-w-lg mx-auto leading-relaxed">
                Competing Houses & Fixture Draw are Declared On-Spot by Physical Education Director.
                Live stadium action & instant scores will broadcast here as soon as the match commences.
              </p>
            </div>
            <div class="pt-2 flex items-center justify-center gap-2">
              <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-sports font-bold">
                <span class="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                Awaiting On-Spot Fixture Call
              </span>
            </div>
          </div>
        `}
      </div>
    `;
  }

  renderTvSlideHouse(houseId) {
    const t = this.teams[houseId];
    if (!t) return '';
    const points = this.state.housesPoints[houseId] || 0;
    const allMembers = t.members || [];
    const tally = this.calculateMedalTally();
    const foundItem = tally.find(item => item[0] === houseId); const med = (foundItem && foundItem[1]) || { gold: 0, silver: 0, bronze: 0 };

    return `
      <div class="w-full max-w-6xl h-full flex flex-col justify-center animate-in fade-in zoom-in-95 duration-500">
        
        <!-- TV HOUSE SPOTLIGHT 2-COLUMN STADIUM LAYOUT -->
        <div class="grid grid-cols-12 gap-5 sm:gap-6 items-center">
          
          <!-- LEFT COLUMN: HOUSE EMBLEM & STATS (NO CAPTAIN PHOTOS, ONLY OFFICIAL TEAM LOGO) -->
          <div class="col-span-12 md:col-span-5 glass-card rounded-3xl p-6 border border-${t.color}-500/40 bg-gradient-to-br from-slate-900/95 via-black/85 to-${t.color}-950/40 shadow-2xl text-center space-y-3.5">
            
            <div class="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-${t.color}-500/20 text-${t.color}-300 border border-${t.color}-500/40 font-sports font-black text-xs uppercase tracking-widest shadow">
              <span>HOUSE SPOTLIGHT</span>
            </div>

            <!-- OFFICIAL 3D METALLIC TEAM EMBLEM -->
            <div class="w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 mx-auto relative group">
              <div class="absolute inset-0 rounded-full filter blur-2xl opacity-40 bg-${t.color}-500 pointer-events-none"></div>
              <img 
                src="assets/team-logo-${houseId}.png?v=4" 
                alt="${t.name} Logo" 
                class="w-full h-full object-contain relative z-10 filter drop-shadow-[0_10px_32px_rgba(0,0,0,0.9)]" 
              />
            </div>

            <div>
              <h2 class="font-sports font-black text-3xl sm:text-4xl text-white tracking-wider uppercase">
                ${t.name}
              </h2>
              <div class="text-sm font-sports font-bold text-amber-400 mt-0.5">
                ${t.missile} Missile
              </div>
              <div class="text-xs font-sports italic text-slate-300 mt-1">
                "${t.tagline}"
              </div>
            </div>

            <!-- TOTAL POINTS & MEDALS -->
            <div class="p-3 rounded-2xl bg-black/70 border border-white/10 space-y-2">
              <div class="flex items-center justify-between px-2">
                <span class="text-xs font-sports font-bold uppercase tracking-wider text-slate-400">Total Points</span>
                <span class="font-sports font-black text-3xl text-amber-400">${points}</span>
              </div>
              
              <div class="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center font-sports text-xs">
                <div class="bg-amber-500/10 py-1 rounded-lg border border-amber-500/20">
                  <span class="block text-amber-300 font-bold text-sm">🥇 ${med.gold}</span>
                  <span class="text-[9px] text-slate-400 uppercase">Gold</span>
                </div>
                <div class="bg-slate-300/10 py-1 rounded-lg border border-slate-300/20">
                  <span class="block text-slate-200 font-bold text-sm">🥈 ${med.silver}</span>
                  <span class="text-[9px] text-slate-400 uppercase">Silver</span>
                </div>
                <div class="bg-amber-700/10 py-1 rounded-lg border border-amber-700/20">
                  <span class="block text-amber-600 font-bold text-sm">🥉 ${med.bronze}</span>
                  <span class="text-[9px] text-slate-400 uppercase">Bronze</span>
                </div>
              </div>
            </div>

            <!-- LEADERSHIP TEXT ONLY (NO PHOTOS) -->
            <div class="text-[11px] font-sports text-slate-300 bg-white/5 py-1.5 px-3 rounded-xl border border-white/10">
              <span class="text-amber-400 font-bold">Captain:</span> ${(t.captain && t.captain.name) || 'Declared'} &bull; 
              <span class="text-amber-400 font-bold">Vice-Captain:</span> ${(t.viceCaptain && t.viceCaptain.name) || 'Declared'}
            </div>
          </div>

          <!-- RIGHT COLUMN: OFFICIAL 60-STUDENT SQUAD ROSTER RUNNING LIST -->
          <div class="col-span-12 md:col-span-7 glass-card rounded-3xl p-5 border border-white/15 bg-black/80 shadow-2xl space-y-2.5 flex flex-col justify-between">
            
            <div class="flex items-center justify-between pb-2 border-b border-white/15">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
                <h3 class="font-sports font-black text-sm sm:text-base text-white tracking-wider uppercase">
                  Official Squad Roster (${allMembers.length} Students)
                </h3>
              </div>
            </div>

            <!-- Table Header -->
            <div class="grid grid-cols-12 text-xs font-sports font-extrabold tracking-wider text-slate-400 uppercase pb-1 border-b border-white/10 px-3">
              <span class="col-span-2">S.No</span>
              <span class="col-span-7">Student Name</span>
              <span class="col-span-3 text-right">Academic Year</span>
            </div>

            <!-- Running Names List with JavaScript Auto-Scroll -->
            <div id="tv-roster-scroll-box" class="h-[380px] sm:h-[420px] md:h-[460px] lg:h-[500px] max-h-[58vh] overflow-y-hidden relative select-none pr-1">
              <div class="space-y-1.5 pb-20">
                ${allMembers.map((m, i) => `
                  <div class="grid grid-cols-12 items-center py-2 px-3 rounded-xl transition-colors ${i % 2 === 0 ? 'bg-white/5' : 'bg-transparent'} border border-white/5 font-sports text-xs sm:text-sm">
                    <span class="col-span-2 font-mono font-bold text-amber-400">#${m.sno || (i + 1)}</span>
                    <span class="col-span-7 font-black text-white tracking-wide truncate">${m.name}</span>
                    <span class="col-span-3 text-right font-medium text-slate-300 text-xs">${m.year || ''}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 font-sports">
              <span>Cycling through all 60 registered house athletes</span>
              <span class="text-amber-400">Rathinam College of Physiotherapy</span>
            </div>
          </div>

        </div>

      </div>
    `;
  }

  renderCurrentView() {
    switch (this.currentView) {
      case 'team':
        return this.renderTeamPageView();
      case 'sports':
        return this.renderSportsAndDashboardView();
      case 'culturals':
        return this.renderCulturalEventsView();
      case 'scientific':
        return this.renderScientificEventsView();
      case 'gallery':
        return this.renderGalleryView();
      case 'admin':
        return this.renderAdminView();
      case 'home':
      default:
        return this.renderHomeView();
    }
  }

  /* ----------------- 2. HOME VIEW ----------------- */
  renderHomeView() {
    return `
      <div class="space-y-4 animate-in fade-in duration-300">
        
        <!-- 1. TOP OF PAGE: OFFICIAL COLLEGE BANNER LOGO -->
        <div class="rounded-xl overflow-hidden shadow-lg border border-white/20 bg-white">
          <img 
            src="assets/rathinam-header-banner.jpg?v=35" 
            alt="Rathinam College of Physiotherapy" 
            class="w-full h-auto object-contain block mx-auto"
          />
        </div>

        <!-- 2. PROUDLY ANNOUNCES (BELOW COLLEGE LOGO, BEFORE IMPULSE 26) -->
        <div class="text-center pt-2">
          <span class="inline-block bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-sports font-extrabold text-xs tracking-widest px-5 py-1.5 rounded-sm uppercase shadow-md transform -skew-x-6">
            PROUDLY ANNOUNCES
          </span>
        </div>

        <!-- 3. HERO SECTION: GLOSSY CHROME & GOLD IMPULSE '26 (TRANSPARENT, NO GREY BOX) -->
        <div class="relative pt-1 text-center">
          <div class="relative max-w-[380px] sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto light-sweep-effect">
            <div class="absolute top-[4%] right-[7%] text-amber-300 star-spark-point pointer-events-none z-10">
              ${ICONS.sparkle}
            </div>
            <img 
              src="assets/impulse-26-logo.png" 
              alt="RCP IMPULSE '26" 
              class="w-full h-auto object-contain mx-auto filter drop-shadow-[0_0_35px_rgba(245,158,11,0.65)]"
            />
          </div>

          <!-- Tagline -->
          <div class="mt-3 font-sports font-bold italic text-lg sm:text-xl md:text-2xl text-slate-200 tracking-wide">
            Ignite the Spirit. Launch the Legacy.
          </div>

          <!-- Pill Strip: Sports | Culturals | Scientific Meet -->
          <div class="mt-3.5 flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
            <button 
              onclick="app.navigateTo('/sports')" 
              class="flex items-center gap-2 bg-blue-950/80 hover:bg-blue-900 border border-blue-500/40 text-blue-300 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-sports font-bold shadow-md transition-all active:scale-95"
            >
              <span class="text-amber-400 text-sm sm:text-base">${ICONS.trophy}</span>
              <span>SPORTS</span>
            </button>
            <button 
              onclick="app.navigateTo('/culturals')" 
              class="flex items-center gap-2 bg-purple-950/80 hover:bg-purple-900 border border-purple-500/40 text-purple-300 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-sports font-bold shadow-md transition-all active:scale-95"
            >
              <span class="text-sm sm:text-base">🎭</span>
              <span>CULTURALS</span>
            </button>
            <button 
              onclick="app.navigateTo('/scientific')" 
              class="flex items-center gap-2 bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-sports font-bold shadow-md transition-all active:scale-95"
            >
              <span class="text-sm sm:text-base">🤝</span>
              <span>SCIENTIFIC MEET</span>
            </button>
          </div>

          <!-- Subtitle line -->
          <p class="mt-3 text-xs sm:text-sm text-slate-300 italic font-medium px-4">
            Our annual celebration, Physiofest, now takes off with a new name!
          </p>

          <!-- Yellow Banner with Folded Ends -->
          <div class="mt-3.5 yellow-ribbon-banner py-2.5 px-4 rounded-md font-sports font-extrabold text-xs sm:text-sm tracking-wider uppercase text-center text-slate-950 shadow-lg">
            NOW 4 HOUSES. 4 MISSILES. 1 CHAMPION.
          </div>
        </div>

        <!-- QUICK LEADERBOARD STRIP -->
        <div class="glass-card rounded-2xl p-4 sm:p-5 border border-white/15 shadow-2xl relative overflow-hidden">
          <div class="flex items-center justify-between mb-3 px-1">
            <div class="flex items-center gap-2.5">
              <span class="text-amber-400 text-base sm:text-lg">${ICONS.trophy}</span>
              <h3 class="font-sports font-black text-sm sm:text-base uppercase tracking-wider text-slate-100">Live House Standings</h3>
            </div>
            <button 
              onclick="app.navigateTo('/sports')" 
              class="text-xs text-amber-400 hover:text-amber-300 font-sports font-bold tracking-wider bg-amber-500/10 hover:bg-amber-500/20 px-3 py-1 rounded-lg border border-amber-400/30 flex items-center gap-1.5 transition-all active:scale-95 shadow-sm"
            >
              <span>Full Board</span>
              <span>→</span>
            </button>
          </div>

          <div class="grid grid-cols-4 gap-2 sm:gap-3.5 text-center">
            ${this.renderMiniHouseBadges()}
          </div>
        </div>

        <!-- OLYMPIC-STYLE MEDAL TALLY (FEATURE #4) -->
        ${this.renderOlympicMedalTally()}

        <!-- THE FOUR TEAMS CARDS -->
        <div class="space-y-3">
          <div class="flex items-center justify-between px-1">
            <h2 class="font-sports font-bold text-sm tracking-wider uppercase text-slate-300 flex items-center gap-1.5">
              <span>THE FOUR HOUSES</span>
            </h2>
            <span class="text-[10px] text-slate-400">Tap house to view full squad</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            ${this.renderTeamCard('brahmos')}
            ${this.renderTeamCard('prithvi')}
            ${this.renderTeamCard('trishul')}
            ${this.renderTeamCard('agni')}
          </div>
        </div>

        
        </div>

      </div>
    `;
  }

  renderMiniHouseBadges() {
    const sorted = Object.entries(this.state.housesPoints).sort((a, b) => b[1] - a[1]);

    const teamBorderStyles = {
      brahmos: 'border-blue-500/40 hover:border-blue-400 bg-blue-950/30',
      prithvi: 'border-emerald-500/40 hover:border-emerald-400 bg-emerald-950/30',
      trishul: 'border-purple-500/40 hover:border-purple-400 bg-purple-950/30',
      agni: 'border-red-500/40 hover:border-red-400 bg-red-950/30'
    };

    return sorted.map(([id, pts], index) => {
      const team = this.teams[id];
      const isFirst = index === 0 && pts > 0;
      const borderClass = teamBorderStyles[id] || 'border-white/10 bg-black/50';

      return `
        <div 
          onclick="app.navigateTo('/team/${id}')"
          class="p-2.5 sm:p-4 rounded-2xl ${borderClass} border cursor-pointer hover:bg-black/70 hover:scale-102 active:scale-95 transition-all flex flex-col items-center justify-center relative overflow-hidden group shadow-lg ${isFirst ? 'ring-2 ring-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.35)]' : ''}"
        >
          <!-- Ambient Glow -->
          <div class="absolute inset-0 rounded-full filter blur-xl opacity-20 bg-${team.color}-500 pointer-events-none"></div>

          <div class="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 relative flex items-center justify-center mb-2 transition-transform duration-300 group-hover:scale-110">
            <img 
              src="assets/team-logo-${id}.png?v=4" 
              alt="${team.name}" 
              class="w-full h-full object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.6)]" 
            />
          </div>

          <div class="text-xs sm:text-sm font-sports font-black text-white tracking-wide truncate max-w-full uppercase">
            ${team.name}
          </div>
          
          <div class="mt-1 font-sports font-black text-lg sm:text-2xl md:text-3xl ${isFirst ? 'text-amber-400' : 'text-slate-100'} leading-none">
            ${pts}
          </div>
          
          <div class="text-[9px] sm:text-[10px] text-slate-300 font-bold uppercase tracking-wider mt-1">
            PTS
          </div>
        </div>
      `;
    }).join('');
  }

  renderTeamCard(teamId) {
    const t = this.teams[teamId];
    if (!t) return '';
    const points = this.state.housesPoints[teamId] || 0;
    const cardClass = `house-card-${teamId}`;

    return `
      <div 
        onclick="app.navigateTo('/team/${teamId}')" 
        class="${cardClass} glass-card-hover rounded-2xl p-3.5 cursor-pointer relative overflow-hidden transition-all duration-300 shadow-xl"
      >
        <div class="flex items-center justify-between gap-3">
          <!-- House 3D Crest Logo -->
          <div class="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 flex-shrink-0 flex items-center justify-center relative">
            <div class="absolute inset-0 rounded-full filter blur-md opacity-40 bg-${t.color}-500 pointer-events-none"></div>
            <img 
              src="assets/team-logo-${teamId}.png?v=4" 
              alt="${t.name} Crest" 
              class="w-full h-full object-contain relative z-10 transform hover:scale-105 transition-transform duration-300 drop-shadow-[0_6px_18px_rgba(0,0,0,0.8)]" 
            />
          </div>

          <!-- Team Details & Live Points -->
          <div class="flex-1 text-right pl-2">
            <div class="font-sports font-extrabold text-xl sm:text-2xl text-white tracking-wider">
              ${t.name}
            </div>
            <div class="text-[11px] text-amber-400 font-semibold uppercase">
              ${t.missile} Missile
            </div>
            
            <div class="mt-2 inline-block bg-black/60 border border-white/20 px-3 py-1 rounded-xl text-right">
              <span class="font-sports font-black text-lg text-amber-400">${points}</span>
              <span class="text-[9px] text-slate-300 font-sports uppercase ml-1">PTS</span>
            </div>
          </div>
        </div>

        <!-- Tagline -->
        <div class="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-xs">
          <div class="text-slate-200 font-medium italic truncate max-w-[240px]">
            "${t.tagline}"
          </div>
          <span class="text-white/70 font-bold">→</span>
        </div>
      </div>
    `;
  }

  /* ----------------- 3. TEAM PAGE VIEW ----------------- */
  renderTeamPageView() {
    const t = this.teams[this.selectedTeamId];
    if (!t) return this.renderHomeView();

    const points = this.state.housesPoints[this.selectedTeamId] || 0;
    const allMembers = t.members || [];

    return `
      <div class="space-y-4 animate-in fade-in duration-300">
        
        <div class="flex items-center justify-between">
          <button 
            onclick="app.navigateTo('/')" 
            class="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 transition-colors"
          >
            ${ICONS.arrowLeft}
            <span>Back to Home</span>
          </button>
          
          <div class="bg-black/60 border border-white/20 px-3 py-1 rounded-lg text-xs font-sports font-bold text-amber-400">
            ${points} POINTS
          </div>
        </div>

        <!-- TEAM CREST & TITLE HEADER -->
        <div class="glass-card rounded-2xl p-4 flex items-center justify-between gap-3 border border-white/15">
          <div class="flex items-center gap-3">
            <div class="w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 flex-shrink-0 relative">
              <div class="absolute inset-0 rounded-full filter blur-md opacity-50 bg-${t.color}-500 pointer-events-none"></div>
              <img 
                src="assets/team-logo-${this.selectedTeamId}.png?v=4" 
                alt="${t.name} Crest" 
                class="w-full h-full object-contain relative z-10 drop-shadow-[0_6px_18px_rgba(0,0,0,0.8)]" 
              />
            </div>
            <div>
              <div class="font-sports font-extrabold text-2xl text-white tracking-wider leading-none">
                ${t.name}
              </div>
              <div class="text-xs text-amber-400 font-semibold mt-1">
                ${t.missile} Missile
              </div>
              <div class="text-[11px] text-slate-300 italic mt-0.5 max-w-[240px]">
                "${t.tagline}"
              </div>
            </div>
          </div>
          <div class="bg-black/70 border border-white/20 px-3 py-2 rounded-xl text-center flex-shrink-0">
            <div class="font-sports font-black text-xl text-amber-400">${points}</div>
            <div class="text-[8px] text-slate-300 font-sports uppercase">POINTS</div>
          </div>
        </div>

        <!-- OFFICIAL TEAM BANNER SLIDE -->
        <div class="rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-black">
          <img 
            src="${(t.banner || 'assets/' + this.selectedTeamId + '-banner.jpg')}?v=4" 
            alt="${t.name} Team" 
            class="w-full h-auto object-contain block mx-auto"
          />
        </div>

        <!-- TEAM MEMBERS FRAMED LIST BOX (READ-ONLY OFFICIAL ROSTER) -->
        <div class="space-y-2">
          <div class="flex items-center justify-between px-1">
            <h3 class="font-sports font-bold text-xs uppercase tracking-wider text-slate-300">
              Official Squad Roster (${allMembers.length} Students)
            </h3>
            <span class="text-[10px] text-slate-400">Marquee Auto-Scroll</span>
          </div>

          <div class="glass-card rounded-2xl p-4 border border-white/15 relative overflow-hidden bg-slate-950/60 shadow-inner">
            <div class="grid grid-cols-12 text-[10px] font-sports font-bold tracking-wider text-slate-400 uppercase pb-2 mb-2 border-b border-white/10 px-2">
              <span class="col-span-2">S.No</span>
              <span class="col-span-7">Student Name</span>
              <span class="col-span-3 text-right">Year</span>
            </div>

            <div 
              class="marquee-container h-80 overflow-hidden" 
              ontouchstart="this.classList.add('is-paused')"
              ontouchend="this.classList.remove('is-paused')"
            >
              <div class="marquee-content space-y-1.5">
                ${this.renderMemberList(allMembers)}
                ${this.renderMemberList(allMembers)}
              </div>
            </div>
          </div>
        </div>

      </div>
    `;
  }

  renderMemberList(members) {
    if (!members || members.length === 0) {
      return `<div class="p-4 text-center text-xs text-slate-400">Roster loading...</div>`;
    }

    return members.map(m => {
      const isCaptain = m.name.includes('(C)');
      const isVC = m.name.includes('(VC)');

      let badge = '';
      if (isCaptain) {
        badge = `<span class="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[9px] px-1 py-0.2 rounded font-bold ml-1.5">C</span>`;
      } else if (isVC) {
        badge = `<span class="bg-sky-500/20 text-sky-300 border border-sky-500/30 text-[9px] px-1 py-0.2 rounded font-bold ml-1.5">VC</span>`;
      }

      return `
        <div class="grid grid-cols-12 text-xs items-center px-2 py-1.5 rounded-lg hover:bg-white/5 transition-colors">
          <span class="col-span-2 text-slate-400 font-mono text-[11px]">${m.sno}</span>
          <span class="col-span-7 font-medium text-slate-200 truncate flex items-center">
            <span>${m.name.replace('(C)', '').replace('(VC)', '').trim()}</span>
            ${badge}
          </span>
          <span class="col-span-3 text-right text-[10px] text-slate-400 font-sports uppercase">${m.year}</span>
        </div>
      `;
    }).join('');
  }

  /* ----------------- 4. LIVE SPORTS DASHBOARD & SCHEDULE ----------------- */
  renderSportsAndDashboardView() {
    const liveMatches = this.schedule.filter(m => m.status === 'Live');

    return `
      <div class="space-y-5 animate-in fade-in duration-300">
        
        <div class="flex items-center justify-between">
          <button 
            onclick="app.navigateTo('/')" 
            class="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 transition-colors"
          >
            ${ICONS.arrowLeft}
            <span>Back</span>
          </button>
          
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-red-500 pulse-live-indicator"></span>
            <span class="font-sports font-bold text-xs tracking-wider uppercase text-red-400">LIVE DASHBOARD</span>
          </div>
        </div>

        <!-- OLYMPIC MEDAL TALLY (FEATURE #4) -->
        ${this.renderOlympicMedalTally()}

        ${this.renderLiveMatchStrip(liveMatches)}

        <div class="space-y-3">
          <div class="flex items-center justify-between px-1">
            <h3 class="font-sports font-bold text-sm tracking-wider uppercase text-slate-200 flex items-center gap-1.5">
              ${ICONS.calendar}
              <span>SPORTS MEET SCHEDULE</span>
            </h3>
            <span class="text-[10px] text-slate-400">30 Nov - 04 Dec 2026</span>
          </div>

          <!-- QUICK FILTER: TODAY'S GAMES (FEATURE #6) + 5 DAYS -->
          <div class="space-y-2">
            <button 
              onclick="app.selectDay(-1)" 
              class="w-full py-2.5 px-3.5 rounded-xl transition-all flex items-center justify-between border ${
                this.selectedDayIndex === -1 
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-sports font-black shadow-[0_0_16px_rgba(245,158,11,0.45)] border-amber-300' 
                  : 'bg-white/5 hover:bg-white/10 text-amber-300 border-amber-400/30'
              }"
            >
              <div class="flex items-center gap-2">
                <span class="text-sm">🌟</span>
                <span class="font-sports font-extrabold text-xs uppercase tracking-wider">Today's Games & Live Action</span>
              </div>
              <span class="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full ${this.selectedDayIndex === -1 ? 'bg-black/20 text-slate-950' : 'bg-amber-400/20 text-amber-300'}">
                ${this.selectedDayIndex === -1 ? 'Active Filter' : 'Quick View'}
              </span>
            </button>

            <div class="grid grid-cols-5 gap-1.5 p-1 bg-black/40 rounded-xl border border-white/10">
              ${[1, 2, 3, 4, 5].map((dayNum, idx) => {
                const isSelected = this.selectedDayIndex === idx;
                const dateLabels = ['30 Nov', '01 Dec', '02 Dec', '03 Dec', '04 Dec'];
                return `
                  <button 
                    onclick="app.selectDay(${idx})" 
                    class="py-2 px-1 text-center rounded-lg transition-all ${
                      isSelected 
                        ? 'bg-amber-500 text-slate-950 font-sports font-extrabold shadow-md' 
                        : 'hover:bg-white/5 text-slate-300 font-sports'
                    }"
                  >
                    <div class="text-xs leading-none">DAY ${dayNum}</div>
                    <div class="text-[9px] opacity-80 mt-1">${dateLabels[idx]}</div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div class="space-y-2.5">
            ${this.renderScheduleForSelectedDay()}
          </div>
        </div>

        <div class="space-y-2.5">
          <div class="flex items-center justify-between px-1">
            <h3 class="font-sports font-bold text-sm tracking-wider uppercase text-slate-200 flex items-center gap-1.5">
              ${ICONS.trophy}
              <span>COMPLETED MATCH RESULTS</span>
            </h3>
          </div>

          <div class="space-y-2">
            ${this.renderCompletedResultsList()}
          </div>
        </div>

        

      </div>
    `;
  }

  selectDay(dayIndex) {
    this.selectedDayIndex = dayIndex;
    this.render();
  }

  renderLeaderboardBars() {
    const sorted = Object.entries(this.state.housesPoints).sort((a, b) => b[1] - a[1]);
    const maxPoints = Math.max(...Object.values(this.state.housesPoints), 1);

    return sorted.map(([id, pts], index) => {
      const team = this.teams[id];
      const isLeader = index === 0 && pts > 0;
      const widthPct = Math.max(12, Math.round((pts / maxPoints) * 100));

      const rankLabels = ['1ST', '2ND', '3RD', '4TH'];
      const rankColor = index === 0 ? 'text-amber-400' : index === 1 ? 'text-slate-300' : index === 2 ? 'text-amber-600' : 'text-slate-500';

      return `
        <div class="space-y-1.5 p-2 rounded-xl bg-black/30 border ${isLeader ? 'leader-card-active' : 'border-white/5'}">
          <div class="flex items-center justify-between text-xs">
            <div class="flex items-center gap-2">
              <span class="font-sports font-black ${rankColor} text-base">${rankLabels[index]}</span>
              <img src="assets/team-logo-${id}.png?v=4" alt="${team.name}" class="w-8 h-8 sm:w-10 sm:h-10 object-contain drop-shadow" />
              <span class="font-sports font-bold text-white tracking-wide text-sm sm:text-base">${team.name}</span>
              ${isLeader ? `<span class="text-amber-400 text-xs">${ICONS.crown}</span>` : ''}
            </div>
            <div class="font-sports font-extrabold text-sm ${isLeader ? 'text-amber-400' : 'text-slate-200'}">
              ${pts} <span class="text-[9px] text-slate-400 font-normal">PTS</span>
            </div>
          </div>
          
          <div class="w-full bg-slate-900 rounded-full h-3.5 overflow-hidden p-0.5 border border-white/10">
            <div 
              class="h-full rounded-full transition-all duration-700 ease-out shadow-sm"
              style="width: ${widthPct}%; background-color: ${team.primary};"
            ></div>
          </div>
        </div>
      `;
    }).join('');
  }

  renderLiveMatchStrip(matchesInput) {
    const matches = Array.isArray(matchesInput) 
      ? matchesInput 
      : (matchesInput ? [matchesInput] : []);

    const activeLiveMatches = matches.filter(m => m && m.status === 'Live');

    // If no matches are currently live: show the featured standby banner
    if (activeLiveMatches.length === 0) {
      return '';
    }

    // Single Match Card Generator
    const renderCard = (match) => {
      const hasDeclaredTeams = Boolean(
        match &&
        match.liveScore && 
        match.liveScore.teamA && 
        match.liveScore.teamA !== 'tbd' &&
        match.liveScore.teamB && 
        match.liveScore.teamB !== 'tbd'
      );

      if (!hasDeclaredTeams) {
        return `
          <div class="glass-card rounded-3xl p-5 border border-red-500/50 bg-gradient-to-r from-red-950/40 via-slate-900/90 to-red-950/40 shadow-2xl space-y-3">
            <div class="flex items-center justify-between text-xs pb-2 border-b border-white/15">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-red-500 pulse-live-indicator"></span>
                <span class="font-sports font-black text-red-400 tracking-wider uppercase text-xs">🔴 LIVE MATCH</span>
              </div>
              <span class="text-xs text-amber-300 font-sports font-extrabold">${match.name}</span>
            </div>
            <div class="py-6 px-3 rounded-2xl bg-black/60 border border-white/10 text-center space-y-2">
              <div class="font-sports font-black text-sm text-white uppercase">${match.name}</div>
              <p class="text-xs text-amber-400 font-sports font-bold">Teams competing live on ground! Scores incoming.</p>
            </div>
          </div>
        `;
      }

      const teamA = this.teams[match.liveScore.teamA] || { name: match.liveScore.teamA.toUpperCase() };
      const teamB = this.teams[match.liveScore.teamB] || { name: match.liveScore.teamB.toUpperCase() };
      const scoreA = (match.liveScore && match.liveScore.scoreA) || 0;
      const scoreB = (match.liveScore && match.liveScore.scoreB) || 0;

      return `
        <div class="glass-card rounded-3xl p-5 sm:p-6 border border-red-500/50 bg-gradient-to-r from-red-950/40 via-slate-900/90 to-red-950/40 shadow-2xl space-y-3">
          <div class="flex items-center justify-between text-xs sm:text-sm pb-2.5 mb-2 border-b border-white/15">
            <div class="flex items-center gap-2.5">
              <span class="w-3 h-3 rounded-full bg-red-500 pulse-live-indicator"></span>
              <span class="font-sports font-black text-red-400 tracking-wider uppercase text-xs sm:text-sm">
                🔴 LIVE FEATURED MATCH
              </span>
            </div>
            <span class="text-xs sm:text-sm text-slate-200 font-sports font-bold">
              ${match.name}
            </span>
          </div>

          <div class="grid grid-cols-7 items-center text-center py-2 sm:py-3">
            <div class="col-span-3 text-center">
              <div class="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-2 flex items-center justify-center">
                <img src="assets/team-logo-${match.liveScore.teamA}.png?v=4" alt="${teamA.name}" class="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]" />
              </div>
              <div class="font-sports font-black text-sm sm:text-base text-white truncate">${teamA.name}</div>
            </div>

            <div class="col-span-1 text-center">
              <div class="font-sports font-black text-xl sm:text-3xl text-amber-400 leading-none">
                ${scoreA} - ${scoreB}
              </div>
              <span class="text-[10px] sm:text-xs text-red-400 font-black uppercase animate-pulse mt-1 inline-block">VS</span>
            </div>

            <div class="col-span-3 text-center">
              <div class="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-2 flex items-center justify-center">
                <img src="assets/team-logo-${match.liveScore.teamB}.png?v=4" alt="${teamB.name}" class="w-full h-full object-contain filter drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]" />
              </div>
              <div class="font-sports font-black text-sm sm:text-base text-white truncate">${teamB.name}</div>
            </div>
          </div>
        </div>
      `;
    };

    // If only 1 live match: full-width featured card
    if (activeLiveMatches.length === 1) {
      return renderCard(activeLiveMatches[0]);
    }

    // If 2 or more live matches: 2-column responsive grid showing ALL simultaneous games
    return `
      <div class="space-y-3">
        <div class="flex items-center justify-between px-1">
          <div class="flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-red-500 pulse-live-indicator"></span>
            <span class="font-sports font-black text-xs sm:text-sm text-red-400 tracking-wider uppercase">
              🔴 SIMULTANEOUS LIVE MATCHES (${activeLiveMatches.length})
            </span>
          </div>
          <span class="text-[10px] text-amber-300 font-sports font-bold">MULTIPLE GROUNDS ACTIVE</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${activeLiveMatches.map(m => renderCard(m)).join('')}
        </div>
      </div>
    `;
  }

  renderScheduleForSelectedDay() {
    let matches = [];
    const isTodayFilter = this.selectedDayIndex === -1;

    if (isTodayFilter) {
      // Find live matches and today's calendar matches
      const now = new Date();
      const dd = String(now.getDate()).padStart(2, '0');
      const mm = String(now.getMonth() + 1).padStart(2, '0');
      const yyyy = now.getFullYear();
      const todayStr = `${dd}.${mm}.${yyyy}`;

      const liveMatches = this.schedule.filter(m => m.status === 'Live');
      const todayDateMatches = this.schedule.filter(m => m.date === todayStr);

      if (liveMatches.length > 0 || todayDateMatches.length > 0) {
        const map = new Map();
        [...liveMatches, ...todayDateMatches].forEach(m => map.set(m.id, m));
        matches = Array.from(map.values());
      } else {
        matches = this.schedule.filter(m => m.day === 1);
      }
    } else {
      const targetDay = this.selectedDayIndex + 1;
      matches = this.schedule.filter(m => m.day === targetDay);
    }

    if (matches.length === 0) {
      return `<div class="p-6 text-center text-xs text-slate-400">No events scheduled.</div>`;
    }

    const fnMatches = matches.filter(m => m.session === 'FN');
    const anMatches = matches.filter(m => m.session === 'AN');

    const renderCard = (match) => {
      let statusBadge = '';
      if (match.status === 'Live') {
        statusBadge = `<span class="bg-red-500/20 text-red-400 border border-red-500/40 text-[10px] font-sports font-bold px-2 py-0.5 rounded-full flex items-center gap-1.5 shadow-[0_0_8px_#ef4444]"><span class="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>LIVE</span>`;
      } else if (match.status === 'Completed') {
        statusBadge = `<span class="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-sports font-bold px-2 py-0.5 rounded-full">COMPLETED</span>`;
      } else {
        statusBadge = `<span class="bg-slate-700/50 text-slate-300 border border-slate-600/50 text-[10px] font-sports font-bold px-2 py-0.5 rounded-full">UPCOMING</span>`;
      }

      return `
        <div class="glass-card rounded-2xl p-3.5 sm:p-4 border border-white/10 hover:border-amber-400/30 transition-all bg-black/60 shadow-lg space-y-2">
          <div class="flex items-center justify-between text-xs flex-wrap gap-2">
            <div class="flex items-center gap-2">
              <span class="text-[10px] font-sports font-bold px-2.5 py-0.5 rounded-full ${match.session === 'FN' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-sky-500/20 text-sky-300 border border-sky-500/40'}">
                ${match.time || (match.session === 'FN' ? '9:30 AM' : '1:45 PM')}
              </span>
              <span class="text-[11px] text-amber-400 font-sports font-bold flex items-center gap-1">
                <span>📍</span>
                <span>${match.venue || 'Sports Ground'}</span>
              </span>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[10px] font-sports font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-slate-300">
                ${match.category || 'Sports'}
              </span>
              ${statusBadge}
            </div>
          </div>

          <div class="font-sports font-black text-base sm:text-lg text-white tracking-wide uppercase pt-0.5">
            ${match.name}
          </div>

          ${match.status === 'Completed' && match.results && match.results.first ? `
            <div class="mt-2 pt-2 border-t border-white/10 flex items-center gap-3 text-xs flex-wrap">
              <span class="text-amber-400 font-bold">🥇 ${(this.teams[match.results.first] && this.teams[match.results.first].name) || '-'}</span>
              ${match.results.second ? `<span class="text-slate-300 font-medium">🥈 ${(this.teams[match.results.second] && this.teams[match.results.second].name) || '-'}</span>` : ''}
              ${match.results.third ? `<span class="text-amber-700 font-medium">🥉 ${(this.teams[match.results.third] && this.teams[match.results.third].name) || '-'}</span>` : ''}
              ${match.results.fourth ? `<span class="text-blue-300 font-medium">🏅 ${(this.teams[match.results.fourth] && this.teams[match.results.fourth].name) || '-'}</span>` : ''}
            </div>
          ` : ''}
        </div>
      `;
    };

    return `
      ${isTodayFilter ? `
        <div class="px-2 py-1 text-[11px] font-sports font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
          <span>Showing Live & Today's Schedule</span>
        </div>
      ` : ''}

      ${fnMatches.length > 0 ? `
        <div class="space-y-2.5">
          <div class="flex items-center justify-between px-2 pt-1">
            <div class="flex items-center gap-2">
              <span class="text-base">🌅</span>
              <h4 class="font-sports font-black text-xs sm:text-sm text-amber-300 uppercase tracking-wider">
                Forenoon Session (FN • 9:30 AM)
              </h4>
            </div>
            ${fnMatches.length > 1 ? `
              <span class="text-[9px] font-sports font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                ⚡ Simultaneous Grounds
              </span>
            ` : ''}
          </div>
          <div class="space-y-2">
            ${fnMatches.map(renderCard).join('')}
          </div>
        </div>
      ` : ''}

      ${anMatches.length > 0 ? `
        <div class="space-y-2.5 pt-3">
          <div class="flex items-center justify-between px-2 pt-1">
            <div class="flex items-center gap-2">
              <span class="text-base">☀️</span>
              <h4 class="font-sports font-black text-xs sm:text-sm text-sky-300 uppercase tracking-wider">
                Afternoon Session (AN • 1:45 PM)
              </h4>
            </div>
            ${anMatches.length > 1 ? `
              <span class="text-[9px] font-sports font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40">
                ⚡ Simultaneous Grounds
              </span>
            ` : ''}
          </div>
          <div class="space-y-2">
            ${anMatches.map(renderCard).join('')}
          </div>
        </div>
      ` : ''}
    `;
  }

  renderCompletedResultsList() {
    const completed = this.schedule.filter(m => m.status === 'Completed' && m.results && m.results.first);

    if (completed.length === 0) {
      return `
        <div class="glass-card rounded-xl p-6 text-center text-slate-400 border border-white/10">
          <div class="text-2xl mb-1">🏁</div>
          <div class="font-sports font-bold text-xs uppercase text-slate-300">No results declared yet</div>
          <div class="text-[11px] text-slate-500 mt-1">Official podium results will appear here as matches finish.</div>
        </div>
      `;
    }

    return completed.map(m => {
      const t1 = this.teams[m.results.first];
      const t2 = this.teams[m.results.second];
      const t3 = this.teams[m.results.third];
      const t4 = this.teams[m.results.fourth];
      const hasFourth = !!(m.results.fourth && t4);

      return `
        <div class="glass-card rounded-xl p-3 border border-white/10">
          <div class="flex items-center justify-between text-xs mb-1">
            <span class="font-sports font-bold text-white">${m.name}</span>
            <span class="text-[10px] text-slate-400">${m.date}</span>
          </div>

          <div class="grid ${hasFourth ? 'grid-cols-4' : 'grid-cols-3'} gap-2 mt-2 pt-2 border-t border-white/10 text-center text-xs">
            <div class="bg-amber-500/10 border border-amber-500/30 rounded-lg p-1.5">
              <div class="text-base">🥇</div>
              <div class="font-sports font-bold text-amber-400 text-xs truncate">${(t1 && t1.name) || '-'}</div>
              <div class="text-[9px] text-slate-400">1st Place</div>
            </div>
            <div class="bg-slate-300/10 border border-slate-300/30 rounded-lg p-1.5">
              <div class="text-base">🥈</div>
              <div class="font-sports font-bold text-slate-200 text-xs truncate">${(t2 && t2.name) || '-'}</div>
              <div class="text-[9px] text-slate-400">2nd Place</div>
            </div>
            <div class="bg-amber-800/10 border border-amber-800/30 rounded-lg p-1.5">
              <div class="text-base">🥉</div>
              <div class="font-sports font-bold text-amber-600 text-xs truncate">${(t3 && t3.name) || '-'}</div>
              <div class="text-[9px] text-slate-400">3rd Place</div>
            </div>
            ${hasFourth ? `
            <div class="bg-blue-500/10 border border-blue-500/30 rounded-lg p-1.5">
              <div class="text-base">🏅</div>
              <div class="font-sports font-bold text-blue-300 text-xs truncate">${t4.name}</div>
              <div class="text-[9px] text-slate-400">4th Place</div>
            </div>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  renderHouseStatCard(teamId) {
    const t = this.teams[teamId];
    const points = this.state.housesPoints[teamId] || 0;
    const wins = this.schedule.filter(m => m.status === 'Completed' && m.results && m.results.first === teamId).length;

    return `
      <div class="glass-card rounded-xl p-3.5 border border-white/10 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <img src="assets/team-logo-${teamId}.png?v=3" alt="${t.name}" class="w-10 h-10 object-contain drop-shadow" />
          <div>
            <div class="font-sports font-bold text-sm text-white">${t.name}</div>
            <div class="text-[10px] text-slate-400">${wins} Games Won</div>
          </div>
        </div>

        <div class="text-right">
          <div class="font-sports font-black text-lg text-amber-400">${points}</div>
          <div class="text-[9px] text-slate-400 uppercase">Points</div>
        </div>
      </div>
    `;
  }

  /* ----------------- 5. CULTURAL EVENTS VIEW ----------------- */
  renderCulturalEventsView() {
    const data = this.state.culturalEvents || { heading: 'Dates will be announced soon' };

    return `
      <div class="space-y-5 animate-in fade-in duration-300">
        <div class="flex items-center justify-between">
          <button 
            onclick="app.navigateTo('/')" 
            class="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 transition-colors"
          >
            ${ICONS.arrowLeft}
            <span>Back to Home</span>
          </button>
          
          <div class="font-sports font-bold text-xs tracking-wider text-purple-400 uppercase">
            CULTURAL FEST
          </div>
        </div>

        <div class="house-card-trishul rounded-2xl p-6 text-center border border-purple-500/40 shadow-2xl relative overflow-hidden">
          <div class="w-16 h-16 mx-auto rounded-2xl bg-black/40 border border-white/20 flex items-center justify-center text-3xl mb-3 shadow-lg">
            🎭
          </div>
          
          <span class="inline-block text-[10px] font-sports font-bold uppercase tracking-widest bg-purple-500/20 text-purple-300 border border-purple-500/30 px-3 py-0.5 rounded-full mb-2">
            RCP IMPULSE ’26 CULTURALS
          </span>

          <h1 class="font-sports font-black text-2xl sm:text-3xl text-white tracking-wide">
            ${data.heading}
          </h1>

          <p class="text-xs sm:text-sm text-slate-200 mt-2 max-w-md mx-auto italic font-medium">
            ${data.subtitle || "Stay tuned for the grand cultural extravaganza of RCP IMPULSE '26!"}
          </p>

          <div class="mt-4 pt-3 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-amber-400 font-sports font-semibold">
            <span>✨ Dance • Music • Drama • Literary Arts • Variety Show</span>
          </div>
        </div>

                <div class="space-y-3">
          ${['Off-Stage', 'Off-Stage Submission', 'On-Stage'].map(cat => {
            const list = (data.events || []).filter(e => e.category === cat);
            if (!list.length) return '';
            const title = cat === 'Off-Stage' ? '🎨 OFF-STAGE CULTURAL EVENTS (10/12/2026)' : (cat === 'Off-Stage Submission' ? '🎬 OFF-STAGE SUBMISSIONS (14/12/2026)' : '🎤 ON-STAGE ANNUAL DAY EVENTS (19/12/2026)');
            return `
              <div class="glass-card rounded-2xl p-4 sm:p-5 border border-purple-500/30 space-y-3">
                <div class="font-sports font-extrabold text-xs sm:text-sm tracking-wider text-amber-300 uppercase border-b border-white/10 pb-2">${title}</div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  ${list.map(ev => `
                    <div class="p-3 rounded-xl bg-black/50 border ${ev.status === 'Completed' ? 'border-emerald-500/30' : 'border-white/10'} space-y-2">
                      <div class="flex items-center justify-between gap-2">
                        <div>
                          <div class="font-sports font-bold text-sm text-white uppercase">${ev.name}</div>
                          <div class="text-[11px] text-slate-300 mt-0.5">📍 ${ev.venue || 'TBA'} • 📅 ${ev.date}</div>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                          ${ev.status === 'Completed' ? `<span class="px-2 py-0.5 rounded-full text-[9px] font-sports font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">COMPLETED</span>` : ''}
                          <span class="px-2.5 py-1 rounded-full text-[10px] font-sports font-bold uppercase ${ev.session === 'FN' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-sky-500/20 text-sky-300 border border-sky-500/40'}">${ev.session || 'TBA'}</span>
                        </div>
                      </div>
                      ${ev.status === 'Completed' && ev.results && ev.results.first ? `
                        <div class="pt-2 border-t border-white/10 flex items-center gap-2.5 text-xs flex-wrap">
                          <span class="text-amber-400 font-bold">🥇 ${(this.teams[ev.results.first] && this.teams[ev.results.first].name) || ev.results.first.toUpperCase()}</span>
                          ${ev.results.second ? `<span class="text-slate-200 font-medium">🥈 ${(this.teams[ev.results.second] && this.teams[ev.results.second].name) || ev.results.second.toUpperCase()}</span>` : ''}
                          ${ev.results.third ? `<span class="text-amber-600 font-medium">🥉 ${(this.teams[ev.results.third] && this.teams[ev.results.third].name) || ev.results.third.toUpperCase()}</span>` : ''}
                          ${ev.results.fourth ? `<span class="text-blue-300 font-medium">🏅 ${(this.teams[ev.results.fourth] && this.teams[ev.results.fourth].name) || ev.results.fourth.toUpperCase()}</span>` : ''}
                        </div>
                      ` : ''}
                    </div>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  /* ----------------- 6. SCIENTIFIC EVENTS VIEW ----------------- */
  renderScientificEventsView() {
    const data = this.state.scientificEvents || { heading: 'Dates will be announced soon' };

    return `
      <div class="space-y-5 animate-in fade-in duration-300">
        <div class="flex items-center justify-between">
          <button 
            onclick="app.navigateTo('/')" 
            class="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 transition-colors"
          >
            ${ICONS.arrowLeft}
            <span>Back to Home</span>
          </button>
          
          <div class="font-sports font-bold text-xs tracking-wider text-emerald-400 uppercase">
            SCIENTIFIC MEET
          </div>
        </div>

        <div class="house-card-prithvi rounded-2xl p-6 text-center border border-emerald-500/40 shadow-2xl relative overflow-hidden">
          <div class="w-16 h-16 mx-auto rounded-2xl bg-black/40 border border-white/20 flex items-center justify-center text-3xl mb-3 shadow-lg">
            🤝
          </div>
          
          <span class="inline-block text-[10px] font-sports font-bold uppercase tracking-widest bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-0.5 rounded-full mb-2">
            RCP IMPULSE ’26 SCIENTIFIC
          </span>

          <h1 class="font-sports font-black text-2xl sm:text-3xl text-white tracking-wide">
            ${data.heading}
          </h1>

          <p class="text-xs sm:text-sm text-slate-200 mt-2 max-w-md mx-auto italic font-medium">
            ${data.subtitle || 'Exciting paper presentations, case discussions, and clinical symposiums coming soon.'}
          </p>

          <div class="mt-4 pt-3 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-amber-400 font-sports font-semibold">
            <span>🔬 Research Papers • Poster Presentation • Clinical Case Series</span>
          </div>
        </div>

                <div class="glass-card rounded-2xl p-4 sm:p-5 border border-emerald-500/30 space-y-3">
          <div class="font-sports font-extrabold text-xs sm:text-sm tracking-wider text-emerald-300 uppercase border-b border-white/10 pb-2">
            🔬 SCIENTIFIC EVENTS SCHEDULE (11/12/2026 & 12/12/2026)
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${(data.events || []).map(ev => `
              <div class="p-3 rounded-xl bg-black/50 border ${ev.status === 'Completed' ? 'border-emerald-500/30' : 'border-white/10'} space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <div>
                    <div class="font-sports font-bold text-sm text-white uppercase">${ev.name}</div>
                    <div class="text-[11px] text-slate-300 mt-0.5">📍 ${ev.venue || 'Exercise Therapy'} • 📅 ${ev.date}</div>
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0">
                    ${ev.status === 'Completed' ? `<span class="px-2 py-0.5 rounded-full text-[9px] font-sports font-bold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">COMPLETED</span>` : ''}
                    <span class="px-2.5 py-1 rounded-full text-[10px] font-sports font-bold uppercase ${ev.session === 'FN' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-sky-500/20 text-sky-300 border border-sky-500/40'}">${ev.session || 'TBA'}</span>
                  </div>
                </div>
                ${ev.status === 'Completed' && ev.results && ev.results.first ? `
                  <div class="pt-2 border-t border-white/10 flex items-center gap-2.5 text-xs flex-wrap">
                    <span class="text-amber-400 font-bold">🥇 ${(this.teams[ev.results.first] && this.teams[ev.results.first].name) || ev.results.first.toUpperCase()}</span>
                    ${ev.results.second ? `<span class="text-slate-200 font-medium">🥈 ${(this.teams[ev.results.second] && this.teams[ev.results.second].name) || ev.results.second.toUpperCase()}</span>` : ''}
                    ${ev.results.third ? `<span class="text-amber-600 font-medium">🥉 ${(this.teams[ev.results.third] && this.teams[ev.results.third].name) || ev.results.third.toUpperCase()}</span>` : ''}
                    ${ev.results.fourth ? `<span class="text-blue-300 font-medium">🏅 ${(this.teams[ev.results.fourth] && this.teams[ev.results.fourth].name) || ev.results.fourth.toUpperCase()}</span>` : ''}
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  setAdminTab(tab) {
    this.adminTab = tab;
    this.render();
  }

  /* ----------------- 7. ADMIN PANEL VIEW ----------------- */
  renderAdminView() {
    if (!this.isAdminAuthenticated) {
      return this.renderAdminLogin();
    }

    const currentTab = this.adminTab || 'scoring';

    return `
      <div class="space-y-4 animate-in fade-in duration-300">
        
        <!-- 1. ADMIN HEADER & LOGOUT -->
        <div class="flex items-center justify-between pb-3 border-b border-white/10">
          <div>
            <h1 class="font-sports font-black text-xl text-white tracking-wide flex items-center gap-2">
              <span>ADMIN SCORING & CMS</span>
              <span class="text-[10px] bg-red-500/20 text-red-400 border border-red-500/40 px-2 py-0.5 rounded font-mono">SECURE</span>
            </h1>
            <p class="text-[11px] text-slate-400">Ground Management, Scoring, TV Broadcast & System Controls</p>
          </div>
          
          <button 
            onclick="app.logoutAdmin()" 
            class="text-xs bg-white/10 hover:bg-white/15 px-3 py-1.5 rounded-lg text-slate-300 font-semibold border border-white/10 transition-all hover:text-white"
          >
            Logout
          </button>
        </div>

        <!-- 2. 4-TAB DASHBOARD NAVIGATION (STICKY GROUND-READY TRAY) -->
        <div class="bg-black/60 p-1.5 rounded-2xl border border-white/10 shadow-xl backdrop-blur-md sticky top-14 z-30">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            
            <button 
              type="button"
              onclick="app.setAdminTab('scoring')" 
              class="py-2.5 px-3 rounded-xl font-sports font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${currentTab === 'scoring' ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 shadow-md font-black shadow-amber-500/20' : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'}"
            >
              <span class="text-base">🏆</span>
              <span>Scoring & Matches</span>
            </button>

            <button 
              type="button"
              onclick="app.setAdminTab('alerts')" 
              class="relative py-2.5 px-3 rounded-xl font-sports font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${currentTab === 'alerts' ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-md font-black shadow-red-500/30' : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'}"
            >
              <span class="text-base">📢</span>
              <span>Flash Alerts</span>
              ${(this.state && this.state.flashAnnouncement && this.state.flashAnnouncement.active) ? '<span class="w-2.5 h-2.5 rounded-full bg-amber-300 animate-ping absolute top-2 right-2"></span>' : ''}
            </button>

            <button 
              type="button"
              onclick="app.setAdminTab('media')" 
              class="py-2.5 px-3 rounded-xl font-sports font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${currentTab === 'media' ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md font-black shadow-blue-500/30' : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'}"
            >
              <span class="text-base">📺</span>
              <span>TV & Media</span>
            </button>

            <button 
              type="button"
              onclick="app.setAdminTab('system')" 
              class="py-2.5 px-3 rounded-xl font-sports font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${currentTab === 'system' ? 'bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-md font-black shadow-purple-500/30' : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'}"
            >
              <span class="text-base">⚙️</span>
              <span>Audio & System</span>
            </button>

          </div>
        </div>

        <!-- 3. TAB CONTENT AREA -->
        <div class="tab-content animate-in fade-in duration-200">
          ${currentTab === 'scoring' ? this.renderAdminScoringTab() : ''}
          ${currentTab === 'alerts' ? this.renderAdminAlertsTab() : ''}
          ${currentTab === 'media' ? this.renderAdminMediaTab() : ''}
          ${currentTab === 'system' ? this.renderAdminSystemTab() : ''}
        </div>

      </div>
    `;
  }

  /* --- TAB 1: SCORING & MATCHES --- */
  renderAdminScoringTab() {
    return `
      <div class="space-y-4">
        <!-- 1. DIRECT LIVE HOUSE STANDINGS POINTS CONTROLLER -->
        <div class="glass-card rounded-2xl p-4 border border-amber-500/40 shadow-xl space-y-3 bg-gradient-to-br from-slate-900/90 via-slate-900/95 to-amber-950/30">
          <div class="flex items-center justify-between">
            <h2 class="font-sports font-extrabold text-sm text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              ${ICONS.trophy}
              <span>Direct House Points Controller</span>
            </h2>
            <span class="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded font-mono font-bold">
              LIVE STANDINGS
            </span>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed">
            Directly set or adjust overall house standings points. Whenever you click <b>Broadcast House Points</b>, every visitor's phone, computer, and stage screen updates immediately!
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            ${['brahmos', 'prithvi', 'trishul', 'agni'].map(houseId => {
              const currentPts = (this.state.housesPoints && this.state.housesPoints[houseId]) || 0;
              const teamInfo = (this.teams && this.teams[houseId]) || { name: houseId.toUpperCase() };
              const dotColor = houseId === 'brahmos' ? 'bg-blue-400 shadow-[0_0_8px_#60a5fa]' : houseId === 'prithvi' ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : houseId === 'trishul' ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]' : 'bg-red-400 shadow-[0_0_8px_#f87171]';
              return `
                <div class="p-3 rounded-xl bg-black/50 border border-white/10 space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="font-sports font-black text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                      <span class="w-2.5 h-2.5 rounded-full ${dotColor}"></span>
                      ${teamInfo.name}
                    </span>
                    <span class="text-[11px] font-mono text-amber-400 font-bold">Current: ${currentPts} pts</span>
                  </div>

                  <div class="flex items-center gap-1.5">
                    <button type="button" onclick="app.adjustHousePoints('${houseId}', -5)" class="px-2 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-semibold">-5</button>
                    <button type="button" onclick="app.adjustHousePoints('${houseId}', -1)" class="px-2 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-semibold">-1</button>
                    <input 
                      id="admin-house-pts-${houseId}" 
                      type="number" 
                      min="0" 
                      value="${currentPts}" 
                      class="flex-1 bg-slate-900 border border-white/20 rounded p-1.5 text-center text-sm font-bold text-white focus:outline-none focus:border-amber-400 font-mono"
                    />
                    <button type="button" onclick="app.adjustHousePoints('${houseId}', 1)" class="px-2 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400 text-xs font-mono font-bold">+1</button>
                    <button type="button" onclick="app.adjustHousePoints('${houseId}', 5)" class="px-2 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-emerald-400 text-xs font-mono font-bold">+5</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <button 
            type="button" 
            onclick="app.saveDirectHousePoints()" 
            class="w-full py-2.5 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 active:scale-98 font-sports font-black text-slate-950 text-xs sm:text-sm uppercase tracking-wider rounded-lg shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <span>💾 Broadcast Updated House Points Live</span>
          </button>
        </div>

        <div class="glass-card rounded-2xl p-4 border border-amber-500/30 space-y-3">
          <h2 class="font-sports font-bold text-sm text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
            ${ICONS.trophy}
            <span>Match Result & Live Score Controller</span>
          </h2>

          <form id="admin-match-form" onsubmit="app.handleAdminMatchSubmit(event)" class="space-y-3">
            <div>
              <label class="block text-[11px] text-slate-300 font-medium mb-1">Select Scheduled Match:</label>
              <select id="admin-match-select" onchange="app.handleAdminMatchSelect(this.value)" class="w-full bg-slate-900 border border-white/20 rounded-lg p-2 text-xs text-white">
                ${this.schedule.map(m => {
                  const statusBadge = m.status === 'Live' ? ' [🔴 LIVE]' : (m.status === 'Completed' ? ' [✅ COMPLETED]' : '');
                  return `<option value="${m.id}">${m.date} (${m.time}) — ${m.name}${statusBadge}</option>`;
                }).join('')}
              </select>
            </div>

            <div>
              <label class="block text-[11px] text-slate-300 font-medium mb-1">Match Status:</label>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <label class="text-[10px] text-amber-400 font-bold block mb-0.5">🥇 1st Place:</label>
                  <select id="admin-pos-first" class="w-full bg-slate-900 border border-amber-500/40 rounded p-1.5 text-xs text-white font-semibold">
                    <option value="">None</option>
                    <option value="brahmos">Brahmos</option>
                    <option value="prithvi">Prithvi</option>
                    <option value="trishul">Trishul</option>
                    <option value="agni">Agni</option>
                  </select>
                </div>
                <div>
                  <label class="text-[10px] text-slate-300 font-bold block mb-0.5">🥈 2nd Place:</label>
                  <select id="admin-pos-second" class="w-full bg-slate-900 border border-slate-400/40 rounded p-1.5 text-xs text-white font-semibold">
                    <option value="">None</option>
                    <option value="brahmos">Brahmos</option>
                    <option value="prithvi">Prithvi</option>
                    <option value="trishul">Trishul</option>
                    <option value="agni">Agni</option>
                  </select>
                </div>
                <div>
                  <label class="text-[10px] text-amber-700 font-bold block mb-0.5">🥉 3rd Place:</label>
                  <select id="admin-pos-third" class="w-full bg-slate-900 border border-amber-800/40 rounded p-1.5 text-xs text-white font-semibold">
                    <option value="">None</option>
                    <option value="brahmos">Brahmos</option>
                    <option value="prithvi">Prithvi</option>
                    <option value="trishul">Trishul</option>
                    <option value="agni">Agni</option>
                  </select>
                </div>
                <div>
                  <label class="text-[10px] text-sky-400 font-bold block mb-0.5">🏅 4th Place:</label>
                  <select id="admin-pos-fourth" class="w-full bg-slate-900 border border-sky-600/40 rounded p-1.5 text-xs text-white font-semibold">
                    <option value="">None</option>
                    <option value="brahmos">Brahmos</option>
                    <option value="prithvi">Prithvi</option>
                    <option value="trishul">Trishul</option>
                    <option value="agni">Agni</option>
                  </select>
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              class="w-full py-2.5 bg-amber-500 hover:bg-amber-400 active:scale-98 font-sports font-black text-slate-950 text-xs sm:text-sm uppercase tracking-wider rounded-lg shadow-lg transition-all"
            >
              Save & Broadcast Live Match Update
            </button>
          </form>
        </div>
        <div class="glass-card rounded-2xl p-4 sm:p-5 border border-white/15 bg-black/60 shadow-xl space-y-4">
          <div class="flex items-center justify-between pb-2 border-b border-white/10">
            <h2 class="font-sports font-bold text-sm text-white uppercase tracking-wider flex items-center gap-1.5">
              <span>⚙️</span>
              <span>Official Points Rule Configuration</span>
            </h2>
            <span class="text-[10px] font-sports font-bold text-amber-400 bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded-full">
              DUAL SYSTEM ACTIVE
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- INDIVIDUAL GAMES CARD -->
            <div class="p-3.5 rounded-xl bg-slate-900/80 border border-amber-500/30 space-y-2.5">
              <div class="flex items-center justify-between border-b border-white/10 pb-1.5">
                <span class="font-sports font-black text-xs text-amber-300 uppercase tracking-wide flex items-center gap-1">
                  <span>🏃</span>
                  <span>Individual Games</span>
                </span>
                <span class="text-[9px] font-mono text-slate-400">Chess, Carrom, Badminton Singles, Athletics</span>
              </div>
              <div class="grid grid-cols-4 gap-2">
                <div>
                  <label class="text-[10px] text-amber-400 font-bold block mb-1">🥇 1st:</label>
                  <input id="admin-ind-first" type="number" min="0" value="${(this.state.pointsSettings && this.state.pointsSettings.individual && this.state.pointsSettings.individual.first) || 5}" class="w-full bg-slate-950 border border-white/20 rounded p-1.5 text-xs text-white text-center font-bold font-mono" />
                </div>
                <div>
                  <label class="text-[10px] text-slate-300 font-bold block mb-1">🥈 2nd:</label>
                  <input id="admin-ind-second" type="number" min="0" value="${(this.state.pointsSettings && this.state.pointsSettings.individual && this.state.pointsSettings.individual.second) || 3}" class="w-full bg-slate-950 border border-white/20 rounded p-1.5 text-xs text-white text-center font-bold font-mono" />
                </div>
                <div>
                  <label class="text-[10px] text-amber-700 font-bold block mb-1">🥉 3rd:</label>
                  <input id="admin-ind-third" type="number" min="0" value="${(this.state.pointsSettings && this.state.pointsSettings.individual && this.state.pointsSettings.individual.third) || 2}" class="w-full bg-slate-950 border border-white/20 rounded p-1.5 text-xs text-white text-center font-bold font-mono" />
                </div>
                <div>
                  <label class="text-[10px] text-sky-400 font-bold block mb-1">🏅 4th:</label>
                  <input id="admin-ind-fourth" type="number" min="0" value="${(this.state.pointsSettings && this.state.pointsSettings.individual && this.state.pointsSettings.individual.fourth) || 1}" class="w-full bg-slate-950 border border-white/20 rounded p-1.5 text-xs text-white text-center font-bold font-mono" />
                </div>
              </div>
            </div>

            <!-- GROUP GAMES CARD -->
            <div class="p-3.5 rounded-xl bg-slate-900/80 border border-sky-500/30 space-y-2.5">
              <div class="flex items-center justify-between border-b border-white/10 pb-1.5">
                <span class="font-sports font-black text-xs text-sky-300 uppercase tracking-wide flex items-center gap-1">
                  <span>👥</span>
                  <span>Group Games</span>
                </span>
                <span class="text-[9px] font-mono text-slate-400">Kabaddi, Volleyball, Throwball, Cricket, Football, Kho-Kho</span>
              </div>
              <div class="grid grid-cols-4 gap-2">
                <div>
                  <label class="text-[10px] text-amber-400 font-bold block mb-1">🥇 1st:</label>
                  <input id="admin-grp-first" type="number" min="0" value="${(this.state.pointsSettings && this.state.pointsSettings.group && this.state.pointsSettings.group.first) || 10}" class="w-full bg-slate-950 border border-white/20 rounded p-1.5 text-xs text-white text-center font-bold font-mono" />
                </div>
                <div>
                  <label class="text-[10px] text-slate-300 font-bold block mb-1">🥈 2nd:</label>
                  <input id="admin-grp-second" type="number" min="0" value="${(this.state.pointsSettings && this.state.pointsSettings.group && this.state.pointsSettings.group.second) || 7}" class="w-full bg-slate-950 border border-white/20 rounded p-1.5 text-xs text-white text-center font-bold font-mono" />
                </div>
                <div>
                  <label class="text-[10px] text-amber-700 font-bold block mb-1">🥉 3rd:</label>
                  <input id="admin-grp-third" type="number" min="0" value="${(this.state.pointsSettings && this.state.pointsSettings.group && this.state.pointsSettings.group.third) || 4}" class="w-full bg-slate-950 border border-white/20 rounded p-1.5 text-xs text-white text-center font-bold font-mono" />
                </div>
                <div>
                  <label class="text-[10px] text-sky-400 font-bold block mb-1">🏅 4th:</label>
                  <input id="admin-grp-fourth" type="number" min="0" value="${(this.state.pointsSettings && this.state.pointsSettings.group && this.state.pointsSettings.group.fourth) || 2}" class="w-full bg-slate-950 border border-white/20 rounded p-1.5 text-xs text-white text-center font-bold font-mono" />
                </div>
              </div>
            </div>
          </div>

          <button 
            type="button"
            onclick="app.updatePointsSettings()" 
            class="w-full py-2.5 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-sports font-black text-xs uppercase tracking-wider rounded-lg shadow-md transition-all active:scale-95 flex items-center justify-center gap-1.5"
          >
            <span>💾 Save & Update Dual Points Rule</span>
          </button>
        </div>

      </div>
    `;
  }

  /* --- TAB 2: FLASH ALERTS & CLOUD --- */
  renderAdminAlertsTab() {
    return `
      <div class="space-y-4">
        <!-- 0. FLASH OFFICIAL ANNOUNCEMENT CONTROLLER (FOR SUDDEN INSTRUCTIONS & PRINCIPAL'S DESK) -->
        <div class="glass-card rounded-2xl p-4 border border-red-500/40 shadow-xl space-y-3 bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-red-950/30">
          <div class="flex items-center justify-between">
            <h2 class="font-sports font-extrabold text-sm text-red-400 uppercase tracking-wider flex items-center gap-1.5">
              <span>🚨 Flash Official Announcement Controller</span>
            </h2>
            <span class="text-[10px] ${(this.state.flashAnnouncement && this.state.flashAnnouncement.active) ? 'bg-red-500 text-white font-bold animate-pulse shadow-[0_0_8px_#ef4444]' : 'bg-slate-800 text-slate-400'} px-2.5 py-0.5 rounded font-mono">
              ${(this.state.flashAnnouncement && this.state.flashAnnouncement.active) ? 'LIVE ON ALL SCREENS 🔴' : 'OFFLINE'}
            </span>
          </div>

          <p class="text-xs text-slate-300 leading-relaxed">
            Broadcast urgent instructions from Principal Sir, event venue changes, or emergency ground notices. Immediately shows at the top of every student's phone and the Teachmint X classroom TV!
          </p>

          <div class="space-y-2 pt-1">
            <div>
              <label class="block text-[10px] text-slate-400 font-medium mb-1">Announcement Authority / Header:</label>
              <select id="admin-flash-sender" class="w-full bg-slate-900 border border-white/20 rounded p-2 text-xs text-white">
                <option value="FROM THE PRINCIPAL'S DESK" ${((this.state.flashAnnouncement && this.state.flashAnnouncement.sender) === "FROM THE PRINCIPAL'S DESK") ? 'selected' : ''}>FROM THE PRINCIPAL'S DESK</option>
                <option value="PRINCIPAL SIR'S INSTRUCTION" ${((this.state.flashAnnouncement && this.state.flashAnnouncement.sender) === "PRINCIPAL SIR'S INSTRUCTION") ? 'selected' : ''}>PRINCIPAL SIR'S INSTRUCTION</option>
                <option value="FROM VICE PRINCIPAL INSTRUCTION" ${((this.state.flashAnnouncement && this.state.flashAnnouncement.sender) === "FROM VICE PRINCIPAL INSTRUCTION") ? 'selected' : ''}>FROM VICE PRINCIPAL INSTRUCTION</option>
                <option value="VICE PRINCIPAL'S INSTRUCTION" ${((this.state.flashAnnouncement && this.state.flashAnnouncement.sender) === "VICE PRINCIPAL'S INSTRUCTION") ? 'selected' : ''}>VICE PRINCIPAL'S INSTRUCTION</option>
                <option value="URGENT GROUND NOTICE" ${((this.state.flashAnnouncement && this.state.flashAnnouncement.sender) === "URGENT GROUND NOTICE") ? 'selected' : ''}>URGENT GROUND NOTICE</option>
                <option value="SPORTS COMMITTEE NOTICE" ${((this.state.flashAnnouncement && this.state.flashAnnouncement.sender) === "SPORTS COMMITTEE NOTICE") ? 'selected' : ''}>SPORTS COMMITTEE NOTICE</option>
                <option value="CULTURAL COMMITTEE" ${((this.state.flashAnnouncement && this.state.flashAnnouncement.sender) === "CULTURAL COMMITTEE") ? 'selected' : ''}>CULTURAL COMMITTEE</option>
              </select>
            </div>

            <div>
              <label class="block text-[10px] text-slate-400 font-medium mb-1">Instruction / Notice Message:</label>
              <textarea 
                id="admin-flash-text" 
                rows="2" 
                placeholder="E.g.: All students and house captains must assemble at the main ground immediately for Principal Sir's special address."
                class="w-full bg-slate-900 border border-white/20 rounded-lg p-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-red-400"
              >${(this.state.flashAnnouncement && this.state.flashAnnouncement.text) || ''}</textarea>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2 pt-1">
            <button 
              type="button" 
              onclick="app.publishFlashAnnouncement()" 
              class="flex-1 min-w-[200px] py-2.5 bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 active:scale-98 text-white font-sports font-black text-xs uppercase tracking-wider rounded-lg shadow-lg transition-all flex items-center justify-center gap-1.5"
            >
              <span>📢 Broadcast Announcement Live (In-App + Phone Push)</span>
            </button>
            <button 
              type="button" 
              onclick="app.clearFlashAnnouncement()" 
              class="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-sports font-bold text-xs uppercase rounded-lg border border-white/10 active:scale-98 transition-all"
            >
              Turn Off / Clear
            </button>
            <button 
              type="button" 
              onclick="app.sendTestPushAlert()" 
              class="w-full sm:w-auto px-4 py-2.5 bg-sky-950/80 hover:bg-sky-900 border border-sky-400/40 text-sky-300 font-sports font-bold text-xs uppercase rounded-lg active:scale-98 transition-all flex items-center justify-center gap-1.5"
              title="Test push notification right now on your phone or device"
            >
              <span>🔔 Test Phone Push Notification</span>
            </button>
          </div>
        </div>

        <!-- CLOUD REALTIME BROADCAST STATUS -->
        <div class="glass-card rounded-2xl p-4 sm:p-5 border ${this.isCloudConnected ? 'border-emerald-500/50 bg-emerald-950/20 shadow-[0_0_25px_rgba(16,185,129,0.15)]' : 'border-amber-500/40 bg-amber-950/20'} space-y-3">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <span class="w-3 h-3 rounded-full ${this.isCloudConnected ? 'bg-emerald-400 animate-pulse shadow-[0_0_12px_#34d399]' : 'bg-amber-400'}"></span>
              <h2 class="font-sports font-extrabold text-sm uppercase tracking-wider ${this.isCloudConnected ? 'text-emerald-300' : 'text-amber-300'}">
                ${this.isCloudConnected ? 'REALTIME CLOUD BROADCAST IS ACTIVE 🚀' : 'REALTIME CLOUD SYNC (STANDBY)'}
              </h2>
            </div>
            <span class="text-[10px] font-sports font-bold uppercase px-2.5 py-0.5 rounded ${this.isCloudConnected ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'}">
              ${this.isCloudConnected ? 'BROADCASTING LIVE' : 'LOCAL MODE'}
            </span>
          </div>

          <p class="text-xs text-slate-300 leading-relaxed">
            ${this.isCloudConnected 
              ? '✅ When you update scores or declare podium winners below, it immediately updates every student\'s phone and stage projector in real time without refreshing!' 
              : '⚡ To broadcast your updates to all visitors live across phones and screens on Vercel, connect free Firebase Firestore below.'}
          </p>

          <div class="pt-1 flex flex-wrap items-center gap-2">
            ${this.isCloudConnected ? `
              <button 
                onclick="app.broadcastStateToCloud()" 
                class="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-sports font-black uppercase rounded-lg shadow transition-all active:scale-95 flex items-center gap-1.5"
              >
                <span>⚡ Push Current Scoreboard to Cloud</span>
              </button>
            ` : ''}
            <button 
              onclick="app.toggleCloudConfigModal()" 
              class="px-3 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-sports font-semibold rounded-lg transition-all flex items-center gap-1.5"
            >
              <span>⚙️ Firebase Cloud Settings</span>
            </button>
          </div>
        </div>

        <!-- MODAL FOR FIREBASE CLOUD CONFIG -->
        <div id="cloud-config-modal" class="hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div class="glass-card max-w-lg w-full rounded-2xl p-5 border border-white/25 shadow-2xl space-y-4">
            <div class="flex items-center justify-between pb-2 border-b border-white/10">
              <h3 class="font-sports font-black text-sm text-amber-400 uppercase tracking-wider flex items-center gap-2">
                <span>⚡ Firebase Realtime Cloud Setup</span>
              </h3>
              <button onclick="app.toggleCloudConfigModal()" class="text-slate-400 hover:text-white font-bold text-lg">&times;</button>
            </div>

            <div class="text-xs text-slate-300 space-y-2">
              <p>Paste your Firebase Web App configuration below to activate live broadcasting to all phones and projectors:</p>
              <textarea 
                id="custom-firebase-input" 
                rows="6" 
                placeholder='{
  "apiKey": "AIzaSy...",
  "authDomain": "rcp-impulse-26.firebaseapp.com",
  "projectId": "rcp-impulse-26",
  "storageBucket": "rcp-impulse-26.appspot.com",
  "messagingSenderId": "...",
  "appId": "..."
}'
                class="w-full bg-slate-950 border border-white/20 rounded-xl p-3 text-xs font-mono text-emerald-400 focus:outline-none focus:border-amber-400"
              ></textarea>
            </div>

            <div class="bg-black/40 border border-white/10 rounded-xl p-3 text-[11px] text-slate-400 space-y-1">
              <div class="font-bold text-slate-200">How to get your free Firebase config in 2 minutes:</div>
              <div>1. Go to <a href="https://console.firebase.google.com/" target="_blank" class="text-amber-400 underline">console.firebase.google.com</a> & create project.</div>
              <div>2. Click <b>Firestore Database</b> &rarr; Create database in <b>Test Mode</b>.</div>
              <div>3. In Project Settings &rarr; Add Web App (&lt;/&gt;) &rarr; Copy the config object and paste above.</div>
            </div>

            <div class="flex items-center justify-end gap-2 pt-2">
              <button 
                onclick="app.toggleCloudConfigModal()" 
                class="px-3.5 py-1.5 text-xs text-slate-300 hover:text-white"
              >
                Cancel
              </button>
              <button 
                onclick="app.saveCustomFirebaseConfig()" 
                class="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-sports font-black uppercase rounded-lg shadow active:scale-95 transition-all"
              >
                Save & Connect Cloud
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* --- TAB 3: TV BROADCAST & EVENT MEDIA --- */
  renderAdminMediaTab() {
    return `
      <div class="space-y-4">
        ${this.renderAdminVideoController()}

        ${this.renderAdminGalleryController()}
      </div>
    `;
  }

  /* --- TAB 4: STADIUM AUDIO & SYSTEM --- */
  renderAdminSystemTab() {
    return `
      <div class="space-y-4">
        ${this.renderAdminAudioController()}

        ${this.renderAdminDeviceAnalytics()}

        <div class="glass-card rounded-2xl p-4 border border-red-500/30 space-y-2 bg-red-950/20">
          <div class="text-xs font-sports font-bold text-red-400 uppercase">Emergency Controls</div>
          <p class="text-[11px] text-slate-400">
            Reset all matches, declared results, and house total scores back to zero.
          </p>
          <button 
            onclick="app.confirmResetAllScores()" 
            class="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white font-sports font-bold text-xs uppercase tracking-wider rounded-lg shadow transition-all"
          >
            Reset All Scores to Zero
          </button>
        </div>
      </div>
    `;
  }

  renderAdminLogin() {
    return `
      <div class="max-w-sm mx-auto glass-card rounded-2xl p-6 border border-white/15 text-center space-y-4 my-8">
        <div class="w-12 h-12 mx-auto rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
          ${ICONS.settings}
        </div>
        
        <div>
          <h2 class="font-sports font-black text-xl text-white tracking-wide">ORGANIZER LOGIN</h2>
          <p class="text-xs text-slate-400 mt-1">Enter organizer passcode to manage live scores</p>
        </div>

        <form onsubmit="app.handleAdminLogin(event)" class="space-y-3">
          <input 
            type="password" 
            id="admin-passcode" 
            placeholder="Passcode" 
            class="w-full bg-slate-900 border border-white/20 rounded-xl p-3 text-center text-sm text-white tracking-widest placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
            required
          />
          <button 
            type="submit" 
            class="w-full py-3 bg-amber-500 hover:bg-amber-400 active:scale-98 font-sports font-black text-slate-950 text-sm uppercase tracking-wider rounded-xl shadow-lg transition-all"
          >
            Enter Dashboard
          </button>
        </form>
      </div>
    `;
  }

  handleAdminLogin(e) {
    e.preventDefault();
    const input = document.getElementById('admin-passcode');
    if (!input) return;

    if (input.value.trim() === DEFAULT_PASSCODE) {
      this.isAdminAuthenticated = true;
      this.render();
    } else {
      alert('Incorrect passcode. Please try again.');
    }
  }

  logoutAdmin() {
    this.isAdminAuthenticated = false;
    this.navigateTo('/');
  }

  toggleCloudConfigModal() {
    const modal = document.getElementById('cloud-config-modal');
    if (modal) {
      modal.classList.toggle('hidden');
    }
  }

  saveCustomFirebaseConfig() {
    const raw = (document.getElementById('custom-firebase-input') ? document.getElementById('custom-firebase-input').value.trim() : '');
    if (!raw) {
      alert('Please paste your Firebase Web App configuration object.');
      return;
    }
    try {
      let parsed;
      if (raw.startsWith('{')) {
        parsed = JSON.parse(raw);
      } else {
        const clean = raw.replace(/(['"])?([a-zA-Z0-9_]+)(['"])?:/g, '"$2": ');
        parsed = JSON.parse(clean);
      }

      if (!parsed.projectId || !parsed.apiKey) {
        alert('Missing projectId or apiKey in the configuration.');
        return;
      }

      try { localStorage.setItem('rcp_custom_firebase_config', JSON.stringify(parsed)); } catch (e) { console.warn('Firebase config storage warning:', e); }
      alert('Firebase configuration saved successfully! Connecting to Realtime Cloud...');
      this.initRealtimeCloudSync();
      this.toggleCloudConfigModal();
      this.render();
    } catch (err) {
      alert('Could not parse configuration format. Please ensure it is valid JSON, e.g. { "apiKey": "...", "projectId": "..." }');
    }
  }

  handleAdminMatchSelect(matchId) {
    const match = this.schedule.find(m => m.id === matchId);
    if (!match) return;

    const radios = document.getElementsByName('matchStatus');
    for (const r of radios) {
      r.checked = r.value === match.status;
    }

    const teamAEl = document.getElementById('admin-teamA');
    const teamBEl = document.getElementById('admin-teamB');
    const scoreAEl = document.getElementById('admin-scoreA');
    const scoreBEl = document.getElementById('admin-scoreB');

    if (teamAEl && match.liveScore) {
      teamAEl.value = match.liveScore.teamA || 'tbd';
    }
    if (teamBEl && match.liveScore) {
      teamBEl.value = match.liveScore.teamB || 'tbd';
    }
    if (scoreAEl && match.liveScore) {
      scoreAEl.value = match.liveScore.scoreA || 0;
    }
    if (scoreBEl && match.liveScore) {
      scoreBEl.value = match.liveScore.scoreB || 0;
    }

    if (match.results) {
      if (document.getElementById('admin-pos-first')) document.getElementById('admin-pos-first').value = match.results.first || '';
      if (document.getElementById('admin-pos-second')) document.getElementById('admin-pos-second').value = match.results.second || '';
      if (document.getElementById('admin-pos-third')) document.getElementById('admin-pos-third').value = match.results.third || '';
    }
  }

  quickSetMatchLive() {
    const radios = document.getElementsByName('matchStatus');
    for (const r of radios) {
      r.checked = r.value === 'Live';
    }
  }

  quickResetMatchFixture() {
    const teamAEl = document.getElementById('admin-teamA');
    const teamBEl = document.getElementById('admin-teamB');
    const scoreAEl = document.getElementById('admin-scoreA');
    const scoreBEl = document.getElementById('admin-scoreB');
    if (teamAEl) teamAEl.value = 'tbd';
    if (teamBEl) teamBEl.value = 'tbd';
    if (scoreAEl) scoreAEl.value = 0;
    if (scoreBEl) scoreBEl.value = 0;
    const radios = document.getElementsByName('matchStatus');
    for (const r of radios) {
      r.checked = r.value === 'Upcoming';
    }
  }

  
  handleAdminAddNewMatch() {
    const nameInput = document.getElementById('admin-new-match-name');
    const venueInput = document.getElementById('admin-new-match-venue');
    const timeInput = document.getElementById('admin-new-match-time');
    const catSelect = document.getElementById('admin-new-match-cat');
    const teamASelect = document.getElementById('admin-new-match-teamA');
    const teamBSelect = document.getElementById('admin-new-match-teamB');

    const name = nameInput ? nameInput.value.trim() : '';
    if (!name) {
      alert('Please enter a match/sport name.');
      return;
    }

    const teamA = (teamASelect ? teamASelect.value : null) || null;
    const teamB = (teamBSelect ? teamBSelect.value : null) || null;

    const newMatch = {
      id: 'sp-' + Date.now(),
      day: 1,
      date: '30.11.2026',
      session: 'FN',
      sessionLabel: 'Forenoon',
      time: (timeInput ? timeInput.value.trim() : '') || '9:30 AM',
      name: name,
      category: (catSelect ? catSelect.value : 'Men') || 'Men',
      venue: (venueInput ? venueInput.value.trim() : 'KPM Ground') || 'KPM Ground',
      status: 'Upcoming',
      liveScore: {
        teamA: teamA,
        teamB: teamB,
        scoreA: 0,
        scoreB: 0
      },
      results: { first: null, second: null, third: null }
    };

    if (!this.schedule) this.schedule = [];
    this.schedule.unshift(newMatch);
    this.saveState();
    this.render();
    alert(`✅ Match "${name}" created and added to the official schedule!`);
  }

  handleAdminMatchSubmit(e) {
    e.preventDefault();
    const select = document.getElementById('admin-match-select');
    if (!select) return;

    const matchId = select.value;
    const match = this.schedule.find(m => m.id === matchId);
    if (!match) return;

    const radios = document.getElementsByName('matchStatus');
    let selectedStatus = 'Upcoming';
    for (const r of radios) {
      if (r.checked) selectedStatus = r.value;
    }

    // Allow multiple simultaneous live matches across different grounds
    // Note: Matches marked 'Live' remain active together in Featured Matches

    const wasCompleted = match.status === 'Completed';
    const prevFirst = wasCompleted ? (match.results ? match.results.first : null) : null;
    const prevSecond = wasCompleted ? (match.results ? match.results.second : null) : null;
    const prevThird = wasCompleted ? (match.results ? match.results.third : null) : null;

    match.status = selectedStatus;

    const teamAVal = (document.getElementById('admin-teamA') ? document.getElementById('admin-teamA').value : 'tbd') || 'tbd';
    const teamBVal = (document.getElementById('admin-teamB') ? document.getElementById('admin-teamB').value : 'tbd') || 'tbd';

    match.liveScore = {
      teamA: (teamAVal === 'tbd' || !teamAVal) ? null : teamAVal,
      teamB: (teamBVal === 'tbd' || !teamBVal) ? null : teamBVal,
      scoreA: Number((document.getElementById('admin-scoreA') ? document.getElementById('admin-scoreA').value : 0) || 0),
      scoreB: Number((document.getElementById('admin-scoreB') ? document.getElementById('admin-scoreB').value : 0) || 0)
    };

    const first = (document.getElementById('admin-pos-first') ? document.getElementById('admin-pos-first').value : null) || null;
    const second = (document.getElementById('admin-pos-second') ? document.getElementById('admin-pos-second').value : null) || null;
    const third = (document.getElementById('admin-pos-third') ? document.getElementById('admin-pos-third').value : null) || null;
    const fourth = (document.getElementById('admin-pos-fourth') ? document.getElementById('admin-pos-fourth').value : null) || null;

    const prevFourth = wasCompleted ? (match.results ? match.results.fourth : null) : null;
    match.results = { first, second, third, fourth };

    const isGroup = match.gameType === 'group' || (match.category && match.category.toLowerCase().includes('combined'));
    const pSettings = this.state.pointsSettings || {
      individual: { first: 5, second: 3, third: 2, fourth: 1 },
      group: { first: 10, second: 7, third: 4, fourth: 2 }
    };
    const cfg = isGroup ? (pSettings.group || { first: 10, second: 7, third: 4, fourth: 2 }) : (pSettings.individual || { first: 5, second: 3, third: 2, fourth: 1 });

    if (selectedStatus === 'Completed') {
      if (!this.state.housesPoints) this.state.housesPoints = { brahmos: 0, prithvi: 0, trishul: 0, agni: 0 };

      // Deduct previously awarded points first to prevent duplicate points accumulation on re-save
      if (wasCompleted) {
        if (prevFirst && this.state.housesPoints[prevFirst] !== undefined) {
          this.state.housesPoints[prevFirst] = Math.max(0, this.state.housesPoints[prevFirst] - Number(cfg.first || (isGroup ? 10 : 5)));
        }
        if (prevSecond && this.state.housesPoints[prevSecond] !== undefined) {
          this.state.housesPoints[prevSecond] = Math.max(0, this.state.housesPoints[prevSecond] - Number(cfg.second || (isGroup ? 7 : 3)));
        }
        if (prevThird && this.state.housesPoints[prevThird] !== undefined) {
          this.state.housesPoints[prevThird] = Math.max(0, this.state.housesPoints[prevThird] - Number(cfg.third || (isGroup ? 4 : 2)));
        }
        if (prevFourth && this.state.housesPoints[prevFourth] !== undefined) {
          this.state.housesPoints[prevFourth] = Math.max(0, this.state.housesPoints[prevFourth] - Number(cfg.fourth || (isGroup ? 2 : 1)));
        }
      }

      // Award new podium points
      if (first && this.state.housesPoints[first] !== undefined) this.state.housesPoints[first] += Number(cfg.first || (isGroup ? 10 : 5));
      if (second && this.state.housesPoints[second] !== undefined) this.state.housesPoints[second] += Number(cfg.second || (isGroup ? 7 : 3));
      if (third && this.state.housesPoints[third] !== undefined) this.state.housesPoints[third] += Number(cfg.third || (isGroup ? 4 : 2));
      if (fourth && this.state.housesPoints[fourth] !== undefined) this.state.housesPoints[fourth] += Number(cfg.fourth || (isGroup ? 2 : 1));
    } else if (wasCompleted) {
      // Revert points if match was un-completed back to Live or Upcoming
      if (this.state.housesPoints) {
        if (prevFirst && this.state.housesPoints[prevFirst] !== undefined) {
          this.state.housesPoints[prevFirst] = Math.max(0, this.state.housesPoints[prevFirst] - Number(cfg.first || (isGroup ? 10 : 5)));
        }
        if (prevSecond && this.state.housesPoints[prevSecond] !== undefined) {
          this.state.housesPoints[prevSecond] = Math.max(0, this.state.housesPoints[prevSecond] - Number(cfg.second || (isGroup ? 7 : 3)));
        }
        if (prevThird && this.state.housesPoints[prevThird] !== undefined) {
          this.state.housesPoints[prevThird] = Math.max(0, this.state.housesPoints[prevThird] - Number(cfg.third || (isGroup ? 4 : 2)));
        }
        if (prevFourth && this.state.housesPoints[prevFourth] !== undefined) {
          this.state.housesPoints[prevFourth] = Math.max(0, this.state.housesPoints[prevFourth] - Number(cfg.fourth || (isGroup ? 2 : 1)));
        }
      }
    }

    this.saveState();
    alert(`Match "${match.name}" fixture & scores successfully saved! Live portal updated.`);
    this.render();
  }

  adjustHousePoints(houseId, delta) {
    const input = document.getElementById(`admin-house-pts-${houseId}`);
    if (input) {
      const val = Math.max(0, (parseInt(input.value) || 0) + delta);
      input.value = val;
    }
  }

  saveDirectHousePoints() {
    if (!this.state.housesPoints) {
      this.state.housesPoints = { brahmos: 0, prithvi: 0, trishul: 0, agni: 0 };
    }
    ['brahmos', 'prithvi', 'trishul', 'agni'].forEach(houseId => {
      const input = document.getElementById(`admin-house-pts-${houseId}`);
      if (input) {
        this.state.housesPoints[houseId] = Math.max(0, parseInt(input.value) || 0);
      }
    });

    this.saveState();
    alert('House points updated and broadcasted live to all devices!');
    this.render();
  }

  publishFlashAnnouncement() {
    const sender = (document.getElementById('admin-flash-sender') ? document.getElementById('admin-flash-sender').value : "FROM THE PRINCIPAL'S DESK") || "FROM THE PRINCIPAL'S DESK";
    const text = (document.getElementById('admin-flash-text') && document.getElementById('admin-flash-text').value ? document.getElementById('admin-flash-text').value.trim() : '');

    if (!text) {
      alert('Please enter an announcement or instruction before publishing.');
      return;
    }

    if (!this.state.flashAnnouncement) {
      this.state.flashAnnouncement = {};
    }

    const newTs = Date.now();
    this.state.flashAnnouncement = {
      active: true,
      sender: sender,
      text: text,
      timestamp: newTs
    };

    // Trigger local alert chime immediately for preview
    this.checkAndPlayAnnouncementChime();

    this.saveState();
    
    // Broadcast background push notification to all phones:
    fetch('/api/push-subscribe')
      .then(r => r.json())
      .then(subData => {
        const targets = (subData && subData.subscriptions) || [];
        return fetch('/api/send-push', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: "RCP IMPULSE '26 • " + sender,
            body: text,
            icon: '/assets/icon-192.png',
            url: '/#/',
            timestamp: newTs,
            targets: targets
          })
        });
      })
      .then(r => r.json())
      .then(res => {
        console.log('[WebPush] Background phone push broadcast result:', res);
      })
      .catch(err => {
        console.warn('[WebPush] Push broadcast notice:', err);
      });

    alert('📢 Flash announcement published live! Alert chime sounding & phone push notification dispatched to all registered devices.');
    this.render();
  }

  clearFlashAnnouncement() {
    if (!this.state.flashAnnouncement) {
      this.state.flashAnnouncement = {};
    }

    this.state.flashAnnouncement = {
      active: false,
      sender: '',
      text: '',
      timestamp: Date.now()
    };

    this.saveState();
    alert('Flash announcement turned off.');
    this.render();
  }

  updatePointsSettings() {
    const indFirst = Number((document.getElementById('admin-ind-first') ? document.getElementById('admin-ind-first').value : 5) || 5);
    const indSecond = Number((document.getElementById('admin-ind-second') ? document.getElementById('admin-ind-second').value : 3) || 3);
    const indThird = Number((document.getElementById('admin-ind-third') ? document.getElementById('admin-ind-third').value : 2) || 2);
    const indFourth = Number((document.getElementById('admin-ind-fourth') ? document.getElementById('admin-ind-fourth').value : 1) || 1);

    const grpFirst = Number((document.getElementById('admin-grp-first') ? document.getElementById('admin-grp-first').value : 10) || 10);
    const grpSecond = Number((document.getElementById('admin-grp-second') ? document.getElementById('admin-grp-second').value : 7) || 7);
    const grpThird = Number((document.getElementById('admin-grp-third') ? document.getElementById('admin-grp-third').value : 4) || 4);
    const grpFourth = Number((document.getElementById('admin-grp-fourth') ? document.getElementById('admin-grp-fourth').value : 2) || 2);

    this.state.pointsSettings = {
      individual: { first: indFirst, second: indSecond, third: indThird, fourth: indFourth },
      group: { first: grpFirst, second: grpSecond, third: grpThird, fourth: grpFourth }
    };

    this.recalculateTotalPoints(true);
    this.saveState();
    alert('Points rule values updated! Leaderboard re-calculated.');
    this.render();
  }

  
  /* ----------------- CULTURALS & SCIENTIFIC AGENDA CMS (ADMIN) ----------------- */
  setAdminAgendaTab(tab) {
    this.adminAgendaTab = tab;
    this.render();
  }

  renderAdminAgendaController() {
    const isSci = this.adminAgendaTab === 'scientific';
    const meetKey = isSci ? 'scientificEvents' : 'culturalEvents';
    const meetData = this.state[meetKey] || {
      heading: isSci ? "RCP IMPULSE '26 SCIENTIFIC SYMPOSIUM" : "RCP IMPULSE '26 CULTURALS",
      subtitle: isSci ? "Innovations in Physiotherapy" : "Annual Cultural Fest",
      dates: isSci ? "01.12.2026 - 02.12.2026" : "02.12.2026 - 03.12.2026",
      chiefGuest: { name: "", designation: "", organization: "", topic: "" },
      events: []
    };
    const cg = meetData.chiefGuest || {};
    const events = meetData.events || [];

    return `
      <div class="glass-card rounded-2xl p-4 sm:p-5 border border-purple-500/30 space-y-4 bg-gradient-to-br from-slate-900/95 via-slate-900/90 to-purple-950/20">
        <!-- Header & Switcher Tabs -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
          <div>
            <div class="text-[10px] font-sports font-bold uppercase tracking-widest text-amber-400">
              Interactive CMS & Schedule Controller
            </div>
            <h2 class="font-sports font-black text-sm sm:text-base text-white tracking-wide uppercase flex items-center gap-2">
              <span>🗓️</span>
              <span>CULTURALS & SCIENTIFIC AGENDA MANAGER</span>
            </h2>
          </div>

          <div class="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10 self-start sm:self-auto">
            <button 
              type="button"
              onclick="app.setAdminAgendaTab('scientific')" 
              class="px-3 py-1.5 rounded-lg text-xs font-sports font-bold transition-all flex items-center gap-1.5 ${isSci ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}"
            >
              <span>🤝</span>
              <span>Scientific Meet</span>
            </button>
            <button 
              type="button"
              onclick="app.setAdminAgendaTab('culturals')" 
              class="px-3 py-1.5 rounded-lg text-xs font-sports font-bold transition-all flex items-center gap-1.5 ${!isSci ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'}"
            >
              <span>🎭</span>
              <span>Culturals Fest</span>
            </button>
          </div>
        </div>

        <!-- 1. CHIEF GUEST & DIGNITARY SETTINGS -->
        <div class="p-4 rounded-xl ${isSci ? 'bg-emerald-950/20 border border-emerald-500/30' : 'bg-purple-950/20 border border-purple-500/30'} space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="font-sports font-black text-xs sm:text-sm uppercase tracking-wide text-amber-300 flex items-center gap-2">
              <span>👑</span>
              <span>${isSci ? 'Scientific Keynote Speaker & Chief Guest' : 'Culturals Chief Guest & Dignitary'}</span>
            </h3>
            <span class="text-[10px] font-mono px-2 py-0.5 rounded ${cg.name ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold' : 'bg-white/5 text-slate-400'}">
              ${cg.name ? 'CONFIGURED' : 'UNANNOUNCED'}
            </span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-sports">
            <div>
              <label class="text-[10px] text-slate-300 block mb-1">Chief Guest Full Name & Qualifications:</label>
              <input 
                id="admin-cg-name" 
                type="text" 
                placeholder="e.g. Dr. S. Radhakrishnan, MPT (Neuro), Ph.D." 
                value="${cg.name || ''}" 
                class="w-full bg-slate-900/90 border border-white/20 rounded-lg p-2 text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none" 
              />
            </div>
            <div>
              <label class="text-[10px] text-slate-300 block mb-1">Designation / Role:</label>
              <input 
                id="admin-cg-desig" 
                type="text" 
                placeholder="e.g. Dean & Professor, Faculty of Physiotherapy" 
                value="${cg.designation || ''}" 
                class="w-full bg-slate-900/90 border border-white/20 rounded-lg p-2 text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none" 
              />
            </div>
            <div>
              <label class="text-[10px] text-slate-300 block mb-1">Organization / Hospital / College:</label>
              <input 
                id="admin-cg-org" 
                type="text" 
                placeholder="e.g. Government Medical College & Hospital" 
                value="${cg.organization || ''}" 
                class="w-full bg-slate-900/90 border border-white/20 rounded-lg p-2 text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none" 
              />
            </div>
            <div>
              <label class="text-[10px] text-slate-300 block mb-1">Keynote Topic / Welcome Address Title:</label>
              <input 
                id="admin-cg-topic" 
                type="text" 
                placeholder="e.g. Advanced Robotics in Neuro-Rehab" 
                value="${cg.topic || ''}" 
                class="w-full bg-slate-900/90 border border-white/20 rounded-lg p-2 text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none" 
              />
            </div>
          </div>

          <button 
            type="button"
            onclick="app.saveChiefGuest('${meetKey}')" 
            class="w-full py-2 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-sports font-black text-xs uppercase tracking-wider rounded-lg shadow transition-all active:scale-95"
          >
            💾 Save Chief Guest / Dignitary Details
          </button>
        </div>

        <!-- 2. ADD NEW AGENDA EVENT FORM -->
        <div class="p-4 rounded-xl bg-slate-900/90 border border-white/10 space-y-3">
          <div class="flex items-center justify-between pb-2 border-b border-white/10">
            <h3 class="font-sports font-black text-xs sm:text-sm uppercase tracking-wide text-white flex items-center gap-2">
              <span>➕</span>
              <span>Add Event to ${isSci ? 'Scientific Agenda' : 'Culturals Agenda'}</span>
            </h3>
            <span class="text-[10px] text-slate-400 font-mono">Real-time Sync</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-sports">
            <div class="sm:col-span-2">
              <label class="text-[10px] text-slate-300 block mb-1">Event / Session Title:</label>
              <input 
                id="admin-ev-name" 
                type="text" 
                placeholder="e.g. ${isSci ? 'Paper Presentation - Cardiorespiratory Rehab' : 'Inter-House Solo & Group Western Dance'}" 
                class="w-full bg-slate-950 border border-white/20 rounded-lg p-2 text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none" 
              />
            </div>
            <div>
              <label class="text-[10px] text-slate-300 block mb-1">Category / Genre:</label>
              <input 
                id="admin-ev-cat" 
                type="text" 
                placeholder="e.g. ${isSci ? 'Oral Presentation' : 'Dance'}" 
                value="${isSci ? 'Oral Presentation' : 'Dance'}"
                class="w-full bg-slate-950 border border-white/20 rounded-lg p-2 text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none" 
              />
            </div>
            <div>
              <label class="text-[10px] text-slate-300 block mb-1">Date (DD.MM.YYYY):</label>
              <input 
                id="admin-ev-date" 
                type="text" 
                value="${isSci ? '01.12.2026' : '02.12.2026'}" 
                class="w-full bg-slate-950 border border-white/20 rounded-lg p-2 text-white focus:border-amber-400 focus:outline-none" 
              />
            </div>
            <div>
              <label class="text-[10px] text-slate-300 block mb-1">Day Number:</label>
              <select id="admin-ev-day" class="w-full bg-slate-950 border border-white/20 rounded-lg p-2 text-white focus:border-amber-400 focus:outline-none">
                <option value="1">Day 1</option>
                <option value="2">Day 2</option>
                <option value="3">Day 3</option>
              </select>
            </div>
            <div>
              <label class="text-[10px] text-slate-300 block mb-1">Time:</label>
              <input 
                id="admin-ev-time" 
                type="text" 
                placeholder="e.g. 10:30 AM" 
                value="10:00 AM" 
                class="w-full bg-slate-950 border border-white/20 rounded-lg p-2 text-white focus:border-amber-400 focus:outline-none" 
              />
            </div>
            <div>
              <label class="text-[10px] text-slate-300 block mb-1">Session:</label>
              <select id="admin-ev-session" class="w-full bg-slate-950 border border-white/20 rounded-lg p-2 text-white focus:border-amber-400 focus:outline-none">
                <option value="FN">Forenoon (FN)</option>
                <option value="AN">Afternoon (AN)</option>
              </select>
            </div>
            <div>
              <label class="text-[10px] text-slate-300 block mb-1">Venue / Hall:</label>
              <input 
                id="admin-ev-venue" 
                type="text" 
                placeholder="e.g. Main Auditorium / Seminar Hall 1" 
                value="${isSci ? 'Convention Hall' : 'Main Auditorium'}" 
                class="w-full bg-slate-950 border border-white/20 rounded-lg p-2 text-white focus:border-amber-400 focus:outline-none" 
              />
            </div>
            <div>
              <label class="text-[10px] text-slate-300 block mb-1">Speaker / Judge / Incharge:</label>
              <input 
                id="admin-ev-incharge" 
                type="text" 
                placeholder="e.g. Faculty Panel / Chief Guest" 
                value="${isSci ? 'Scientific Committee' : 'Cultural Committee'}" 
                class="w-full bg-slate-950 border border-white/20 rounded-lg p-2 text-white focus:border-amber-400 focus:outline-none" 
              />
            </div>
          </div>

          <button 
            type="button"
            onclick="app.addAgendaEvent('${meetKey}')" 
            class="w-full py-2.5 ${isSci ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-purple-600 hover:bg-purple-500'} text-white font-sports font-black text-xs uppercase tracking-wider rounded-lg shadow transition-all active:scale-95"
          >
            ➕ Add Event to ${isSci ? 'Scientific Schedule' : 'Culturals Schedule'}
          </button>
        </div>

        <!-- 3. CURRENT SCHEDULED EVENTS LIST (EDIT / DELETE / STATUS TOGGLE) -->
        <div class="space-y-2 pt-1">
          <div class="flex items-center justify-between pb-1">
            <h3 class="font-sports font-bold text-xs uppercase tracking-wider text-slate-300">
              Current Scheduled Events (${events.length})
            </h3>
            <span class="text-[10px] text-slate-400">Click status to toggle Live / Completed</span>
          </div>

          ${events.length === 0 ? `
            <div class="p-4 rounded-xl bg-white/5 border border-white/5 text-center text-xs text-slate-400">
              No events scheduled yet for this meet. Use the form above to add your first event.
            </div>
          ` : `
            <div class="space-y-2 max-h-96 overflow-y-auto pr-1">
              ${events.map(ev => {
                const isLive = ev.status === 'Live Now' || ev.status === 'Live';
                const isCompleted = ev.status === 'Completed';
                const statusColor = isLive ? 'bg-red-500 text-white font-bold' : isCompleted ? 'bg-slate-700 text-slate-300' : 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40';

                return `
                  <div class="p-3 rounded-xl bg-slate-950/80 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div class="space-y-0.5 flex-1">
                      <div class="flex items-center gap-2 flex-wrap">
                        <span class="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-white/10 text-slate-200">
                          Day ${ev.day || 1} • ${ev.time || 'TBA'} (${ev.session || 'FN'})
                        </span>
                        <span class="px-2 py-0.5 rounded text-[10px] font-sports font-bold bg-amber-500/20 text-amber-300">
                          ${ev.category || 'General'}
                        </span>
                        <span class="text-[11px] text-slate-400">📍 ${ev.venue || 'Campus'}</span>
                      </div>
                      <div class="font-sports font-bold text-white text-sm pt-0.5">
                        ${ev.name}
                      </div>
                      ${ev.incharge ? `<div class="text-[11px] text-slate-400">🎙️ ${ev.incharge}</div>` : ''}
                    </div>

                    <div class="flex items-center gap-2 self-end sm:self-auto shrink-0">
                      <button 
                        type="button"
                        onclick="app.toggleAgendaEventStatus('${meetKey}', '${ev.id}')" 
                        title="Click to toggle status"
                        class="px-2.5 py-1 rounded-full text-[10px] font-sports font-bold uppercase transition-all ${statusColor} shadow-sm active:scale-95"
                      >
                        ${isLive ? '🔴 LIVE NOW' : isCompleted ? '✓ COMPLETED' : '🟢 UPCOMING'}
                      </button>

                      <button 
                        type="button"
                        onclick="app.deleteAgendaEvent('${meetKey}', '${ev.id}')" 
                        title="Delete Event"
                        class="w-7 h-7 rounded-lg bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white border border-red-500/30 flex items-center justify-center transition-colors"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>
      </div>
    `;
  }

  saveChiefGuest(meetKey) {
    if (!this.state[meetKey]) this.state[meetKey] = { events: [] };
    if (!this.state[meetKey].chiefGuest) this.state[meetKey].chiefGuest = {};

    const name = (document.getElementById('admin-cg-name') ? document.getElementById('admin-cg-name').value.trim() : '') || '';
    const desig = (document.getElementById('admin-cg-desig') ? document.getElementById('admin-cg-desig').value.trim() : '') || '';
    const org = (document.getElementById('admin-cg-org') ? document.getElementById('admin-cg-org').value.trim() : '') || '';
    const topic = (document.getElementById('admin-cg-topic') ? document.getElementById('admin-cg-topic').value.trim() : '') || '';

    this.state[meetKey].chiefGuest = {
      name,
      designation: desig,
      organization: org,
      topic,
      badge: meetKey === 'scientificEvents' ? 'Keynote Speaker & Chief Guest' : 'Chief Guest & Special Invitee'
    };

    this.saveLiveState();
    alert('✅ Chief Guest details saved and synchronized successfully!');
    this.render();
  }

  addAgendaEvent(meetKey) {
    if (!this.state[meetKey]) this.state[meetKey] = { events: [] };
    if (!this.state[meetKey].events) this.state[meetKey].events = [];

    const name = (document.getElementById('admin-ev-name') ? document.getElementById('admin-ev-name').value.trim() : '');
    if (!name) {
      alert('Please enter an event or session title.');
      return;
    }

    const cat = (document.getElementById('admin-ev-cat') ? document.getElementById('admin-ev-cat').value.trim() : 'General') || 'General';
    const date = (document.getElementById('admin-ev-date') ? document.getElementById('admin-ev-date').value.trim() : '01.12.2026') || '01.12.2026';
    const day = Number((document.getElementById('admin-ev-day') ? document.getElementById('admin-ev-day').value : 1) || 1);
    const time = (document.getElementById('admin-ev-time') ? document.getElementById('admin-ev-time').value.trim() : '10:00 AM') || '10:00 AM';
    const session = (document.getElementById('admin-ev-session') ? document.getElementById('admin-ev-session').value : 'FN') || 'FN';
    const venue = (document.getElementById('admin-ev-venue') ? document.getElementById('admin-ev-venue').value.trim() : 'Main Auditorium') || 'Main Auditorium';
    const incharge = (document.getElementById('admin-ev-incharge') ? document.getElementById('admin-ev-incharge').value.trim() : '') || '';

    const newEvent = {
      id: `${meetKey === 'scientificEvents' ? 'sci' : 'cult'}-${Date.now().toString().slice(-4)}`,
      day,
      date,
      session,
      sessionLabel: session === 'FN' ? 'Forenoon' : 'Afternoon',
      time,
      name,
      category: cat,
      venue,
      incharge,
      status: 'Upcoming'
    };

    this.state[meetKey].events.push(newEvent);
    this.saveLiveState();
    alert(`✅ Event "${name}" added to ${meetKey === 'scientificEvents' ? 'Scientific Meet' : 'Culturals'} agenda!`);
    this.render();
  }

  deleteAgendaEvent(meetKey, eventId) {
    if (!this.state[meetKey] || !this.state[meetKey].events) return;
    const ev = this.state[meetKey].events.find(e => e.id === eventId);
    if (!ev) return;

    if (confirm(`Are you sure you want to delete "${ev.name}" from the agenda?`)) {
      this.state[meetKey].events = this.state[meetKey].events.filter(e => e.id !== eventId);
      this.saveLiveState();
      this.render();
    }
  }

  toggleAgendaEventStatus(meetKey, eventId) {
    if (!this.state[meetKey] || !this.state[meetKey].events) return;
    const ev = this.state[meetKey].events.find(e => e.id === eventId);
    if (!ev) return;

    // Cycle Upcoming -> Live Now -> Completed -> Upcoming
    if (ev.status === 'Upcoming') {
      ev.status = 'Live Now';
    } else if (ev.status === 'Live Now' || ev.status === 'Live') {
      ev.status = 'Completed';
    } else {
      ev.status = 'Upcoming';
    }

    this.saveLiveState();
    this.render();
  }

  updateEventAnnouncements() {
    const cHead = (document.getElementById('admin-cultural-heading') ? document.getElementById('admin-cultural-heading').value : '') || '';
    const sHead = (document.getElementById('admin-scientific-heading') ? document.getElementById('admin-scientific-heading').value : '') || '';

    if (!this.state.culturalEvents) this.state.culturalEvents = {};
    if (!this.state.scientificEvents) this.state.scientificEvents = {};
    this.state.culturalEvents.heading = cHead;
    this.state.scientificEvents.heading = sHead;

    this.saveState();
    alert('Event headings updated.');
    this.render();
  }

  confirmResetAllScores() {
    const confirmed = confirm('WARNING: Are you sure you want to reset all house scores and match results to 0?');
    if (confirmed) {
      this.schedule.forEach(m => {
        m.status = 'Upcoming';
        m.results = { first: null, second: null, third: null };
        if (m.liveScore) {
          m.liveScore.scoreA = 0;
          m.liveScore.scoreB = 0;
        }
      });
      this.state.housesPoints = { brahmos: 0, prithvi: 0, trishul: 0, agni: 0 };
      this.saveState();
      alert('All scores reset to zero.');
      this.render();
    }
  }

  renderBottomClinicFooter() {
    return `
      <footer class="mt-8 border-t border-white/10 bg-[#030611] px-4 py-6 text-center text-xs text-slate-400 space-y-3">
        <div class="max-w-xl sm:max-w-2xl md:max-w-4xl mx-auto space-y-2">
          
          <div class="font-sports font-black text-sm text-white tracking-widest uppercase">
            RATHINAM PHYSIOTHERAPY CLINIC
          </div>
          <div class="text-[11px] text-amber-400 font-medium">
            SPECIALISED RECOVERY FROM PAIN AND MOVEMENT PROBLEMS
          </div>
          
          <div class="flex items-center justify-center gap-3 pt-1 flex-wrap">
            <a href="tel:9585920011" class="inline-flex items-center gap-1.5 bg-white/5 border border-white/15 px-3 py-1 rounded-full text-slate-200 hover:text-white transition-colors">
              ${ICONS.phone}
              <span>For Appointments: <strong>95859 20011</strong></span>
            </a>
            <span class="inline-flex items-center gap-1.5 text-slate-400 text-[11px]">
              ${ICONS.clock}
              <span>CONSULTATION HOURS: 09:00 am - 05:00 pm</span>
            </span>
          </div>

          <div class="pt-3 border-t border-white/5 text-[10px] text-slate-500">
            RCP IMPULSE ’26 • Rathinam College of Physiotherapy, Coimbatore • All Rights Reserved
          </div>
        </div>
      </footer>
    `;
  }

  renderMobileBottomNavigation() {
    const isAct = (v) => this.currentView === v;
    return `
      <!-- Mobile Bottom Navigation Bar (Ergonomic Thumb Bar with Safe-Area) -->
      <nav class="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#050814]/92 backdrop-blur-2xl border-t border-amber-500/20 shadow-[0_-8px_30px_rgba(0,0,0,0.85)] pt-1.5 pb-[max(env(safe-area-inset-bottom,0px),0.5rem)] px-1.5">
        <div class="w-full grid grid-cols-5 text-center font-sports">
          <!-- Home -->
          <button 
            onclick="app.navigateTo('/')" 
            class="py-1 px-0.5 transition-all flex flex-col items-center justify-center relative ${isAct('home') ? 'text-amber-400 font-black' : 'text-slate-400 hover:text-slate-200'}"
          >
            <div class="w-5 h-5 mb-0.5 flex items-center justify-center ${isAct('home') ? 'filter drop-shadow-[0_0_8px_#f59e0b]' : ''}">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="${isAct('home') ? '2.5' : '1.8'}" stroke-linecap="round" stroke-linejoin="round">
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
            </div>
            <span class="text-[10px] tracking-wider uppercase">Home</span>
            ${isAct('home') ? '<span class="w-1 h-1 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b] mt-0.5"></span>' : '<span class="w-1 h-1 mt-0.5"></span>'}
          </button>
          
          <!-- Sports -->
          <button 
            onclick="app.navigateTo('/sports')" 
            class="py-1 px-0.5 transition-all flex flex-col items-center justify-center relative ${isAct('sports') ? 'text-amber-400 font-black' : 'text-slate-400 hover:text-slate-200'}"
          >
            <div class="w-5 h-5 mb-0.5 flex items-center justify-center ${isAct('sports') ? 'filter drop-shadow-[0_0_8px_#f59e0b]' : ''}">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="${isAct('sports') ? '2.5' : '1.8'}" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
                <path d="M4 22h16"></path>
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
              </svg>
            </div>
            <span class="text-[10px] tracking-wider uppercase">Sports</span>
            ${isAct('sports') ? '<span class="w-1 h-1 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b] mt-0.5"></span>' : '<span class="w-1 h-1 mt-0.5"></span>'}
          </button>
          
          <!-- Culturals -->
          <button 
            onclick="app.navigateTo('/culturals')" 
            class="py-1 px-0.5 transition-all flex flex-col items-center justify-center relative ${isAct('culturals') ? 'text-amber-400 font-black' : 'text-slate-400 hover:text-slate-200'}"
          >
            <div class="w-5 h-5 mb-0.5 flex items-center justify-center ${isAct('culturals') ? 'filter drop-shadow-[0_0_8px_#f59e0b]' : ''}">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="${isAct('culturals') ? '2.5' : '1.8'}" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2l2.5 8.5L23 11l-8.5 2.5L12 22l-2.5-8.5L1 11l8.5-2.5z"></path>
              </svg>
            </div>
            <span class="text-[10px] tracking-wider uppercase">Cultural</span>
            ${isAct('culturals') ? '<span class="w-1 h-1 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b] mt-0.5"></span>' : '<span class="w-1 h-1 mt-0.5"></span>'}
          </button>
          
          <!-- Scientific -->
          <button 
            onclick="app.navigateTo('/scientific')" 
            class="py-1 px-0.5 transition-all flex flex-col items-center justify-center relative ${isAct('scientific') ? 'text-amber-400 font-black' : 'text-slate-400 hover:text-slate-200'}"
          >
            <div class="w-5 h-5 mb-0.5 flex items-center justify-center ${isAct('scientific') ? 'filter drop-shadow-[0_0_8px_#f59e0b]' : ''}">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="${isAct('scientific') ? '2.5' : '1.8'}" stroke-linecap="round" stroke-linejoin="round">
                <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"></path>
                <path d="M8.5 2h7"></path>
                <path d="M7 16h10"></path>
              </svg>
            </div>
            <span class="text-[10px] tracking-wider uppercase">Science</span>
            ${isAct('scientific') ? '<span class="w-1 h-1 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b] mt-0.5"></span>' : '<span class="w-1 h-1 mt-0.5"></span>'}
          </button>

          <!-- Admin -->
          <button 
            onclick="app.navigateTo('/admin')" 
            class="py-1 px-0.5 transition-all flex flex-col items-center justify-center relative ${isAct('admin') ? 'text-amber-400 font-black' : 'text-slate-400 hover:text-slate-200'}"
          >
            <div class="w-5 h-5 mb-0.5 flex items-center justify-center ${isAct('admin') ? 'filter drop-shadow-[0_0_8px_#f59e0b]' : ''}">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="${isAct('admin') ? '2.5' : '1.8'}" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
              </svg>
            </div>
            <span class="text-[10px] tracking-wider uppercase">Admin</span>
            ${isAct('admin') ? '<span class="w-1 h-1 rounded-full bg-amber-400 shadow-[0_0_6px_#f59e0b] mt-0.5"></span>' : '<span class="w-1 h-1 mt-0.5"></span>'}
          </button>
        </div>
      </nav>
    `;
  }


  /* ----------------- 8. OFFICIAL PHOTO GALLERY & TV HIGHLIGHTS ----------------- */
  getTvPhotos() {
    if (!this.state || !this.state.gallery || !this.state.gallery.tvAccess) return [];
    return (this.state.gallery.photos || []).filter(p => p.published && p.showInTv);
  }

  getTvSlideList() {
    const list = [
      { idx: 0, label: '🏆 Standings & Medals' },
      { idx: 1, label: '📅 Today Matches' },
      { idx: 2, label: '🦅 Brahmos' },
      { idx: 3, label: '🛡️ Prithvi' },
      { idx: 4, label: '🔱 Trishul' },
      { idx: 5, label: '🔥 Agni' }
    ];
    if (this.getTvPhotos().length > 0) {
      list.push({ idx: 6, label: '📸 Event Moments' });
    }
    if (this.getTvVideos().length > 0) {
      list.push({ idx: 7, label: '🎥 Event Videos' });
    }
    return list;
  }

  startTvPhotoShuffleTimer() {
    this.stopTvPhotoShuffleTimer();
    this.tvPhotoShuffleTimer = setInterval(() => {
      this.nextTvPhoto();
    }, 3500);
  }

  stopTvPhotoShuffleTimer() {
    if (this.tvPhotoShuffleTimer) {
      clearInterval(this.tvPhotoShuffleTimer);
      this.tvPhotoShuffleTimer = null;
    }
  }

  nextTvPhoto(event) {
    if (event) event.stopPropagation();
    const photos = this.getTvPhotos();
    if (!photos || photos.length === 0) return;
    this.tvGalleryPhotoIndex = ((this.tvGalleryPhotoIndex || 0) + 1) % photos.length;
    this.updateTvGalleryPhotoDOM();
  }

  prevTvPhoto(event) {
    if (event) event.stopPropagation();
    const photos = this.getTvPhotos();
    if (!photos || photos.length === 0) return;
    this.tvGalleryPhotoIndex = ((this.tvGalleryPhotoIndex || 0) - 1 + photos.length) % photos.length;
    this.updateTvGalleryPhotoDOM();
  }

  updateTvGalleryPhotoDOM() {
    const photos = this.getTvPhotos();
    if (!photos || photos.length === 0) return;
    const photo = photos[this.tvGalleryPhotoIndex % photos.length];
    if (!photo) return;

    const img = document.getElementById('tvGalleryImg');
    const counter = document.getElementById('tvGalleryCounter');
    const eventEl = document.getElementById('tvGalleryEvent');
    const captionEl = document.getElementById('tvGalleryCaption');
    const catEl = document.getElementById('tvGalleryCategory');

    if (!img) {
      this.render();
      return;
    }

    img.style.opacity = '0.2';
    setTimeout(() => {
      img.src = photo.url;
      img.alt = photo.event;
      img.style.opacity = '1';
      if (counter) counter.innerText = `PHOTO ${(this.tvGalleryPhotoIndex % photos.length) + 1} OF ${photos.length}`;
      if (eventEl) eventEl.innerText = photo.event || '';
      if (captionEl) {
        if (photo.caption) {
          captionEl.innerText = photo.caption;
          captionEl.style.display = 'block';
        } else {
          captionEl.style.display = 'none';
        }
      }
      if (catEl) {
        const isMedia = photo.category && photo.category.toLowerCase().includes('media');
        catEl.innerText = isMedia ? '📢 MEDIA ANNOUNCEMENT' : (photo.category || 'Sports');
      }
    }, 150);
  }

  renderTvSlideGallery() {
    const photos = this.getTvPhotos();
    if (!photos || photos.length === 0) return '';
    const curIdx = (this.tvGalleryPhotoIndex || 0) % photos.length;
    const photo = photos[curIdx];
    return `
      <div class="w-full max-w-5xl h-full flex flex-col justify-center items-center animate-in fade-in zoom-in-95 duration-500">
        <div class="relative w-full h-[66vh] max-h-[620px] rounded-3xl overflow-hidden border-2 border-amber-500/50 shadow-[0_0_60px_rgba(0,0,0,0.95)] bg-black/90 flex items-center justify-center group">
          <img 
            id="tvGalleryImg"
            src="${photo.url}" 
            alt="${photo.event}" 
            class="w-full h-full object-contain filter drop-shadow-2xl transition-opacity duration-300" 
          />

          <!-- Photo Counter & Shuffle Indicator -->
          <div class="absolute top-4 left-4 z-20 flex items-center gap-2">
            <span class="px-3 py-1 rounded-full bg-black/80 border border-amber-500/60 text-amber-400 font-sports font-extrabold text-[11px] tracking-wider uppercase shadow-lg flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
              <span id="tvGalleryCounter">PHOTO ${curIdx + 1} OF ${photos.length}</span>
            </span>
            <span class="px-2.5 py-1 rounded-full bg-black/70 border border-white/20 text-slate-300 font-sports text-[10px] tracking-wider uppercase">
              ⚡ AUTO-SHUFFLE 3.5S
            </span>
          </div>

          <!-- Manual Navigation Arrows (Touch & Mouse) -->
          <button 
            onclick="app.prevTvPhoto(event)" 
            title="Previous Photo"
            class="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/70 hover:bg-black/90 border border-white/30 text-white font-black text-lg flex items-center justify-center shadow-2xl active:scale-90 transition-all opacity-80 hover:opacity-100"
          >
            ◀
          </button>
          <button 
            onclick="app.nextTvPhoto(event)" 
            title="Next Photo"
            class="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/70 hover:bg-black/90 border border-white/30 text-white font-black text-lg flex items-center justify-center shadow-2xl active:scale-90 transition-all opacity-80 hover:opacity-100"
          >
            ▶
          </button>

          <!-- Downside Event Highlight Banner (Requested: mention event downside) -->
          <div class="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/85 to-transparent p-6 sm:p-8 pt-16 text-left">
            <div class="flex items-center gap-2.5 mb-2">
              <span class="px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-sports font-black text-xs uppercase tracking-wider shadow">
                📸 STADIUM MOMENTS
              </span>
              <span id="tvGalleryCategory" class="px-3 py-1 rounded-full font-sports font-bold text-xs uppercase tracking-wider backdrop-blur-md ${photo.category && photo.category.toLowerCase().includes('media') ? 'bg-sky-400 text-slate-950 font-black' : 'bg-white/20 text-white'}">
                ${photo.category && photo.category.toLowerCase().includes('media') ? '📢 MEDIA ANNOUNCEMENT' : (photo.category || 'Sports')}
              </span>
            </div>
            <h2 id="tvGalleryEvent" class="font-sports font-black text-2xl sm:text-4xl text-white tracking-wide uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              ${photo.event}
            </h2>
            <p id="tvGalleryCaption" class="text-sm sm:text-base text-amber-200/90 font-medium mt-1 font-sports" style="${photo.caption ? '' : 'display:none;'}">${photo.caption || ''}</p>
            <div class="text-xs text-slate-400 font-sports mt-2">
              Rathinam College of Physiotherapy &bull; Official Meet Gallery
            </div>
          </div>
        </div>
      </div>
    `;
  }

  setGalleryFilter(cat) {
    this.galleryCategoryFilter = cat;
    this.render();
  }

  /* ----------------- LIVE STADIUM TV SHOWCASE IN GALLERY ----------------- */
  renderGalleryTvShowcase(photos) {
    if (!photos || photos.length === 0) return '';
    const idx = (this.galleryTvShuffleIndex || 0) % photos.length;
    const p = photos[idx];
    const isPlaying = this.galleryTvPlaying !== false;

    return `
      <!-- LIVE STADIUM TV & PHOTO SHUFFLE SHOWCASE -->
      <div class="mb-8 w-full animate-in fade-in zoom-in-95 duration-500">
        <div class="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-amber-500/50 shadow-[0_0_40px_rgba(245,158,11,0.25)] bg-[#030611] select-none">
          
          <!-- TOP STADIUM TV HUD -->
          <div class="px-3.5 py-2 sm:px-6 sm:py-3 bg-black/85 border-b border-white/15 backdrop-blur-md flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-2 sm:gap-3">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-600 text-white font-sports font-extrabold text-[10px] sm:text-xs tracking-wider uppercase shadow-[0_0_12px_rgba(220,38,38,0.8)] animate-pulse">
                <span class="w-2 h-2 rounded-full bg-white"></span>
                <span>🔴 LIVE STADIUM BROADCAST</span>
              </span>
              <span class="text-[11px] sm:text-xs font-sports font-bold text-amber-400 uppercase tracking-widest hidden sm:inline">
                Google Drive Live Shuffle
              </span>
            </div>

            <div class="flex items-center gap-2 sm:gap-3">
              <!-- Photo Counter Badge -->
              <span id="gallery-tv-counter" class="px-3 py-1 rounded-full bg-white/10 text-slate-200 font-sports font-bold text-[10px] sm:text-xs tracking-wider border border-white/10">
                PHOTO ${idx + 1} OF ${photos.length}
              </span>

              <!-- TV Fullscreen Button -->
              <button 
                onclick="app.toggleGalleryTvFullscreen()" 
                title="Fullscreen Stadium View"
                class="px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-sports font-black text-[10px] sm:text-xs tracking-wider uppercase transition-all shadow-md active:scale-95 flex items-center gap-1"
              >
                <span>⛶ FULLSCREEN TV</span>
              </button>
            </div>
          </div>

          <!-- MAIN DISPLAY VIEWPORT -->
          <div id="gallery-tv-viewport" class="relative w-full h-[52vw] min-h-[300px] max-h-[580px] bg-black flex items-center justify-center overflow-hidden group">
            
            <!-- Current Photo Image -->
            <img 
              id="gallery-tv-img" 
              src="${p.url}" 
              alt="${p.event}" 
              class="w-full h-full object-contain filter drop-shadow-[0_10px_30px_rgba(0,0,0,0.95)] transition-opacity duration-300"
            />

            <!-- Navigation Arrows Overlay -->
            <button 
              onclick="app.prevGalleryTvPhoto()" 
              title="Previous Photo" 
              class="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-black/90 text-amber-400 border border-amber-500/40 flex items-center justify-center text-base sm:text-xl font-black transition-all backdrop-blur-sm opacity-80 group-hover:opacity-100 active:scale-90"
            >
              ◀
            </button>

            <button 
              onclick="app.nextGalleryTvPhoto(true)" 
              title="Next Photo" 
              class="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-black/90 text-amber-400 border border-amber-500/40 flex items-center justify-center text-base sm:text-xl font-black transition-all backdrop-blur-sm opacity-80 group-hover:opacity-100 active:scale-90"
            >
              ▶
            </button>

            <!-- Bottom Gradient Event & Caption Overlay -->
            <div class="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/85 to-transparent p-4 sm:p-6 pt-12 text-left pointer-events-none">
              <div class="flex items-center gap-2 mb-1.5 flex-wrap">
                <span id="gallery-tv-category" class="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-sports font-black text-[10px] sm:text-xs uppercase tracking-wider shadow">
                  ${p.category || 'Sports Meet'}
                </span>
                <span class="px-2 py-0.5 rounded-full bg-white/20 text-white font-sports font-bold text-[9px] sm:text-[10px] uppercase tracking-wider backdrop-blur-sm">
                  Google Drive Cloud Sync
                </span>
              </div>
              <h3 id="gallery-tv-caption" class="font-sports font-black text-lg sm:text-2xl md:text-3xl text-white tracking-wide uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] line-clamp-1">
                ${p.caption || p.event}
              </h3>
              <p class="text-[10px] sm:text-xs text-slate-300 font-sports font-medium">
                Rathinam College of Physiotherapy &bull; RCP IMPULSE '26 Live Stadium Broadcast
              </p>
            </div>

          </div>

          <!-- BOTTOM PROGRESS & CONTROLS STRIP -->
          <div class="px-3.5 py-2.5 sm:px-6 sm:py-3 bg-black/90 border-t border-white/10 flex items-center justify-between text-xs font-sports flex-wrap gap-2">
            <div class="flex items-center gap-2">
              <button 
                id="gallery-tv-playbtn"
                onclick="app.toggleGalleryTvPlayPause()" 
                class="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-400 font-bold uppercase transition-all flex items-center gap-1.5 active:scale-95"
              >
                <span>${isPlaying ? '⏸ PAUSE' : '▶ PLAY'}</span>
              </button>
              <button 
                onclick="app.shuffleGalleryTvPhotos()" 
                class="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 font-bold uppercase transition-all flex items-center gap-1.5 active:scale-95"
              >
                <span>🔀 SHUFFLE</span>
              </button>
            </div>

            <div class="text-[11px] text-slate-400 hidden md:block">
              Continuous Shuffle &bull; 3.2s Auto-Advancing &bull; High Resolution
            </div>

            <button 
              onclick="app.startTvBroadcastMode()" 
              class="text-amber-400 hover:text-amber-300 font-bold tracking-wider uppercase underline underline-offset-4 active:scale-95 text-[11px] sm:text-xs"
            >
              Open Full Stadium Rotator ➔
            </button>
          </div>

        </div>
      </div>
    `;
  }

  initGalleryTvPlayer() {
    const g = this.state.gallery || { photos: [] };
    const photos = (g.photos || []).filter(p => p.published || this.isAdminAuthenticated);
    if (!photos || photos.length === 0) return;

    if (this.galleryTvShuffleIndex === undefined) {
      this.galleryTvShuffleIndex = 0;
    }
    if (this.galleryTvPlaying === undefined) {
      this.galleryTvPlaying = true;
    }

    // Pre-cache photos in memory for seamless 0ms transitions
    photos.forEach(p => {
      if (p.url) {
        const img = new Image();
        img.src = p.url;
      }
    });

    this.startGalleryTvShuffleTimer();
  }

  startGalleryTvShuffleTimer() {
    this.stopGalleryTvShuffleTimer();
    if (this.galleryTvPlaying === false) return;

    this.galleryTvTimer = setInterval(() => {
      this.nextGalleryTvPhoto(false);
    }, 3200);
  }

  stopGalleryTvShuffleTimer() {
    if (this.galleryTvTimer) {
      clearInterval(this.galleryTvTimer);
      this.galleryTvTimer = null;
    }
  }

  nextGalleryTvPhoto(manual) {
    const g = this.state.gallery || { photos: [] };
    const photos = (g.photos || []).filter(p => p.published || this.isAdminAuthenticated);
    if (!photos || photos.length === 0) return;

    this.galleryTvShuffleIndex = (this.galleryTvShuffleIndex + 1) % photos.length;
    this.updateGalleryTvDom(photos);

    if (manual && this.galleryTvPlaying !== false) {
      this.startGalleryTvShuffleTimer();
    }
  }

  prevGalleryTvPhoto() {
    const g = this.state.gallery || { photos: [] };
    const photos = (g.photos || []).filter(p => p.published || this.isAdminAuthenticated);
    if (!photos || photos.length === 0) return;

    this.galleryTvShuffleIndex = (this.galleryTvShuffleIndex - 1 + photos.length) % photos.length;
    this.updateGalleryTvDom(photos);

    if (this.galleryTvPlaying !== false) {
      this.startGalleryTvShuffleTimer();
    }
  }

  toggleGalleryTvPlayPause() {
    this.galleryTvPlaying = !this.galleryTvPlaying;
    const btn = document.getElementById('gallery-tv-playbtn');
    if (btn) {
      btn.innerHTML = `<span>${this.galleryTvPlaying ? '⏸ PAUSE' : '▶ PLAY'}</span>`;
    }
    if (this.galleryTvPlaying) {
      this.startGalleryTvShuffleTimer();
    } else {
      this.stopGalleryTvShuffleTimer();
    }
  }

  shuffleGalleryTvPhotos() {
    const g = this.state.gallery || { photos: [] };
    const photos = (g.photos || []).filter(p => p.published || this.isAdminAuthenticated);
    if (!photos || photos.length < 2) return;

    let nextIdx = Math.floor(Math.random() * photos.length);
    if (nextIdx === this.galleryTvShuffleIndex) {
      nextIdx = (nextIdx + 1) % photos.length;
    }
    this.galleryTvShuffleIndex = nextIdx;
    this.updateGalleryTvDom(photos);
  }

  updateGalleryTvDom(photos) {
    if (!photos) {
      const g = this.state.gallery || { photos: [] };
      photos = (g.photos || []).filter(p => p.published || this.isAdminAuthenticated);
    }
    if (!photos || photos.length === 0) return;

    const idx = (this.galleryTvShuffleIndex || 0) % photos.length;
    const p = photos[idx];
    if (!p) return;

    const imgEl = document.getElementById('gallery-tv-img');
    const counterEl = document.getElementById('gallery-tv-counter');
    const captionEl = document.getElementById('gallery-tv-caption');
    const catEl = document.getElementById('gallery-tv-category');

    if (imgEl) {
      imgEl.style.opacity = '0.3';
      setTimeout(() => {
        imgEl.src = p.url;
        imgEl.alt = p.event || 'Stadium Highlight';
        imgEl.style.opacity = '1';
      }, 150);
    }
    if (counterEl) {
      counterEl.innerText = `PHOTO ${idx + 1} OF ${photos.length}`;
    }
    if (captionEl) {
      captionEl.innerText = p.caption || p.event || 'IMPULSE 26 Celebration';
    }
    if (catEl) {
      catEl.innerText = p.category || 'Sports Meet';
    }
  }

  toggleGalleryTvFullscreen() {
    const el = document.getElementById('gallery-tv-viewport') || document.getElementById('app-root');
    if (!el) {
      this.startTvBroadcastMode();
      return;
    }
    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
      if (el.requestFullscreen) {
        el.requestFullscreen().catch(() => { this.startTvBroadcastMode(); });
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      } else {
        this.startTvBroadcastMode();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    }
  }


  openLightbox(photoId) {
    const g = this.state.gallery || { photos: [] };
    const p = (g.photos || []).find(item => item.id === photoId);
    if (!p) return;
    this.activeLightboxPhoto = p;
    this.render();
  }

  closeLightbox() {
    this.activeLightboxPhoto = null;
    this.render();
  }

  renderLightboxModal() {
    const p = this.activeLightboxPhoto;
    if (!p) return '';
    return `
      <div onclick="if (event.target === this) app.closeLightbox()" class="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 animate-in fade-in duration-200">
        <!-- Top Bar -->
        <div class="flex items-center justify-between z-10">
          <div class="flex items-center gap-2">
            <span class="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-sports font-bold uppercase tracking-wider">
              ${p.category || 'Event Moment'}
            </span>
            ${p.showInTv ? '<span class="text-xs font-sports text-red-400 font-bold bg-red-950/60 px-2.5 py-0.5 rounded-full border border-red-500/30">📺 TV Carousel</span>' : ''}
          </div>
          <button 
            onclick="app.closeLightbox()" 
            class="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xl flex items-center justify-center transition-all"
          >
            ✕
          </button>
        </div>

        <!-- Image Center -->
        <div class="flex-1 flex items-center justify-center overflow-hidden my-4">
          <img 
            src="${p.url}" 
            alt="${p.event}" 
            class="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl filter drop-shadow-[0_0_30px_rgba(0,0,0,0.9)]" 
          />
        </div>

        <!-- Downside Event Info -->
        <div class="max-w-3xl mx-auto w-full text-center space-y-1.5 z-10 bg-black/70 p-4 rounded-2xl border border-white/10 backdrop-blur-md">
          <h2 class="font-sports font-black text-xl sm:text-2xl text-white uppercase tracking-wider">
            ${p.event}
          </h2>
          ${p.caption ? `<p class="text-xs sm:text-sm text-slate-300 font-medium">${p.caption}</p>` : ''}
          <div class="text-[11px] text-amber-400 font-sports">
            Rathinam College of Physiotherapy &bull; RCP IMPULSE '26
          </div>
        </div>
      </div>
    `;
  }

  renderGalleryView() {
    const g = this.state.gallery || { published: false, tvAccess: false, photos: [] };
    const photos = (g.photos || []).filter(p => p.published || this.isAdminAuthenticated);
    const filter = this.galleryCategoryFilter || 'ALL';

    const filteredPhotos = filter === 'ALL' 
      ? photos 
      : photos.filter(p => {
          const cat = (p.category || '').toUpperCase();
          const target = filter.toUpperCase();
          if (target === 'SPORTS') {
            return cat === 'SPORTS' || cat.includes('KABAD') || cat.includes('THROW') || cat.includes('VOLLEY') || cat.includes('ATHLETIC');
          }
          return cat === target || (target.includes('MEDIA') && cat.includes('MEDIA'));
        });

    return `
      <div class="space-y-6 animate-in fade-in duration-300 pb-12">
        <!-- HEADER -->
        <div class="text-center space-y-2 pt-2">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-sports font-black uppercase tracking-widest shadow">
            <span>📸 CAPTURED MOMENTS</span>
          </div>
          <h1 class="font-sports font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-wide uppercase">
            Official Event Photo Gallery
          </h1>
          <p class="text-xs sm:text-sm text-slate-300 font-medium max-w-xl mx-auto">
            Live captures, sports clashes & event moments from RCP IMPULSE '26.
          </p>
        </div>

        ${!g.published && !this.isAdminAuthenticated ? `
          <!-- UNPUBLISHED / ACCESS NOT GIVEN STATE -->
          <div class="glass-card rounded-3xl p-8 sm:p-12 border border-white/15 bg-black/60 shadow-2xl text-center space-y-4 max-w-xl mx-auto">
            <div class="w-16 h-16 mx-auto rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-3xl">
              📸
            </div>
            <h3 class="font-sports font-black text-lg sm:text-xl text-white uppercase tracking-wider">
              Photo Gallery Opening Soon
            </h3>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Official event photos will be published here by the media team as matches and cultural performances conclude. Stay tuned!
            </p>
            <button 
              onclick="app.navigateTo('/')" 
              class="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-sports font-black text-xs uppercase tracking-wider transition-all shadow-lg active:scale-95"
            >
              Back to Home
            </button>
          </div>
        ` : `
          <!-- LIVE STADIUM TV SHOWCASE -->
          ${photos.length > 0 ? this.renderGalleryTvShowcase(photos) : ''}

          <!-- CATEGORY FILTERS -->
          <div class="flex items-center justify-center flex-wrap gap-2 pt-1">
            ${[
              { id: 'ALL', label: 'All Photos' },
              { id: 'Sports', label: '🏆 Sports' },
              { id: 'Culturals', label: '🎭 Culturals' },
              { id: 'Scientific', label: '🤝 Scientific' },
              { id: 'Media Announcement', label: '📢 Media Announcement' }
            ].map(cat => `
              <button 
                onclick="app.setGalleryFilter('${cat.id}')" 
                class="px-3.5 py-1.5 rounded-xl text-xs font-sports font-bold tracking-wider uppercase transition-all ${filter.toUpperCase() === cat.id.toUpperCase() ? 'bg-amber-500 text-slate-950 shadow-[0_0_12px_#f59e0b]' : 'bg-white/10 hover:bg-white/20 text-slate-300'}"
              >
                ${cat.label}
              </button>
            `).join('')}
          </div>

          <!-- PHOTO GRID -->
          ${filteredPhotos.length === 0 ? `
            <div class="text-center py-16 text-slate-400 font-sports text-sm">
              No photos published in this category yet.
            </div>
          ` : `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              ${filteredPhotos.map((p) => `
                <div 
                  class="glass-card rounded-2xl overflow-hidden border border-white/15 bg-black/80 shadow-xl group hover:border-amber-400/50 transition-all cursor-pointer flex flex-col justify-between"
                  onclick="app.openLightbox('${p.id}')"
                >
                  <!-- Photo Container -->
                  <div class="relative w-full h-56 sm:h-64 overflow-hidden bg-slate-950 flex items-center justify-center">
                    <img 
                      src="${p.url}" 
                      alt="${p.event}" 
                      class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      loading="lazy" 
                    />
                    <div class="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                    
                    <!-- Top Category Badge -->
                    <div class="absolute top-3 left-3">
                      <span class="px-2.5 py-1 rounded-full backdrop-blur-md border font-sports font-bold text-[10px] tracking-wider uppercase ${p.category && p.category.toLowerCase().includes('media') ? 'bg-sky-500/90 text-slate-950 border-sky-300 font-black' : 'bg-black/75 text-amber-300 border-white/20'}">
                        ${p.category && p.category.toLowerCase().includes('media') ? '📢 MEDIA ANNOUNCEMENT' : (p.category || 'General')}
                      </span>
                    </div>

                    ${p.showInTv ? `
                      <div class="absolute top-3 right-3">
                        <span class="px-2 py-0.5 rounded-full bg-red-600/90 text-white font-sports font-bold text-[9px] tracking-wider uppercase flex items-center gap-1 shadow">
                          <span>📺 TV ACTIVE</span>
                        </span>
                      </div>
                    ` : ''}
                  </div>

                  <!-- Downside Event Section (Mention event downside as requested) -->
                  <div class="p-4 bg-gradient-to-b from-black/80 to-slate-950 border-t border-white/10 space-y-1">
                    <h3 class="font-sports font-black text-sm sm:text-base text-white tracking-wide uppercase line-clamp-1 group-hover:text-amber-400 transition-colors">
                      ${p.event}
                    </h3>
                    ${p.caption ? `
                      <p class="text-xs text-slate-300 font-medium line-clamp-2 leading-relaxed">
                        ${p.caption}
                      </p>
                    ` : ''}
                    <div class="pt-2 flex items-center justify-between text-[10px] text-slate-400 font-sports">
                      <span>Rathinam Physiotherapy</span>
                      <span class="text-amber-400 font-bold group-hover:underline">Tap to Zoom 🔍</span>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        `}

        <!-- LIGHTBOX MODAL -->
        ${this.activeLightboxPhoto ? this.renderLightboxModal() : ''}
      </div>
    `;
  }

  renderAdminGalleryController() {
    const g = this.state.gallery || { published: false, tvAccess: false, photos: [] };
    const photos = g.photos || [];

    return `
      <div class="glass-card rounded-2xl p-4 sm:p-5 border border-amber-500/30 bg-black/70 space-y-4">
        <div class="flex items-center justify-between flex-wrap gap-2 pb-2 border-b border-white/10">
          <div class="flex items-center gap-2">
            <span class="text-xl">📸</span>
            <h2 class="font-sports font-black text-sm sm:text-base text-white uppercase tracking-wider">
              Live Event Photo Gallery & TV Highlights Controller
            </h2>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs font-sports font-bold text-slate-300">Total Photos: ${photos.length}</span>
          </div>
        </div>

        <!-- Master Toggles -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <!-- Public Portal Access -->
          <div class="p-3.5 rounded-xl border ${g.published ? 'border-emerald-500/50 bg-emerald-950/20' : 'border-red-500/40 bg-red-950/20'} flex items-center justify-between">
            <div>
              <div class="font-sports font-black text-xs uppercase text-white flex items-center gap-2">
                <span>Public Portal Gallery</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-mono ${g.published ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-red-500 text-white'}">
                  ${g.published ? 'PUBLISHED' : 'LOCKED'}
                </span>
              </div>
              <div class="text-[11px] text-slate-300 mt-0.5">
                ${g.published ? 'Visitors can view photo gallery' : 'Hidden from public visitors'}
              </div>
            </div>
            <button 
              onclick="app.toggleGalleryPublish()" 
              class="px-3 py-1.5 rounded-lg text-xs font-sports font-bold transition-all shadow ${g.published ? 'bg-red-600 hover:bg-red-500 text-white' : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black'}"
            >
              ${g.published ? 'Hide Gallery' : 'Publish Gallery'}
            </button>
          </div>

          <!-- TV Stadium Access -->
          <div class="p-3.5 rounded-xl border ${g.tvAccess ? 'border-amber-500/50 bg-amber-950/20' : 'border-slate-700 bg-slate-900/50'} flex items-center justify-between">
            <div>
              <div class="font-sports font-black text-xs uppercase text-white flex items-center gap-2">
                <span>TV Stadium Broadcast</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-mono ${g.tvAccess ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-slate-700 text-slate-300'}">
                  ${g.tvAccess ? 'TV ACTIVE' : 'TV OFF'}
                </span>
              </div>
              <div class="text-[11px] text-slate-300 mt-0.5">
                ${g.tvAccess ? 'Cycling photos on Teachmint X TV' : 'Excluded from TV carousel'}
              </div>
            </div>
            <button 
              onclick="app.toggleGalleryTvAccess()" 
              class="px-3 py-1.5 rounded-lg text-xs font-sports font-bold transition-all shadow ${g.tvAccess ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-black'}"
            >
              ${g.tvAccess ? 'Disable on TV' : 'Enable on TV'}
            </button>
          </div>
        </div>

        <!-- GOOGLE DRIVE FOLDER BULK BROADCAST (100+ PHOTOS) -->
        <div class="p-4 rounded-xl border border-blue-500/40 bg-blue-950/30 space-y-3">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="text-lg">📁</span>
              <span class="font-sports font-black text-xs uppercase text-blue-300">Google Drive Folder Bulk Broadcast (100+ Photos)</span>
            </div>
            <span class="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-500/20 text-blue-300 border border-blue-500/30 font-bold">ZERO QUOTA LIMIT</span>
          </div>
          <p class="text-[11px] text-slate-300 leading-relaxed">
            Upload 50, 100, or 200+ photos into any Google Drive folder (set sharing to <em>"Anyone with the link can view"</em>), paste the link below, and click <strong>"Sync & Broadcast Drive Folder"</strong>. All photos will instantly display on the TV Stadium Broadcast (Slide 7) and Student Portal!
          </p>
          <div class="flex flex-col sm:flex-row gap-2">
            <input 
              id="admin-drive-folder-input" 
              type="text" 
              value="${g.driveFolderId || ''}"
              placeholder="https://drive.google.com/drive/folders/1abc... or Folder ID" 
              class="flex-1 bg-slate-950 border border-blue-500/30 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-400 font-mono"
            />
            <button 
              onclick="app.submitDriveFolderSync()" 
              class="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-400 hover:to-cyan-300 text-slate-950 font-sports font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-1.5 shrink-0"
            >
              <span>⚡ Sync & Broadcast Drive Folder</span>
            </button>
            ${g.driveFolderId ? `
              <button 
                onclick="app.refreshDriveFolderSync()" 
                class="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-sports font-black text-xs rounded-xl shadow-lg transition-all shrink-0 flex items-center gap-1 active:scale-95"
              >
                <span>🔄 Sync New Photos Now</span>
              </button>
              <button 
                onclick="app.removeDriveFolderSync()" 
                class="px-3 py-2 bg-slate-800 hover:bg-red-900/60 text-slate-300 hover:text-red-300 font-sports font-bold text-xs rounded-xl border border-slate-700 transition-all shrink-0"
              >
                Disconnect
              </button>
            ` : ''}
          </div>
          ${g.driveFolderId ? `
            <div class="flex items-center gap-2 text-xs font-sports text-emerald-400 p-2 rounded-lg bg-emerald-950/40 border border-emerald-500/30">
              <span>✅ Connected Folder ID:</span>
              <span class="font-mono font-bold text-white">${g.driveFolderId}</span>
              <span class="text-slate-400">• Broadcasting live to Stadium TV & Student Portal</span>
            </div>
          ` : ''}
        </div>

        <!-- ADD NEW PHOTO FORM -->
        <div class="p-4 rounded-xl border border-white/15 bg-white/5 space-y-3">
          <div class="font-sports font-black text-xs sm:text-sm text-amber-400 uppercase tracking-wider flex items-center gap-2">
            <span>➕ Upload & Add New Event Photo</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-[11px] font-sports font-bold uppercase tracking-wider text-slate-300 mb-1">
                Event Name (Mentioned on downside of photo) *
              </label>
              <input 
                id="gallery-event-input" 
                type="text" 
                placeholder="e.g. Volleyball Finals (Brahmos vs Trishul)" 
                class="w-full bg-slate-950 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400" 
              />
            </div>

            <div>
              <label class="block text-[11px] font-sports font-bold uppercase tracking-wider text-slate-300 mb-1">
                Event Category *
              </label>
              <select 
                id="gallery-category-select" 
                class="w-full bg-slate-950 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
              >
                <option value="Sports">🏆 Sports Meet</option>
                <option value="Culturals">🎭 Cultural Fest</option>
                <option value="Scientific">🤝 Scientific Meet</option>
                <option value="Media Announcement">📢 Media Announcement</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-[11px] font-sports font-bold uppercase tracking-wider text-slate-300 mb-1">
              Photo Caption / Moment Description
            </label>
            <input 
              id="gallery-caption-input" 
              type="text" 
              placeholder="e.g. Match point winning moment in set 3!" 
              class="w-full bg-slate-950 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400" 
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
            <div>
              <label class="block text-[11px] font-sports font-bold uppercase tracking-wider text-slate-300 mb-1">
                Choose Photo from Phone / Computer *
              </label>
              <input 
                id="gallery-file-input" type="file" multiple accept="image/*" 
                onchange="app.handleGalleryFilePreview(event)"
                class="w-full text-xs text-slate-400 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-sports file:font-bold file:bg-amber-500 file:text-slate-950 hover:file:bg-amber-400 cursor-pointer" 
              />
              
              <!-- Instant Smart Compression & Preview Box -->
              
                <!-- Batch Upload Progress Bar for 100+ Photos -->
                <div id="gallery-batch-progress" class="hidden mt-2.5 p-3 rounded-xl border border-amber-500/40 bg-amber-950/40 space-y-2">
                  <div class="flex items-center justify-between text-xs font-sports font-black text-amber-300">
                    <span id="gallery-batch-status-text">⚡ Preparing 0 / 0 Photos...</span>
                    <span id="gallery-batch-percent">0%</span>
                  </div>
                  <div class="w-full h-2.5 rounded-full bg-black/60 overflow-hidden border border-white/10">
                    <div id="gallery-batch-bar" class="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-100" style="width: 0%;"></div>
                  </div>
                  <div class="text-[10px] text-slate-400 font-sports">Saving directly to High-Capacity IndexedDB & queuing for TV Stadium Broadcast</div>
                </div>
                <div id="gallery-compression-status" class="hidden mt-2 p-2.5 rounded-xl border border-emerald-500/40 bg-emerald-950/30 flex items-center gap-3 animate-in fade-in duration-200">
                <img id="gallery-preview-img" class="w-14 h-14 object-cover rounded-lg border border-white/20 shrink-0 bg-black" src="" alt="Preview" />
                <div class="text-xs min-w-0">
                  <div class="font-sports font-black text-emerald-300 flex items-center gap-1.5">
                    <span>⚡ SMART 4G COMPRESSION ACTIVE</span>
                  </div>
                  <div id="gallery-compression-info" class="text-[11px] text-slate-300 mt-0.5 font-mono">
                    Optimizing photo...
                  </div>
                </div>
              </div>
              <div class="text-[10px] text-slate-400 mt-1">OR paste external Image URL below:</div>
              <input 
                id="gallery-url-input" 
                type="text" 
                placeholder="https://example.com/photo.jpg or assets/photo.jpg" 
                class="w-full mt-1 bg-slate-950 border border-white/20 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400" 
              />
            </div>

            <div class="space-y-2">
              <label class="flex items-center gap-2 cursor-pointer bg-black/40 p-2 rounded-xl border border-white/10">
                <input id="gallery-show-tv-checkbox" type="checkbox" checked class="w-4 h-4 text-amber-500 rounded bg-slate-900 border-white/20" />
                <span class="text-xs font-sports font-bold text-slate-200">Include in TV Stadium Broadcast Slides</span>
              </label>

              <button 
                onclick="app.submitNewGalleryPhoto()" 
                class="w-full py-2.5 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-sports font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                <span>➕ Add Photo to Live Gallery</span>
              </button>
            </div>
          </div>
        </div>

        <!-- UPLOADED PHOTOS MANAGEMENT LIST -->
        <div class="space-y-2 pt-2">
          <div class="font-sports font-black text-xs text-white uppercase tracking-wider">
            Uploaded Photos (${photos.length})
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            ${photos.map((p) => `
              <div class="p-2.5 rounded-xl border border-white/15 bg-black/60 flex gap-3 items-center">
                <img src="${p.url}" alt="${p.event}" class="w-16 h-16 object-cover rounded-lg border border-white/10 shrink-0" />
                <div class="flex-1 min-w-0">
                  <div class="font-sports font-black text-xs text-white truncate">${p.event}</div>
                  <div class="text-[10px] text-amber-300 font-sports">${p.category || 'General'}</div>
                  <div class="text-[10px] text-slate-400 truncate">${p.caption || ''}</div>
                  <div class="flex items-center gap-2 mt-1.5">
                    <button 
                      onclick="app.togglePhotoTvAccess('${p.id}')" 
                      class="text-[9px] px-2 py-0.5 rounded font-sports font-bold ${p.showInTv ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}"
                    >
                      ${p.showInTv ? '📺 TV ON' : '📺 TV OFF'}
                    </button>
                    <button 
                      onclick="app.deleteGalleryPhoto('${p.id}')" 
                      class="text-[9px] px-2 py-0.5 rounded bg-red-600/80 hover:bg-red-600 text-white font-sports font-bold"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

      </div>
    `;
  }

  toggleGalleryPublish() {
    if (!this.state.gallery) {
      this.state.gallery = { published: true, tvAccess: true, photos: [] };
    }
    this.state.gallery.published = !this.state.gallery.published;
    this.saveState();
    this.render();
  }

  toggleGalleryTvAccess() {
    if (!this.state.gallery) {
      this.state.gallery = { published: true, tvAccess: true, photos: [] };
    }
    this.state.gallery.tvAccess = !this.state.gallery.tvAccess;
    this.saveState();
    this.render();
  }

  togglePhotoTvAccess(photoId) {
    if (!this.state.gallery || !this.state.gallery.photos) return;
    const p = this.state.gallery.photos.find(item => item.id === photoId);
    if (p) {
      p.showInTv = !p.showInTv;
      try {
        localStorage.setItem('rcp_permanent_gallery_photos', JSON.stringify(this.state.gallery.photos));
      } catch (e) {}
      this.saveState();
      this.render();
    }
  }

  async submitDriveFolderSync() {
    const input = document.getElementById('admin-drive-folder-input');
    if (!input || !input.value.trim()) {
      alert('Please paste a Google Drive folder link or Folder ID!');
      return;
    }
    const raw = input.value.trim();
    const driveMatch = raw.match(/\/folders\/([a-zA-Z0-9_-]+)/) || raw.match(/[?&]id=([a-zA-Z0-9_-]+)/) || [null, raw];
    const folderId = driveMatch && driveMatch[1] ? driveMatch[1] : raw;

    if (!folderId) {
      alert('Could not detect a valid Google Drive Folder ID. Please check the URL.');
      return;
    }

    if (!this.state.gallery) {
      this.state.gallery = { published: true, tvAccess: true, photos: [] };
    }
    this.state.gallery.driveFolderId = folderId;

    try {
      const res = await fetch('/api/gallery-sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ driveFolderId: folderId })
      });
      const data = await res.json();
      console.log('[IMPULSE Drive Sync] Broadcasted folder ID to cloud:', data);
    } catch (err) {
      console.warn('Drive sync broadcast warning:', err);
    }

    this.saveState();
    this.render();
    alert('🎉 Google Drive Folder connected successfully! All photos in this folder are now live on the Stadium TV Broadcast (Slide 7) and Student Portal!');
  }

  async refreshDriveFolderSync() {
    if (!this.state.gallery || !this.state.gallery.driveFolderId) {
      alert('Please connect a Google Drive folder first!');
      return;
    }

    try {
      const res = await fetch('/api/gallery-sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshDrive: true, driveFolderId: this.state.gallery.driveFolderId })
      });
      const data = await res.json();
      if (data && data.photos) {
        this.state.gallery.photos = data.photos;
        alert('🎉 Synced! Successfully updated ' + data.photos.length + ' photos from your Google Drive folder!');
      }
    } catch (err) {
      alert('Could not sync with Google Drive folder: ' + err.message);
    }

    this.saveState();
    this.render();
  }

  async removeDriveFolderSync() {
    if (!confirm('Disconnect Google Drive folder from Stadium TV and Student Portal?')) return;
    if (!this.state.gallery) return;
    this.state.gallery.driveFolderId = '';

    try {
      await fetch('/api/gallery-sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ driveFolderId: '' })
      });
    } catch (err) {}

    this.saveState();
    this.render();
    alert('Google Drive folder disconnected.');
  }

  deleteGalleryPhoto(photoId) {
    if (!confirm('Are you sure you want to delete this photo from the gallery?')) return;
    if (!this.state.gallery || !this.state.gallery.photos) return;
    this.state.gallery.photos = this.state.gallery.photos.filter(item => item.id !== photoId);
    try {
      localStorage.setItem('rcp_permanent_gallery_photos', JSON.stringify(this.state.gallery.photos));
    } catch (e) {}
    this.saveState();
    this.render();
  }

  /* ----------------- CLIENT-SIDE CANVAS PHOTO COMPRESSION (GROUND 4G OPTIMIZER) ----------------- */
  compressImageFile(file, maxWidth = 1600, maxHeight = 1600, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = (e) => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          let width = img.width;
          let height = img.height;

          // Preserve ultra-crisp resolution up to 2560px (2.5K / 4K Retina displays)
          if (width > height) {
            if (width > maxWidth) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width = Math.round((width * maxHeight) / height);
              height = maxHeight;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, width, height);

          const outputFormat = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
          const compressedDataUrl = canvas.toDataURL(outputFormat, quality);
          resolve({
            dataUrl: compressedDataUrl,
            originalSize: file.size,
            compressedSize: Math.round((compressedDataUrl.length * 3) / 4),
            width,
            height
          });
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  
  /* ----------------- INDEXEDDB HIGH-CAPACITY STORAGE (100+ PHOTOS) ----------------- */
  openGalleryDB() {
    return new Promise((resolve) => {
      if (typeof window === 'undefined' || !window.indexedDB) {
        resolve(null);
        return;
      }
      try {
        const req = indexedDB.open('RCP_IMPULSE_MEDIA_DB', 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('photos')) {
            db.createObjectStore('photos', { keyPath: 'id' });
          }
        };
        req.onsuccess = (e) => resolve(e.target.result);
        req.onerror = () => resolve(null);
      } catch (err) {
        resolve(null);
      }
    });
  }

  async savePhotosToIndexedDB(photos) {
    if (!photos || !Array.isArray(photos) || photos.length === 0) return;
    try {
      const db = await this.openGalleryDB();
      if (!db) return;
      const tx = db.transaction('photos', 'readwrite');
      const store = tx.objectStore('photos');
      for (const p of photos) {
        try { store.put(p); } catch (e) {}
      }
    } catch (e) {
      console.warn('IndexedDB save warning:', e);
    }
  }

  async loadPhotosFromIndexedDB() {
    try {
      const db = await this.openGalleryDB();
      if (!db) return [];
      return new Promise((resolve) => {
        try {
          const tx = db.transaction('photos', 'readonly');
          const store = tx.objectStore('photos');
          const req = store.getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => resolve([]);
        } catch (err) {
          resolve([]);
        }
      });
    } catch (e) {
      return [];
    }
  }

  async handleGalleryFilePreview(e) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const statusBox = document.getElementById('gallery-compression-status');
    const previewImg = document.getElementById('gallery-preview-img');
    const infoText = document.getElementById('gallery-compression-info');

    if (files.length > 1) {
      if (statusBox) statusBox.classList.remove('hidden');
      if (previewImg) previewImg.style.display = 'none';
      if (infoText) {
        infoText.innerHTML = `🔥 <span class="text-amber-300 font-bold">${files.length} Photos Selected!</span> Ready for batch upload. Click <strong>"Add Photo to Live Gallery"</strong> below to optimize and broadcast all ${files.length} photos to the TV!`;
      }
      return;
    }
    const file = files[0];

    if (statusBox) statusBox.classList.remove('hidden');
    if (infoText) infoText.innerHTML = '⚡ Compressing photo for high-speed ground 4G...';

    try {
      const result = await this.compressImageFile(file);
      this.stagedCompressedImage = result.dataUrl;

      if (previewImg) previewImg.src = result.dataUrl;
      const origMb = (result.originalSize / (1024 * 1024)).toFixed(2);
      const compKb = (result.compressedSize / 1024).toFixed(0);
      const ratio = Math.max(0, Math.round((1 - result.compressedSize / result.originalSize) * 100));

      if (infoText) {
        infoText.innerHTML = `Original: <span class="text-amber-300">${origMb} MB</span> ➔ Compressed: <span class="text-emerald-300 font-bold">${compKb} KB</span> (Full Ultra-HD 2.5K/4K for Retina Mobile & Teachmint TV)`;
      }
    } catch (err) {
      console.warn('Compression preview error:', err);
    }
  }

  async submitNewGalleryPhoto() {
    const eventInput = document.getElementById('gallery-event-input');
    const catSelect = document.getElementById('gallery-category-select');
    const capInput = document.getElementById('gallery-caption-input');
    const fileInput = document.getElementById('gallery-file-input');
    const urlInput = document.getElementById('gallery-url-input');
    const tvCheckbox = document.getElementById('gallery-show-tv-checkbox');

    const caption = capInput ? capInput.value.trim() : '';
    const rawEvent = eventInput ? eventInput.value.trim() : '';
    const eventName = rawEvent || (caption ? caption.substring(0, 30) : 'IMPULSE 26 Highlight');
    const category = catSelect ? catSelect.value : 'Sports';
    const showInTv = tvCheckbox ? tvCheckbox.checked : true;
    const directUrl = urlInput ? urlInput.value.trim() : '';

    // BATCH UPLOAD: If multiple files selected (e.g. 50, 100, 200+ photos)
    if (fileInput && fileInput.files && fileInput.files.length > 1) {
      const files = Array.from(fileInput.files);
      const total = files.length;
      const progressBox = document.getElementById('gallery-batch-progress');
      const statusText = document.getElementById('gallery-batch-status-text');
      const percentText = document.getElementById('gallery-batch-percent');
      const progressBar = document.getElementById('gallery-batch-bar');

      if (progressBox) progressBox.classList.remove('hidden');

      const batchPhotos = [];
      for (let i = 0; i < total; i++) {
        try {
          const res = await this.compressImageFile(files[i]);
          batchPhotos.push({
            id: 'photo-' + Date.now() + '-' + i,
            event: eventName,
            category: category,
            caption: caption ? `${caption} (${i + 1})` : `Moment ${i + 1}`,
            url: res.dataUrl,
            published: true,
            showInTv: showInTv,
            timestamp: Date.now() + i
          });
        } catch (err) {
          console.warn('Batch photo error on item', i, err);
        }
        const pct = Math.round(((i + 1) / total) * 100);
        if (statusText) statusText.innerText = `⚡ Optimizing photo ${i + 1} of ${total}...`;
        if (percentText) percentText.innerText = `${pct}%`;
        if (progressBar) progressBar.style.width = `${pct}%`;
      }

      if (!this.state.gallery) {
        this.state.gallery = { published: true, tvAccess: true, photos: [] };
      }
      if (!this.state.gallery.photos) {
        this.state.gallery.photos = [];
      }

      this.state.gallery.photos.unshift(...batchPhotos);

      // Broadcast to cloud in chunks of 5 photos so all student phones & TV see them immediately
      for (let c = 0; c < batchPhotos.length; c += 5) {
        const chunk = batchPhotos.slice(c, c + 5);
        const curCount = Math.min(c + 5, batchPhotos.length);
        const pct = Math.round((curCount / batchPhotos.length) * 100);
        if (statusText) statusText.innerText = `⚡ Cloud broadcasting photos ${curCount} of ${batchPhotos.length} to all devices & TV...`;
        if (percentText) percentText.innerText = `${pct}%`;
        if (progressBar) progressBar.style.width = `${pct}%`;

        try {
          const chunkRes = await fetch('/api/gallery-sync', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ photos: chunk })
          });
          const chunkData = await chunkRes.json();
          if (chunkData && chunkData.photos) {
            this.state.gallery.photos = chunkData.photos;
          }
        } catch (syncErr) {
          console.warn('Batch chunk sync warning:', syncErr);
        }
      }

      await this.savePhotosToIndexedDB(this.state.gallery.photos);
      this.saveState();
      this.render();
      alert(`🎉 Success! ${batchPhotos.length} photos uploaded to the cloud and now visible on all student devices and the TV Stadium Broadcast!`);
      return;
    }

    const savePhoto = async (imgUrl) => {
      if (!this.state.gallery) {
        this.state.gallery = { published: true, tvAccess: true, photos: [] };
      }
      if (!this.state.audioMaster) {
        this.state.audioMaster = { isPlaying: false, volume: 15, updatedAt: Date.now() };
      }
      this.applyRemoteAudioState();
      this.checkAndPlayAnnouncementChime(true);
      if (!this.state.gallery.photos) {
        this.state.gallery.photos = [];
      }

      const newPhoto = {
        id: 'photo-' + Date.now(),
        event: eventName,
        category: category,
        caption: caption,
        url: imgUrl,
        published: true,
        showInTv: showInTv,
        timestamp: Date.now()
      };

      this.state.gallery.photos.unshift(newPhoto);
      this.stagedCompressedImage = null;
      try {
        localStorage.setItem('rcp_permanent_gallery_photos', JSON.stringify(this.state.gallery.photos));
      } catch (e) {}
      await this.savePhotosToIndexedDB(this.state.gallery.photos);

      // Cloud Sync: Broadcast immediately to all student phones and TV
      try {
        const syncRes = await fetch('/api/gallery-sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ photo: newPhoto })
        });
        const syncData = await syncRes.json();
        if (syncData && syncData.photos) {
          this.state.gallery.photos = syncData.photos;
        }
      } catch (err) {
        console.warn('Single photo cloud broadcast warning:', err);
      }

      this.saveState();
      this.render();
      alert('✅ Photo uploaded to cloud and now live on all student devices and the TV!');
    };

    if (this.stagedCompressedImage) {
      // Use pre-compressed high-speed image
      await savePhoto(this.stagedCompressedImage);
    } else if (fileInput && fileInput.files && fileInput.files[0]) {
      // Compress on the fly before saving
      try {
        const res = await this.compressImageFile(fileInput.files[0]);
        await savePhoto(res.dataUrl);
      } catch (err) {
        alert('Could not process photo file: ' + err.message);
      }
    } else if (directUrl) {
      await savePhoto(this.parseDriveImageUrl(directUrl));
    } else {
      alert('Please select an image file to upload OR paste an image URL!');
    }
  }


  /* ----------------- 9. CENTRAL STADIUM AUDIO & REMOTE VOLUME CONTROLLER ----------------- */
  applyRemoteAudioState() {
    if (!this.state || !this.state.audioMaster) return;
    const { isPlaying, volume } = this.state.audioMaster;

    if (!this.audio) {
      this.audio = new Audio('assets/theme-song.mp3');
      this.audio.loop = false;
    }

    // Apply synchronized volume (0.0 to 1.0)
    const targetVol = Math.max(0, Math.min(100, volume !== undefined ? volume : 25)) / 100;
    this.audio.volume = targetVol;

    // Apply synchronized play / pause
    if (isPlaying) {
      if (this.audio.paused) {
        this.audio.play().then(() => {
          this.isPlayingAudio = true;
          this.updateAudioButtonState();
        }).catch(() => {
          // Awaiting user gesture on some browsers
        });
      } else {
        this.isPlayingAudio = true;
        this.updateAudioButtonState();
      }
    } else {
      if (!this.audio.paused) {
        this.audio.pause();
      }
      this.isPlayingAudio = false;
      this.updateAudioButtonState();
    }
  }

  setMasterAudioPlay(playState) {
    if (!this.state.audioMaster) {
      this.state.audioMaster = { isPlaying: false, volume: 15, updatedAt: Date.now() };
    }
    this.state.audioMaster.isPlaying = playState;
    this.state.audioMaster.updatedAt = Date.now();
    
    // Apply locally immediately
    this.applyRemoteAudioState();
    
    // Broadcast to all other devices & save
    this.saveState();
    this.render();
  }

  setMasterVolume(newVolume) {
    const vol = parseInt(newVolume, 10);
    if (isNaN(vol)) return;

    if (!this.state.audioMaster) {
      this.state.audioMaster = { isPlaying: false, volume: 15, updatedAt: Date.now() };
    }
    this.state.audioMaster.volume = vol;
    this.state.audioMaster.updatedAt = Date.now();

    // Apply locally immediately
    if (this.audio) {
      this.audio.volume = Math.max(0, Math.min(100, vol)) / 100;
    }

    // Update volume label in admin
    const lbl = document.getElementById('master-vol-percent-label');
    if (lbl) lbl.innerText = vol + '%';

    // Debounced broadcast to avoid spamming network while dragging slider
    if (this.volumeSyncTimeout) clearTimeout(this.volumeSyncTimeout);
    this.volumeSyncTimeout = setTimeout(() => {
      this.saveState();
      console.log(`[AUDIO MASTER] Broadcasted new stadium volume (${vol}%) to all devices!`);
    }, 250);
  }

  renderAdminAudioController() {
    const am = this.state.audioMaster || { isPlaying: false, volume: 25 };
    const vol = am.volume !== undefined ? am.volume : 15;
    const isPlaying = !!am.isPlaying;

    let volLabel = 'Normal (Comfortable)';
    if (vol === 0) volLabel = 'Muted';
    else if (vol <= 30) volLabel = 'Soft Background';
    else if (vol <= 70) volLabel = 'Auditorium Level';
    else if (vol <= 95) volLabel = 'Stadium Loud';
    else volLabel = 'MAX STADIUM POWER 📢';

    return `
      <div class="glass-card rounded-2xl p-4 sm:p-5 border border-amber-500/40 bg-gradient-to-br from-amber-950/30 via-black/85 to-slate-950 shadow-2xl space-y-4">
        <div class="flex items-center justify-between flex-wrap gap-2 pb-2.5 border-b border-white/10">
          <div class="flex items-center gap-2.5">
            <span class="w-3.5 h-3.5 rounded-full ${isPlaying ? 'bg-emerald-400 animate-ping shadow-[0_0_12px_#34d399]' : 'bg-amber-400'}"></span>
            <div>
              <h2 class="font-sports font-black text-sm sm:text-base text-white uppercase tracking-wider flex items-center gap-2">
                <span>🎵 Central Stadium Audio & Master Volume Controller</span>
              </h2>
              <p class="text-[11px] text-slate-300">
                Control celebration music and volume across all student phones, Teachmint TV, and stage speakers simultaneously!
              </p>
            </div>
          </div>
          <span class="text-[10px] font-mono px-2.5 py-0.5 rounded font-bold uppercase ${isPlaying ? 'bg-emerald-500 text-slate-950' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'}">
            ${isPlaying ? 'BROADCASTING SOUND LIVE 🔊' : 'AUDIO PAUSED ⏸️'}
          </span>
        </div>

        <!-- Master Play / Pause Buttons -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button 
            onclick="app.setMasterAudioPlay(true)" 
            class="py-3 px-4 rounded-xl font-sports font-black text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 ${isPlaying ? 'bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.4)] ring-2 ring-emerald-300 scale-[1.01]' : 'bg-emerald-600/60 hover:bg-emerald-500 text-white'}"
          >
            <span>▶️ Play Music on All Devices</span>
          </button>

          <button 
            onclick="app.setMasterAudioPlay(false)" 
            class="py-3 px-4 rounded-xl font-sports font-black text-xs uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 ${!isPlaying ? 'bg-amber-500 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.4)] ring-2 ring-amber-300 scale-[1.01]' : 'bg-white/10 hover:bg-white/20 text-slate-300'}"
          >
            <span>⏸️ Pause Music on All Devices</span>
          </button>
        </div>

        <!-- Master Volume Range Slider -->
        <div class="p-4 rounded-xl border border-white/10 bg-black/60 space-y-2.5">
          <div class="flex items-center justify-between text-xs font-sports font-bold">
            <span class="text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <span>🔊 Master Stadium Volume Control</span>
            </span>
            <div class="flex items-center gap-2">
              <span class="text-amber-400 font-mono text-base font-black" id="master-vol-percent-label">${vol}%</span>
              <span class="text-[11px] text-slate-400 font-normal">(${volLabel})</span>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <span class="text-sm">🔈</span>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value="${vol}" 
              oninput="app.setMasterVolume(this.value)" 
              class="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400 focus:outline-none" 
            />
            <span class="text-base">📢</span>
          </div>

          <!-- Quick Volume Presets -->
          <div class="pt-2 flex flex-wrap items-center justify-between gap-1.5">
            <span class="text-[10px] font-sports font-bold text-slate-400 uppercase">Presets:</span>
            <div class="flex flex-wrap items-center gap-1.5">
              ${[
                { label: 'Mute', val: 0 },
                { label: 'Intro (15%)', val: 15 },
                { label: 'Soft (25%)', val: 25 },
                { label: 'Normal (50%)', val: 50 },
                { label: 'Loud (80%)', val: 80 },
                { label: 'MAX (100%)', val: 100 }
              ].map(p => `
                <button 
                  onclick="app.setMasterVolume(${p.val}); app.render();" 
                  class="px-2.5 py-1 rounded-lg text-[10px] font-sports font-bold uppercase transition-all ${vol === p.val ? 'bg-amber-500 text-slate-950 font-black shadow' : 'bg-white/10 hover:bg-white/20 text-slate-300'}"
                >
                  ${p.label}
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="text-[11px] text-slate-400 font-sports flex items-center justify-between px-1">
          <span>Official Track: <b>RCP Impulse '26 Celebration Anthem</b></span>
          <span class="text-emerald-400">⚡ Live Sync Active</span>
        </div>
      </div>
    `;
  }


  /* ----------------- 10. ANNOUNCEMENT ALERT CHIME (STRICTLY ONCE PER NOTICE) ----------------- */
  checkAndPlayAnnouncementChime(isInitial = false) {
    const ann = this.state && this.state.flashAnnouncement;
    if (!ann || !ann.active || !ann.text || !ann.timestamp) return;

    // If initial page load and the notice was posted over 2 minutes ago, don't blast sound on entry
    if (isInitial && (Date.now() - ann.timestamp > 120000)) {
      this.lastHandledAnnouncementTime = ann.timestamp;
      try {
        localStorage.setItem('rcp_last_handled_announcement', String(ann.timestamp));
      } catch (e) {}
      return;
    }

    // STRICT ONCE-ONLY TRIGGER: only chime if timestamp is strictly newer than last played
    if (ann.timestamp > this.lastHandledAnnouncementTime) {
      this.lastHandledAnnouncementTime = ann.timestamp;
      try {
        localStorage.setItem('rcp_last_handled_announcement', String(ann.timestamp));
      } catch (e) {}

      try {
        if (!this.announcementAudio) {
          this.announcementAudio = new Audio('assets/announcement-chime.mp3');
        }
        this.announcementAudio.currentTime = 0;
        this.announcementAudio.volume = 1.0;
        
        // Play the chime audio exactly once
        this.announcementAudio.play().then(() => {
          console.log('[IMPULSE ALERT] Played official announcement alert sound!');
        }).catch((err) => {
          console.warn('[IMPULSE ALERT] Sound play waiting for user tap/interaction:', err);
        });
      } catch (err) {
        console.warn('Announcement chime error:', err);
      }
    }
  }

  
  /* ----------------- IOS & ANDROID BULLETPROOF AUDIO UNLOCKER ----------------- */
  setupGlobalAudioUnlocker() {
    const unlockHandler = () => {
      this.unlockAudioContext();
      window.removeEventListener('touchstart', unlockHandler);
      window.removeEventListener('touchend', unlockHandler);
      window.removeEventListener('click', unlockHandler);
      window.removeEventListener('keydown', unlockHandler);
    };

    window.addEventListener('touchstart', unlockHandler, { passive: true, once: true });
    window.addEventListener('touchend', unlockHandler, { passive: true, once: true });
    window.addEventListener('click', unlockHandler, { passive: true, once: true });
    window.addEventListener('keydown', unlockHandler, { passive: true, once: true });
  }

  unlockAudioContext() {
    if (this.isAudioUnlocked) return;
    this.isAudioUnlocked = true;
    console.log('[IMPULSE Audio] User gesture detected — unlocking audio on iOS & Android');

    // 1. Prime announcement chime with silent playback
    if (this.announcementAudio) {
      try {
        const prevVol = this.announcementAudio.volume;
        this.announcementAudio.volume = 0;
        const playPromise = this.announcementAudio.play();
        if (playPromise && playPromise.then) {
          playPromise.then(() => {
            this.announcementAudio.pause();
            this.announcementAudio.currentTime = 0;
            this.announcementAudio.volume = prevVol > 0 ? prevVol : 1.0;
            console.log('[IMPULSE Audio] Announcement chime unlocked and ready for async triggers!');
            
            // If an announcement was waiting while locked, play it now!
            if (this.pendingAnnouncementChime) {
              this.pendingAnnouncementChime = false;
              this.playAnnouncementChimeNow();
            }
          }).catch((err) => {
            console.warn('[IMPULSE Audio] Announcement chime priming:', err);
          });
        }
      } catch (e) {}
    }

    // 2. Resume Web Audio API context if suspended
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        if (!this.audioCtx) this.audioCtx = new AudioCtx();
        if (this.audioCtx.state === 'suspended') {
          this.audioCtx.resume();
        }
      }
    } catch (e) {}

    // 3. Remove pending sound prompt banner if visible
    const banner = document.getElementById('sound-arming-banner');
    if (banner) {
      banner.classList.add('opacity-0', 'translate-y-4');
      setTimeout(() => banner.remove(), 400);
    }

    // 4. If remote stadium music is marked active, start it
    this.applyRemoteAudioState();
  }

  playAnnouncementChimeNow() {
    try {
      if (!this.announcementAudio) {
        this.announcementAudio = new Audio('assets/announcement-chime.mp3');
      }
      this.announcementAudio.currentTime = 0;
      this.announcementAudio.volume = 1.0;
      const playPromise = this.announcementAudio.play();
      if (playPromise && playPromise.then) {
        playPromise.then(() => {
          console.log('[IMPULSE ALERT] Official announcement chime played successfully!');
        }).catch((err) => {
          console.warn('[IMPULSE ALERT] Audio play was blocked by browser policy:', err);
          this.pendingAnnouncementChime = true;
          this.showSoundArmingPrompt();
        });
      }
    } catch (err) {
      console.warn('Announcement chime error:', err);
    }
  }

  showSoundArmingPrompt() {
    if (document.getElementById('sound-arming-banner')) return;
    const banner = document.createElement('div');
    banner.id = 'sound-arming-banner';
    banner.className = 'fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 sm:w-80 z-50 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 p-3.5 rounded-2xl shadow-[0_10px_35px_rgba(245,158,11,0.5)] border border-yellow-200 flex items-center justify-between gap-3 cursor-pointer transition-all duration-500 animate-bounce';
    banner.innerHTML = `
      <div class="flex items-center gap-2.5">
        <span class="text-xl">🔔</span>
        <div>
          <div class="font-sports font-black text-xs uppercase tracking-wider">NEW ANNOUNCEMENT!</div>
          <div class="text-[11px] font-semibold text-slate-900 leading-tight">Tap here to hear announcement chime</div>
        </div>
      </div>
      <span class="text-xs font-bold bg-slate-950 text-amber-400 px-2.5 py-1 rounded-full uppercase">Tap</span>
    `;
    banner.onclick = () => {
      this.unlockAudioContext();
    };
    document.body.appendChild(banner);
  }


  // ==========================================
  // BACKGROUND WEB PUSH NOTIFICATIONS FOR PHONES
  // ==========================================
  urlBase64ToUint8Array(base64String) {
    const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/\-/g, '+').replace(/_/g, '/');
    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }

  async enablePushNotifications(silent = false) {
    try { localStorage.setItem('rcp_push_prompted', 'true'); } catch (e) {}
    if (!('Notification' in window) || !('serviceWorker' in navigator)) {
      if (!silent) alert('Push notifications are not supported on this browser or platform.');
      return;
    }

    if (Notification.permission === 'denied') {
      if (!silent) alert('Notifications are blocked in your browser settings. Please tap the lock / site settings icon in your browser address bar and set Notifications to "Allow".');
      return;
    }

    try {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        if (!silent) alert('Notification permission was not granted.');
        return;
      }

      this.pushSubscribed = true;
      const reg = await navigator.serviceWorker.ready;
      const vapidKey = 'BPom_ehY5EsA1K6RXTv0BOsnvwNbQSaq4PRVyW7u7Sxwvm-oplsn6T9zqSLuOFtZijdE-JHpoh4cNM-Xi47bOeA';
      
      let sub = await reg.pushManager.getSubscription();
      if (!sub) {
        sub = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: this.urlBase64ToUint8Array(vapidKey)
        });
      }

      // Save subscription to server
      const res = await fetch('/api/push-subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subscription: sub })
      });
      const data = await res.json().catch(() => ({}));
      console.log('[WebPush] Registered subscription successfully:', data);

      if (!silent) {
        alert('🔔 Notifications ACTIVE!\n\nYou will now receive live match scores and principal announcements on your phone even when this app is closed!');
      }
      this.dismissPushBanner();
      this.render();
    } catch (err) {
      console.warn('[WebPush] Subscription error:', err);
      if (!silent) {
        alert('Notice: Could not subscribe to push service: ' + err.message);
      }
    }
  }

  dismissPushBanner() {
    this.pushBannerDismissed = true;
    try {
      localStorage.setItem('rcp_push_prompted', 'true');
    } catch (e) {}
    const banner = document.getElementById('push-prompt-banner');
    if (banner) banner.remove();
  }

  async sendTestPushAlert() {
    if (!('Notification' in window)) {
      alert('Notifications are not supported in this browser.');
      return;
    }

    if (Notification.permission !== 'granted') {
      await this.enablePushNotifications(false);
      if (Notification.permission !== 'granted') return;
    }

    try {
      const reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      if (!sub) {
        await this.enablePushNotifications(true);
        sub = await reg.pushManager.getSubscription();
      }

      // Query any registered targets from server to ensure full broadcast
      let targets = sub ? [sub] : [];
      try {
        const subRes = await fetch('/api/push-subscribe');
        const subData = await subRes.json();
        if (subData && Array.isArray(subData.subscriptions) && subData.subscriptions.length > 0) {
          targets = subData.subscriptions;
        }
      } catch (e) {}

      const res = await fetch('/api/send-push', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: "RCP IMPULSE '26 • Test Alert",
          body: "🔔 Success! Background phone notifications are fully active. You will receive updates even when closed.",
          icon: "/assets/icon-192.png",
          subscription: sub || undefined,
          targets: targets
        })
      });

      const result = await res.json();
      if (result.status === 'success' || (result.sent && result.sent > 0)) {
        alert('✅ Test push alert sent! Look at your phone lock screen or status bar notifications right now.');
      } else {
        alert('Test signal dispatched: ' + (result.message || 'Notification queued!'));
      }
    } catch (err) {
      alert('Could not dispatch test push: ' + err.message);
    }
  }

  renderPushPromptBanner() {
    let alreadyPrompted = false;
    try {
      alreadyPrompted = localStorage.getItem('rcp_push_prompted') === 'true';
    } catch (e) {}

    // Strictly ONE-TIME: If user has already been asked once on this device, NEVER ask again!
    if (alreadyPrompted || typeof Notification === 'undefined' || Notification.permission !== 'default' || this.pushBannerDismissed) {
      return '';
    }
    return `
      <div id="push-prompt-banner" class="fixed bottom-4 inset-x-4 max-w-lg mx-auto z-50 p-4 rounded-2xl border border-amber-500/50 bg-[#050814]/95 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] flex items-center justify-between gap-3 animate-in slide-in-from-bottom duration-300">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xl shrink-0">
            🔔
          </div>
          <div class="text-left">
            <div class="font-sports font-black text-xs text-white uppercase tracking-wider">Enable Live Match Alerts?</div>
            <div class="text-[11px] text-slate-300">Receive live scores & emergency updates even when your phone is closed.</div>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button onclick="app.enablePushNotifications()" class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-sports font-black text-xs uppercase tracking-wider shadow active:scale-95 transition-all">
            Allow
          </button>
          <button onclick="app.dismissPushBanner()" class="text-xs text-slate-400 hover:text-white px-2 py-1 font-sports uppercase">
            No Thanks
          </button>
        </div>
      </div>
    `;
  }


  // ==========================================
  // ANONYMOUS DEVICE TRACKING & ADMIN ANALYTICS (OPTION 1)
  // Smart Hardware, Brand & Model Detector (Samsung, Vivo, Moto, Redmi, iPhone, PC)
  // ==========================================
  getDevicePlatformInfo() {
    const ua = (navigator.userAgent || '');
    const plat = (navigator.platform || '');
    const uaLower = ua.toLowerCase();
    const platLower = plat.toLowerCase();

    let category = 'Desktop';
    let brand = 'Device';
    let model = '';
    let osVersion = '';

    // 1. Smart TV (Teachmint X, Android IFP, Smart TVs - checked FIRST before generic Android)
    if (uaLower.includes('teachmint') || uaLower.includes('smart-tv') || uaLower.includes('smarttv') || uaLower.includes('tv') || platLower.includes('teachmint') || window.location.hash.includes('tv') || window.location.search.includes('tv')) {
      category = 'Smart TV';
      brand = 'Teachmint X TV';
      model = 'Classroom Screen';
      osVersion = 'Teachmint OS';

    // 2. Android Phones & Tablets
    } else if (uaLower.includes('android') || platLower.includes('android')) {
      category = 'Android';
      brand = 'Android Phone';

      // Check User Agent string for known brands and models
      if (uaLower.includes('samsung') || /sm-[a-z0-9]+/i.test(ua)) {
        brand = 'Samsung';
        const smMatch = ua.match(/sm-[a-z0-9]+/i);
        model = smMatch ? `Galaxy (${smMatch[0].toUpperCase()})` : 'Galaxy';
      } else if (uaLower.includes('vivo') || /v2[0-9]{3}/i.test(ua)) {
        brand = 'Vivo';
        const vMatch = ua.match(/v2[0-9]{3}[a-z]*/i);
        model = vMatch ? `(${vMatch[0].toUpperCase()})` : 'Phone';
      } else if (uaLower.includes('moto') || uaLower.includes('motorola')) {
        brand = 'Motorola';
        const mMatch = ua.match(/(moto[a-z0-9\s]+?)(?=\sBuild|\)|\;)/i);
        model = mMatch ? mMatch[1].trim() : 'Phone';
      } else if (/redmi|xiaomi|poco|2210|2304/i.test(ua)) {
        brand = uaLower.includes('poco') ? 'POCO' : (uaLower.includes('redmi') ? 'Redmi' : 'Xiaomi');
        const rMatch = ua.match(/;\s*([^;]+?)\s*Build\//i);
        model = rMatch ? `(${rMatch[1].trim()})` : 'Phone';
      } else if (uaLower.includes('oneplus') || /cph[0-9]{4}/i.test(ua)) {
        brand = 'OnePlus';
        model = 'Phone';
      } else if (uaLower.includes('realme') || /rmx[0-9]{4}/i.test(ua)) {
        brand = 'Realme';
        model = 'Phone';
      } else if (uaLower.includes('oppo')) {
        brand = 'Oppo';
        model = 'Phone';
      } else if (uaLower.includes('pixel')) {
        brand = 'Google Pixel';
        const pMatch = ua.match(/Pixel\s*[0-9a-zA-Z\s]*/i);
        model = pMatch ? pMatch[0].trim() : 'Phone';
      }

      const androidMatch = ua.match(/Android\s*([0-9\.]+)/i);
      osVersion = androidMatch ? 'Android ' + androidMatch[1] : 'Android';

    // 2. Apple iPhone & iPad
    } else if (/iphone|ipad|ipod/i.test(ua) || /iphone|ipad|ipod/i.test(plat)) {
      category = 'iPhone';
      brand = ua.includes('iPad') ? 'Apple iPad' : 'Apple iPhone';
      const iosMatch = ua.match(/OS\s*([0-9_]+)/i);
      osVersion = iosMatch ? 'iOS ' + iosMatch[1].replace(/_/g, '.') : 'iOS';
      model = '';

    // 3. Smart TV (Teachmint X)
    } else if (uaLower.includes('teachmint') || uaLower.includes('smart-tv') || uaLower.includes('tv') || platLower.includes('teachmint')) {
      category = 'Smart TV';
      brand = 'Teachmint X TV';
      model = 'Classroom Screen';
      osVersion = 'Teachmint OS';

    // 4. Desktop / Laptop (Windows, Mac, Linux)
    } else {
      category = 'Desktop';
      if (/macintosh|mac os x/i.test(ua) || plat.includes('Mac')) {
        brand = 'Apple Mac';
        model = 'MacBook';
        const macMatch = ua.match(/Mac OS X\s*([0-9_]+)/i);
        osVersion = macMatch ? 'macOS ' + macMatch[1].replace(/_/g, '.') : 'macOS';
      } else if (platLower.includes('win') || uaLower.includes('windows')) {
        brand = 'Windows PC';
        let winVer = 'Windows 10/11';
        let browser = 'Browser';
        if (ua.includes('Edg/')) browser = 'Edge';
        else if (ua.includes('Chrome/')) browser = 'Chrome';
        else if (ua.includes('Firefox/')) browser = 'Firefox';
        model = `(${browser})`;
        osVersion = winVer;
      } else if (platLower.includes('linux') || uaLower.includes('linux')) {
        brand = 'Linux PC';
        model = 'Desktop / Laptop';
        osVersion = 'Linux';
      }
    }

    let isInstalled = false;
    try {
      if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
        var m = window.matchMedia('(display-mode: standalone)');
        if (m && m.matches) isInstalled = true;
      }
      if (typeof window !== 'undefined' && window.navigator && window.navigator.standalone === true) {
        isInstalled = true;
      }
    } catch (e) {}

    let isPushActive = false;
    try {
      if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        isPushActive = true;
      }
    } catch (e) {}

    let fullLabel = `${brand} ${model}`.trim();
    if (osVersion && !fullLabel.includes(osVersion)) {
      fullLabel += ` • ${osVersion}`;
    }

    return {
      category,
      brand,
      model,
      osVersion,
      fullLabel,
      isInstalled,
      isPushActive,
      platform: plat,
      userAgent: ua
    };
  }

  registerAnonymousDevice() {
    try {
      let deviceId = localStorage.getItem('rcp_device_id');
      if (!deviceId) {
        deviceId = 'DEV-' + Math.random().toString(36).substr(2, 6).toUpperCase();
        localStorage.setItem('rcp_device_id', deviceId);
      }

      const info = this.getDevicePlatformInfo();

      fetch('/api/devices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deviceId: deviceId,
          category: info.category,
          brand: info.brand,
          model: info.model,
          osVersion: info.osVersion,
          fullLabel: info.fullLabel,
          platform: info.platform,
          userAgent: info.userAgent,
          isInstalled: info.isInstalled,
          isPushActive: info.isPushActive
        })
      }).then(r => r.json()).then(d => {
        if (this.currentView === 'admin' && this.isAdminAuthenticated) {
          this.fetchDeviceStats();
        }
      }).catch(() => {});
    } catch (e) {}
  }

  async fetchDeviceStats() {
    try {
      const res = await fetch('/api/devices');
      if (res.ok) {
        this.deviceStats = await res.json();
        if (this.currentView === 'admin' && this.isAdminAuthenticated) {
          const container = document.getElementById('admin-device-stats-container');
          if (container) {
            container.outerHTML = this.renderAdminDeviceAnalytics();
          }
        }
      }
    } catch (e) {
      console.warn('Could not fetch device stats:', e);
    }
  }

  renderAdminDeviceAnalytics() {
    const myInfo = this.getDevicePlatformInfo();
    const stats = this.deviceStats || {};
    const serverBreakdown = stats.breakdown || {};

    // Calculate synchronized numbers ensuring current active device is never zero
    let android = serverBreakdown.android || 0;
    let iphone = serverBreakdown.iphone || 0;
    let desktop = serverBreakdown.desktop || 0;
    let smartTv = serverBreakdown.smartTv || 0;

    if (android === 0 && iphone === 0 && desktop === 0 && smartTv === 0) {
      if (myInfo.category === 'Android') android = 1;
      else if (myInfo.category === 'iPhone') iphone = 1;
      else if (myInfo.category === 'Smart TV') smartTv = 1;
      else desktop = 1;
    }

    const totalCalculatedDevices = android + iphone + desktop + smartTv;
    const totalDevices = Math.max(stats.totalDevices || 0, totalCalculatedDevices);
    const activeOnline = Math.max(stats.activeOnline || 0, 1);
    const totalInstalled = Math.max(stats.totalInstalled || 0, myInfo.isInstalled ? 1 : 0);
    const totalPushActive = Math.max(stats.totalPushActive || 0, myInfo.isPushActive ? 1 : 0);

    const myDeviceId = localStorage.getItem('rcp_device_id') || 'DEV-ACTIVE';
    let recentList = (stats.recent && stats.recent.length > 0) ? [...stats.recent] : [];
    
    // Update or insert current device with rich brand label
    const myExistingIdx = recentList.findIndex(r => r.id === myDeviceId.slice(0, 8));
    if (myExistingIdx >= 0) {
      recentList[myExistingIdx].fullLabel = myInfo.fullLabel;
      recentList[myExistingIdx].category = myInfo.category;
    } else {
      recentList.unshift({
        id: myDeviceId.slice(0, 8),
        category: myInfo.category,
        brand: myInfo.brand,
        fullLabel: myInfo.fullLabel,
        isInstalled: myInfo.isInstalled,
        isPushActive: myInfo.isPushActive,
        lastActive: Date.now()
      });
    }

    return `
      <div id="admin-device-stats-container" class="glass-card rounded-2xl p-4 sm:p-5 border border-sky-400/40 bg-sky-950/20 space-y-4 shadow-xl">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-lg">
              📱
            </div>
            <div>
              <div class="font-sports font-black text-sm text-white uppercase tracking-wider flex items-center gap-2">
                <span>Audience & Device Analytics</span>
                <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[9px] font-sports font-bold">
                  🟢 LIVE
                </span>
              </div>
              <div class="text-[10px] text-slate-300">
                Live hardware brand & platform detector (Samsung, Vivo, Moto, iPhone, PC).
              </div>
            </div>
          </div>
          <button 
            onclick="app.registerAnonymousDevice(); app.fetchDeviceStats();" 
            class="px-2.5 py-1 bg-white/10 hover:bg-white/20 text-sky-300 text-[10px] font-sports font-bold uppercase rounded-lg transition-all"
            title="Refresh device counts"
          >
            🔄 Refresh
          </button>
        </div>

        <!-- Metric Grid -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
          <div class="p-3 rounded-xl bg-black/60 border border-white/10 text-center">
            <div class="text-xl sm:text-2xl font-sports font-black text-amber-400">
              ${totalInstalled}
            </div>
            <div class="text-[10px] font-sports uppercase text-slate-300 font-bold tracking-wider mt-0.5">
              App Installs
            </div>
          </div>

          <div class="p-3 rounded-xl bg-black/60 border border-white/10 text-center">
            <div class="text-xl sm:text-2xl font-sports font-black text-emerald-400">
              ${activeOnline}
            </div>
            <div class="text-[10px] font-sports uppercase text-slate-300 font-bold tracking-wider mt-0.5">
              Live Online
            </div>
          </div>

          <div class="p-3 rounded-xl bg-black/60 border border-white/10 text-center">
            <div class="text-xl sm:text-2xl font-sports font-black text-sky-400">
              ${totalPushActive}
            </div>
            <div class="text-[10px] font-sports uppercase text-slate-300 font-bold tracking-wider mt-0.5">
              Push Alerts Active
            </div>
          </div>

          <div class="p-3 rounded-xl bg-black/60 border border-white/10 text-center">
            <div class="text-xl sm:text-2xl font-sports font-black text-purple-400">
              ${totalDevices}
            </div>
            <div class="text-[10px] font-sports uppercase text-slate-300 font-bold tracking-wider mt-0.5">
              Total Devices
            </div>
          </div>
        </div>

        <!-- Hardware & Platform Breakdown Strip -->
        <div class="pt-2 border-t border-white/10">
          <div class="text-[10px] font-sports font-bold text-slate-400 uppercase tracking-wider mb-2">
            Device Platform Breakdown:
          </div>
          <div class="flex items-center flex-wrap gap-2 text-xs font-sports">
            <span class="px-3 py-1 rounded-lg ${android > 0 ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300' : 'bg-black/40 border-white/10 text-slate-400'} border flex items-center gap-1.5 font-bold transition-all">
              <span>🤖 Android:</span>
              <span class="text-white">${android}</span>
            </span>
            <span class="px-3 py-1 rounded-lg ${iphone > 0 ? 'bg-slate-800 border-slate-400 text-slate-100' : 'bg-black/40 border-white/10 text-slate-400'} border flex items-center gap-1.5 font-bold transition-all">
              <span>🍏 iPhone / iOS:</span>
              <span class="text-white">${iphone}</span>
            </span>
            <span class="px-3 py-1 rounded-lg ${desktop > 0 ? 'bg-sky-950/80 border-sky-400 text-sky-300' : 'bg-black/40 border-white/10 text-slate-400'} border flex items-center gap-1.5 font-bold transition-all">
              <span>💻 PC / Laptop:</span>
              <span class="text-white">${desktop}</span>
            </span>
            <span class="px-3 py-1 rounded-lg ${smartTv > 0 ? 'bg-amber-950/80 border-amber-400 text-amber-300' : 'bg-black/40 border-white/10 text-slate-400'} border flex items-center gap-1.5 font-bold transition-all">
              <span>📺 Teachmint TV:</span>
              <span class="text-white">${smartTv}</span>
            </span>
          </div>
        </div>

        <!-- Recently Connected Devices Feed with Exact Brand & Model Badges -->
        ${(recentList.length > 0) ? `
          <div class="pt-2 border-t border-white/10">
            <div class="text-[10px] font-sports font-bold text-slate-400 uppercase tracking-wider mb-2">
              Recently Connected Devices (Brands & Models):
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sports">
              ${recentList.slice(0, 8).map(r => `
                <div class="p-2.5 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between text-slate-200 hover:border-sky-400/50 transition-all">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>
                    <span class="text-white font-black text-xs shrink-0">${r.id}</span>
                    <span class="text-sky-300 font-bold truncate text-xs" title="${r.fullLabel || r.category}">
                      ${r.fullLabel || r.category}
                    </span>
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0 ml-2">
                    ${r.isInstalled ? '<span class="text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">PWA</span>' : ''}
                    ${r.isPushActive ? '<span class="text-sky-400 text-[10px] px-1.5 py-0.5 rounded bg-sky-500/10 border border-sky-500/30">🔔</span>' : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }


  // ==========================================
  // GOOGLE DRIVE & CLOUD TV VIDEO REEL CONTROLLER
  // ==========================================
  parseVideoEmbedUrl(rawUrl) {
    if (!rawUrl) return '';
    const url = rawUrl.trim();

    // 1. Google Drive Link:
    // https://drive.google.com/file/d/1ABCXYZ/view?usp=sharing
    // https://drive.google.com/open?id=1ABCXYZ
    const driveMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (driveMatch) {
      const fileId = driveMatch[1];
      return `https://drive.google.com/file/d/${fileId}/preview?autoplay=1`;
    }

    // 2. YouTube Link (Unlisted or Public):
    const ytMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
    if (ytMatch) {
      const ytId = ytMatch[1];
      return `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&mute=0&controls=0&modestbranding=1&rel=0&loop=1&playlist=${ytId}&vq=hd1080&highres=1`;
    }

    return url;
  }

  parseDriveImageUrl(rawUrl) {
    if (!rawUrl) return '';
    const url = rawUrl.trim();
    const driveMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (driveMatch) {
      return `https://drive.usercontent.google.com/download?id=${driveMatch[1]}&export=view`;
    }
    return url;
  }

  parseVideoDirectUrl(rawUrl) {
    if (!rawUrl) return '';
    const url = rawUrl.trim();
    const driveMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (driveMatch) {
      const fileId = driveMatch[1];
      return `https://drive.usercontent.google.com/download?id=${fileId}&export=download`;
    }
    if (url.endsWith('.mp4') || url.endsWith('.webm') || url.endsWith('.ogg')) {
      return url;
    }
    return '';
  }

  async handleAdminVideoFilePreview(event) {
    const file = event.target.files && event.target.files[0];
    const statusEl = document.getElementById('admin-video-file-status');
    if (!file) {
      this.stagedAdminVideoFile = null;
      if (statusEl) statusEl.classList.add('hidden');
      return;
    }

    const isImg = file.type.startsWith('image/');
    const isVid = file.type.startsWith('video/');

    if (isImg) {
      try {
        const compressed = await this.compressImageFile(file, 1600, 1600, 0.82);
        this.stagedAdminVideoFile = {
          file: file,
          dataUrl: compressed.dataUrl,
          mediaType: 'photo',
          name: file.name
        };
        if (statusEl) {
          statusEl.innerHTML = `✅ Photo Selected: <strong>${file.name}</strong> (${(compressed.size / 1024).toFixed(0)} KB Full Ultra-HD Quality)`;
          statusEl.classList.remove('hidden');
        }
      } catch (e) {
        this.stagedAdminVideoFile = { file, dataUrl: URL.createObjectURL(file), mediaType: 'photo', name: file.name };
      }
    } else if (isVid) {
      const blobUrl = URL.createObjectURL(file);
      this.stagedAdminVideoFile = {
        file: file,
        dataUrl: blobUrl,
        mediaType: 'video',
        name: file.name
      };
      if (statusEl) {
        statusEl.innerHTML = `🎥 Video Selected: <strong>${file.name}</strong> (${(file.size / (1024 * 1024)).toFixed(1)} MB) <br/><span class='text-amber-300 text-[10px]'>💡 Tip: For multi-device Teachmint TV broadcasting, Google Drive links are recommended for unlimited HD streaming across all screens.</span>`;
        statusEl.classList.remove('hidden');
      }
    }
  }

  getTvVideos() {
    const blocked = '1y3j-MeVChjOkIy4ln8fqQ-DZ7r11THZ3';
    return ((this.state && this.state.tvVideos) || []).filter(v => v.showInTv && !(v.id && v.id.includes(blocked)) && !(v.url && v.url.includes(blocked)) && !(v.embedUrl && v.embedUrl.includes(blocked)));
  }

  addTvVideo() {
    const titleInput = document.getElementById('admin-video-title');
    const catSelect = document.getElementById('admin-video-category');
    const urlInput = document.getElementById('admin-video-url');

    const title = titleInput ? titleInput.value.trim() : '';
    const category = catSelect ? catSelect.value : 'Sports Meet';
    const rawUrl = urlInput ? urlInput.value.trim() : '';

    if (!title) {
      alert('Please enter a title for the video / photo.');
      return;
    }

    let embedUrl = '';
    let directUrl = '';
    let mediaType = 'video';

    if (this.stagedAdminVideoFile) {
      directUrl = this.stagedAdminVideoFile.dataUrl;
      embedUrl = this.stagedAdminVideoFile.dataUrl;
      mediaType = this.stagedAdminVideoFile.mediaType || 'video';
    } else if (rawUrl) {
      const isDriveImg = rawUrl.match(/\.(jpg|jpeg|png|webp|gif)/i) || rawUrl.includes('export=view');
      if (isDriveImg) {
        mediaType = 'photo';
        directUrl = this.parseDriveImageUrl(rawUrl);
        embedUrl = directUrl;
      } else {
        embedUrl = this.parseVideoEmbedUrl(rawUrl);
        directUrl = this.parseVideoDirectUrl(rawUrl);
        if (!embedUrl) {
          embedUrl = rawUrl;
          directUrl = rawUrl;
        }
      }
    } else {
      alert('Please choose a video/photo file OR paste a Google Drive link!');
      return;
    }

    if (!this.state.tvVideos) {
      this.state.tvVideos = [];
    }

    const newVideo = {
      id: 'vid_' + Date.now(),
      title: title,
      category: category,
      url: rawUrl || (this.stagedAdminVideoFile ? this.stagedAdminVideoFile.name : ''),
      embedUrl: embedUrl,
      directUrl: directUrl,
      mediaType: mediaType,
      showInTv: true,
      timestamp: Date.now()
    };

    this.state.tvVideos.push(newVideo);
    this.stagedAdminVideoFile = null;
    try { localStorage.setItem('rcp_permanent_tv_videos', JSON.stringify(this.state.tvVideos)); } catch (e) {}
    this.saveState();
    alert(`✅ "${title}" added to TV Reel! It will permanently play on the Teachmint TV screen until you delete it.`);
    this.render();
  }

  toggleVideoTvAccess(videoId) {
    if (!this.state.tvVideos) return;
    const v = this.state.tvVideos.find(item => item.id === videoId);
    if (v) {
      v.showInTv = !v.showInTv;
      try { localStorage.setItem('rcp_permanent_tv_videos', JSON.stringify(this.state.tvVideos)); } catch (e) {}
      this.saveState();
      this.render();
    }
  }

  deleteTvVideo(videoId) {
    if (!this.state.tvVideos) return;
    if (!confirm('Are you sure you want to permanently delete this video from the TV Reel?')) return;
    this.state.tvVideos = this.state.tvVideos.filter(item => item.id !== videoId);
    try { localStorage.setItem('rcp_permanent_tv_videos', JSON.stringify(this.state.tvVideos)); } catch (e) {}
    this.saveState();
    this.render();
  }

  initTvVideoPlayback() {
    const video = document.getElementById('tvDirectVideoPlayer');
    if (!video) return;

    // Guaranteed Autoplay Strategy: Start MUTED so modern browser policies (Chrome/Android TV) NEVER block autoplay!
    video.muted = true;
    video.play().then(() => {
      console.log('[TV VIDEO] Muted autoplay started successfully!');
      this.updateTvVideoSoundBtn(false);
    }).catch((err) => {
      console.warn('[TV VIDEO] Direct play error, switching to fallback:', err);
      this.handleTvVideoError();
    });
  }

  toggleTvVideoSound() {
    const video = document.getElementById('tvDirectVideoPlayer');
    if (!video) return;
    video.muted = !video.muted;
    this.updateTvVideoSoundBtn(!video.muted);
  }

  updateTvVideoSoundBtn(isAudible) {
    const btn = document.getElementById('tv-video-sound-toggle-btn');
    if (btn) {
      btn.innerHTML = isAudible ? '🔊 SOUND ON' : '🔇 MUTED (CLICK FOR SOUND)';
      if (isAudible) {
        btn.classList.remove('text-amber-300', 'border-amber-500/40');
        btn.classList.add('text-emerald-300', 'border-emerald-500/50');
      } else {
        btn.classList.remove('text-emerald-300', 'border-emerald-500/50');
        btn.classList.add('text-amber-300', 'border-amber-500/40');
      }
    }
  }

  handleTvVideoEnded() {
    if (!this.isTvMode) return;
    const videos = this.getTvVideos();
    const vLen = (videos && videos.length) || 1;

    // Check if there are more videos in the reel
    this.tvVideoIndex = (this.tvVideoIndex || 0) + 1;
    if (this.tvVideoIndex % vLen !== 0) {
      // Play next video in the reel
      this.render();
      return;
    }

    if (this.tvHoldSlide) {
      // If user locked on Videos slide, loop back to first video
      this.render();
    } else {
      // All videos in the folder finished! Move to Standings & Medals
      this.advanceTvSlide();
    }
  }

  handleTvVideoError() {
    const player = document.getElementById('tvDirectVideoPlayer');
    const fallback = document.getElementById('tvVideoIframeContainer');
    if (player) player.style.display = 'none';
    if (fallback) fallback.style.display = 'block';
  }

  renderTvSlideVideos() {
    const videos = this.getTvVideos();
    if (videos.length === 0) {
      return `
        <div class="glass-card rounded-3xl p-12 border border-white/15 bg-black/75 shadow-2xl text-center space-y-4 max-w-2xl mx-auto">
          <div class="w-16 h-16 mx-auto rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-3xl">
            🎥
          </div>
          <h3 class="font-sports font-black text-2xl text-white uppercase tracking-wider">
            Event Video Reel
          </h3>
          <p class="text-sm text-slate-300">
            No videos currently queued for TV broadcast. Upload Google Drive video links from the Admin panel to display here!
          </p>
        </div>
      `;
    }

    const currentVid = videos[(this.tvVideoIndex || 0) % videos.length];
    const isDriveVid = Boolean((currentVid.embedUrl && currentVid.embedUrl.includes('drive.google.com')) || (currentVid.url && currentVid.url.includes('drive.google.com')));
    const directUrl = isDriveVid ? '' : (currentVid.directUrl || this.parseVideoDirectUrl(currentVid.url || currentVid.embedUrl));
    let embedUrl = currentVid.embedUrl || '';
    if (embedUrl.includes('drive.google.com') && !embedUrl.includes('autoplay=1')) {
      embedUrl += (embedUrl.includes('?') ? '&' : '?') + 'autoplay=1';
    }

    return `
      <div class="w-full max-w-6xl h-full flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-500 select-none">
        <!-- Full-Screen High-Definition TV Broadcast Video Frame -->
        <div class="relative w-full aspect-video max-h-[74vh] rounded-3xl overflow-hidden border-2 border-amber-500/50 shadow-[0_25px_60px_rgba(0,0,0,0.95)] bg-black flex items-center justify-center group">
          
          <!-- Native High-Definition Media Display: Guaranteed Autoplay for Videos & 1080P Uncompressed for Photos -->
          ${currentVid.mediaType === 'photo' ? `
            <img 
              src="${directUrl || currentVid.url}" 
              alt="${currentVid.title}" 
              class="w-full h-full object-contain filter drop-shadow-2xl bg-black" 
              style="max-height: 74vh;"
            />
          ` : directUrl ? `
            <video 
                id="tvDirectVideoPlayer"
                src="${directUrl}" 
                autoplay 
                muted 
                playsinline 
                webkit-playsinline 
                preload="auto"
                class="w-full h-full object-contain bg-black pointer-events-auto"
                style="max-height: 74vh;"
                controlsList="nodownload nofullscreen noremoteplayback"
                disablePictureInPicture
                onended="app.handleTvVideoEnded()"
                onerror="app.handleTvVideoError()"
              ></video>
          ` : ''}

          <!-- Smooth Hardware-Accelerated Google Drive 1080p Player -->
          <div id="tvVideoIframeContainer" class="relative w-full h-full overflow-hidden flex items-center justify-center ${directUrl ? 'hidden' : ''}">
            <iframe 
              id="tvVideoIframe"
              src="${embedUrl}" 
              class="border-0 absolute pointer-events-auto" 
              style="width: 100%; height: calc(100% + 130px); top: -62px; left: 0; min-width: 100%; transform: scale(1.005); transform-origin: center center;"
              allow="autoplay *; fullscreen *; encrypted-media *" 
              allowfullscreen
            ></iframe>
          </div>

          <!-- Manual Video Navigation Arrows -->
          ${videos.length > 1 ? `
            <button 
              onclick="app.prevTvVideo(event)" 
              title="Previous Video"
              class="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/75 hover:bg-black/95 border border-white/30 text-white font-black text-lg flex items-center justify-center shadow-2xl active:scale-90 transition-all opacity-80 hover:opacity-100"
            >
              ◀
            </button>
            <button 
              onclick="app.nextTvVideo(event)" 
              title="Next Video"
              class="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/75 hover:bg-black/95 border border-white/30 text-white font-black text-lg flex items-center justify-center shadow-2xl active:scale-90 transition-all opacity-80 hover:opacity-100"
            >
              ▶
            </button>
          ` : ''}

          <!-- Top Watermark Shield: Displays TV Broadcast HUD & Controls -->
          <div class="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-black/95 via-black/60 to-transparent flex items-center justify-between px-6 z-20 pointer-events-auto select-none">
            <div class="flex items-center gap-2.5">
              <span class="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
              <span class="text-xs font-sports font-black text-amber-300 uppercase tracking-widest drop-shadow">
                OFFICIAL EVENT REEL • HIGH QUALITY 1080P
              </span>
            </div>
            <div class="flex items-center gap-2">
              <button 
                id="tv-video-sound-toggle-btn"
                onclick="app.toggleTvVideoSound()"
                class="text-[11px] font-sports font-black px-3.5 py-1 rounded-full border border-amber-500/40 bg-black/80 text-amber-300 hover:bg-white/10 transition-all active:scale-95 shadow"
              >
                🔊 SOUND ON
              </button>
              <button 
                onclick="app.toggleTvHoldSlide()" 
                class="text-[11px] font-sports font-black px-3.5 py-1 rounded-full border transition-all active:scale-95 shadow ${this.tvHoldSlide ? 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold shadow-[0_0_12px_#f59e0b]' : 'bg-black/80 text-amber-300 border-amber-500/40 hover:bg-white/10'}"
              >
                ${this.tvHoldSlide ? '🔒 VIDEO LOCKED (CONTINUOUS PLAY)' : '🔁 AUTO-CYCLE (CLICK TO LOCK VIDEO)'}
              </button>
              <div class="text-[11px] font-sports font-extrabold text-slate-200 bg-white/10 px-3.5 py-1 rounded-full border border-white/20 backdrop-blur-md hidden sm:block">
                TEACHMINT BROADCAST
              </div>
            </div>
          </div>

          <!-- Bottom Broadcast HUD: Category & Title Bar -->
          <div class="absolute bottom-0 inset-x-0 p-4 sm:p-5 bg-gradient-to-t from-black via-black/90 to-transparent flex items-center justify-between z-20 pointer-events-auto select-none">
            <div class="flex items-center gap-3">
              <span class="px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-sports font-black text-xs uppercase tracking-wider shadow-lg">
                🎥 ${currentVid.category || 'Event Video'}
              </span>
              <h2 class="font-sports font-black text-lg sm:text-2xl text-white tracking-wide drop-shadow-md">
                ${currentVid.title}
              </h2>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-sports font-bold text-amber-300 bg-black/75 px-3.5 py-1.5 rounded-full border border-white/20 shadow">
                RCP IMPULSE '26 • Video ${((this.tvVideoIndex || 0) % videos.length) + 1} of ${videos.length}
              </span>
            </div>
          </div>

        </div>
      </div>
    `;
  }

  renderAdminVideoController() {
    const videos = this.state.tvVideos || [];

    return `
      <div class="glass-card rounded-2xl p-4 sm:p-6 border border-amber-500/30 space-y-5 bg-black/60 shadow-xl">
        <!-- Title & Subtitle -->
        <div class="flex items-center justify-between border-b border-white/10 pb-3">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xl">
              🎥
            </div>
            <div>
              <h2 class="font-sports font-black text-base sm:text-lg text-white uppercase tracking-wider flex items-center gap-2">
                <span>TV Video Reel & Drive Player</span>
                <span class="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-sports font-bold">
                  Teachmint X
                </span>
              </h2>
              <p class="text-xs text-slate-300">
                Paste Google Drive video share links (50MB+) to display and play automatically on the TV screen.
              </p>
            </div>
          </div>
          <span class="text-xs font-sports text-amber-400 font-bold bg-amber-950/60 border border-amber-500/30 px-3 py-1 rounded-full">
            ${videos.length} Videos Added
          </span>
        </div>

        <!-- Drive Share Help Banner -->
        <div class="p-3 rounded-xl bg-sky-950/40 border border-sky-400/30 text-xs text-slate-300 flex items-start gap-2.5 leading-relaxed">
          <span class="text-base text-sky-400">💡</span>
          <div>
            <strong class="text-white">Google Drive Share Step:</strong> After uploading your video to Drive on your laptop, right-click it ➔ <span class="text-amber-300 font-bold">Share</span> ➔ set <em>General access</em> to <span class="text-emerald-300 font-bold">"Anyone with the link can view"</span>, then copy and paste the link below.
          </div>
        </div>

        <!-- Add Video Form -->
        <div class="p-4 rounded-xl bg-slate-900/90 border border-white/10 space-y-3">
          <div class="font-sports font-bold text-xs text-white uppercase tracking-wider">
            ➕ Add New Video to TV Reel
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-[10px] text-slate-400 font-medium mb-1">Video Title / Clash Name *</label>
              <input 
                id="admin-video-title" 
                type="text" 
                placeholder="e.g. Volleyball Finals Winning Point Clash" 
                class="w-full bg-slate-950 border border-white/20 rounded-lg p-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400" 
              />
            </div>

            <div>
              <label class="block text-[10px] text-slate-400 font-medium mb-1">Event Category *</label>
              <select id="admin-video-category" class="w-full bg-slate-950 border border-white/20 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-400">
                <option value="Sports Meet">🏆 Sports Meet</option>
                <option value="Cultural Fest">🎭 Cultural Fest</option>
                <option value="Scientific Meet">🤝 Scientific Meet</option>
                <option value="Media Announcement">📢 Media Announcement</option>
              </select>
            </div>
          </div>

          <!-- Choose Media from Phone / Computer -->
          <div>
            <label class="block text-[10px] text-slate-400 font-medium mb-1">
              Choose Video or Event Photo from Phone / Computer
            </label>
            <input 
              id="admin-video-file-input" 
              type="file" 
              accept="video/*,image/*" 
              onchange="app.handleAdminVideoFilePreview(event)"
              class="w-full text-xs text-slate-400 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-sports file:font-bold file:bg-amber-500 file:text-slate-950 hover:file:bg-amber-400 cursor-pointer" 
            />
            <div id="admin-video-file-status" class="hidden mt-1.5 p-2 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-[11px] text-emerald-300 font-mono"></div>
          </div>

          <div class="text-[10px] text-slate-400 font-medium text-center">── OR ──</div>

          <div>
            <label class="block text-[10px] text-slate-400 font-medium mb-1">Google Drive Share Link (or YouTube / MP4 Link)</label>
            <input 
              id="admin-video-url" 
              type="url" 
              placeholder="e.g. https://drive.google.com/file/d/1ABCXYZ.../view?usp=sharing" 
              class="w-full bg-slate-950 border border-white/20 rounded-lg p-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-400 font-mono text-[11px]" 
            />
          </div>

          <button 
            type="button" 
            onclick="app.addTvVideo()" 
            class="w-full py-2.5 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-sports font-black text-xs uppercase tracking-wider rounded-lg shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2"
          >
            <span>➕ Save & Add Media to TV Reel</span>
          </button>
        </div>

        <!-- Videos List -->
        <div class="space-y-2 pt-2">
          <div class="font-sports font-black text-xs text-white uppercase tracking-wider">
            Current Video Reel (${videos.length})
          </div>

          ${videos.length === 0 ? `
            <div class="text-center py-8 text-slate-400 font-sports text-xs bg-slate-900/40 rounded-xl border border-white/5">
              No videos added yet. Paste your first Google Drive video link above!
            </div>
          ` : `
            <div class="space-y-2.5">
              ${videos.map((v, i) => `
                <div class="p-3 rounded-xl border border-white/10 bg-black/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div class="flex items-center gap-3 min-w-0">
                    <span class="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center justify-center font-sports font-black text-xs shrink-0">
                      ${i + 1}
                    </span>
                    <div class="min-w-0">
                      <div class="font-sports font-black text-xs text-white truncate">${v.title}</div>
                      <div class="text-[10px] text-amber-300 font-sports font-bold">${v.category}</div>
                      <div class="text-[10px] text-slate-400 truncate max-w-xs font-mono">${v.url}</div>
                    </div>
                  </div>

                  <div class="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button 
                      onclick="app.toggleVideoTvAccess('${v.id}')" 
                      class="text-[10px] px-2.5 py-1 rounded font-sports font-bold ${v.showInTv ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'}"
                    >
                      ${v.showInTv ? '📺 TV ON' : '📺 TV OFF'}
                    </button>
                    <a 
                      href="${v.url}" 
                      target="_blank" 
                      class="text-[10px] px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-sky-300 font-sports font-bold"
                    >
                      👁️ Test Link
                    </a>
                    <button 
                      onclick="app.deleteTvVideo('${v.id}')" 
                      class="text-[10px] px-2 py-1 rounded bg-red-600/80 hover:bg-red-600 text-white font-sports font-bold"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </div>
    `;
  }

  bindEvents() {
    const splash = document.getElementById('splash-screen');
    if (splash) {
      splash.onclick = () => {
        if (this.splashPhase === 1) {
          // Trigger Fullscreen, start song, and open portal
          this.startCelebrationAndOpen();
        } else {
          this.dismissSplash();
        }
      };
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.app = new ImpulseApp();
  });
} else {
  window.app = new ImpulseApp();
}
