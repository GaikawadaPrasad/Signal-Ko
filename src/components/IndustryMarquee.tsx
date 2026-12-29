"use client";

import Link from "next/link";
import { useState } from "react";
import { MARQUEE_INDUSTRIES } from "@/lib/data";

export function IndustryMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="flex items-center border-y border-[rgba(245,241,232,0.10)] bg-[#0D0D10]"
      aria-label="Target industries we work across"
    >
      <div className="flex-1 overflow-hidden whitespace-nowrap py-5">
        <div
          className={`inline-flex items-center gap-9 font-display text-[18px] font-medium text-[#ACA8A0] ${
            paused ? "[animation-play-state:paused]" : "hover:[animation-play-state:paused]"
          }`}
          style={{ animation: "sk-marquee-scroll 32s linear infinite" }}
        >
          {[...MARQUEE_INDUSTRIES, ...MARQUEE_INDUSTRIES].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-9">
              <Link
                href={`/start-a-campaign?industry=${encodeURIComponent(item)}`}
                className="no-underline transition-colors hover:text-[#EF4053]"
              >
                {item}
              </Link>
              <span aria-hidden="true" className="text-[#FF3B52]">
                •
              </span>
            </span>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        className="sk-chip mr-4 shrink-0 rounded-full border border-[rgba(244,240,232,0.22)] bg-[rgba(245,241,232,0.03)] px-4 py-1.5 font-sans text-xs font-medium text-[#F4F0E8] hover:border-[#EF4053] sm:mr-8"
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
