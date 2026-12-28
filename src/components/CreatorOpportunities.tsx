"use client";

import { useState } from "react";
import { CREATOR_OPPORTUNITIES } from "@/lib/data";

export function CreatorOpportunities() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CREATOR_OPPORTUNITIES[activeIdx] ?? CREATOR_OPPORTUNITIES[0];

  if (!current) return null;

  return (
    <div className="grid grid-cols-1 items-start gap-8 min-[861px]:grid-cols-2 min-[861px]:gap-16">
      <ul className="m-0 list-none border-t border-[rgba(244,240,232,0.14)] p-0">
        {CREATOR_OPPORTUNITIES.map((opp, idx) => {
          const isActive = idx === activeIdx;
          return (
            <li
              key={opp.index}
              className="border-b border-[rgba(244,240,232,0.14)]"
            >
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`flex w-full cursor-pointer items-center justify-between gap-4 bg-transparent py-5 text-left font-display text-[clamp(19px,2.2vw,26px)] font-medium transition-[color,padding-left] duration-150 ${
                  isActive
                    ? "pl-2.5 text-[#EF4053]"
                    : "text-[#F4F0E8] hover:pl-1.5 hover:text-[#EF4053]"
                }`}
              >
                <span className="flex items-center gap-4">
                  <span className="font-display text-xs font-semibold text-[#EF4053] tabular-nums">
                    {opp.index}
                  </span>
                  <span>{opp.title}</span>
                </span>
                <span aria-hidden="true" className="text-xs text-[var(--text-muted)]">
                  {isActive ? "Active" : "Select"}
                </span>
              </button>

              {isActive && (
                <p className="m-0 pb-5 pl-9 text-sm leading-relaxed text-[var(--text-secondary)] min-[861px]:hidden">
                  {opp.desc}
                </p>
              )}
            </li>
          );
        })}
      </ul>

      <aside
        aria-live="polite"
        className="hidden rounded-[2px] border border-[rgba(244,240,232,0.18)] bg-[#101014] p-8 min-[861px]:block"
      >
        <p
          aria-hidden="true"
          className="m-0 font-display text-[clamp(64px,9vw,112px)] font-semibold leading-none text-[#EF4053] tabular-nums opacity-90"
        >
          {current.index}
        </p>
        <h3 className="mt-3 font-display text-2xl font-semibold text-[#F4F0E8]">
          {current.title}
        </h3>
        <p className="mt-3 mb-0 text-base leading-relaxed text-[var(--text-secondary)]">
          {current.desc}
        </p>
      </aside>
    </div>
  );
}
