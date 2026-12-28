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
            className={`cursor-pointer rounded-[2px] border p-6 text-left transition-[flex-grow,border-color,background-color] duration-300 ${
              isActive
                ? "border-[#EF4053] bg-[#141418] min-[901px]:flex-[3]"
                : "border-[rgba(244,240,232,0.14)] bg-[#0e0e11] min-[901px]:flex-1 hover:border-[rgba(239,64,83,0.45)]"
            }`}
          >
            <span className="mb-3 block font-display text-xs font-semibold text-[#EF4053] tabular-nums">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <h3 className="m-0 font-display text-lg font-medium text-[#F4F0E8]">
              {val.title}
            </h3>
            <p
              className={`m-0 overflow-hidden text-sm leading-relaxed text-[var(--text-secondary)] transition-[max-height,opacity,margin] duration-250 ${
                isActive ? "mt-2.5 max-h-36 opacity-100" : "max-h-0 opacity-0"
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
