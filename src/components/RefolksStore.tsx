import { useEffect, useRef } from "react";
import { REFOLKS_CSS } from "./refolks/styles";
import { refolksHTML } from "./refolks/template";
import { initRefolks } from "./refolks/logic";

/**
 * Refolks Virtual Store — a 3D/2.5D virtual showroom experience.
 * Reuses the VELL scene/stage/parallax/hotspot architecture.
 * React renders static markup; one useEffect wires all behaviour.
 */
export function RefolksStore() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let styleEl = root.querySelector<HTMLStyleElement>("style#refolks-styles");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "refolks-styles";
      styleEl.textContent = REFOLKS_CSS;
      root.appendChild(styleEl);
    }

    let cleanup: (() => void) | undefined;
    try {
      cleanup = initRefolks(root);
    } catch (err) {
      console.error("[Refolks] init error:", err);
    }
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      id="refolks-root"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: refolksHTML() }}
    />
  );
}
