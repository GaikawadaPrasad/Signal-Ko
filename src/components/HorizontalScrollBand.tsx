"use client";

import { useEffect, useRef } from "react";

interface HorizontalScrollBandProps {
  topItems: string[];
  bottomItems: string[];
}

/**
 * Scroll-scrubbed horizontal reveal band: vertical scrolling smoothly glides two opposing
 * editorial tracks across the viewport while automatically settling static on reduced motion.
 */
export function HorizontalScrollBand({
  topItems,
  bottomItems,
}: HorizontalScrollBandProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const topEl = topTrackRef.current;
    const bottomEl = bottomTrackRef.current;
    if (!section || !topEl || !bottomEl) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      topEl.style.transform = "translate3d(0, 0, 0)";
      bottomEl.style.transform = "translate3d(0, 0, 0)";
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const total = vh + rect.height;
      const raw = (vh - rect.top) / Math.max(total, 1);
      const progress = Math.max(0, Math.min(1, raw));
      const shift = (progress - 0.5) * 180;

      topEl.style.transform = `translate3d(${-shift}px, 0, 0)`;
      bottomEl.style.transform = `translate3d(${shift}px, 0, 0)`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      aria-hidden="true"
      className="select-none overflow-hidden border-y border-[rgba(244,240,232,0.12)] bg-[#080808] py-7"
    >
      <div className="mx-auto flex flex-col gap-3">
        <div
          ref={topTrackRef}
          className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform"
        >
          {[0, 1, 2].map((rep) => (
            <div key={rep} className="flex items-center gap-8">
              {topItems.map((word, i) => (
                <span key={`${rep}-${word}-${i}`} className="inline-flex items-center gap-8">
                  <span
                    className={`font-display text-[clamp(22px,3vw,40px)] font-semibold uppercase tracking-[-0.025em] ${
                      i % 2 === 1 ? "sk-text-outline" : "text-[#F4F0E8]"
                    }`}
                  >
                    {word}
                  </span>
                  <span className="text-[#EF4053]">/</span>
                </span>
              ))}
            </div>
          ))}
        </div>

        <div
          ref={bottomTrackRef}
          className="flex w-max -translate-x-24 items-center gap-8 whitespace-nowrap will-change-transform"
        >
          {[0, 1, 2].map((rep) => (
            <div key={rep} className="flex items-center gap-8">
              {bottomItems.map((word, i) => (
                <span key={`${rep}-${word}-${i}`} className="inline-flex items-center gap-8">
                  <span
                    className={`font-display text-[clamp(14px,1.5vw,20px)] font-medium uppercase tracking-[0.14em] ${
                      i % 2 === 0 ? "text-[#EF4053]" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {word}
                  </span>
                  <span className="text-[rgba(244,240,232,0.28)]">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
