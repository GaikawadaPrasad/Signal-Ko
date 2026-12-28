"use client";

import { useEffect, useRef, useState } from "react";

export interface TimelineStep {
  num: string;
  title: string;
  desc: string;
}

export function ProcessTimeline({
  eyebrow,
  heading,
  steps,
}: {
  eyebrow?: string;
  heading: string;
  steps: TimelineStep[];
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setProgress(1);
      return;
    }

    const update = () => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.84 - r.top) / (r.height + vh * 0.1)));
      setProgress(p);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={wrapRef}>
      {eyebrow && (
        <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#EF4053]">
          {eyebrow}
        </p>
      )}
      <h2 className="mb-10 font-display text-[clamp(30px,4.4vw,52px)] font-semibold leading-[1.03] text-[#F4F0E8]">
        {heading}
      </h2>

      <div className="relative grid grid-cols-1 gap-6 min-[860px]:grid-cols-5">
        {/* Desktop progress rule */}
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-[20px] hidden h-[2px] bg-[rgba(244,240,232,0.14)] min-[860px]:block"
        >
          <div
            className="h-full bg-[#EF4053] transition-[width] duration-150"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>

        {/* Mobile vertical progress rule */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[19px] top-2 w-[2px] bg-[rgba(244,240,232,0.14)] min-[860px]:hidden"
        >
          <div
            className="w-full bg-[#EF4053] transition-[height] duration-150"
            style={{ height: `${Math.round(progress * 100)}%` }}
          />
        </div>

        {steps.map((step, idx) => {
          const active = progress >= idx / steps.length + 0.04;
          return (
            <div
              key={step.num}
              className="relative pl-14 pt-1 min-[860px]:pl-0 min-[860px]:pt-14"
            >
              <span
                className={`absolute left-0 top-0 z-10 grid h-10 w-10 place-items-center rounded-full border font-display text-xs font-semibold tabular-nums transition-colors duration-200 ${
                  active
                    ? "border-[#EF4053] bg-[#EF4053] text-[#111117]"
                    : "border-[rgba(244,240,232,0.24)] bg-[#080808] text-[#F4F0E8]"
                }`}
              >
                {step.num}
              </span>
              <h3 className="mb-1.5 font-display text-lg font-medium text-[#F4F0E8]">
                {step.title}
              </h3>
              <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
