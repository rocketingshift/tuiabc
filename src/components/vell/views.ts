// VELL — tune, DNA, body, personality, story views (prototype methods).
import { Vell } from "./core";
import { H, LOOKS, IDENTITIES, TRAITS, FILTERS, icon } from "./data";

const TUNE_CONTENT: Record<string, any> = {
  face: {
    sliders: ["Smile", "Jawline", "Freckles"],
    presets: ["Soft", "Defined", "Natural", "Sculpted"],
  },
  hair: {
    sliders: ["Volume", "Shine"],
    presets: ["High bun", "Low bun", "Long straight", "Bob", "Ponytail"],
    swatches: ["#14110f", "#3b2a20", "#6b4a35", "#a07c5a", "#d9c3a1"],
  },
  makeup: {
    sliders: ["Blush", "Lip tint", "Glow"],
    presets: ["No-makeup", "Glass skin", "Soft glam", "Editorial"],
    swatches: ["#e8b4a8", "#d98c8c", "#b5525e", "#8e3c4a"],
  },
  acc: {
    multi: ["Gold hoops", "Silver chain", "Shoulder bag", "Sunglasses", "Watch", "Hair clip"],
  },
  tattoos: {
    sliders: ["Opacity"],
    presets: ["None", "Fine line", "Floral", "Script", "Minimal dots"],
  },
  details: {
    sliders: ["Skin texture", "Fabric detail", "Lighting softness"],
    presets: ["Studio", "Natural", "Cinematic"],
  },
};
const TUNE_LABEL: Record<string, string> = {
  face: "Face",
  hair: "Hair",
  makeup: "Makeup",
  acc: "Accessories",
  tattoos: "Tattoos",
  details: "Details",
};

Vell.prototype.showTune = function (this: Vell, key: string) {
  this.$("tuneHead").innerHTML =
    `${TUNE_LABEL[key]} <span class="note">changes re-render the model</span>`;
  const body = this.$("tuneBody");
  const st = this.tuneState[key] || {};
  const c = TUNE_CONTENT[key]!;
  let html = "";
  if (c.swatches) {
    html += `<div class="swatches">`;
    c.swatches.forEach((col: string, i: number) => {
      html += `<div class="sw ${st.swatch === i ? "on" : ""}" data-sw="${i}" style="background:${col}"></div>`;
    });
    html += `</div>`;
  }
  if (c.presets) {
    html += `<div class="opts">`;
    c.presets.forEach((p: string) => {
      html += `<button class="opt ${st.preset === p ? "on" : ""}" data-preset="${p}">${p}</button>`;
    });
    html += `</div>`;
  }
  if (c.sliders) {
    html += `<div class="sliders">`;
    c.sliders.forEach((s: string) => {
      const v = st[s] ?? 50;
      html += `<div class="slider"><div class="srow"><span>${s}</span><b>${v}</b></div><input type="range" min="0" max="100" value="${v}" data-sl="${s}" style="--p:${v}%"></div>`;
    });
    html += `</div>`;
  }
  if (c.multi) {
    html += `<div class="opts" style="margin-top:14px"><div style="width:100%;font-size:13px;color:var(--ink-3);margin-bottom:4px">Add items</div>`;
    c.multi.forEach((m: string) => {
      const on = (st.items || []).includes(m);
      html += `<button class="opt ${on ? "on" : ""}" data-multi="${m}">${m}</button>`;
    });
    html += `</div>`;
  }
  body.innerHTML = html;
  this.showView("tune");

  body.querySelectorAll(".sw").forEach((el) =>
    el.addEventListener("click", () => {
      st.swatch = Number(this.ds(el as HTMLElement, "sw"));
      body
        .querySelectorAll(".sw")
        .forEach((s) =>
          s.classList.toggle("on", Number(this.ds(s as HTMLElement, "sw")) === st.swatch),
        );
      this.rescan();
    }),
  );
  body.querySelectorAll(".opt[data-preset]").forEach((el) =>
    el.addEventListener("click", () => {
      st.preset = this.ds(el as HTMLElement, "preset");
      body
        .querySelectorAll(".opt[data-preset]")
        .forEach((p) =>
          p.classList.toggle("on", this.ds(p as HTMLElement, "preset") === st.preset),
        );
      this.rescan();
      this.toast(`${TUNE_LABEL[key]}: ${st.preset}`);
    }),
  );
  body.querySelectorAll("input[type=range]").forEach((el) => {
    const inp = el as HTMLInputElement;
    el.addEventListener("input", () => {
      const sl = inp.getAttribute("data-sl") || "";
      if (sl) st[sl] = Number(inp.value);
      (el as HTMLElement).style.setProperty("--p", `${inp.value}%`);
      (el.parentElement!.querySelector("b") as HTMLElement).textContent = inp.value;
      this.applyTuneFx();
    });
    el.addEventListener("change", () => this.rescan());
  });
  body.querySelectorAll(".opt[data-multi]").forEach((el) =>
    el.addEventListener("click", () => {
      const m = this.ds(el as HTMLElement, "multi");
      st.items = st.items || [];
      if (st.items.includes(m)) st.items = st.items.filter((x: string) => x !== m);
      else st.items.push(m);
      el.classList.toggle("on", st.items.includes(m));
      this.rescan();
      this.toast(st.items.includes(m) ? `Added ${m}` : `Removed ${m}`);
    }),
  );
};

// DNA
Vell.prototype.drawHelix = function (this: Vell) {
  const svg = this.$("helix") as unknown as SVGSVGElement;
  if (this.helixRAF) cancelAnimationFrame(this.helixRAF);
  const cx = 150;
  const baseY = 10;
  const total = 26;
  const rung = 11;
  let html = "";
  for (let i = 0; i < total; i++) {
    const y = baseY + i * rung;
    const x1 = cx + Math.sin(i * 0.42 + this.helixT) * 38;
    const x2 = cx - Math.sin(i * 0.42 + this.helixT) * 38;
    const depth = (Math.sin(i * 0.42 + this.helixT) + 1) / 2;
    const r = 2 + depth * 2.4;
    const a = 0.4 + depth * 0.6;
    const ra = 0.15 + depth * 0.25;
    html += `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="white" stroke-opacity="${ra}"/>`;
    html += `<circle cx="${x1}" cy="${y}" r="${r}" fill="white" fill-opacity="${a}"/>`;
    html += `<circle cx="${x2}" cy="${y}" r="${r}" fill="white" fill-opacity="${a}"/>`;
  }
  svg.innerHTML = html;
  this.helixT += 0.03;
  this.helixRAF = requestAnimationFrame(() => this.drawHelix());
};

Vell.prototype.renderDnaRows = function (this: Vell) {
  const id = IDENTITIES[this.identityIdx]!;
  const seed = `VL-0${400 + this.identityIdx * 37}-KR`;
  this.$("dnaRows").innerHTML = `
    <div class="r"><span>Seed</span><span>${seed}</span></div>
    <div class="r"><span>Heritage</span><span>Korean</span></div>
    <div class="r"><span>Age</span><span>${id[1]}</span></div>
    <div class="r"><span>Eye colour</span><span>Dark brown</span></div>
    <div class="r"><span>Hair</span><span>Black · high bun</span></div>`;
};

// Body
Vell.prototype.renderBody = function (this: Vell) {
  const body = this.$("bodyBody");
  body.innerHTML = `
    <div class="sliders" style="margin-top:14px">
      <div class="slider"><div class="srow"><span>Height (cm)</span><b id="bh">${this.S.height}</b></div><input type="range" id="heightSlider" min="150" max="185" value="${this.S.height}" style="--p:${((this.S.height - 150) / 35) * 100}%"></div>
      <div class="slider"><div class="srow"><span>Build</span><b id="bb">${this.S.build}</b></div><input type="range" id="buildSlider" min="0" max="100" value="${this.S.build}" style="--p:${this.S.build}%"></div>
    </div>
    <div style="margin-top:16px;font-size:13px;color:var(--ink-3)">Posture</div>
    <div class="opts" style="margin-top:8px">
      <button class="opt ${this.bodyPosture === "Relaxed" ? "on" : ""}" data-post="Relaxed">Relaxed</button>
      <button class="opt ${this.bodyPosture === "Confident" ? "on" : ""}" data-post="Confident">Confident</button>
      <button class="opt ${this.bodyPosture === "Editorial" ? "on" : ""}" data-post="Editorial">Editorial</button>
    </div>
    <div style="margin-top:16px;font-size:13px;color:var(--ink-3)">Framing</div>
    <div class="opts" style="margin-top:8px">
      <button class="opt framing ${this.framing === "full" ? "on" : ""}" data-framing="full">Full body</button>
      <button class="opt framing ${this.framing === "mid" ? "on" : ""}" data-framing="mid">Mid shot</button>
      <button class="opt framing ${this.framing === "portrait" ? "on" : ""}" data-framing="portrait">Portrait</button>
    </div>`;
  const hs = this.$("heightSlider") as HTMLInputElement;
  const bs = this.$("buildSlider") as HTMLInputElement;
  hs.addEventListener("input", () => {
    this.S.height = Number(hs.value);
    this.modelInner.style.setProperty("--height", String(1 + ((this.S.height - 168) / 168) * 0.9));
    this.$("bh").textContent = String(this.S.height);
    hs.style.setProperty("--p", `${((this.S.height - 150) / 35) * 100}%`);
  });
  hs.addEventListener("change", () => this.commit());
  bs.addEventListener("input", () => {
    this.S.build = Number(bs.value);
    this.modelInner.style.setProperty("--build", String(1 + ((this.S.build - 50) / 50) * 0.07));
    this.$("bb").textContent = String(this.S.build);
    bs.style.setProperty("--p", `${this.S.build}%`);
  });
  bs.addEventListener("change", () => this.commit());
  body.querySelectorAll("[data-post]").forEach((el) =>
    el.addEventListener("click", () => {
      this.bodyPosture = this.ds(el as HTMLElement, "post");
      body
        .querySelectorAll("[data-post]")
        .forEach((p) =>
          p.classList.toggle("on", this.ds(p as HTMLElement, "post") === this.bodyPosture),
        );
      this.rescan();
    }),
  );
  body
    .querySelectorAll("[data-framing]")
    .forEach((el) =>
      el.addEventListener("click", () =>
        this.setFraming(this.ds(el as HTMLElement, "framing") as any),
      ),
    );
};

// Personality
const traitVal = (t: string) => {
  let h = 0;
  for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 1000;
  return 30 + (h % 65);
};

Vell.prototype.drawRadar = function (this: Vell) {
  const svg = this.$("radar") as unknown as SVGSVGElement;
  const cx = 125,
    cy = 105,
    R = 78;
  const axes = ["Openness", "Energy", "Warmth", "Focus", "Humour"];
  const sel = this.traitsSel;
  const vals: Record<string, number> = {
    Openness: this.radarOpen,
    Energy: this.radarEnergy,
    Warmth: traitVal(sel[0] || "Calm"),
    Focus: traitVal(sel[1] || "Driven"),
    Humour: traitVal(sel[2] || "Witty"),
  };
  let html = "";
  for (let g = 1; g <= 4; g++) {
    const r = (R * g) / 4;
    let pts = "";
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      pts += `${cx + Math.cos(a) * r},${cy + Math.sin(a) * r} `;
    }
    html += `<polygon points="${pts}" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="1"/>`;
  }
  let vpts = "";
  axes.forEach((ax, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const r = (R * vals[ax]!) / 100;
    vpts += `${cx + Math.cos(a) * r},${cy + Math.sin(a) * r} `;
  });
  html += `<polygon points="${vpts}" fill="rgba(255,255,255,.28)" stroke="white" stroke-width="1.5"/>`;
  axes.forEach((ax, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const lx = cx + Math.cos(a) * (R + 16);
    const ly = cy + Math.sin(a) * (R + 16) + 4;
    html += `<text x="${lx}" y="${ly}" fill="rgba(255,255,255,.7)" font-size="11" text-anchor="middle">${ax}</text>`;
  });
  svg.innerHTML = html;
};

Vell.prototype.renderTraits = function (this: Vell) {
  const t = this.$("traits");
  t.innerHTML = "";
  TRAITS.forEach((tr) => {
    const el = document.createElement("button");
    el.className = "trait" + (this.traitsSel.includes(tr) ? " on" : "");
    el.textContent = tr;
    el.addEventListener("click", () => {
      if (this.traitsSel.includes(tr)) {
        if (this.traitsSel.length > 1) this.traitsSel = this.traitsSel.filter((x) => x !== tr);
      } else {
        this.traitsSel.push(tr);
        if (this.traitsSel.length > 3) this.traitsSel.shift();
      }
      this.renderTraits();
      this.drawRadar();
    });
    t.appendChild(el);
  });
};

Vell.prototype.renderPersSliders = function (this: Vell) {
  const s = this.$("persSliders");
  s.innerHTML = `
    <div class="slider"><div class="srow"><span>Openness</span><b>${this.radarOpen}</b></div><input type="range" min="30" max="94" value="${this.radarOpen}" data-ax="Openness" style="--p:${((this.radarOpen - 30) / 64) * 100}%"></div>
    <div class="slider"><div class="srow"><span>Energy</span><b>${this.radarEnergy}</b></div><input type="range" min="30" max="94" value="${this.radarEnergy}" data-ax="Energy" style="--p:${((this.radarEnergy - 30) / 64) * 100}%"></div>`;
  s.querySelectorAll("input").forEach((el) =>
    el.addEventListener("input", () => {
      const v = Number((el as HTMLInputElement).value);
      const ax = (el as HTMLInputElement).getAttribute("data-ax") || "";
      if (ax === "Openness") this.radarOpen = v;
      if (ax === "Energy") this.radarEnergy = v;
      (el as HTMLElement).style.setProperty("--p", `${((v - 30) / 64) * 100}%`);
      (el.parentElement!.querySelector("b") as HTMLElement).textContent = String(v);
      this.drawRadar();
    }),
  );
};

// Story
Vell.prototype.startStory = function (this: Vell) {
  const box = this.$("storyBox");
  const id = IDENTITIES[this.identityIdx]!;
  const name = id[0];
  const city = id[2].replace(", KR", "");
  const lookName = LOOKS[this.S.look]!.name.toLowerCase();
  const tt = this.traitsSel;
  const text = `${name} is ${this.S.height} cm of ${tt[0] || "calm"} energy from ${city}. Mornings start with a long walk along the river in her ${lookName} look; friends call her ${tt[1] || "curious"} and a little ${tt[2] || "gentle"}. She collects film cameras, keeps a sketchbook of strangers' outfits, and is saving for a studio of her own.`;
  box.innerHTML = "";
  let i = 0;
  if (this.storyTimer) clearInterval(this.storyTimer);
  const span = document.createElement("span");
  const caret = document.createElement("span");
  caret.className = "caret";
  box.appendChild(span);
  box.appendChild(caret);
  this.storyTimer = setInterval(() => {
    if (i < text.length) {
      span.textContent += text[i]!;
      i += 2;
      if (i > text.length) i = text.length;
    } else {
      if (this.storyTimer) clearInterval(this.storyTimer);
    }
  }, 22);
};

// Filter thumbnails + dropdown
Vell.prototype.renderThumbs = function (this: Vell) {
  const wrap = this.$("thumbs");
  wrap.innerHTML = "";
  FILTERS.forEach((f, i) => {
    const th = document.createElement("div");
    th.className = "thumb" + (i === this.S.grade ? " on" : "");
    (th.dataset as Record<string, string>)["idx"] = String(i);
    const k = 64 / 360;
    const url = H(LOOKS[this.S.look]!.file, 1000);
    th.style.backgroundImage = `url("${url}")`;
    th.style.backgroundSize = `${1360 * k}px ${2048 * k}px`;
    th.style.backgroundPosition = `${-500 * k}px ${-46 * k}px`;
    th.style.filter = f.grade === "none" ? "none" : f.grade;
    th.innerHTML = `<i style="background:${f.tint === "transparent" ? "transparent" : f.tint}"></i>`;
    th.addEventListener("click", () => {
      this.S.grade = i;
      this.applyGrade();
      this.commit();
    });
    wrap.appendChild(th);
  });
};

Vell.prototype.buildDDList = function (this: Vell) {
  const list = this.$("ddList");
  list.innerHTML = "";
  FILTERS.forEach((f, i) => {
    const b = document.createElement("button");
    b.textContent = f.name;
    b.addEventListener("click", () => {
      this.S.grade = i;
      this.applyGrade();
      this.commit();
      this.ddOpen = false;
      list.classList.remove("open");
      (this.$("ddBtn").querySelector("svg") as unknown as HTMLElement).style.transform = "none";
    });
    list.appendChild(b);
  });
};

// Identity shuffle
Vell.prototype.shuffleIdentity = function (this: Vell) {
  this.identityIdx = (this.identityIdx + 1) % IDENTITIES.length;
  const id = IDENTITIES[this.identityIdx]!;
  const nameEl = this.$("pnameSpan");
  const finalName = id[0];
  let frame = 0;
  const scramble = () => {
    if (frame < 14) {
      nameEl.textContent = finalName
        .split("")
        .map((c) =>
          c !== " " && Math.random() > 0.5
            ? String.fromCharCode(97 + Math.floor(Math.random() * 26))
            : c,
        )
        .join("");
      frame++;
      requestAnimationFrame(scramble);
    } else {
      nameEl.textContent = finalName;
    }
  };
  scramble();
  this.$("pAge").textContent = id[1];
  this.$("pCity").textContent = id[2];
  this.$("pTemp").textContent = id[3];
  this.renderDnaRows();
};
