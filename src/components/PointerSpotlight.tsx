"use client";

import { useEffect } from "react";

/**
 * Delegates smooth cursor-tracking spotlight coordinates (--cx / --cy)
 * to any .sk-spotlight-card on hover-capable desktop pointers.
 */
export function PointerSpotlight() {
  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover)");
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!hoverQuery.matches || reduceQuery.matches) return;

    let rafId = 0;
    let targetCard: HTMLElement | null = null;
    let lastClientX = 0;
    let lastClientY = 0;

    const flushFrame = () => {
      rafId = 0;
      if (!targetCard) return;
      const r = targetCard.getBoundingClientRect();
      targetCard.style.setProperty("--cx", `${Math.round(lastClientX - r.left)}px`);
      targetCard.style.setProperty("--cy", `${Math.round(lastClientY - r.top)}px`);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || reduceQuery.matches) return;
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>(".sk-spotlight-card") : null;
      if (!el) return;
      targetCard = el;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flushFrame);
      }
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return null;
}
