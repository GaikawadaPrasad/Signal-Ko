"use client";

import Link from "next/link";
import { useState } from "react";
import { MARQUEE_INDUSTRIES } from "@/lib/data";

export function IndustryMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="flex items-center border-y border-[rgba(244,240,232,0.14)] bg-[#0b0b0d]"
      aria-label="Target industries we work across"
    >
      <div className="flex-1 overflow-hidden whitespace-nowrap py-4">
        <div
          className={`inline-flex items-center gap-8 font-display text-base font-medium text-[var(--text-secondary)] ${
            paused ? "[animation-play-state:paused]" : "hover:[animation-play-state:paused]"
          }`}
          style={{ animation: "sk-marquee-scroll 38s linear infinite" }}
        >
          {[...MARQUEE_INDUSTRIES, ...MARQUEE_INDUSTRIES].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <Link
                href={`/start-a-campaign?industry=${encodeURIComponent(item)}`}
                className="no-underline transition-colors hover:text-[#EF4053]"
              >
                {item}
              </Link>
              <span aria-hidden="true" className="text-[#EF4053]">
                /
              </span>
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="mr-4 shrink-0 rounded-[2px] border border-[rgba(244,240,232,0.28)] bg-[#141418] px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.08em] text-[#F4F0E8] hover:border-[#EF4053] sm:mr-8"
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
