import { useEffect, useRef, useState } from "react";
import { VELL_CSS } from "./vell/styles";
import { vellHTML, bgUrl } from "./vell/template";
import { initVell } from "./vell/logic";

/**
 * VELL — Create a Character.
 * A self-contained virtual styling studio recreated from the spec.
 * React renders the static markup; a single useEffect wires all behaviour.
 */
export function VellStudio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = rootRef.current;
    if (!root) return;

    // Inject CSS once
    let styleEl = root.querySelector("style#vell-styles") as HTMLStyleElement;
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "vell-styles";
      styleEl.textContent = VELL_CSS;
      root.appendChild(styleEl);
    }

    // Set background
    const bg = root.querySelector("#bg") as HTMLElement;
    if (bg) bg.style.backgroundImage = bgUrl();

    // Wire all behaviour
    let cleanupFn: (() => void) | undefined;
    try {
      cleanupFn = initVell(root);
    } catch (err) {
      console.error("VELL init error:", err);
    }

    return () => {
      if (cleanupFn) cleanupFn();
    };
  }, [mounted]);

  return (
    <div
      ref={rootRef}
      id="vell-root"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: vellHTML() }}
    />
  );
}
