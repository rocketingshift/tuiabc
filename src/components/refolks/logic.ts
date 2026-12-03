// Refolks Virtual Store — wiring + init entry point.
import { NODES, PRODUCTS, ASSETS, icon, type Product } from "./data";

export function initRefolks(root: HTMLElement): () => void {
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector<T>(s);
  const $$ = <T extends Element = HTMLElement>(s: string) =>
    Array.from(root.querySelectorAll<T>(s));

  const stage = $("#stage")!;
  const bg = $("#bg")!;
  const fade = $("#node-fade")!;
  const walkVideo = $("#walkVideo") as HTMLVideoElement | null;
  const markers = $("#markers")!;
  const tabInd = $("#tabInd") as HTMLElement;
  const inspect = $("#inspect") as HTMLElement;
  const inspectBackdrop = $("#inspect-backdrop") as HTMLElement | null;
  const toastEl = $("#toast") as HTMLElement;
  const toastTxt = $("#toastTxt") as HTMLElement;
  const mmDot = $("#mmdot") as HTMLElement;
  const mmCone = $("#mmcone") as HTMLElement;
  const view360 = $("#view360") as HTMLElement;

  let current = 0;
  let framing: "full" | "mid" | "portrait" = "full";
  let cart: number[] = [];
  let transitioning = false;

  // ---- preload background + product images (browser only) ----
  const urls: string[] = [];
  NODES.forEach((n) => urls.push(n.bg));
  Object.values(ASSETS).forEach((u) => urls.push(u));
  urls.forEach((u) => {
    const im = new Image();
    im.src = u;
  });

  // ---- parallax + stage scaling ----
  const fit = () => {
    const s = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    stage.style.setProperty("--s", String(s));
  };
  fit();
  window.addEventListener("resize", fit);

  let parX = 0;
  let parY = 0;
  const onMove = (e: PointerEvent) => {
    parX = e.clientX / window.innerWidth - 0.5;
    parY = e.clientY / window.innerHeight - 0.5;
    bg.style.setProperty("--bx", `${-parX * 18}px`);
    bg.style.setProperty("--by", `${-parY * 10}px`);
  };
  window.addEventListener("pointermove", onMove);

  // ---- toast ----
  let toastTimer: ReturnType<typeof setTimeout> | undefined;
  const toast = (msg: string) => {
    toastTxt.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("on"), 1800);
  };

  // ---- badge bump ----
  const setBadge = (el: HTMLElement, count: number) => {
    el.textContent = String(count);
    if (count > 0) {
      el.classList.add("on");
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "bump .4s";
    } else {
      el.classList.remove("on");
    }
  };
  const bumpStyle = document.createElement("style");
  bumpStyle.textContent = "@keyframes bump{40%{transform:scale(1.45);}}";
  root.appendChild(bumpStyle);
  const cartB = $("#cartB") as HTMLElement;
  const lib2B = $("#lib2B") as HTMLElement;

  // ---- tab indicator ----
  const positionTab = () => {
    const btn = $$("#tabs button")[current]!;
    const rect = btn.getBoundingClientRect();
    const parent = btn.parentElement!.getBoundingClientRect();
    tabInd.style.left = `${rect.left - parent.left}px`;
    tabInd.style.width = `${rect.width}px`;
  };
  requestAnimationFrame(positionTab);
  window.addEventListener("load", positionTab);

  // ---- minimap ----
  const updateMini = () => {
    $$(".mm-room").forEach((r, i) => r.classList.toggle("now", i === current));
    const n = NODES[current]!;
    const cx = n.room.x * 1.2 + n.room.w * 0.6;
    const cy = n.room.y + n.room.h * 0.5;
    mmDot.style.left = `${cx}px`;
    mmDot.style.top = `${cy}px`;
    mmCone.style.left = `${cx - 17}px`;
    mmCone.style.top = `${cy - 17}px`;
    mmCone.style.transform = `rotate(${n.facing}deg)`;
  };
  updateMini();

  // ---- markers / hotspots ----
  const renderMarkers = () => {
    const n = NODES[current]!;
    markers.innerHTML = "";
    n.waypoints.forEach((w) => {
      const m = document.createElement("button");
      m.className = "marker";
      m.style.left = `${w.x}%`;
      m.style.top = `${w.y}%`;
      m.innerHTML = `<span class="dot"></span>`;
      m.addEventListener("click", () => goTo(w.to));
      const lab = document.createElement("div");
      lab.className = "mlabel";
      lab.innerHTML = `${icon("walk", 14)} <b>${w.label}</b> · ${w.labelVi}`;
      markers.appendChild(m);
      markers.appendChild(lab);
    });
    n.hotspots.forEach((h) => {
      const m = document.createElement("button");
      m.className = "marker hot";
      m.style.left = `${h.x}%`;
      m.style.top = `${h.y}%`;
      m.innerHTML = `<span class="dot"></span>`;
      m.addEventListener("click", () => openInspect(h.product));
      const p = PRODUCTS[h.product]!;
      const tip = document.createElement("div");
      tip.className = "htip";
      tip.innerHTML = `<div class="htn">${p.name}</div><div class="htnvi">${p.nameVi}</div><div class="hprice">$${p.price}</div><div class="hgo">Inspect in 360° ›</div>`;
      markers.appendChild(m);
      markers.appendChild(tip);
    });
  };
  renderMarkers();

  // ---- node transition ----
  const grade = $("#grade")!;
  const goTo = (to: number) => {
    if (transitioning || to === current || to < 0 || to >= NODES.length) return;
    transitioning = true;
    const useVideo = walkVideo && current === 0 && to === 1;

    if (useVideo) {
      const vid = walkVideo as HTMLVideoElement;
      const finishVideo = () => {
        current = to;
        const n = NODES[current]!;
        bg.style.backgroundImage = `url('${n.bg}')`;
        $$("#tabs button").forEach((b, i) => b.classList.toggle("on", i === current));
        positionTab();
        updateMini();
        renderMarkers();
        closeInspect();
        bg.style.setProperty("--bx", `${-parX * 18}px`);
        bg.style.setProperty("--by", `${-parY * 10}px`);
        vid.style.opacity = "0";
        setTimeout(() => {
          vid.pause();
          vid.currentTime = 0;
          transitioning = false;
        }, 360);
      };
      vid.currentTime = 0;
      vid.play().catch(() => {});
      requestAnimationFrame(() => (vid.style.opacity = "1"));
      const onEnded = () => {
        vid.removeEventListener("ended", onEnded);
        finishVideo();
      };
      vid.addEventListener("ended", onEnded);
      setTimeout(() => {
        if (vid.ended || vid.currentTime >= vid.duration - 0.05) return;
        grade.classList.add("dolly-out");
        fade.classList.add("on");
        setTimeout(() => {
          vid.removeEventListener("ended", onEnded);
          vid.style.opacity = "0";
          current = to;
          const n = NODES[current]!;
          bg.style.backgroundImage = `url('${n.bg}')`;
          $$("#tabs button").forEach((b, i) => b.classList.toggle("on", i === current));
          positionTab();
          updateMini();
          renderMarkers();
          closeInspect();
          grade.classList.remove("dolly-out");
          bg.style.setProperty("--bx", `${-parX * 18}px`);
          bg.style.setProperty("--by", `${-parY * 10}px`);
          setTimeout(() => {
            fade.classList.remove("on");
            transitioning = false;
          }, 320);
        }, 300);
      }, 7000);
      return;
    }

    grade.classList.add("dolly-out");
    bg.classList.add("dolly-in");
    bg.style.setProperty("--bx", `${-parX * 60}px`);
    bg.style.setProperty("--by", `${-parY * 36}px`);
    fade.classList.add("on");
    setTimeout(() => {
      current = to;
      const n = NODES[current]!;
      bg.style.backgroundImage = `url('${n.bg}')`;
      $$("#tabs button").forEach((b, i) => b.classList.toggle("on", i === current));
      positionTab();
      updateMini();
      renderMarkers();
      closeInspect();
      grade.classList.remove("dolly-out");
      bg.classList.remove("dolly-in");
      bg.style.setProperty("--bx", `${-parX * 18}px`);
      bg.style.setProperty("--by", `${-parY * 10}px`);
      setTimeout(() => {
        fade.classList.remove("on");
        transitioning = false;
      }, 320);
    }, 480);
  };

  // ---- tab clicks ----
  $$("#tabs button").forEach((b, i) => b.addEventListener("click", () => goTo(i)));
  $$(".mm-room").forEach((r, i) => r.addEventListener("click", () => goTo(i)));

  // ---- ctrl bar ----
  $("#btnBack")!.addEventListener("click", () => goTo(current - 1));
  $("#btnNext")!.addEventListener("click", () => goTo(current + 1));
  const poseBtn = $("#btnPose") as HTMLElement;
  const poseName = $("#poseName") as HTMLElement;
  const applyFraming = () => {
    const g = $("#grade") as HTMLElement;
    if (framing === "full") g.style.transform = "scale(1)";
    else if (framing === "mid") g.style.transform = "translateY(6%) scale(1.4)";
    else g.style.transform = "translateY(10%) scale(2.2)";
  };
  poseBtn.addEventListener("click", () => {
    const order: ("full" | "mid" | "portrait")[] = ["full", "mid", "portrait"];
    framing = order[(order.indexOf(framing) + 1) % order.length] ?? "full";
    poseName.textContent = framing === "full" ? "Full" : framing === "mid" ? "Mid" : "Portrait";
    applyFraming();
    renderMarkers();
    toast(`Framing · Góc quay: ${framing}`);
  });

  // ===== 360° TURNTABLE — video-as-3D =====
  const turnVid = $("#turnVid") as HTMLVideoElement;
  const turnCv = $("#turnCv") as HTMLCanvasElement;
  const turnCtx = turnCv.getContext("2d")!;
  const turnLoad = $("#turnLoad") as HTMLElement;
  const turnDeg = $("#turnDeg") as HTMLElement;
  const tbFront = $("#tbFront") as HTMLElement;
  const tbBack = $("#tbBack") as HTMLElement;

  let NF = 48; // 48 samples around 360° (7.5° step)
  let frameCanvases: HTMLCanvasElement[] = [];
  let frameReady: boolean[] = [];
  let cacheDone = false;
  let turnUrl = "";
  let curProd: Product = PRODUCTS[0]!;

  // angle in turns (1 = 360°)
  let ang = 0;
  let vel = 0;
  let dragging = false;
  let lastP = 0;
  let lastT = 0;
  let vEst = 0;
  let idle = 0;
  let tween: { from: number; to: number; t0: number; dur: number } | null = null;
  let prev = performance.now();
  let rafId: number | undefined;

  const OFF_W = 440;

  function resizeTurnCv() {
    if (turnVid.videoWidth && turnVid.videoHeight) {
      view360.style.aspectRatio = `${turnVid.videoWidth} / ${turnVid.videoHeight}`;
    }
    const w = view360.clientWidth;
    const h = view360.clientHeight;
    if (w > 0 && h > 0) {
      turnCv.width = w;
      turnCv.height = h;
      if (cacheDone) showTurn();
    }
  }

  function drawCover(
    ctx: CanvasRenderingContext2D,
    src: CanvasImageSource,
    dw: number,
    dh: number,
  ) {
    const sw = (src as HTMLImageElement).naturalWidth || (src as HTMLCanvasElement).width || 0;
    const sh = (src as HTMLImageElement).naturalHeight || (src as HTMLCanvasElement).height || 0;
    if (!sw || !sh) return;
    const r = Math.max(dw / sw, dh / sh);
    const w = sw * r;
    const h = sh * r;
    ctx.drawImage(src, (dw - w) / 2, (dh - h) / 2, w, h);
  }

  function showTurn() {
    if (!cacheDone || frameCanvases.length === 0) return;
    const f = ((Math.round(ang * NF) % NF) + NF) % NF;
    const frame = frameCanvases[f];
    if (!frame) return;
    turnCtx.clearRect(0, 0, turnCv.width, turnCv.height);
    drawCover(turnCtx, frame, turnCv.width, turnCv.height);
  }

  function hideSpinner() {
    turnLoad.classList.add("hide");
  }

  function showSpinner(text = "Loading 360°…") {
    turnLoad.innerHTML = `<span class="spinner"></span> ${text}`;
    turnLoad.classList.remove("hide");
  }

  // Bind video events to immediately show the model and hide the spinner
  turnVid.crossOrigin = "anonymous";
  turnVid.addEventListener("loadeddata", hideSpinner);
  turnVid.addEventListener("canplay", hideSpinner);
  turnVid.addEventListener("playing", hideSpinner);
  turnVid.addEventListener("timeupdate", () => {
    hideSpinner();
    if (!dragging && !tween && !turnVid.paused) {
      const dur = turnVid.duration || 10.04;
      if (dur > 0) {
        ang = turnVid.currentTime / dur;
        const p = ((ang % 1) + 1) % 1;
        turnDeg.textContent = String(Math.round(p * 360)).padStart(3, "0") + "°";
      }
    }
  });

  // Background frame extraction: captures frames as video plays
  function initBackgroundCaching() {
    const vw = turnVid.videoWidth || 480;
    const vh = turnVid.videoHeight || 854;
    const offW = Math.min(OFF_W, vw);
    const offH = Math.round((vh / vw) * offW) || offW;

    frameCanvases = [];
    frameReady = new Array(NF).fill(false);
    for (let i = 0; i < NF; i++) {
      const c = document.createElement("canvas");
      c.width = offW;
      c.height = offH;
      frameCanvases.push(c);
    }
    resizeTurnCv();

    if ("requestVideoFrameCallback" in turnVid) {
      const seen = new Set<number>();
      const cb = (_now: number, md: { mediaTime: number }) => {
        const dur = turnVid.duration || 10.04;
        const fi = Math.min(NF - 1, Math.max(0, Math.floor((md.mediaTime / dur) * NF)));
        if (!seen.has(fi) && frameCanvases[fi]) {
          seen.add(fi);
          const fctx = frameCanvases[fi]!.getContext("2d");
          if (fctx) {
            fctx.drawImage(turnVid, 0, 0, offW, offH);
            frameReady[fi] = true;
          }
        }
        if (seen.size >= Math.floor(NF * 0.75) || turnVid.ended) {
          cacheDone = true;
          // fill missing gaps
          for (let i = 0; i < NF; i++) {
            if (!frameReady[i]) {
              for (let d = 1; d < NF; d++) {
                if (i - d >= 0 && frameReady[i - d]) {
                  frameCanvases[i] = frameCanvases[i - d]!;
                  frameReady[i] = true;
                  break;
                }
                if (i + d < NF && frameReady[i + d]) {
                  frameCanvases[i] = frameCanvases[i + d]!;
                  frameReady[i] = true;
                  break;
                }
              }
            }
          }
          return;
        }
        if (!turnVid.paused) {
          turnVid.requestVideoFrameCallback(cb);
        }
      };
      turnVid.requestVideoFrameCallback(cb);
    }
  }

  turnVid.addEventListener("loadedmetadata", () => {
    hideSpinner();
    if (turnVid.videoWidth && turnVid.videoHeight) {
      view360.style.aspectRatio = `${turnVid.videoWidth} / ${turnVid.videoHeight}`;
      resizeTurnCv();
    }
    initBackgroundCaching();
  });

  // Error fallback: load product image if video fails
  turnVid.addEventListener("error", () => {
    turnLoad.classList.remove("hide");
    turnLoad.innerHTML = `<span>Previewing product</span>`;
    setTimeout(() => turnLoad.classList.add("hide"), 1200);
    const img = new Image();
    img.onload = () => {
      turnCv.classList.add("active");
      resizeTurnCv();
      drawCover(turnCtx, img, turnCv.width, turnCv.height);
    };
    img.src = curProd.img;
  });

  function easeInOutCubic(t: number): number {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function scrubToAngle(a: number) {
    ang = a;
    const p = ((ang % 1) + 1) % 1;
    turnDeg.textContent = String(Math.round(p * 360)).padStart(3, "0") + "°";
    const dur = turnVid.duration || 10.04;
    const targetTime = Math.max(0, Math.min(dur - 0.02, p * dur));
    if (Math.abs(turnVid.currentTime - targetTime) > 0.05) {
      turnVid.currentTime = targetTime;
    }
    if (cacheDone) {
      turnCv.classList.add("active");
      showTurn();
    }
  }

  // Animation & inertia loop
  function rafLoop(now: number) {
    const dt = Math.min(0.05, (now - prev) / 1000);
    prev = now;

    if (tween) {
      const k = Math.min(1, (now - tween.t0) / tween.dur);
      scrubToAngle(tween.from + (tween.to - tween.from) * easeInOutCubic(k));
      if (k >= 1) tween = null;
    } else if (dragging) {
      // handled by pointermove
    } else if (Math.abs(vel) > 0.008) {
      // inertia
      vel *= Math.pow(0.85, dt * 60);
      scrubToAngle(ang + vel * dt);
      idle = 0;
    } else {
      vel = 0;
      idle += dt;
      // after 2.5s of no interaction, resume smooth rotation
      if (idle > 2.5) {
        if (turnVid.paused) {
          turnCv.classList.remove("active");
          turnVid.play().catch(() => {});
        }
      }
    }

    rafId = requestAnimationFrame(rafLoop);
  }
  prev = performance.now();
  rafId = requestAnimationFrame(rafLoop);

  function spinTo(a: number) {
    turnVid.pause();
    let d = a - ang;
    d = d - Math.round(d);
    tween = {
      from: ang,
      to: ang + d,
      t0: performance.now(),
      dur: 700 + Math.abs(d) * 600,
    };
    idle = 0;
  }

  // Drag-to-rotate interaction
  view360.addEventListener("pointerdown", (e) => {
    dragging = true;
    turnVid.pause();
    tween = null;
    vel = 0;
    vEst = 0;
    idle = 0;
    lastP = e.clientX;
    lastT = performance.now();
    view360.classList.add("drag");
    view360.setPointerCapture(e.pointerId);
  });

  view360.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastP;
    const dt = Math.max(8, performance.now() - lastT);
    const dAng = -dx / 320;
    scrubToAngle(ang + dAng);

    vEst = (dAng / (dt / 1000)) * 0.4 + vEst * 0.6;
    lastP = e.clientX;
    lastT = performance.now();
    idle = 0;
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    vel = Math.max(-2.5, Math.min(2.5, vEst));
    view360.classList.remove("drag");
  };
  view360.addEventListener("pointerup", endDrag);
  view360.addEventListener("pointercancel", endDrag);

  // Front / Back quick-spin buttons
  tbFront.addEventListener("click", () => spinTo(0));
  tbBack.addEventListener("click", () => spinTo(0.5));

  // Inspect drawer open / close
  const openInspect = (pi: number) => {
    curProd = PRODUCTS[pi]!;
    ($("#inspName") as HTMLElement).textContent = curProd.name;
    ($("#inspNameVi") as HTMLElement).textContent = curProd.nameVi;
    ($("#inspMat") as HTMLElement).textContent = curProd.material;
    ($("#inspStory") as HTMLElement).textContent = curProd.story;
    ($("#inspStoryVi") as HTMLElement).textContent = curProd.storyVi;
    ($("#inspPrice") as HTMLElement).textContent = `$${curProd.price}`;

    const bagThumb = $("#inspBagThumb") as HTMLImageElement | null;
    if (bagThumb) {
      bagThumb.src = curProd.img;
      bagThumb.alt = curProd.name;
    }

    const url = curProd.turntable || ASSETS.turntable;
    ang = 0;
    vel = 0;
    tween = null;
    idle = 0;

    if (url !== turnUrl) {
      turnUrl = url;
      cacheDone = false;
      turnCv.classList.remove("active");
      showSpinner("Loading 360°…");
      turnVid.src = url;
      turnVid.currentTime = 0;
      turnVid.load();
      turnVid.play().catch(() => {});
    } else {
      turnVid.currentTime = 0;
      turnVid.play().catch(() => {});
      hideSpinner();
    }

    inspect.classList.add("on");
    inspectBackdrop?.classList.add("on");
    requestAnimationFrame(resizeTurnCv);
  };

  const closeInspect = () => {
    inspect.classList.remove("on");
    inspectBackdrop?.classList.remove("on");
    turnVid.pause();
    tween = null;
    dragging = false;
  };
  ($("#inspClose") as HTMLElement).addEventListener("click", closeInspect);
  inspectBackdrop?.addEventListener("click", closeInspect);

  // add to cart
  ($("#addCart") as HTMLElement).addEventListener("click", () => {
    const pi = PRODUCTS.findIndex((p) => p.id === curProd.id);
    cart.push(pi >= 0 ? pi : 0);
    setBadge(cartB, cart.length);
    setBadge(lib2B, 0);
    toast(`Added to cart · Đã thêm: ${curProd.name}`);
  });

  // library
  ($("#lib2Btn") as HTMLElement).addEventListener("click", () => {
    toast(`Library · Thư viện: ${PRODUCTS.length} looks`);
  });

  return () => {
    window.removeEventListener("resize", fit);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("load", positionTab);
    if (rafId) cancelAnimationFrame(rafId);
  };
}
