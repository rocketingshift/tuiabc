// Refolks Virtual Store — data, assets, icons.

export const ASSETS = {
  entrance:
    "https://storage.googleapis.com/msgsndr/fcvpjdkQhJKQDHY662NR/media/3618624c-d173-46e3-aa51-a8476b55116f.png",
  walkVideo:
    "https://storage.googleapis.com/msgsndr/fcvpjdkQhJKQDHY662NR/media/c0a71800-7229-4b8e-8a2c-09d4f54500d5.mp4",
  shelf:
    "https://storage.googleapis.com/msgsndr/fcvpjdkQhJKQDHY662NR/media/6be44c6b-f679-4846-9684-e4430a6afaef.png",
  workshop:
    "https://storage.googleapis.com/msgsndr/fcvpjdkQhJKQDHY662NR/media/b61f17f8-75f7-441c-bc85-e7593a446720.png",
  heritage:
    "https://vibe.filesafe.space/1795963833542757274/assets/4c704443-e63e-4645-96e9-e43b8656f0aa.png",
  bag1: "https://storage.googleapis.com/msgsndr/fcvpjdkQhJKQDHY662NR/media/eacea830-fff9-4be2-bdd0-fdfac892ee1a.png",
  bag2: "https://storage.googleapis.com/msgsndr/fcvpjdkQhJKQDHY662NR/media/17b893c2-f8c2-4a3f-aa68-f70f58a37a69.png",
  bag3: "https://storage.googleapis.com/msgsndr/fcvpjdkQhJKQDHY662NR/media/4667eeed-1316-4cf0-9da0-545e36f9b565.png",
  bag4: "https://storage.googleapis.com/msgsndr/fcvpjdkQhJKQDHY662NR/media/45fce058-0621-4fa8-b735-09d05c2cf576.png",
  bag5: "https://storage.googleapis.com/msgsndr/fcvpjdkQhJKQDHY662NR/media/401b0927-1fdc-4101-bd95-9d9ccf1029cd.png",
  bag6: "https://storage.googleapis.com/msgsndr/fcvpjdkQhJKQDHY662NR/media/45c3cdb7-09e2-4ca9-aa5d-6e59c50e043c.png",
  turntable:
    "https://files.leadconnectorhq.com/file/6b1164225a8392240df33d5c/hf-20261107-112151-ae5c9a8f-07da-4b83-8dd8-47c762a5dfc0.mp4",
};

export interface Product {
  id: string;
  name: string;
  nameVi: string;
  price: number;
  material: string;
  materialVi: string;
  story: string;
  storyVi: string;
  img: string;
  turntable?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "sora",
    name: "Sora Tote",
    nameVi: "Túi Sora",
    price: 228,
    material: "Walnut leather · clear-cut panel",
    materialVi: "Da quả óc chó · mặt cắt tỉ mỉ",
    story:
      "A clean walnut tote with a transparent panel that reveals the hand-buffed lining inside — a quiet nod to the honesty of the making.",
    storyVi:
      "Túi da quả óc chó với mặt trong suốt lộ lớp lót được chà tay — một lời khẳng định về sự chân thật trong từng đường khâu.",
    img: ASSETS.bag1,
  },
  {
    id: "mai",
    name: "Mai Crossbody",
    nameVi: "Túi Mai chéo",
    price: 196,
    material: "Tan leather · ethnic weave trim",
    materialVi: "Da thuộc · viền dệt thổ cẩm",
    story:
      "The Mai crossbody pairs a hand-woven ethnic trim with a soft tan leather body — light enough for the city, rooted in the uplands.",
    storyVi:
      "Túi Mai chéo kết hợp viền dệt thổ cẩm tay với thân da mềm màu nâu — nhẹ cho phố thị, đậm chất miền núi.",
    img: ASSETS.bag2,
  },
  {
    id: "dao",
    name: "Dao Shoulder",
    nameVi: "Túi Dao đeo vai",
    price: 248,
    material: "Tan leather · woven scarf handle",
    materialVi: "Da thuộc · quai khăn dệt",
    story:
      "A hand-loomed scarf is knotted around the handle of this tan leather shoulder bag — a keepsake of the Dao weavers' indigo geometry.",
    storyVi:
      "Một dải khăn dệt tay buộc quanh quai túi da nâu — kỷ vật từ họa tiết chàm indigo của người Dao.",
    img: ASSETS.bag3,
  },
  {
    id: "lin",
    name: "Lín Carryall",
    nameVi: "Túi Lín",
    price: 274,
    material: "Vegetable-tanned leather · diamond motifs",
    materialVi: "Da thuộc thảo mộc · họa tiết thoi",
    story:
      "Deep diamond motifs are pressed into vegetable-tanned leather that patinas richer with every season you carry it.",
    storyVi:
      "Họa tiết thoi sâu được ép lên da thuộc thảo mộc — màu đậm dần theo từng mùa bạn sử dụng.",
    img: ASSETS.bag4,
  },
  {
    id: "lua",
    name: "Lúa Tote",
    nameVi: "Túi Lúa",
    price: 256,
    material: "Embossed leather · rice-stalk relief",
    materialVi: "Da dập nổi · họa tiết lúa",
    story:
      "Rice stalks bloom in relief across this embossed leather tote — a tribute to the harvest and the hands that tend it.",
    storyVi:
      "Họa tiết lúa nổi trên thân túi da dập — một tribute cho mùa gặt và những bàn tay dệt nên.",
    img: ASSETS.bag5,
  },
  {
    id: "hoa",
    name: "Hoa Mini",
    nameVi: "Túi Hoa mini",
    price: 312,
    material: "Black leather · chain strap · Hmong embroidery",
    materialVi: "Da đen · quai xích · thêu Mông",
    story:
      "Bright Hmong reverse-appliqué embroidery blooms across black leather, finished with a chain strap — the heritage piece of the line.",
    storyVi:
      "Họa tiết thêu kép-ngược của người Mông rực rỡ trên da đen, đính quai xích — kiệt tác di sản của bộ sưu tập.",
    img: ASSETS.bag6,
  },
];

export interface NodeDef {
  id: string;
  name: string;
  nameVi: string;
  bg: string;
  // hotspots as % of stage (only for shelf)
  hotspots: { x: number; y: number; product: number }[];
  // waypoints to other nodes as % of stage
  waypoints: { x: number; y: number; to: number; label: string; labelVi: string }[];
  // minimap room rect (x,y,w,h in 0..160 / 0..120)
  room: { x: number; y: number; w: number; h: number };
  // facing angle for viewing cone (deg)
  facing: number;
}

export const NODES: NodeDef[] = [
  {
    id: "entrance",
    name: "Entrance",
    nameVi: "Lối vào",
    bg: ASSETS.entrance,
    hotspots: [],
    waypoints: [{ x: 50, y: 78, to: 1, label: "Enter the store", labelVi: "Vào cửa hàng" }],
    room: { x: 6, y: 40, w: 30, h: 50 },
    facing: 90,
  },
  {
    id: "shelf",
    name: "Bag Shelf",
    nameVi: "Kệ túi",
    bg: ASSETS.shelf,
    hotspots: [
      { x: 18, y: 52, product: 0 },
      { x: 34, y: 52, product: 1 },
      { x: 50, y: 52, product: 2 },
      { x: 66, y: 52, product: 3 },
      { x: 30, y: 80, product: 4 },
      { x: 56, y: 80, product: 5 },
    ],
    waypoints: [
      { x: 16, y: 90, to: 0, label: "Back to entrance", labelVi: "Về lối vào" },
      { x: 84, y: 90, to: 2, label: "To workshop", labelVi: "Đến xưởng" },
    ],
    room: { x: 42, y: 40, w: 36, h: 50 },
    facing: 0,
  },
  {
    id: "workshop",
    name: "Workshop",
    nameVi: "Xưởng",
    bg: ASSETS.workshop,
    hotspots: [],
    waypoints: [
      { x: 16, y: 82, to: 1, label: "Back to shelf", labelVi: "Về kệ túi" },
      { x: 84, y: 82, to: 3, label: "To heritage wall", labelVi: "Đến tường di sản" },
    ],
    room: { x: 82, y: 40, w: 28, h: 50 },
    facing: 180,
  },
  {
    id: "heritage",
    name: "Heritage Wall",
    nameVi: "Tường di sản",
    bg: ASSETS.heritage,
    hotspots: [],
    waypoints: [{ x: 50, y: 82, to: 2, label: "Back to workshop", labelVi: "Về xưởng" }],
    room: { x: 42, y: 6, w: 52, h: 28 },
    facing: 0,
  },
];

// minimal inline SVG icon set
export function icon(name: string, size = 22): string {
  const s = size;
  const p: Record<string, string> = {
    pin: `<circle cx="12" cy="10" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="10" r="2.4" fill="currentColor"/>`,
    walk: `<path d="M10 3c0 0 4 5 4 9a4 4 0 0 1-8 0c0-2 2-3 2-5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 14v7M9 21h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,
    map: `<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 10h18M9 5v14" stroke="currentColor" stroke-width="1.6"/>`,
    eye: `<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/>`,
    close: `<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`,
    cart: `<path d="M3 4h2l2 11h10l2-7H6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="9" cy="19" r="1.6" fill="currentColor"/><circle cx="16" cy="19" r="1.6" fill="currentColor"/>`,
    bag: `<path d="M6 8h12l-1 12H7L6 8z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9 8a3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
    rotate: `<path d="M21 12a9 9 0 1 1-3-6.7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M21 3v4h-4" fill="none" stroke="currentColor" stroke-width="1.6"/>`,
    zoom: `<circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M21 21l-5-5M8 11h6M11 8v6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,
    book: `<rect x="4" y="4" width="16" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 4v16M4 9h4" stroke="currentColor" stroke-width="1.6"/>`,
    check: `<path d="M5 12l5 5L19 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    arrow: `<path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`,
  };
  return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" aria-hidden="true">${p[name] ?? ""}</svg>`;
}
