// VELL — assets, constants, and icon helper.

export const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/";
export const H = (file: string, w: number) =>
  "https://images.higgs.ai/?default=1&output=webp&url=" +
  encodeURIComponent(CDN + file) +
  "&w=" +
  w +
  "&q=85";

export const BG_FILE = "hf_20261112_034551_6394b127-5366-40a8-9c82-3c416f1161f1.png";

export type Piece = [string, string, number];
export interface Look {
  name: string;
  cat: string;
  file: string;
  tops: Piece[];
  bottoms: Piece[];
  full: Piece[];
  shoes: Piece[];
  acc: Piece[];
}

export const LOOKS: Look[] = [
  {
    name: "Denim Maxi",
    cat: "everyday",
    file: "hf_20261112_034542_a6430ecf-9862-412c-8ef6-5745115bd78c.png",
    tops: [["Ribbed crop tank", "Charcoal", 38]],
    bottoms: [["Washed denim maxi skirt", "Light wash", 96]],
    full: [],
    shoes: [["Knee-high leather boots", "Black", 210]],
    acc: [
      ["Leather belt", "Black", 42],
      ["Gold hoops", "14k", 64],
    ],
  },
  {
    name: "Cloud Set",
    cat: "everyday",
    file: "hf_20261112_034738_73282737-acc8-41e9-a822-96c663e27b6c.png",
    tops: [["Half-zip sweatshirt", "Oat", 74]],
    bottoms: [["Wide sweatpants", "Oat", 68]],
    full: [],
    shoes: [["Chunky sneakers", "White", 120]],
    acc: [["Gold hoops", "14k", 64]],
  },
  {
    name: "Library Knit",
    cat: "everyday",
    file: "hf_20261112_034742_9a8a92fd-79ae-4163-9ffa-14ae2a68717f.png",
    tops: [
      ["Cable-knit cardigan", "Cream", 112],
      ["Cotton tee", "White", 24],
    ],
    bottoms: [["Pleated wide trousers", "Heather grey", 98]],
    full: [],
    shoes: [["Penny loafers", "Brown", 150]],
    acc: [],
  },
  {
    name: "Lilac Run",
    cat: "athletic",
    file: "hf_20261112_034735_4e352e03-ad2b-44d1-9fcf-4b5b9454dc55.png",
    tops: [
      ["Zip training jacket", "Lilac", 88],
      ["Sports crop top", "Lilac", 44],
    ],
    bottoms: [["High-rise leggings", "Lilac", 72]],
    full: [],
    shoes: [["Running sneakers", "White", 140]],
    acc: [],
  },
  {
    name: "Satin Night",
    cat: "sleep",
    file: "hf_20261112_034738_aeb8ea57-6399-4f3c-b54a-4a57d0bd971e.png",
    tops: [["Satin pyjama shirt", "Powder blue", 66]],
    bottoms: [["Satin pyjama trousers", "Powder blue", 58]],
    full: [],
    shoes: [["Fluffy slippers", "Ivory", 34]],
    acc: [],
  },
  {
    name: "Night Suit",
    cat: "formal",
    file: "hf_20261112_034736_aace5c5f-8c14-4b00-83ba-744dbad2e337.png",
    tops: [
      ["Oversized blazer", "Black", 240],
      ["Silk camisole", "Ivory", 82],
    ],
    bottoms: [["Straight suit trousers", "Black", 160]],
    full: [],
    shoes: [["Pointed heels", "Black", 190]],
    acc: [],
  },
  {
    name: "Sage Slip",
    cat: "party",
    file: "hf_20261112_034735_3d9fb69e-b4e0-49f7-a2d4-e592bd616c27.png",
    tops: [],
    bottoms: [],
    full: [["Satin slip midi dress", "Sage", 180]],
    shoes: [["Strappy sandals", "Silver", 130]],
    acc: [["Fine chain necklace", "Silver", 56]],
  },
  {
    name: "Bomber Cargo",
    cat: "street",
    file: "hf_20261112_034740_3e3c5ad7-689b-46a2-8e09-c7d36a569b9c.png",
    tops: [
      ["Leather bomber", "Black", 260],
      ["Crop tee", "White", 22],
    ],
    bottoms: [["Parachute cargo pants", "Khaki", 94]],
    full: [],
    shoes: [["Platform sneakers", "Black", 150]],
    acc: [],
  },
];

export const CATS = [
  { key: "all", label: "All", icon: "grid" },
  { key: "everyday", label: "Everyday", icon: "tee" },
  { key: "athletic", label: "Athletic", icon: "run" },
  { key: "sleep", label: "Sleep", icon: "moon" },
  { key: "formal", label: "Formal", icon: "suit" },
  { key: "party", label: "Party", icon: "dress" },
  { key: "street", label: "Street", icon: "hoodie" },
];

export interface FilterDef {
  name: string;
  grade: string;
  tint: string;
}
export const FILTERS: FilterDef[] = [
  { name: "Daylight", grade: "none", tint: "transparent" },
  {
    name: "Soft Film",
    grade: "contrast(.92) saturate(.85) brightness(1.06)",
    tint: "linear-gradient(180deg, rgba(255,226,214,.35), rgba(180,200,220,.35))",
  },
  {
    name: "Cool Studio",
    grade: "saturate(.9) brightness(1.06) contrast(1.04)",
    tint: "linear-gradient(180deg, rgba(150,190,255,.55), rgba(200,220,255,.3))",
  },
  {
    name: "Blue Hour",
    grade: "brightness(.82) contrast(1.1) saturate(1.1)",
    tint: "linear-gradient(180deg, rgba(70,60,170,.75), rgba(150,90,170,.55))",
  },
  {
    name: "Mono",
    grade: "grayscale(1) contrast(1.12) brightness(1.03)",
    tint: "transparent",
  },
  {
    name: "Golden Hour",
    grade: "saturate(1.1) brightness(1.02)",
    tint: "linear-gradient(180deg, rgba(255,180,90,.6), rgba(255,140,80,.4))",
  },
];

export const IDENTITIES: [string, string, string, string][] = [
  ["Han Seo-yeon", "23", "Seoul, KR", "14°C"],
  ["Kim Ha-eun", "22", "Busan, KR", "17°C"],
  ["Yoon Ji-woo", "25", "Seoul, KR", "12°C"],
  ["Park Min-ji", "24", "Incheon, KR", "13°C"],
  ["Lee Soo-ah", "21", "Daegu, KR", "15°C"],
];

export const TRAITS = [
  "Curious",
  "Bold",
  "Calm",
  "Witty",
  "Romantic",
  "Driven",
  "Playful",
  "Gentle",
  "Creative",
  "Loyal",
];

export const ICONS: Record<string, string> = {
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  tee: '<path d="M16 4l4 3-2 3-2-1v11H8V9L6 10 4 7l4-3 2 2h4z"/>',
  run: '<circle cx="14" cy="5" r="2"/><path d="M11 22l2-6-3-2 1-5 4 1 2 4 3 1"/><path d="M9 13l-4 2"/>',
  moon: '<path d="M20 13a8 8 0 1 1-9-9 6 6 0 0 0 9 9z"/>',
  suit: '<path d="M7 4l5 3 5-3 4 3-2 4-2-1v11H7V10L5 11 3 7z"/>',
  dress: '<path d="M9 3h6l1 4-2 2 3 13H7l3-13-2-2z"/>',
  hoodie: '<path d="M6 9c0-3 3-5 6-5s6 2 6 5l2 3-2 2v8H6v-8L4 12z"/><path d="M9 9c1 1 5 1 6 0"/>',
  face: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="11" r="1"/><circle cx="15" cy="11" r="1"/><path d="M9 15c1 1 5 1 6 0"/>',
  hair: '<path d="M5 14c0-5 3-9 7-9s7 4 7 9v5H5z"/><path d="M9 14c0-2 1-3 3-3s3 1 3 3"/>',
  makeup: '<path d="M7 8c2-3 8-3 10 0M5 14c2 4 12 4 14 0"/><circle cx="12" cy="11" r="3"/>',
  body: '<circle cx="12" cy="5" r="2.5"/><path d="M12 8v6m-3 7l3-7 3 7M9 11l-3 1m9-1l3 1"/>',
  outfits: '<path d="M7 4l5 3 5-3 4 3-2 4-2-1v11H7V10L5 11 3 7z"/>',
  acc: '<circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/>',
  tattoos: '<path d="M12 4l6 3v5c0 5-6 8-6 8s-6-3-6-8V7z"/><path d="M9 12l2 2 4-4"/>',
  details:
    '<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10l2 2M19 5l-2 2M7 17l-2 2"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2 12h12l2-8H7"/>',
  heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/>',
  bag: '<path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  more: '<circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/>',
  undo: '<path d="M9 7L4 12l5 5"/><path d="M4 12h11a5 5 0 0 1 0 10h-3"/>',
  redo: '<path d="M15 7l5 5-5 5"/><path d="M20 12H9a5 5 0 0 0 0 10h3"/>',
  pose: '<circle cx="12" cy="5" r="2"/><path d="M12 8v6m-4 8l4-8 4 8M8 11l-3 1m11-1l3 1"/>',
  reset: '<path d="M4 4v6h6"/><path d="M4 10a8 8 0 1 1 2 6"/>',
  shuffle:
    '<path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',
  pencil: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  arrow: '<path d="M9 6l6 6-6 6"/>',
  check: '<path d="M5 12l5 5 9-11"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  cloud: '<path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.5-1.5A3.5 3.5 0 0 1 17 18z"/>',
  rand: '<path d="M16 3h5v5"/><path d="M4 20L21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',
  share:
    '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8 11l8-4M8 13l8 4"/>',
  export:
    '<path d="M12 3v12m0-12l-4 4m4-4l4 4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  dup: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V4a2 2 0 0 1 2-2h10"/>',
  settings:
    '<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10l2 2M19 5l-2 2M7 17l-2 2"/>',
};

export const icon = (name: string, size = 22) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`;
