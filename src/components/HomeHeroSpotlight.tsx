"use client";

import { useEffect, useRef } from "react";

interface HomeHeroSpotlightProps {
  children: React.ReactNode;
}

/**
 * Progressive pointer spotlight + gentle orbital shift on the Home hero.
 * Guards cleanly for non-hover/touch devices and prefers-reduced-motion.
 */
export function HomeHeroSpotlight({ children }: HomeHeroSpotlightProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    const hoverQuery = window.matchMedia("(hover: hover)");
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!hoverQuery.matches || reduceQuery.matches) return;

    const vizEl = heroEl.querySelector<HTMLElement>("[data-hero-viz]");
    let rect = heroEl.getBoundingClientRect();
    let rafId = 0;
    let lastClientX = 0;
    let lastClientY = 0;

    const updateRect = () => {
      rect = heroEl.getBoundingClientRect();
    };

    const resizeObserver = new ResizeObserver(updateRect);
    resizeObserver.observe(heroEl);
    window.addEventListener("scroll", updateRect, { passive: true });

    const flushFrame = () => {
      rafId = 0;
      if (rect.width <= 0 || rect.height <= 0) return;

      const px = Math.min(100, Math.max(0, ((lastClientX - rect.left) / rect.width) * 100));
      const py = Math.min(100, Math.max(0, ((lastClientY - rect.top) / rect.height) * 100));

      heroEl.style.setProperty("--mx", `${px.toFixed(1)}%`);
      heroEl.style.setProperty("--my", `${py.toFixed(1)}%`);

      if (vizEl) {
        const dx = (px - 50) * 0.14;
        const dy = (py - 50) * 0.12;
        vizEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      }
    };

    const onPointerEnter = () => {
      updateRect();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || reduceQuery.matches) return;
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(flushFrame);
      }
    };

    const onPointerLeave = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      heroEl.style.setProperty("--mx", "72%");
      heroEl.style.setProperty("--my", "44%");
      if (vizEl) {
        vizEl.style.transform = "";
      }
    };

    heroEl.addEventListener("pointerenter", onPointerEnter, { passive: true });
    heroEl.addEventListener("pointermove", onPointerMove, { passive: true });
    heroEl.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", updateRect);
      heroEl.removeEventListener("pointerenter", onPointerEnter);
      heroEl.removeEventListener("pointermove", onPointerMove);
      heroEl.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="homeHero"
      aria-labelledby="hero-headline"
      className="sk-hero-spotlight overflow-x-clip border-b border-[rgba(244,240,232,0.12)] bg-[#080808] pb-[clamp(56px,8vw,104px)] pt-[clamp(48px,7vw,96px)]"
    >
      {children}
    </section>
  );
}
