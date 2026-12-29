"use client";

import { useState } from "react";
import { CORE_VALUES } from "@/lib/data";

export function ValuesAccordion() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="flex flex-col gap-2.5 min-[901px]:flex-row">
      {CORE_VALUES.map((val, idx) => {
        const isActive = activeIdx === idx;
        return (
          <button
            key={val.title}
            type="button"
            aria-expanded={isActive}
            onClick={() => setActiveIdx(idx)}
            onMouseEnter={() => {
              if (typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches) {
                setActiveIdx(idx);
              }
            }}
            onFocus={() => setActiveIdx(idx)}
            className={`min-w-0 cursor-pointer rounded-[14px] border bg-gradient-to-br from-[#18181D] to-[#121216] p-[26px] text-left transition-[flex-grow,border-color] duration-300 ${
              isActive
                ? "border-[#EF4053] min-[901px]:flex-[3.2]"
                : "border-[rgba(245,241,232,0.10)] min-[901px]:flex-1 hover:border-[rgba(255,59,82,0.45)]"
            }`}
          >
            <h3 className="m-0 mb-2.5 font-display text-[18px] font-semibold text-[#F4F0E8]">
              {val.title}
            </h3>
            <p
              className={`m-0 overflow-hidden text-[15px] leading-relaxed text-[var(--text-secondary)] transition-[max-height,opacity] duration-300 ${
                isActive ? "max-h-32 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              {val.desc}
            </p>
          </button>
        );
      })}
    </div>
  );
}
