// VELL — core: state, DOM helpers, model swap, history, framing.
import { H, LOOKS, FILTERS, type Piece } from "./data";

export type Snapshot = {
  look: number;
  grade: number;
  real: number;
  height: number;
  build: number;
};

export class Vell {
  root: HTMLElement;
  IMGS: HTMLImageElement[];

  S: Snapshot = { look: 0, grade: 0, real: 75, height: 168, build: 50 };
  history: Snapshot[] = [{ ...this.S }];
  hi = 0;
  framing: "full" | "mid" | "portrait" = "full";
  favs = new Set<number>();
  cart = new Set<string>();
  saved: number[] = [];
  identityIdx = 0;
  traitsSel = ["Curious", "Creative", "Gentle"];
  catFilter = "all";
  bodyPosture = "Relaxed";
  radarOpen = 60;
  radarEnergy = 70;
  libOpen = false;
  moreOpen = false;
  ddOpen = false;
  openAcc = -1;
  activeTab = "style";
  activeSide = "outfits";

  tuneState: Record<string, any> = {
    face: { Smile: 35, Jawline: 50, Freckles: 10, preset: "Soft" },
    hair: { Volume: 60, Shine: 70, preset: "High bun", swatch: 0 },
    makeup: { Blush: 30, "Lip tint": 45, Glow: 55, preset: "No-makeup", swatch: 0 },
    acc: { items: [] as string[] },
    tattoos: { Opacity: 40, preset: "None" },
    details: { "Skin texture": 70, "Fabric detail": 80, "Lighting softness": 60, preset: "Studio" },
  };

  swapToken = 0;
  toastT: ReturnType<typeof setTimeout> | null = null;
  helixT = 0;
  helixRAF: number | null = null;
  storyTimer: ReturnType<typeof setInterval> | null = null;

  bg: HTMLElement;
  grade: HTMLElement;
  tint: HTMLElement;
  modelWrap: HTMLElement;
  modelInner: HTMLElement;
  figs: HTMLElement;
  modelLayers: HTMLElement;
  scan: HTMLElement;
  hotspots: HTMLElement;
  avatar: HTMLElement;
  stage: HTMLElement;

  constructor(root: HTMLElement) {
    this.root = root;
    this.IMGS = LOOKS.map((l) => {
      const im = new Image();
      im.src = H(l.file, 1000);
      return im;
    });
    this.bg = this.$("bg");
    this.grade = this.$("grade");
    this.tint = this.$("tint");
    this.modelWrap = this.$("modelWrap");
    this.modelInner = this.$("modelInner");
    this.figs = this.$("figs");
    this.modelLayers = this.$("modelLayers");
    this.scan = this.$("scan");
    this.hotspots = this.$("hotspots");
    this.avatar = this.$("avatar");
    this.stage = this.$("stage");
  }

  $(id: string): HTMLElement {
    return this.root.querySelector(`#${id}`) as HTMLElement;
  }
  $$(sel: string): HTMLElement[] {
    return Array.from(this.root.querySelectorAll(sel)) as HTMLElement[];
  }

  toast(msg: string) {
    const t = this.$("toast");
    this.$("toastTxt").textContent = msg;
    t.classList.add("show");
    if (this.toastT) clearTimeout(this.toastT);
    this.toastT = setTimeout(() => t.classList.remove("show"), 1800);
  }

  setBadge(id: string, n: number) {
    const b = this.$(id);
    b.textContent = String(n);
    const show = n > 0;
    b.classList.toggle("show", show);
    if (show) {
      b.classList.remove("bump");
      void b.offsetWidth;
      b.classList.add("bump");
    }
  }

  applyReal() {
    const v = this.S.real;
    const k = Math.max(0, (80 - v) / 80);
    const modelF = `saturate(${1 + k * 0.9}) contrast(${1 + k * 0.25}) blur(${k * 1.4}px) brightness(${1 + k * 0.05})`;
    const bgF = `blur(${k * 5}px) saturate(${1 + k * 0.5})`;
    this.figs.style.setProperty("--real", modelF);
    this.bg.style.filter = bgF;
    this.$("realVal").textContent = `${v}%`;
    (this.$("realSlider") as HTMLInputElement).style.setProperty("--p", `${v}%`);
  }

  applyGrade() {
    const f = FILTERS[this.S.grade]!;
    this.grade.style.filter = f.grade === "none" ? "none" : f.grade;
    this.tint.style.background = f.tint;
    this.$("ddName").textContent = f.name;
    this.$$("#thumbs .thumb").forEach((el, i) => el.classList.toggle("on", i === this.S.grade));
    this.$$("#ddList button").forEach((el, i) => el.classList.toggle("on", i === this.S.grade));
  }

  ds(el: HTMLElement, key: string): string {
    return (
      el.getAttribute(`data-${key}`) ||
      (el.dataset ? (el.dataset as Record<string, string>)[key] || "" : "")
    );
  }

  faceCrop(el: HTMLElement, size: number) {
    const k = size / 360;
    const url = H(LOOKS[this.S.look]!.file, 1000);
    el.style.backgroundImage = `url("${url}")`;
    el.style.backgroundSize = `${1360 * k}px ${2048 * k}px`;
    el.style.backgroundPosition = `${-500 * k}px ${-46 * k}px`;
  }
  updateAvatar() {
    this.faceCrop(this.avatar, 98);
  }

  applyTuneFx() {
    const hair = this.tuneState["hair"] || {};
    const makeup = this.tuneState["makeup"] || {};
    const details = this.tuneState["details"] || {};
    const face = this.tuneState["face"] || {};
    const acc = this.tuneState["acc"] || {};
    const tattoos = this.tuneState["tattoos"] || {};

    let bright = 1;
    let sat = 1;
    let cont = 1;
    let sep = 0;
    let hue = 0;

    // Hair swatch tone adjustments
    const hairSw = hair.swatch ?? 0;
    const HAIR_TINTS: Record<number, { b: number; s: number; h: number; sep: number }> = {
      0: { b: 1, s: 1, h: 0, sep: 0 },
      1: { b: 1.05, s: 1.12, h: 4, sep: 0.04 },
      2: { b: 1.1, s: 1.25, h: 9, sep: 0.08 },
      3: { b: 1.16, s: 1.38, h: 18, sep: 0.14 },
      4: { b: 1.25, s: 1.48, h: 22, sep: 0.22 },
    };
    const ht = HAIR_TINTS[hairSw] || HAIR_TINTS[0]!;
    bright *= ht.b;
    sat *= ht.s;
    hue += ht.h;
    sep += ht.sep;

    // Hair sliders & presets
    const shine = (hair.Shine ?? 70) - 70;
    bright += shine * 0.0035;
    cont += shine * 0.0025;
    const vol = (hair.Volume ?? 60) - 60;
    cont += vol * 0.002;

    // Makeup
    const glow = (makeup.Glow ?? 55) - 55;
    bright += glow * 0.003;
    const blush = (makeup.Blush ?? 30) - 30;
    sat += blush * 0.007;
    const lip = (makeup["Lip tint"] ?? 45) - 45;
    sat += lip * 0.006;

    // Makeup swatch
    const mkSw = makeup.swatch ?? 0;
    if (mkSw === 1) sat *= 1.1;
    else if (mkSw === 2) {
      sat *= 1.2;
      cont *= 1.08;
    } else if (mkSw === 3) {
      sat *= 1.28;
      cont *= 1.12;
      bright *= 0.95;
    }

    // Face sliders
    const smile = (face.Smile ?? 35) - 35;
    const jaw = (face.Jawline ?? 50) - 50;
    cont += jaw * 0.003;
    bright += smile * 0.002;

    // Details sliders
    const skinTex = (details["Skin texture"] ?? 70) - 70;
    cont += skinTex * 0.003;
    const fab = (details["Fabric detail"] ?? 80) - 80;
    cont += fab * 0.003;
    const light = (details["Lighting softness"] ?? 60) - 60;
    bright += light * 0.0025;

    const fx = `brightness(${bright.toFixed(3)}) saturate(${sat.toFixed(3)}) contrast(${cont.toFixed(3)})${sep > 0 ? ` sepia(${sep.toFixed(2)})` : ""}${hue !== 0 ? ` hue-rotate(${hue}deg)` : ""}`;
    this.modelInner.style.setProperty("--tune-fx", fx);

    // Render interactive visual overlays (Makeup blush/lip, Face freckles, Tattoos, Accessories)
    this.renderOverlays();
  }

  renderOverlays() {
    if (!this.modelLayers) return;
    const face = this.tuneState["face"] || {};
    const makeup = this.tuneState["makeup"] || {};
    const tattoos = this.tuneState["tattoos"] || {};
    const acc = this.tuneState["acc"] || {};

    const blush = (makeup.Blush ?? 30) / 100;
    const lip = (makeup["Lip tint"] ?? 45) / 100;
    const glow = (makeup.Glow ?? 55) / 100;
    const freckles = (face.Freckles ?? 10) / 100;
    const tatOpacity = tattoos.preset !== "None" ? (tattoos.Opacity ?? 40) / 100 : 0;
    const items: string[] = acc.items || [];

    const MK_COLORS: Record<number, string> = {
      0: "232,180,168",
      1: "217,140,140",
      2: "181,82,94",
      3: "142,60,74",
    };
    const mkCol = MK_COLORS[makeup.swatch ?? 0] || "217,140,140";

    let html = "";

    // 1. Blush overlays on cheeks (positioned around model's face center ≈ 50%, top ≈ 12%)
    if (blush > 0.05) {
      const bAlpha = Math.min(0.65, blush * 0.7);
      html += `
        <div class="modelOverlay" style="left:44%;top:11%;width:22px;height:14px;border-radius:50%;background:radial-gradient(circle, rgba(${mkCol},${bAlpha}) 0%, transparent 75%);filter:blur(3px);"></div>
        <div class="modelOverlay" style="left:53.5%;top:11%;width:22px;height:14px;border-radius:50%;background:radial-gradient(circle, rgba(${mkCol},${bAlpha}) 0%, transparent 75%);filter:blur(3px);"></div>
      `;
    }

    // 2. Lip tint overlay (mouth center ≈ 48.5%, top ≈ 14.2%)
    if (lip > 0.05) {
      const lAlpha = Math.min(0.75, lip * 0.75);
      html += `
        <div class="modelOverlay" style="left:48%;top:13.8%;width:16px;height:7px;border-radius:40%;background:radial-gradient(ellipse at center, rgba(${mkCol},${lAlpha}) 20%, transparent 80%);filter:blur(1px);mix-blend-mode:multiply;"></div>
      `;
    }

    // 3. Freckles on bridge of nose & cheekbones
    if (freckles > 0.12) {
      const fAlpha = Math.min(0.8, freckles * 0.85);
      html += `
        <svg class="modelOverlay" style="left:46%;top:11%;width:34px;height:14px;opacity:${fAlpha};" viewBox="0 0 34 14">
          <circle cx="5" cy="6" r="0.8" fill="#5a3d28"/>
          <circle cx="9" cy="4" r="0.7" fill="#6b4a35"/>
          <circle cx="12" cy="7" r="0.9" fill="#5a3d28"/>
          <circle cx="15" cy="5" r="0.7" fill="#6b4a35"/>
          <circle cx="17" cy="8" r="0.8" fill="#5a3d28"/>
          <circle cx="20" cy="5" r="0.9" fill="#6b4a35"/>
          <circle cx="23" cy="7" r="0.7" fill="#5a3d28"/>
          <circle cx="26" cy="4" r="0.8" fill="#6b4a35"/>
          <circle cx="30" cy="6" r="0.7" fill="#5a3d28"/>
        </svg>
      `;
    }

    // 4. Glow highlight (high cheekbones + nose bridge)
    if (glow > 0.5) {
      const gAlpha = (glow - 0.5) * 0.5;
      html += `
        <div class="modelOverlay" style="left:49%;top:10.5%;width:8px;height:12px;border-radius:50%;background:radial-gradient(circle, rgba(255,255,255,${gAlpha}) 0%, transparent 80%);filter:blur(2px);mix-blend-mode:screen;"></div>
      `;
    }

    // 5. Tattoos on arms / collarbone
    if (tatOpacity > 0.05 && tattoos.preset !== "None") {
      const tStyle = `opacity:${Math.min(0.85, tatOpacity * 0.9)};mix-blend-mode:multiply;`;
      if (tattoos.preset === "Fine line" || tattoos.preset === "Floral") {
        // Arm / wrist tattoo
        html += `
          <svg class="modelOverlay" style="left:33%;top:38%;width:22px;height:55px;${tStyle}" viewBox="0 0 22 55">
            <path d="M11 2 Q8 15 13 28 T10 50" stroke="#1a1816" stroke-width="1.2" fill="none"/>
            <path d="M11 12 Q16 10 18 14 Q14 18 11 14" fill="#1a1816"/>
            <path d="M10 24 Q5 22 3 26 Q7 30 10 26" fill="#1a1816"/>
            <path d="M12 36 Q17 34 19 38 Q15 42 12 38" fill="#1a1816"/>
          </svg>
        `;
      } else if (tattoos.preset === "Script") {
        html += `
          <div class="modelOverlay" style="left:44%;top:20.5%;transform:rotate(-4deg);font-family:serif;font-style:italic;font-size:7px;letter-spacing:1px;color:#1a1816;${tStyle}">l'espoir</div>
        `;
      } else if (tattoos.preset === "Minimal dots") {
        html += `
          <svg class="modelOverlay" style="left:64%;top:35%;width:10px;height:30px;${tStyle}" viewBox="0 0 10 30">
            <circle cx="5" cy="5" r="1.2" fill="#1a1816"/>
            <circle cx="5" cy="14" r="1.5" fill="#1a1816"/>
            <circle cx="5" cy="23" r="1" fill="#1a1816"/>
          </svg>
        `;
      }
    }

    // 6. Accessories
    if (items.includes("Sunglasses")) {
      html += `
        <svg class="modelOverlay" style="left:43.5%;top:9.2%;width:56px;height:22px;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.45));" viewBox="0 0 56 22">
          <!-- frames -->
          <rect x="2" y="2" width="22" height="16" rx="4" fill="#121214" stroke="#2a2a2e" stroke-width="1.2"/>
          <rect x="32" y="2" width="22" height="16" rx="4" fill="#121214" stroke="#2a2a2e" stroke-width="1.2"/>
          <!-- bridge -->
          <line x1="24" y1="6" x2="32" y2="6" stroke="#2a2a2e" stroke-width="1.8"/>
          <!-- glass tint with subtle shine -->
          <path d="M5 4 L14 14" stroke="rgba(255,255,255,0.25)" stroke-width="1.2"/>
          <path d="M35 4 L44 14" stroke="rgba(255,255,255,0.25)" stroke-width="1.2"/>
        </svg>
      `;
    }
    if (items.includes("Gold hoops")) {
      html += `
        <svg class="modelOverlay" style="left:40.5%;top:11.8%;width:12px;height:18px;filter:drop-shadow(0 1px 2px rgba(0,0,0,0.4));" viewBox="0 0 12 18">
          <circle cx="6" cy="9" r="5" fill="none" stroke="#f6c86a" stroke-width="1.6"/>
        </svg>
        <svg class="modelOverlay" style="left:57%;top:11.8%;width:12px;height:18px;filter:drop-shadow(0 1px 2px rgba(0,0,0,0.4));" viewBox="0 0 12 18">
          <circle cx="6" cy="9" r="5" fill="none" stroke="#f6c86a" stroke-width="1.6"/>
        </svg>
      `;
    }
    if (items.includes("Silver chain")) {
      html += `
        <svg class="modelOverlay" style="left:46.5%;top:19.5%;width:30px;height:24px;filter:drop-shadow(0 1px 2px rgba(0,0,0,0.3));" viewBox="0 0 30 24">
          <path d="M3 2 Q15 22 27 2" fill="none" stroke="#dcdde1" stroke-width="1.4" stroke-dasharray="2,1"/>
        </svg>
      `;
    }
    if (items.includes("Watch")) {
      html += `
        <svg class="modelOverlay" style="left:33%;top:46%;width:16px;height:14px;filter:drop-shadow(0 1px 2px rgba(0,0,0,0.35));" viewBox="0 0 16 14">
          <rect x="2" y="1" width="12" height="12" rx="2" fill="#202022" stroke="#d4af37" stroke-width="1"/>
          <circle cx="8" cy="7" r="3.5" fill="#fff"/>
        </svg>
      `;
    }
    if (items.includes("Hair clip")) {
      html += `
        <svg class="modelOverlay" style="left:54%;top:2.8%;width:16px;height:10px;filter:drop-shadow(0 1px 2px rgba(0,0,0,0.3));" viewBox="0 0 16 10">
          <ellipse cx="8" cy="5" rx="7" ry="3.5" fill="#f8e7b9" stroke="#d4af37" stroke-width="0.8"/>
        </svg>
      `;
    }
    if (items.includes("Shoulder bag")) {
      html += `
        <svg class="modelOverlay" style="left:27%;top:24%;width:42px;height:82px;filter:drop-shadow(0 4px 10px rgba(0,0,0,0.4));" viewBox="0 0 42 82">
          <!-- strap -->
          <path d="M22 2 Q12 18 10 42" fill="none" stroke="#1a1816" stroke-width="2.5"/>
          <!-- bag body -->
          <rect x="4" y="42" width="28" height="34" rx="6" fill="#24211e" stroke="#38332e" stroke-width="1.5"/>
          <path d="M4 42 Q18 56 32 42" fill="none" stroke="#d4af37" stroke-width="1"/>
          <circle cx="18" cy="54" r="2.5" fill="#d4af37"/>
        </svg>
      `;
    }

    this.modelLayers.innerHTML = html;
  }

  rescan() {
    this.applyTuneFx();
    this.scan.classList.remove("go");
    void this.scan.offsetWidth;
    this.scan.classList.add("go");
  }

  HS_POS: Record<string, [number, number]> = {
    tops: [60, 24],
    full: [60, 38],
    bottoms: [38, 47],
    shoes: [40, 95],
    acc: [56, 14],
  };
  HS_KEYS = ["tops", "full", "bottoms", "shoes", "acc"] as const;
  renderHotspots() {
    this.hotspots.innerHTML = "";
    const look = LOOKS[this.S.look];
    this.HS_KEYS.forEach((key) => {
      const pieces = (look as any)[key] as Piece[];
      if (!pieces || pieces.length === 0) return;
      const [px, py] = this.HS_POS[key]!;
      const hs = document.createElement("div");
      hs.className = "hotspot";
      hs.style.left = `${px}%`;
      hs.style.top = `${py}%`;
      hs.innerHTML = `<i></i><div class="tip"><b>${pieces[0]![0]}</b> · ${pieces[0]![1]} · $${pieces[0]![2]}</div>`;
      hs.addEventListener("click", () => this.openAccRow(this.HS_KEYS.indexOf(key)));
      this.hotspots.appendChild(hs);
    });
  }

  async showLook(i: number, animate = true): Promise<void> {
    const myToken = ++this.swapToken;
    this.$$("#grid .card").forEach((c, idx) => c.classList.toggle("on", Number(idx) === i));
    if (this.IMGS[i]) {
      try {
        if (typeof this.IMGS[i]!.decode === "function") {
          await this.IMGS[i]!.decode();
        }
      } catch (err) {
        console.warn("[VELL] Image decode caught:", err);
      }
    }
    if (myToken !== this.swapToken) return;
    const lookImgUrl = H(LOOKS[i]!.file, 1000);
    if (animate) {
      const fig = document.createElement("div");
      fig.className = "fig in";
      fig.style.backgroundImage = `url("${lookImgUrl}")`;
      this.figs.appendChild(fig);
      this.scan.classList.remove("go");
      void this.scan.offsetWidth;
      this.scan.classList.add("go");
      const self = this;
      fig.addEventListener("animationend", function done() {
        fig.removeEventListener("animationend", done);
        if (myToken !== self.swapToken) return;
        self.figs.querySelectorAll(".fig").forEach((f) => {
          if (f !== fig) f.remove();
        });
        fig.classList.remove("in");
        fig.style.clipPath = "inset(0 0 0 0)";
      });
    } else {
      this.figs.innerHTML = `<div class="fig" style="background-image:url('${lookImgUrl}');clip-path:inset(0 0 0 0)"></div>`;
    }
    this.S.look = i;
    this.updateAvatar();
    this.renderHotspots();
    this.renderAcc();
    this.updateFavHeart();
    this.renderThumbs();
    this.applyReal();
    this.applyTuneFx();
  }

  commit() {
    this.history = this.history.slice(0, this.hi + 1);
    this.history.push({ ...this.S });
    this.hi = this.history.length - 1;
    this.updateUndoRedo();
  }
  updateUndoRedo() {
    this.$("undoBtn").classList.toggle("dis", this.hi <= 0);
    this.$("redoBtn").classList.toggle("dis", this.hi >= this.history.length - 1);
  }
  async applySnap(snap: Snapshot, animate = true): Promise<void> {
    const lookChanged = snap.look !== this.S.look;
    this.S = { ...snap };
    this.applyReal();
    this.applyGrade();
    this.modelInner.style.setProperty("--height", String(1 + ((this.S.height - 168) / 168) * 0.9));
    this.modelInner.style.setProperty("--build", String(1 + ((this.S.build - 50) / 50) * 0.07));
    if (lookChanged) await this.showLook(this.S.look, animate);
    else {
      this.updateAvatar();
      this.renderHotspots();
      this.renderAcc();
      this.updateFavHeart();
      this.renderThumbs();
    }
    this.updateUndoRedo();
  }

  setFraming(f: "full" | "mid" | "portrait") {
    this.framing = f;
    this.modelWrap.classList.remove("full", "mid", "portrait");
    this.modelWrap.classList.add(f);
    this.$("poseLbl").textContent = f === "full" ? "Full" : f === "mid" ? "Mid" : "Portrait";
    this.$$("#viewBody .framing").forEach((el) =>
      el.classList.toggle("on", this.ds(el, "framing") === f),
    );
  }

  updateFavHeart() {
    const on = this.favs.has(this.S.look);
    this.$("heartBtn")
      .querySelector("svg")
      ?.setAttribute("fill", on ? "#fff" : "none");
    this.setBadge("heartB", this.favs.size);
    this.$$("#grid .card").forEach((c, idx) => {
      c.querySelector(".fav")?.classList.toggle("show", this.favs.has(Number(idx)));
    });
  }
}

// Methods added via prototype in other modules:
export interface Vell {
  buildGrid(): void;
  pickLook(i: number): void;
  toggleFav(i: number): void;
  buildChips(): void;
  filterCat(cat: string): void;
  renderAcc(): void;
  openAccRow(ri: number): void;
  positionTabInd(): void;
  setTab(tab: string): void;
  positionSideInd(): void;
  setSide(key: string): void;
  showView(v: string): void;
  showTune(key: string): void;
  drawHelix(): void;
  renderDnaRows(): void;
  renderBody(): void;
  drawRadar(): void;
  renderTraits(): void;
  renderPersSliders(): void;
  startStory(): void;
  renderThumbs(): void;
  buildDDList(): void;
  shuffleIdentity(): void;
  openLib(): void;
  closeLib(): void;
  renderLib(): void;
  saveLook(): void;
  randomize(): void;
}
