"use client";

import { useEffect, useRef, useState } from "react";
import { INDUSTRIES_WE_WORK_ACROSS } from "@/lib/data";

export function AboutAndIndustriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about-company"
      aria-labelledby="about-heading"
      className="bg-[#080808] py-[clamp(56px,9vw,120px)]"
    >
      <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 items-start gap-[clamp(32px,6vw,96px)] px-[clamp(18px,4vw,48px)] min-[861px]:grid-cols-2">
        {/* Left: 01 — About the company (PDF Page 3 copy) */}
        <div>
          <p className="mb-[18px] font-display text-[12px] font-semibold uppercase leading-[1.4] tracking-[0.14em] text-[#EF4053]">
            01 — About the company
          </p>
          <h2
            id="about-heading"
            className="mb-[0.5em] font-display text-[clamp(30px,4.6vw,60px)] font-bold uppercase leading-[1.02] tracking-[-0.025em] text-[#F4F0E8]"
          >
            About Signal &amp; Ko.
          </h2>
          <h3 className="mb-[1em] font-display text-[clamp(17px,2vw,24px)] font-bold uppercase leading-[1.15] tracking-[-0.01em] text-[#F4F0E8]">
            Ideas. Creativity. Culture. Growth.
          </h3>
          <p className="max-w-[62ch] text-[rgba(244,240,232,0.8)]">
            Signal &amp; Ko. partners with ambitious businesses, emerging
            ventures, established enterprises and next-generation brands across
            industries. We bring together strategy, creativity, communication
            and marketing to help brands build distinctive identities, connect
            with audiences and create meaningful market impact.
          </p>
          <p className="mt-[1.4em] font-display text-[clamp(14px,1.4vw,17px)] font-bold uppercase tracking-[0.06em] text-[#EF4053]">
            Make your brand impossible to ignore.
          </p>
        </div>

        {/* Right: Industries we work across (15 rows with coral-red left arrow animation) */}
        <div id="industries" ref={sectionRef}>
          <p className="mb-[18px] font-display text-[12px] font-semibold uppercase leading-[1.4] tracking-[0.14em] text-[#EF4053]">
            Industries we work across
          </p>
          <ul
            className={`m-0 list-none border-t border-[rgba(244,240,232,0.14)] p-0 ${
              inView ? "industries-in-view" : ""
            }`}
          >
            {INDUSTRIES_WE_WORK_ACROSS.map((industry, index) => {
              const delayMs = Math.min(index * 45, 500);
              return (
                <li
                  key={industry}
                  style={
                    { "--stagger-delay": `${delayMs}ms` } as React.CSSProperties
                  }
                  className="ind-item flex items-center gap-[16px] border-b border-[rgba(244,240,232,0.14)] py-[clamp(12px,1.5vw,17px)] font-display text-[clamp(17px,1.9vw,22px)] font-medium text-[#F4F0E8]"
                >
                  <span
                    aria-hidden="true"
                    className="ind-ar block shrink-0 text-[#EF4053]"
                  >
                    <span className="ind-ar-inner not-italic">→</span>
                  </span>
                  <span className="ind-tx block">
                    <span className="ind-tx-inner font-medium">{industry}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
