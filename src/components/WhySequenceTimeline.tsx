"use client";

import { useEffect, useRef, useState } from "react";

export interface SequenceStep {
  index: string;
  title: string;
  desc: string;
}

interface WhySequenceTimelineProps {
  steps: SequenceStep[];
}

/**
 * Scroll-driven vertical sequence timeline for /why:
 * Draws the coral spine progressively down the track and highlights
 * each numbered point as the filled line reaches it.
 */
export function WhySequenceTimeline({ steps }: WhySequenceTimelineProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceQuery.matches) {
      setReducedMotion(true);
      setProgress(1);
      return;
    }

    let rafId = 0;

    const computeProgress = () => {
      rafId = 0;
      const listEl = listRef.current;
      if (!listEl) return;

      const rect = listEl.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.72;
      const startY = rect.top;
      const totalSpan = Math.max(1, rect.height - 24);
      const raw = (triggerY - startY) / totalSpan;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeProgress);
      }
    };

    computeProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    const onPrefChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) {
        setProgress(1);
      } else {
        scheduleUpdate();
      }
    };
    reduceQuery.addEventListener("change", onPrefChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reduceQuery.removeEventListener("change", onPrefChange);
    };
  }, []);

  const stepDenominator = Math.max(1, steps.length - 1);
  let activeIdx = -1;
  steps.forEach((_, idx) => {
    const threshold = idx === 0 ? 0.02 : (idx / stepDenominator) * 0.94;
    if (progress >= threshold) {
      activeIdx = idx;
    }
  });

  return (
    <ol
      ref={listRef}
      id="why-sequence-list"
      data-scroll-progress={progress.toFixed(3)}
      data-active-step={activeIdx}
      className="relative m-0 list-none pl-8"
    >
      {/* Background neutral track line */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-[4px] top-2.5 w-[2px] rounded-full bg-[rgba(244,240,232,0.14)]"
      />

      {/* Compositor-scaled coral progress fill line */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-[4px] top-2.5 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#ff3b52] to-[#ff785a]"
        style={{
          transform: `scaleY(${progress})`,
          transition: reducedMotion ? "none" : "transform 90ms linear",
        }}
      />

      {steps.map((step, idx) => {
        const isReached = idx <= activeIdx;
        const isCurrent = !reducedMotion && idx === activeIdx && progress > 0 && progress < 1;

        return (
          <li
            key={step.index}
            data-step-state={isCurrent ? "current" : isReached ? "reached" : "upcoming"}
            className="relative pb-9 last:pb-0"
          >
            {/* Timeline Node Dot */}
            <span
              aria-hidden="true"
              className={`absolute -left-[32px] top-2 z-10 h-2.5 w-2.5 rounded-full border transition-[background-color,border-color,transform,box-shadow] duration-250 ${
                isCurrent
                  ? "scale-125 border-[#ff785a] bg-[#ff3b52] shadow-[0_0_0_5px_rgba(255,59,82,0.22)]"
                  : isReached
                    ? "border-[#EF4053] bg-[#EF4053]"
                    : "border-[rgba(244,240,232,0.34)] bg-[#080808]"
              }`}
            />

            <div
              className={`transition-[opacity,transform] duration-300 ${
                isCurrent
                  ? "translate-x-1 opacity-100"
                  : isReached
                    ? "opacity-100"
                    : "opacity-35"
              }`}
            >
              <span
                className={`font-display text-xs font-medium tabular-nums transition-colors duration-250 ${
                  isReached ? "text-[#EF4053]" : "text-[rgba(244,240,232,0.48)]"
                }`}
              >
                {step.index}
              </span>
              <h3
                className={`mt-1 font-display text-xl font-medium transition-colors duration-250 ${
                  isCurrent
                    ? "text-white"
                    : isReached
                      ? "text-[#F4F0E8]"
                      : "text-[var(--text-secondary)]"
                }`}
              >
                {step.title}
              </h3>
              <p
                className={`mt-1 mb-0 text-sm transition-colors duration-250 ${
                  isCurrent
                    ? "text-[#F4F0E8]/90"
                    : isReached
                      ? "text-[var(--text-secondary)]"
                      : "text-[var(--text-muted)]"
                }`}
              >
                {step.desc}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
