export type GuideSeries =
  | 'Pixel Remaster'
  | 'FFVII Compilation'
  | 'Mainline'
  | 'FFXIII Trilogy'
  | 'Ivalice Tactics'
  | 'Spin-Offs';

export type GuideSchemaType = 'v2-checked' | 'ff8' | 'ff9' | 'ffta' | 'ffta2';

export type GuideSlug =
  | 'ff1'
  | 'ff2'
  | 'ff3'
  | 'ff4'
  | 'ff5'
  | 'ff6'
  | 'ff7'
  | 'ff7-remake'
  | 'ff7-rebirth'
  | 'ff7-ever-crisis'
  | 'ff8'
  | 'ff9'
  | 'ff10'
  | 'ff10-2'
  | 'ff12'
  | 'ff15'
  | 'ff16'
  | 'ff13'
  | 'ff13-2'
  | 'ff13-lr'
  | 'ffta'
  | 'ffta2'
  | 'ff-type-0'
  | 'woff';

export interface GuideCatalogEntry {
  slug: GuideSlug;
  repo: string;
  title: string;
  subtitle: string;
  url: string;
  series: GuideSeries;
  releaseYear: string;
  releaseSortYear: number;
  platforms: string;
  highlights: readonly [string, string, string];
  totalTrackables: number;
  editionTag: string;
  accentClass: string;
  crestColorClass: string;
  schemaType: GuideSchemaType;
  localStorageKeys: readonly string[];
}

export const SERIES_ORDER: readonly GuideSeries[] = [
  'Pixel Remaster',
  'FFVII Compilation',
  'Mainline',
  'FFXIII Trilogy',
  'Ivalice Tactics',
  'Spin-Offs',
];

export const GUIDES: readonly GuideCatalogEntry[] = [
  // Pixel Remaster Classics
  {
    slug: 'ff1',
    repo: 'FFI-Guide',
    title: 'Final Fantasy I',
    subtitle: 'Four Crystals 100% Companion',
    url: 'https://appl3tree.github.io/FFI-Guide/',
    series: 'Pixel Remaster',
    releaseYear: '1987 / 2021',
    releaseSortYear: 1987,
    platforms: 'PC · PS4 · Switch · Xbox · Mobile',
    highlights: [
      '249 Chests · 128 Bestiary',
      '64 Spells · 116 Items · Class Change',
      '24 Trophies · Dawn of Souls Notes',
    ],
    totalTrackables: 296,
    editionTag: 'Cornelia // PR',
    accentClass: 'border-t-blue-700/90 dark:border-t-amber-300/85',
    crestColorClass: 'text-blue-800 dark:text-amber-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff1Guide.state.v2'],
  },
  {
    slug: 'ff2',
    repo: 'FFII-Guide',
    title: 'Final Fantasy II',
    subtitle: 'Wild Rose Zero-Missable Ledger',
    url: 'https://appl3tree.github.io/FFII-Guide/',
    series: 'Pixel Remaster',
    releaseYear: '1988 / 2021',
    releaseSortYear: 1988,
    platforms: 'PC · PS4 · Switch · Xbox · Mobile',
    highlights: [
      '234 Chests (48 Missable) · 9 PONRs',
      '128 Bestiary · 148 Items · 40 Tomes',
      '15 Key Terms · 28 Trophies',
    ],
    totalTrackables: 293,
    editionTag: 'Wild Rose // PR',
    accentClass: 'border-t-rose-700/90 dark:border-t-rose-400/85',
    crestColorClass: 'text-rose-800 dark:text-rose-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff2Guide.state.v2'],
  },
  {
    slug: 'ff3',
    repo: 'FFIII-Guide',
    title: 'Final Fantasy III',
    subtitle: 'Sky Crystal 100% Companion',
    url: 'https://appl3tree.github.io/FFIII-Guide/',
    series: 'Pixel Remaster',
    releaseYear: '1990 / 2021',
    releaseSortYear: 1990,
    platforms: 'PC · PS4 · Switch · Xbox · Mobile',
    highlights: [
      '367 Chests + 61 Hidden · 7 PONRs',
      '225 Bestiary · 196 Items · 22 Jobs',
      '56 Spells · 20 Shops · 31 Trophies',
    ],
    totalTrackables: 448,
    editionTag: 'Sky Crystal // PR',
    accentClass: 'border-t-sky-600/90 dark:border-t-sky-400/85',
    crestColorClass: 'text-sky-700 dark:text-sky-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff3Guide.state.v2'],
  },
  {
    slug: 'ff4',
    repo: 'FFIV-Guide',
    title: 'Final Fantasy IV',
    subtitle: 'Twin-Moon Paladin 100% Companion',
    url: 'https://appl3tree.github.io/FFIV-Guide/',
    series: 'Pixel Remaster',
    releaseYear: '1991 / 2021',
    releaseSortYear: 1991,
    platforms: 'PC · PS4 · Switch · Xbox · Mobile',
    highlights: [
      '342 Chests (38 Missable) · 54 Hidden',
      '197 Bestiary · 243 Items · 69 Spells',
      '12 Heroes · 39 3D Augments · 30 Trophies',
    ],
    totalTrackables: 438,
    editionTag: 'Twin-Moon // PR',
    accentClass: 'border-t-indigo-700/90 dark:border-t-violet-400/85',
    crestColorClass: 'text-indigo-800 dark:text-amber-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff4Guide.state.v2'],
  },
  {
    slug: 'ff5',
    repo: 'FFV-Guide',
    title: 'Final Fantasy V',
    subtitle: 'Wind Drake 100% Companion',
    url: 'https://appl3tree.github.io/FFV-Guide/',
    series: 'Pixel Remaster',
    releaseYear: '1992 / 2021',
    releaseSortYear: 1992,
    platforms: 'PC · PS4 · Switch · Xbox · Mobile',
    highlights: [
      '215 Chests (90 Missable) · 56 Hidden',
      '302 Bestiary · 22 Jobs (12,813 ABP)',
      '30 Blue Magic · 55 Mix · 4 Genji · 39 Trophies',
    ],
    totalTrackables: 599,
    editionTag: 'Wind Drake // PR',
    accentClass: 'border-t-emerald-700/90 dark:border-t-emerald-400/85',
    crestColorClass: 'text-emerald-800 dark:text-emerald-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff5Guide.state.v2'],
  },
  {
    slug: 'ff6',
    repo: 'FFVI-Guide',
    title: 'Final Fantasy VI',
    subtitle: 'Magitek Opera 100% Companion',
    url: 'https://appl3tree.github.io/FFVI-Guide/',
    series: 'Pixel Remaster',
    releaseYear: '1994 / 2022',
    releaseSortYear: 1994,
    platforms: 'PC · PS4 · Switch · Xbox · Mobile',
    highlights: [
      '214 Chests (88 Missable) · 50 Hidden',
      '346 Bestiary · 252 Gau Rages · 27 Espers',
      '14 Heroes · 8 Dragons · 25 Coliseum · 37 Trophies',
    ],
    totalTrackables: 610,
    editionTag: 'Magitek Opera // PR',
    accentClass: 'border-t-amber-700/90 dark:border-t-amber-400/85',
    crestColorClass: 'text-rose-900 dark:text-amber-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff6Guide.state.v2'],
  },

  // FFVII Compilation
  {
    slug: 'ff7',
    repo: 'FFVII-Guide',
    title: 'Final Fantasy VII (1997)',
    subtitle: 'Midgar Mako 100% Companion',
    url: 'https://appl3tree.github.io/FFVII-Guide/',
    series: 'FFVII Compilation',
    releaseYear: '1997 / 2019',
    releaseSortYear: 1997,
    platforms: 'PC · PS4 · PS5 · Switch · Xbox',
    highlights: [
      '26 Stops · 12 PONRs · 83 Materia · 24 E.Skills',
      '9 Heroes · 55 Limits · Barret Date · Gold Chocobo',
      '277 Enemies · 342 Items · 32 Modern / 36 Legacy',
    ],
    totalTrackables: 309,
    editionTag: 'Midgar Mako // 1997',
    accentClass: 'border-t-blue-700/90 dark:border-t-emerald-400/85',
    crestColorClass: 'text-blue-900 dark:text-emerald-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff7Guide.state.v2'],
  },
  {
    slug: 'ff7-remake',
    repo: 'FFVII-Remake-Guide',
    title: 'Final Fantasy VII Remake',
    subtitle: 'Intergrade & INTERmission Tactical Route',
    url: 'https://appl3tree.github.io/FFVII-Remake-Guide/',
    series: 'FFVII Compilation',
    releaseYear: '2021',
    releaseSortYear: 2021,
    platforms: 'PS5 · PC · PS4',
    highlights: [
      'Base + INTERmission',
      '163 Bestiary · 31 Weapons',
      'Hard Mode & Dress Calculator',
    ],
    totalTrackables: 486,
    editionTag: 'Midgar // Mako',
    accentClass: 'border-t-emerald-600/90 dark:border-t-emerald-400/85',
    crestColorClass: 'text-emerald-700 dark:text-emerald-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff7RemakeGuide.state.v2'],
  },
  {
    slug: 'ff7-rebirth',
    repo: 'FFVII-Rebirth-Guide',
    title: 'Final Fantasy VII Rebirth',
    subtitle: 'Gaia Cartographic Expedition Atlas',
    url: 'https://appl3tree.github.io/FFVII-Rebirth-Guide/',
    series: 'FFVII Compilation',
    releaseYear: '2024',
    releaseSortYear: 2024,
    platforms: 'PS5 · PC',
    highlights: [
      '1,044 Guide + 147 Play Log',
      "230 Bestiary · Queen's Blood",
      "Johnny's Trove & Hard Mode",
    ],
    totalTrackables: 1191,
    editionTag: 'Twin-Flame Meteor',
    accentClass: 'border-t-rose-700/90 dark:border-t-amber-500/85',
    crestColorClass: 'text-rose-700 dark:text-amber-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff7RebirthGuide.state.v2'],
  },
  {
    slug: 'ff7-ever-crisis',
    repo: 'FFVII-Ever-Crisis-Guide',
    title: 'Final Fantasy VII: Ever Crisis',
    subtitle: 'Ver. 4.0.10 Archival Complete Edition',
    url: 'https://appl3tree.github.io/FFVII-Ever-Crisis-Guide/',
    series: 'FFVII Compilation',
    releaseYear: '2023–2026',
    releaseSortYear: 2023,
    platforms: 'PC · iOS · Android',
    highlights: [
      '42 Chapters · 10 Summons',
      '170 Weapons · 59 Materia',
      '82 Steam Achievements',
    ],
    totalTrackables: 223,
    editionTag: 'Holocron v4.0',
    accentClass: 'border-t-teal-600/90 dark:border-t-teal-400/85',
    crestColorClass: 'text-teal-700 dark:text-teal-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff7EverCrisisGuide.state.v2'],
  },

  // Mainline Classics & Modern
  {
    slug: 'ff8',
    repo: 'FFVIII-Guide',
    title: 'Final Fantasy VIII',
    subtitle: 'Remastered SeeD Omni-Guide',
    url: 'https://appl3tree.github.io/FFVIII-Guide/',
    series: 'Mainline',
    releaseYear: '1999 / 2019',
    releaseSortYear: 1999,
    platforms: 'PC · PS4 · Switch · Xbox',
    highlights: [
      '47 Chapters · 19 GFs',
      '110 Triple Triad Cards',
      '142 Bestiary · 22 Sidequests',
    ],
    totalTrackables: 406,
    editionTag: 'Balamb SeeD',
    accentClass: 'border-t-red-700/90 dark:border-t-rose-400/85',
    crestColorClass: 'text-red-700 dark:text-rose-300',
    schemaType: 'ff8',
    localStorageKeys: ['ffviii-tracker-v2'],
  },
  {
    slug: 'ff9',
    repo: 'FFIX-Guide',
    title: 'Final Fantasy IX',
    subtitle: 'True 100% & Excalibur II Companion',
    url: 'https://appl3tree.github.io/FFIX-Guide/',
    series: 'Mainline',
    releaseYear: '2000 / 2016',
    releaseSortYear: 2000,
    platforms: 'PC · PS4 · Switch · Xbox',
    highlights: [
      '24 Blue Magic · 16 Ragtime Quiz',
      '79 ATEs · 64 Synthesis · Chocographs',
      'Excalibur II & Multi-Profile Sync',
    ],
    totalTrackables: 981,
    editionTag: 'Alexandria Crystal',
    accentClass: 'border-t-sky-700/90 dark:border-t-sky-400/85',
    crestColorClass: 'text-sky-700 dark:text-sky-300',
    schemaType: 'ff9',
    localStorageKeys: ['FFIX-Guide.progress'],
  },
  {
    slug: 'ff10',
    repo: 'FFX-Guide',
    title: 'Final Fantasy X HD',
    subtitle: 'Spira Pyrefly 100% Companion',
    url: 'https://appl3tree.github.io/FFX-Guide/',
    series: 'Mainline',
    releaseYear: '2001 / 2013',
    releaseSortYear: 2001,
    platforms: 'PC · PS5 · PS4 · Switch · Xbox',
    highlights: [
      '26 Stops · 6 Cloisters · 10 PONR/Dark Aeon Gates',
      '85 Grid Abilities · 127 Auto-Abilities · 64 Mixes',
      '256 Bestiary · 102 Captures · 35 Arena · 34 Trophies',
    ],
    totalTrackables: 209,
    editionTag: 'Spira Pyrefly // HD',
    accentClass: 'border-t-cyan-700/90 dark:border-t-cyan-400/85',
    crestColorClass: 'text-cyan-800 dark:text-cyan-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff10Guide.state.v2'],
  },
  {
    slug: 'ff10-2',
    repo: 'FFX-2-Guide',
    title: 'Final Fantasy X-2 HD',
    subtitle: 'Gullwings 100.0% Decimal Companion',
    url: 'https://appl3tree.github.io/FFX-2-Guide/',
    series: 'Mainline',
    releaseYear: '2003 / 2013',
    releaseSortYear: 2003,
    platforms: 'PC · PS5 · PS4 · Switch · Xbox',
    highlights: [
      '24 Decimal Stops (100.0% 1-Run) · 15 Episodes · 10 Crimson Spheres',
      '19 Dresspheres · 16 Blue Bullets · 64 Garment Grids · 43 Oversoul Families',
      '10 Fiend Arena Cups · Via Infinito 100F · Last Mission 80F · 35 Trophies',
    ],
    totalTrackables: 170,
    editionTag: 'Gullwings // HD + Last Mission',
    accentClass: 'border-t-fuchsia-700/90 dark:border-t-cyan-400/85',
    crestColorClass: 'text-fuchsia-800 dark:text-cyan-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff10_2Guide.state.v2'],
  },
  {
    slug: 'ff12',
    repo: 'FFXII-Guide',
    title: 'Final Fantasy XII: TZA',
    subtitle: 'Clan Centurio 100% Grimoire',
    url: 'https://appl3tree.github.io/FFXII-Guide/',
    series: 'Mainline',
    releaseYear: '2006 / 2017',
    releaseSortYear: 2006,
    platforms: 'PC · PS4 · Switch · Xbox One',
    highlights: [
      '22 Stops · 12 Zodiac Jobs & Esper Bridges · 13 Espers',
      '45 Clan Hunts · 80 Rare Game (30 Trophy) · Trial Mode 1–100',
      '24 Technicks · Bazaar & Invisible Gear · 41 Trophies (1,000G)',
    ],
    totalTrackables: 274,
    editionTag: 'The Zodiac Age // Ivalice',
    accentClass: 'border-t-amber-700/90 dark:border-t-amber-400/85',
    crestColorClass: 'text-amber-800 dark:text-amber-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff12Guide.state.v2'],
  },
  {
    slug: 'ff15',
    repo: 'FFXV-Guide',
    title: 'Final Fantasy XV',
    subtitle: 'Royal & Windows Edition Road Journal',
    url: 'https://appl3tree.github.io/FFXV-Guide/',
    series: 'Mainline',
    releaseYear: '2018',
    releaseSortYear: 2018,
    platforms: 'PC · PS4 · Xbox One',
    highlights: [
      '13 Royal Arms · 8 Menace',
      '102 Hunts · 116 Recipes',
      '94 Datalogs · 4 Story DLCs',
    ],
    totalTrackables: 280,
    editionTag: 'Crown of Lucis',
    accentClass: 'border-t-indigo-700/90 dark:border-t-indigo-400/85',
    crestColorClass: 'text-indigo-700 dark:text-indigo-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff15Guide.state.v2'],
  },
  {
    slug: 'ff16',
    repo: 'FFXVI-Guide',
    title: 'Final Fantasy XVI',
    subtitle: 'Complete Edition Valisthean Grimoire',
    url: 'https://appl3tree.github.io/FFXVI-Guide/',
    series: 'Mainline',
    releaseYear: '2023–2024',
    releaseSortYear: 2023,
    platforms: 'PS5 · PC',
    highlights: [
      '87 Side Quests · 32 Marks',
      '8 Chronoliths · 77 Rolls',
      '638 Bestiary · Both DLCs',
    ],
    totalTrackables: 340,
    editionTag: 'Valisthea Eikons',
    accentClass: 'border-t-orange-700/90 dark:border-t-orange-400/85',
    crestColorClass: 'text-orange-700 dark:text-orange-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff16Guide.state.v2'],
  },

  // FFXIII Trilogy
  {
    slug: 'ff13',
    repo: 'FFXIII-Guide',
    title: 'Final Fantasy XIII',
    subtitle: 'Cocoon & Gran Pulse Crystarium Codex',
    url: 'https://appl3tree.github.io/FFXIII-Guide/',
    series: 'FFXIII Trilogy',
    releaseYear: '2009',
    releaseSortYear: 2009,
    platforms: 'PC · PS3 · Xbox 360',
    highlights: [
      "64 Cie'th Stone Missions",
      'Treasure Hunter · 238 Intel',
      '315 Spheres · 36 Achievements',
    ],
    totalTrackables: 938,
    editionTag: 'Cocoon // Pulse',
    accentClass: 'border-t-blue-600/90 dark:border-t-sky-300/85',
    crestColorClass: 'text-blue-700 dark:text-sky-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff13Guide.state.v2'],
  },
  {
    slug: 'ff13-2',
    repo: 'FFXIII-2-Guide',
    title: 'Final Fantasy XIII-2',
    subtitle: 'Historia Crux Temporal Compendium',
    url: 'https://appl3tree.github.io/FFXIII-2-Guide/',
    series: 'FFXIII Trilogy',
    releaseYear: '2011',
    releaseSortYear: 2011,
    platforms: 'PC · PS3 · Xbox 360',
    highlights: [
      '160 Fragments · 8 Paradoxes',
      'Monster Infusion · 245 Foes',
      '22 DLC Reports & Coliseum',
    ],
    totalTrackables: 460,
    editionTag: 'Historia Crux',
    accentClass: 'border-t-fuchsia-700/90 dark:border-t-fuchsia-400/85',
    crestColorClass: 'text-fuchsia-700 dark:text-fuchsia-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff13-2Guide.state.v2'],
  },
  {
    slug: 'ff13-lr',
    repo: 'FFXIII-LR-Guide',
    title: 'Lightning Returns: FFXIII',
    subtitle: 'Doomsday Clockwork 13-Day Schedule',
    url: 'https://appl3tree.github.io/FFXIII-LR-Guide/',
    series: 'FFXIII Trilogy',
    releaseYear: '2013',
    releaseSortYear: 2013,
    platforms: 'PC · PS3 · Xbox 360',
    highlights: [
      '13-Day Hourly Route Plan',
      '66 Side Quests · 83 Canvas',
      '92 Garbs · Last Ones Extinction',
    ],
    totalTrackables: 277,
    editionTag: 'Day XIII Ark',
    accentClass: 'border-t-rose-800/90 dark:border-t-rose-400/85',
    crestColorClass: 'text-rose-800 dark:text-rose-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['ff13-lrGuide.state.v2'],
  },

  // Ivalice Tactics
  {
    slug: 'ffta',
    repo: 'FFTA-Guide',
    title: 'Final Fantasy Tactics Advance',
    subtitle: 'Ivalice Clan Ledger & Map Route',
    url: 'https://appl3tree.github.io/FFTA-Guide/',
    series: 'Ivalice Tactics',
    releaseYear: '2003',
    releaseSortYear: 2003,
    platforms: 'GBA · Wii U',
    highlights: [
      '300 Missions · 78 Acquisitions',
      '20 Blue Magic · 20 Captures',
      'Perfect Ivalice Map · 45 Jobs',
    ],
    totalTrackables: 418,
    editionTag: 'St. Ivalice Judge',
    accentClass: 'border-t-blue-700/90 dark:border-t-amber-300/85',
    crestColorClass: 'text-blue-800 dark:text-amber-300',
    schemaType: 'ffta',
    localStorageKeys: ['fftaProgress.checked'],
  },
  {
    slug: 'ffta2',
    repo: 'FFTA2-Guide',
    title: 'Final Fantasy Tactics A2',
    subtitle: 'Grimoire of the Rift 100% Index',
    url: 'https://appl3tree.github.io/FFTA2-Guide/',
    series: 'Ivalice Tactics',
    releaseYear: '2007',
    releaseSortYear: 2007,
    platforms: 'Nintendo DS',
    highlights: [
      '347 Missions · 355 Bazaar',
      '404 Gear · 635 Abilities',
      '185 RetroAchievements',
    ],
    totalTrackables: 2935,
    editionTag: 'Rift Grimoire',
    accentClass: 'border-t-purple-700/90 dark:border-t-purple-400/85',
    crestColorClass: 'text-purple-700 dark:text-purple-300',
    schemaType: 'ffta2',
    localStorageKeys: ['ffta2Guide.checked'],
  },

  // Spin-Offs
  {
    slug: 'ff-type-0',
    repo: 'FFType0-Guide',
    title: 'Final Fantasy Type-0 HD',
    subtitle: 'Orience Crimson Codex & Class Zero',
    url: 'https://appl3tree.github.io/FFType0-Guide/',
    series: 'Spin-Offs',
    releaseYear: '2015',
    releaseSortYear: 2015,
    platforms: 'PC · PS4 · Xbox One',
    highlights: [
      'Free Time Slot Planner',
      'Finis & Crimson Codex Ops',
      '224 Weapons · 253 Accessories',
    ],
    totalTrackables: 416,
    editionTag: 'Orience Class Zero',
    accentClass: 'border-t-red-700/90 dark:border-t-red-500/90',
    crestColorClass: 'text-red-700 dark:text-red-400',
    schemaType: 'v2-checked',
    localStorageKeys: ['ffType0Guide.state.v2'],
  },
  {
    slug: 'woff',
    repo: 'WoFF-Guide',
    title: 'World of Final Fantasy',
    subtitle: 'Maxima Grymoire Prismarium Codex',
    url: 'https://appl3tree.github.io/WoFF-Guide/',
    series: 'Spin-Offs',
    releaseYear: '2018',
    releaseSortYear: 2018,
    platforms: 'PC · PS4 · Switch · Xbox',
    highlights: [
      '142 Mirage Boards · 253 Chests',
      "Intervention Quests · Who's Who",
      'Maxima Ex-Dungeons & Minigames',
    ],
    totalTrackables: 787,
    editionTag: 'Grymoire Prism',
    accentClass: 'border-t-sky-600/90 dark:border-t-amber-400/85',
    crestColorClass: 'text-sky-700 dark:text-amber-300',
    schemaType: 'v2-checked',
    localStorageKeys: ['woffGuide.state.v2'],
  },
];

export const TOTAL_SUITE_TRACKABLES = GUIDES.reduce(
  (sum, guide) => sum + guide.totalTrackables,
  0,
);
