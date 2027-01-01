"use client";

import { useState } from "react";
import { CREATOR_OPPORTUNITIES } from "@/lib/data";

export function CreatorOpportunities() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CREATOR_OPPORTUNITIES[activeIdx] ?? CREATOR_OPPORTUNITIES[0];

  if (!current) return null;

  return (
    <div className="grid grid-cols-1 items-start gap-8 min-[861px]:grid-cols-2 min-[861px]:gap-16">
      <ul className="m-0 list-none border-t border-[rgba(245,241,232,0.10)] p-0">
        {CREATOR_OPPORTUNITIES.map((opp, idx) => {
          const isActive = idx === activeIdx;
          return (
            <li
              key={opp.index}
              className="border-b border-[rgba(245,241,232,0.10)]"
            >
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => {
                  if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
                    setActiveIdx(idx);
                  }
                }}
                onFocus={() => setActiveIdx(idx)}
                className={`flex w-full cursor-pointer items-center justify-between gap-4 bg-transparent py-[22px] text-left font-display text-[clamp(19px,2.2vw,26px)] font-semibold transition-[color,padding-left] duration-200 ${
                  isActive
                    ? "pl-2.5 text-[#EF4053]"
                    : "text-[#F5F1E8] hover:pl-2.5 hover:text-[#EF4053]"
                }`}
              >
                <span className="flex items-center gap-4">
                  <span className="font-display text-xs font-semibold text-[#EF4053] tabular-nums">
                    {opp.index}
                  </span>
                  <span>{opp.title}</span>
                </span>
                <span aria-hidden="true" className="text-xs text-[#7F7B74]">
                  {isActive ? "Active" : "Select"}
                </span>
              </button>

              {isActive && (
                <p className="m-0 pb-5 pl-9 text-sm leading-relaxed text-[#ACA8A0] min-[861px]:hidden">
                  {opp.desc}
                </p>
              )}
            </li>
          );
        })}
      </ul>

      <aside
        aria-live="polite"
        className="sk-spotlight-card hidden rounded-[14px] border border-[rgba(245,241,232,0.18)] p-9 min-[861px]:block"
      >
        <p
          aria-hidden="true"
          className="m-0 font-display text-[clamp(64px,9vw,108px)] font-bold leading-none text-[#EF4053] tabular-nums opacity-90"
        >
          {current.index}
        </p>
        <h3 className="mt-3 font-display text-[26px] font-semibold text-[#F5F1E8]">
          {current.title}
        </h3>
        <p className="mt-3 mb-0 text-base leading-relaxed text-[#ACA8A0]">
          {current.desc}
        </p>
      </aside>
    </div>
  );
}
