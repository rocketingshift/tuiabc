// VELL — save, library, randomize (prototype methods).
import { Vell } from "./core";
import { H, LOOKS, FILTERS } from "./data";

Vell.prototype.openLib = function (this: Vell) {
  this.libOpen = true;
  this.$("lib").classList.add("open");
};

Vell.prototype.closeLib = function (this: Vell) {
  this.libOpen = false;
  this.$("lib").classList.remove("open");
};

Vell.prototype.renderLib = function (this: Vell) {
  const row = this.$("libRow");
  this.$("libNote").textContent = `${this.saved.length} saved`;
  if (this.saved.length === 0) {
    row.innerHTML = `<span id="libEmpty">Save a look to start your library.</span>`;
    return;
  }
  row.innerHTML = "";
  this.saved.forEach((lk) => {
    const card = document.createElement("div");
    card.className = "libCard pop";
    card.style.backgroundImage = `url("${H(LOOKS[lk]!.file, 360)}")`;
    card.addEventListener("click", () => {
      this.showLook(lk, true);
      this.commit();
    });
    row.appendChild(card);
  });
};

Vell.prototype.saveLook = function (this: Vell) {
  const shine = this.$("saveBtn").querySelector(".shine") as HTMLElement;
  shine.classList.remove("go");
  void shine.offsetWidth;
  shine.classList.add("go");
  this.openLib();
  const flyer = document.createElement("div");
  flyer.className = "flyer";
  flyer.style.backgroundImage = `url("${H(LOOKS[this.S.look]!.file, 1000)}")`;
  const wrap = this.modelWrap.getBoundingClientRect();
  const stageRect = this.stage.getBoundingClientRect();
  const scale = stageRect.width / 1600;
  flyer.style.width = `${wrap.width * 0.5 * scale}px`;
  flyer.style.height = `${wrap.height * scale}px`;
  flyer.style.left = `${wrap.left + wrap.width * 0.25 - stageRect.left}px`;
  flyer.style.top = `${wrap.top - stageRect.top}px`;
  flyer.style.filter =
    FILTERS[this.S.grade]!.grade === "none" ? "none" : FILTERS[this.S.grade]!.grade;
  this.stage.appendChild(flyer);
  const libRow = this.$("libRow").getBoundingClientRect();
  const tx = libRow.left - stageRect.left + this.saved.length * 80;
  const ty = libRow.top - stageRect.top;
  flyer.style.transition = "all .8s cubic-bezier(.7,0,.2,1)";
  requestAnimationFrame(() => {
    flyer.style.left = `${tx}px`;
    flyer.style.top = `${ty}px`;
    flyer.style.width = "72px";
    flyer.style.height = "104px";
  });
  setTimeout(() => {
    flyer.remove();
    this.saved.push(this.S.look);
    this.renderLib();
    this.setBadge("bagB", this.saved.length);
    this.toast("Saved to library");
  }, 860);
};

Vell.prototype.randomize = function (this: Vell) {
  const rIcon = this.$("rand").querySelector("svg") as HTMLElement | null;
  const cur = rIcon ? parseFloat((rIcon.style.transform || "").replace(/[^0-9.-]/g, "") || "0") : 0;
  if (rIcon) rIcon.style.transform = `rotate(${cur + 360}deg)`;
  const cards = this.$$("#grid .card");
  let step = 0;
  let delay = 50;
  const roulette = () => {
    cards.forEach((c) => c.classList.remove("on"));
    const pick = cards[Math.floor(Math.random() * cards.length)]!;
    pick.classList.add("on");
    step++;
    if (step < 12) {
      delay += 8;
      setTimeout(roulette, delay);
    } else {
      let nl = this.S.look;
      while (nl === this.S.look) nl = Math.floor(Math.random() * LOOKS.length);
      this.S.grade = Math.floor(Math.random() * 4);
      this.S.real = 55 + Math.floor(Math.random() * 45);
      this.applyGrade();
      this.applyReal();
      this.showLook(nl, true);
      this.commit();
    }
  };
  roulette();
};
