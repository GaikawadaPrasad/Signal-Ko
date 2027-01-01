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
        <p className="mb-3 font-display text-[13.5px] font-medium text-[#EF4053]">
          {eyebrow}
        </p>
      )}
      <h2 className="mb-11 font-display text-[clamp(30px,4vw,54px)] font-bold leading-[1.04] tracking-[-0.028em] text-[#F5F1E8]">
        {heading}
      </h2>

      <div className="relative grid grid-cols-1 gap-7 min-[860px]:grid-cols-5 min-[860px]:gap-[22px]">
        {/* Desktop compositor progress rule */}
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-[20px] hidden h-[2px] bg-[rgba(245,241,232,0.12)] min-[860px]:block"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-[#ff3b52] to-[#ff785a] shadow-[0_0_12px_rgba(255,59,82,0.35)] transition-transform duration-150"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        {/* Mobile vertical compositor progress rule */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-[20px] top-2 w-[2px] bg-[rgba(245,241,232,0.12)] min-[860px]:hidden"
        >
          <div
            className="h-full w-full origin-top bg-gradient-to-b from-[#ff3b52] to-[#ff785a] transition-transform duration-150"
            style={{ transform: `scaleY(${progress})` }}
          />
        </div>

        {steps.map((step, idx) => {
          const active = progress >= idx / steps.length + 0.04;
          return (
            <div
              key={step.num}
              className="relative pl-[62px] pt-1 min-[860px]:pl-0 min-[860px]:pt-[60px]"
            >
              <span
                className={`absolute left-0 top-0 z-10 grid h-[42px] w-[42px] place-items-center rounded-full border font-display text-sm font-semibold tabular-nums transition-[background,border-color,color,box-shadow] duration-300 ${
                  active
                    ? "border-transparent bg-gradient-to-br from-[#ff3b52] to-[#ff785a] text-[#060607] shadow-[0_0_0_6px_rgba(255,59,82,0.16),0_0_18px_rgba(255,59,82,0.38)]"
                    : "border-[rgba(245,241,232,0.22)] bg-[#060607] text-[#F5F1E8]"
                }`}
              >
                {step.num}
              </span>
              <h3 className="mb-1.5 font-display text-[19px] font-semibold text-[#F5F1E8]">
                {step.title}
              </h3>
              <p className="m-0 text-[14.5px] leading-relaxed text-[#ACA8A0]">
                {step.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
