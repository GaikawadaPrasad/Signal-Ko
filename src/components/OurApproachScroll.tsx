"use client";

import { useEffect, useRef, useState } from "react";

const PILLARS = [
  { num: "01", label: "Strategy" },
  { num: "02", label: "Creativity" },
  { num: "03", label: "Influence" },
  { num: "04", label: "Execution" },
];

export function OurApproachScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setProgress(1);
      return;
    }

    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (rect.height + vh * 0.1)));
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

  const dashOffset = 1000 - 1000 * progress;

  return (
    <section
      ref={sectionRef}
      className="border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-[clamp(56px,8vw,108px)]"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
        <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#EF4053]">
          Our Approach
        </p>
        <h2 className="font-display text-[clamp(30px,4.4vw,54px)] font-semibold leading-[1.03] text-[#F4F0E8]">
          Different disciplines. One direction.
        </h2>

        <svg
          viewBox="0 0 800 180"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="my-7 block h-[clamp(100px,14vw,170px)] w-full"
        >
          <g fill="none" stroke="#EF4053" strokeWidth="2">
            {[20, 68, 114, 160].map((y) => (
              <path
                key={y}
                pathLength="1000"
                strokeDasharray="1000"
                strokeDashoffset={dashOffset}
                d={`M0 ${y} C380 ${y} 440 90 800 90`}
              />
            ))}
          </g>
        </svg>

        <ol className="m-0 mb-6 flex list-none flex-wrap gap-x-9 gap-y-3 p-0 font-display text-[clamp(22px,3vw,42px)] font-bold tracking-[-0.02em]">
          {PILLARS.map((pillar, idx) => {
            const on = progress >= (idx + 0.15) / (PILLARS.length + 0.5);
            return (
              <li
                key={pillar.num}
                className={`transition-opacity duration-300 ${
                  on ? "opacity-100" : "opacity-25"
                }`}
              >
                <span className="mr-2 text-[0.42em] font-semibold tracking-[0.1em] text-[#EF4053]">
                  {pillar.num}
                </span>
                {pillar.label}
              </li>
            );
          })}
        </ol>

        <p className="max-w-[60ch] text-base leading-relaxed text-[var(--text-secondary)]">
          We don’t believe every brand needs the same mix. We combine strategy,
          creativity, communication, and execution based on what each brand wants
          to achieve.
        </p>
      </div>
    </section>
  );
}
