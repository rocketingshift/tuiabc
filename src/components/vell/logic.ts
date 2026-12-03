// VELL — wiring + init entry point. Imports all prototype modules for side effects.
import { Vell } from "./core";
import "./panels";
import "./views";
import "./actions";
import { LOOKS, TRAITS } from "./data";

export function initVell(root: HTMLElement): () => void {
  console.log("[VELL] initVell running on root", root);
  // Import side-effect modules first (they attach prototype methods).
  let v: Vell;
  try {
    v = new Vell(root);
  } catch (err) {
    console.error("[VELL] Failed to construct Vell instance:", err);
    throw err;
  }

  // ---- Parallax + stage scaling ----
  const fit = () => {
    const s = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    v.stage.style.setProperty("--s", String(s));
  };
  fit();
  window.addEventListener("resize", fit);

  const onMove = (e: PointerEvent) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    v.bg.style.setProperty("--bx", `${-x * 22}px`);
    v.bg.style.setProperty("--by", `${-y * 12}px`);
    v.modelInner.style.setProperty("--mx", `${x * 10}px`);
  };
  window.addEventListener("pointermove", onMove);

  // ---- Event wiring ----
  v.$$("#tabs button").forEach((b) => b.addEventListener("click", () => v.setTab(v.ds(b, "tab"))));
  v.$$("#side button").forEach((b) =>
    b.addEventListener("click", () => v.setSide(v.ds(b, "side"))),
  );
  v.$("rand").addEventListener("click", () => v.randomize());

  // Profile
  v.$("pencilBtn").addEventListener("click", () => {
    const span = v.$("pnameSpan");
    const editing = span.contentEditable === "true";
    if (!editing) {
      span.contentEditable = "true";
      span.classList.add("editing");
      span.focus();
      const range = document.createRange();
      range.selectNodeContents(span);
      const sel = window.getSelection();
      sel?.removeAllRanges();
      sel?.addRange(range);
    } else {
      span.contentEditable = "false";
      span.classList.remove("editing");
      v.toast("Name updated");
    }
  });
  v.$("pnameSpan").addEventListener("keydown", (e) => {
    if ((e as KeyboardEvent).key === "Enter") {
      e.preventDefault();
      v.$("pencilBtn").click();
    }
  });
  v.$("shuffleBtn").addEventListener("click", () => {
    const btn = v.$("shuffleBtn");
    const cur = parseFloat((btn.style.transform || "").replace(/[^0-9.-]/g, "") || "0");
    btn.style.transform = `rotate(${cur + 180}deg)`;
    v.shuffleIdentity();
  });
  v.$("reseedBtn").addEventListener("click", () => {
    v.shuffleIdentity();
    v.rescan();
  });

  // Icons
  v.$("cartBtn").addEventListener("click", () => v.toast(`${v.cart.size} items in cart`));
  v.$("heartBtn").addEventListener("click", () => v.toggleFav(v.S.look));
  v.$("bagBtn").addEventListener("click", () => (v.libOpen ? v.closeLib() : v.openLib()));
  v.$("moreBtn").addEventListener("click", () => {
    v.moreOpen = !v.moreOpen;
    v.$("moreMenu").classList.toggle("open", v.moreOpen);
  });
  v.$$("#moreMenu button").forEach((b) =>
    b.addEventListener("click", () => {
      const m = v.ds(b, "m");
      v.moreOpen = false;
      v.$("moreMenu").classList.remove("open");
      const msgs: Record<string, string> = {
        share: "Share link copied",
        export: "Exported 4K render",
        dup: "Duplicated as new VELL",
        settings: "Settings saved",
      };
      v.toast(msgs[m] || "");
    }),
  );

  // Control bar
  v.$("undoBtn").addEventListener("click", () => {
    if (v.hi <= 0) return;
    v.hi--;
    v.applySnap(v.history[v.hi]!, true);
  });
  v.$("redoBtn").addEventListener("click", () => {
    if (v.hi >= v.history.length - 1) return;
    v.hi++;
    v.applySnap(v.history[v.hi]!, true);
  });
  v.$("poseBtn").addEventListener("click", () => {
    const order: ("full" | "mid" | "portrait")[] = ["full", "mid", "portrait"];
    v.setFraming(order[(order.indexOf(v.framing) + 1) % 3]!);
  });
  v.$("resetBtn").addEventListener("click", () => {
    v.S = { look: 0, grade: 0, real: 75, height: 168, build: 50 };
    v.setFraming("full");
    v.modelInner.style.setProperty("--height", "1");
    v.modelInner.style.setProperty("--build", "1");
    v.applyReal();
    v.applyGrade();
    v.showLook(0, true);
    v.commit();
    v.toast("Reset to default");
  });

  // Realism
  v.$("realSlider").addEventListener("input", () => {
    v.S.real = Number((v.$("realSlider") as HTMLInputElement).value);
    v.applyReal();
  });
  v.$("realSlider").addEventListener("change", () => v.commit());

  // Filter dropdown
  v.$("ddBtn").addEventListener("click", () => {
    v.ddOpen = !v.ddOpen;
    v.$("ddList").classList.toggle("open", v.ddOpen);
    const chev = v.$("ddBtn").querySelector("svg") as HTMLElement | null;
    if (chev) {
      chev.style.transform = v.ddOpen ? "rotate(180deg)" : "none";
      chev.style.transition = "transform .25s";
    }
  });
  v.$("thumbNav").addEventListener("click", () => {
    const thumbs = v.$("thumbs");
    thumbs.style.transition = "transform .35s";
    thumbs.style.transform = "translateX(-14px)";
    setTimeout(() => {
      thumbs.style.transform = "translateX(0)";
    }, 50);
  });

  // Save + rewrite
  v.$("saveBtn").addEventListener("click", () => v.saveLook());
  v.$("rewriteBtn").addEventListener("click", () => {
    const pool = [...TRAITS];
    v.traitsSel = [];
    while (v.traitsSel.length < 3) {
      const t = pool.splice(Math.floor(Math.random() * pool.length), 1)[0]!;
      v.traitsSel.push(t);
    }
    v.renderTraits();
    v.drawRadar();
    v.startStory();
  });

  // Close handlers
  const onDocClick = (e: Event) => {
    const t = e.target as HTMLElement;
    if (v.libOpen && !t.closest("#lib") && !t.closest("#saveBtn") && !t.closest("#bagBtn")) {
      v.closeLib();
    }
    if (v.moreOpen && !t.closest("#moreMenu") && !t.closest("#moreBtn")) {
      v.moreOpen = false;
      v.$("moreMenu").classList.remove("open");
    }
  };
  document.addEventListener("click", onDocClick);

  // Keyboard
  const onKey = (e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      if (e.shiftKey) v.$("redoBtn").click();
      else v.$("undoBtn").click();
    } else if (e.key === "ArrowLeft") {
      v.pickLook((v.S.look - 1 + LOOKS.length) % LOOKS.length);
    } else if (e.key === "ArrowRight") {
      v.pickLook((v.S.look + 1) % LOOKS.length);
    }
  };
  document.addEventListener("keydown", onKey);

  // ---- Init ----
  v.buildGrid();
  v.buildChips();
  v.renderAcc();
  v.buildDDList();
  v.renderThumbs();
  v.renderDnaRows();
  v.renderTraits();
  v.renderPersSliders();
  v.renderBody();
  v.renderLib();
  v.updateAvatar();
  v.renderHotspots();
  v.updateFavHeart();
  v.setBadge("cartB", 0);
  v.setBadge("heartB", 0);
  v.setBadge("bagB", 0);
  v.applyReal();
  v.applyGrade();
  v.showLook(0, false);
  v.modelInner.style.setProperty("--height", "1");
  v.modelInner.style.setProperty("--build", "1");

  const positionInds = () => {
    v.positionTabInd();
    v.positionSideInd();
  };
  requestAnimationFrame(positionInds);
  window.addEventListener("load", positionInds);

  return () => {
    window.removeEventListener("resize", fit);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("click", onDocClick);
    document.removeEventListener("keydown", onKey);
    if (v.helixRAF) cancelAnimationFrame(v.helixRAF);
    if (v.storyTimer) clearInterval(v.storyTimer);
    if (v.toastT) clearTimeout(v.toastT);
  };
}
