// VELL — grid, chips, accordion, tabs, side menu (prototype methods).
import { Vell } from "./core";
import { H, LOOKS, CATS, icon } from "./data";

const TAB_VIEW: Record<string, string> = {
  style: "outfits",
  dna: "dna",
  body: "body",
  personality: "personality",
  story: "story",
};

Vell.prototype.buildGrid = function (this: Vell) {
  const grid = this.$("grid");
  grid.innerHTML = "";
  LOOKS.forEach((l, i) => {
    const card = document.createElement("div");
    card.className = "card" + (i === this.S.look ? " on" : "");
    (card.dataset as Record<string, string>)["idx"] = String(i);
    card.innerHTML = `<div class="im" style="background-image:url('${H(l.file, 360)}')"></div><div class="tag">${l.name}</div><div class="fav">${icon("heart", 14)}</div>`;
    let clickT: ReturnType<typeof setTimeout> | null = null;
    card.addEventListener("click", () => {
      if (clickT) clearTimeout(clickT);
      clickT = setTimeout(() => this.pickLook(i), 220);
    });
    card.addEventListener("dblclick", () => {
      if (clickT) clearTimeout(clickT);
      this.toggleFav(i);
    });
    grid.appendChild(card);
  });
};
void 0;

Vell.prototype.pickLook = function (this: Vell, i: number) {
  if (i === this.S.look) return;
  this.showLook(i, true);
  this.commit();
};

Vell.prototype.toggleFav = function (this: Vell, i: number) {
  if (this.favs.has(i)) this.favs.delete(i);
  else this.favs.add(i);
  this.updateFavHeart();
  this.toast(this.favs.has(i) ? "Added to favourites" : "Removed from favourites");
};

Vell.prototype.buildChips = function (this: Vell) {
  const chips = this.$("chips");
  chips.innerHTML = "";
  CATS.forEach((c) => {
    const el = document.createElement("div");
    el.className = "chip" + (c.key === this.catFilter ? " on" : "");
    (el.dataset as Record<string, string>)["cat"] = c.key;
    el.innerHTML = `<div class="tile">${icon(c.icon, 24)}</div><div class="lbl">${c.label}</div>`;
    el.addEventListener("click", () => this.filterCat(c.key));
    chips.appendChild(el);
  });
};

Vell.prototype.filterCat = function (this: Vell, cat: string) {
  this.catFilter = cat;
  this.$$("#chips .chip").forEach((el) => el.classList.toggle("on", this.ds(el, "cat") === cat));
  const cards = this.$$("#grid .card");
  let delay = 0;
  cards.forEach((card) => {
    const idx = Number(this.ds(card, "idx"));
    const match = cat === "all" || LOOKS[idx]!.cat === cat;
    if (match) {
      card.style.display = "";
      card.classList.remove("out", "in");
      void card.offsetWidth;
      card.style.animationDelay = `${delay}ms`;
      card.classList.add("in");
      delay += 45;
    } else {
      card.classList.add("out");
      setTimeout(() => {
        if (this.catFilter !== "all" && LOOKS[idx]!.cat !== this.catFilter)
          card.style.display = "none";
      }, 300);
    }
  });
};

// Accordion
const ACC_KEYS = ["tops", "bottoms", "full", "shoes", "acc"];
const ACC_LABELS = ["TOPS", "BOTTOMS", "FULL BODY", "SHOES", "ACCESSORIES"];

Vell.prototype.renderAcc = function (this: Vell) {
  const acc = this.$("acc");
  acc.innerHTML = "";
  const look = LOOKS[this.S.look];
  ACC_KEYS.forEach((key, ri) => {
    const pieces = (look as any)[key];
    const row = document.createElement("div");
    row.className = "row" + (this.openAcc === ri ? " open" : "");
    row.innerHTML = `
      <button class="rh"><span>${ACC_LABELS[ri]} ${pieces.length ? "· " + pieces.length : ""}</span><span class="chev">${icon("chevron", 16)}</span></button>
      <div class="rb"><div class="rbi"></div></div>`;
    const rbi = row.querySelector(".rbi") as HTMLElement;
    if (pieces.length === 0) {
      rbi.innerHTML = `<div class="item" style="color:var(--ink-3)">Nothing in this look</div>`;
    } else {
      pieces.forEach((p: [string, string, number]) => {
        const [name, color, price] = p;
        const id = `${this.S.look}-${key}-${name}`;
        const inCart = this.cart.has(id);
        const it = document.createElement("div");
        it.className = "item";
        it.innerHTML = `<span>${name}</span><span class="col">${color}</span><span class="pr">$${price}</span><button class="add ${inCart ? "on" : ""}">${inCart ? icon("check", 16) : icon("plus", 16)}</button>`;
        it.querySelector(".add")!.addEventListener("click", () => {
          if (this.cart.has(id)) {
            this.cart.delete(id);
            this.toast("Removed from cart");
          } else {
            this.cart.add(id);
            this.toast("Added to cart");
          }
          this.setBadge("cartB", this.cart.size);
          this.renderAcc();
        });
        rbi.appendChild(it);
      });
    }
    row.querySelector(".rh")!.addEventListener("click", () => {
      this.openAccRow(this.openAcc === ri ? -1 : ri);
    });
    acc.appendChild(row);
  });
};

Vell.prototype.openAccRow = function (this: Vell, ri: number) {
  this.openAcc = ri;
  this.renderAcc();
};

// Tabs
Vell.prototype.positionTabInd = function (this: Vell) {
  const active = this.root.querySelector("#tabs button.on") as HTMLElement | null;
  const ind = this.$("tabInd");
  if (active) {
    ind.style.left = `${active.offsetLeft}px`;
    ind.style.width = `${active.offsetWidth}px`;
  }
};

Vell.prototype.setTab = function (this: Vell, tab: string) {
  this.activeTab = tab;
  this.$$("#tabs button").forEach((b) => b.classList.toggle("on", this.ds(b, "tab") === tab));
  this.positionTabInd();
  const view = TAB_VIEW[tab]!;
  this.$$("#panel .view").forEach((v) => v.classList.toggle("on", this.ds(v, "view") === view));
  const isStyle = tab === "style";
  this.$("side").classList.toggle("hide", !isStyle);
  this.$("rand").classList.toggle("hide", !isStyle);
  if (tab === "body") this.renderBody();
  if (tab === "story") this.startStory();
  if (tab === "dna") this.drawHelix();
  if (tab === "personality") this.drawRadar();
};

// Side menu
Vell.prototype.positionSideInd = function (this: Vell) {
  const active = this.root.querySelector("#side button.on") as HTMLElement | null;
  const ind = this.$("sideInd");
  if (active) ind.style.top = `${active.offsetTop}px`;
};

Vell.prototype.setSide = function (this: Vell, key: string) {
  this.activeSide = key;
  this.$$("#side button").forEach((b) => b.classList.toggle("on", this.ds(b, "side") === key));
  this.positionSideInd();
  if (key === "outfits") {
    this.setTab("style");
    this.showView("outfits");
  } else if (key === "body") {
    this.setTab("body");
    this.renderBody();
  } else {
    this.setTab("style");
    this.showTune(key);
  }
};

Vell.prototype.showView = function (this: Vell, v: string) {
  this.$$("#panel .view").forEach((el) => el.classList.toggle("on", this.ds(el, "view") === v));
};
