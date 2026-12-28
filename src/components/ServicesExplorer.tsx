"use client";

import Link from "next/link";
import { useState } from "react";
import type { CanonicalServiceItem } from "@/lib/data";

interface ServicesExplorerProps {
  items: CanonicalServiceItem[];
  ctaPrefix?: string;
}

function ServiceGraphic({ index }: { index: number }) {
  const shapes: React.ReactNode[] = [];
  for (let k = 0; k < 5; k++) {
    const x = 68 + k * 66;
    const y = 120 + Math.sin(index + k) * 40;
    const radius = 16 + ((index * 7 + k * 9) % 24);
    if (k % 2 === 0) {
      shapes.push(
        <circle
          key={k}
          cx={x}
          cy={y.toFixed(1)}
          r={radius}
          fill="none"
          stroke={k % 4 === 0 ? "#EF4053" : "#F4F0E8"}
          strokeWidth="1.6"
          strokeOpacity="0.82"
        />
      );
    } else {
      shapes.push(
        <rect
          key={k}
          x={x - 22}
          y={(y - 16).toFixed(1)}
          width="44"
          height="32"
          fill="none"
          stroke="#F4F0E8"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
      );
    }
  }

  return (
    <svg viewBox="0 0 400 220" aria-hidden="true" className="block w-full h-auto">
      <rect width="400" height="220" fill="#0b0b0e" />
      <line
        x1="28"
        y1="110"
        x2="372"
        y2="110"
        stroke="#EF4053"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
      {shapes}
      <text
        x="32"
        y="194"
        fill="rgba(244,240,232,0.12)"
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="700"
        fontSize="44"
      >
        {String(index + 1).padStart(2, "0")}
      </text>
    </svg>
  );
}

export function ServicesExplorer({
  items,
  ctaPrefix = "/start-a-campaign",
}: ServicesExplorerProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileOpenIdx, setMobileOpenIdx] = useState<number | null>(0);
  const activeItem = items[activeIdx] ?? items[0];

  if (!activeItem) return null;

  return (
    <div className="grid grid-cols-1 items-start gap-8 min-[901px]:grid-cols-12 min-[901px]:gap-14">
      {/* Left: Interactive 10-row list (accordion on mobile) */}
      <ul className="m-0 list-none border-t border-[rgba(244,240,232,0.14)] p-0 min-[901px]:col-span-7">
        {items.map((item, idx) => {
          const isDesktopActive = idx === activeIdx;
          const isMobileOpen = mobileOpenIdx === idx;

          return (
            <li
              key={item.slug}
              className="border-b border-[rgba(244,240,232,0.14)]"
            >
              <button
                type="button"
                aria-expanded={isMobileOpen}
                onClick={() => {
                  setActiveIdx(idx);
                  setMobileOpenIdx((prev) => (prev === idx ? null : idx));
                }}
                className="group flex w-full cursor-pointer items-center justify-between gap-4 bg-transparent py-5 text-left font-display text-[clamp(20px,2.3vw,30px)] font-medium leading-[1.14] tracking-[-0.02em] text-[#F4F0E8] transition-colors"
              >
                <span className="flex items-center gap-4">
                  <span className="min-w-[28px] font-display text-xs font-semibold tracking-[0.08em] text-[#EF4053] tabular-nums">
                    {item.index}
                  </span>
                  <span
                    className={`transition-transform duration-150 ${
                      isDesktopActive
                        ? "text-[#EF4053] min-[901px]:translate-x-2"
                        : "group-hover:text-[#EF4053] group-hover:translate-x-1"
                    }`}
                  >
                    {item.title}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className={`shrink-0 text-xs transition-colors duration-150 ${
                    isDesktopActive
                      ? "text-[#EF4053]"
                      : "text-[var(--text-muted)] group-hover:text-[#EF4053]"
                  }`}
                >
                  {isDesktopActive ? "Selected" : ""}
                </span>
              </button>

              {/* Mobile inline expansion */}
              <div
                className={`${
                  isMobileOpen ? "block" : "hidden"
                } pb-6 min-[901px]:hidden`}
              >
                <figure className="m-0 mb-4 overflow-hidden border border-[rgba(244,240,232,0.14)] bg-[#0b0b0e]">
                  <ServiceGraphic index={idx} />
                  <figcaption className="border-t border-[rgba(244,240,232,0.12)] px-4 py-2 font-display text-xs text-[var(--text-muted)]">
                    {item.visualConcept}
                  </figcaption>
                </figure>
                <p className="mb-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>
                <div className="mb-5 flex flex-wrap gap-2">
                  {item.deliverables.map((del) => (
                    <span
                      key={del}
                      className="rounded-[2px] border border-[rgba(244,240,232,0.16)] bg-[#141418] px-3 py-1 text-xs text-[var(--text-secondary)]"
                    >
                      {del}
                    </span>
                  ))}
                </div>
                <Link
                  href={`${ctaPrefix}?service=${encodeURIComponent(item.slug)}`}
                  className="sk-btn sk-btn-red !min-h-[40px] !px-4 !text-[13px]"
                >
                  <span>Discuss This Service</span>
                </Link>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Right: Desktop Sticky Preview */}
      <aside
        aria-live="polite"
        className="hidden rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#101013] p-6 min-[901px]:sticky min-[901px]:top-24 min-[901px]:col-span-5 min-[901px]:block"
      >
        <figure className="m-0 mb-5 overflow-hidden border border-[rgba(244,240,232,0.14)] bg-[#0b0b0e]">
          <ServiceGraphic index={activeIdx} />
          <figcaption className="border-t border-[rgba(244,240,232,0.12)] px-4 py-2 font-display text-xs text-[var(--text-muted)]">
            {activeItem.visualConcept}
          </figcaption>
        </figure>

        <h3 className="font-display text-2xl font-semibold text-[#F4F0E8]">
          {activeItem.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {activeItem.summary}
        </p>

        <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0">
          {activeItem.deliverables.map((del) => (
            <li
              key={del}
              className="rounded-[2px] border border-[rgba(244,240,232,0.16)] bg-[#16161b] px-3 py-1.5 text-xs text-[var(--text-secondary)]"
            >
              {del}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <Link
            href={`${ctaPrefix}?service=${encodeURIComponent(activeItem.slug)}`}
            className="sk-btn sk-btn-red !min-h-[44px] !px-5 !text-sm"
          >
            <span>Discuss This Service</span>
          </Link>
        </div>
      </aside>
    </div>
  );
}
