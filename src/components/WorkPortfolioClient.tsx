"use client";

import { useEffect, useRef, useState } from "react";
import { WORK_PLACEHOLDERS, type WorkPlaceholder } from "@/lib/data";

const WORK_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "ai", label: "AI & Tech" },
  { id: "legaltech", label: "LegalTech" },
  { id: "social", label: "Social" },
];

function PlaceholderSvg({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 400 220" aria-hidden="true" className="block h-auto w-full">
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
      <circle
        cx={90 + index * 40}
        cy={90 + index * 15}
        r={32}
        fill="none"
        stroke="#EF4053"
        strokeWidth="1.6"
      />
      <rect
        x={210 - index * 20}
        y={65}
        width="68"
        height="48"
        fill="none"
        stroke="#F4F0E8"
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
      <text
        x="32"
        y="194"
        fill="rgba(244,240,232,0.12)"
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="700"
        fontSize="44"
      >
        0{index + 1}
      </text>
    </svg>
  );
}

export function WorkPortfolioClient() {
  const [filter, setFilter] = useState("all");
  const [selectedWork, setSelectedWork] = useState<WorkPlaceholder | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleItems = WORK_PLACEHOLDERS.filter(
    (item) => filter === "all" || item.categoryTags.includes(filter)
  );

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (selectedWork && !dlg.open) {
      dlg.showModal();
    } else if (!selectedWork && dlg.open) {
      dlg.close();
    }
  }, [selectedWork]);

  return (
    <>
      <div
        role="tablist"
        aria-label="Filter collaborations by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {WORK_CATEGORIES.map((cat) => {
          const active = filter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(cat.id)}
              className={`min-h-[42px] cursor-pointer rounded-[2px] border px-4 font-display text-xs font-semibold uppercase tracking-[0.06em] transition-colors ${
                active
                  ? "border-[#EF4053] bg-[#EF4053] text-[#111117]"
                  : "border-[rgba(244,240,232,0.22)] bg-transparent text-[var(--text-secondary)] hover:border-[#EF4053] hover:text-[#F4F0E8]"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {visibleItems.length === 0 ? (
        <div className="rounded-[2px] border border-[rgba(244,240,232,0.18)] bg-[#101013] p-8">
          <h3 className="font-display text-xl font-semibold text-[#F4F0E8]">
            No approved campaigns in this category yet
          </h3>
          <p className="mt-2 max-w-[56ch] text-sm text-[var(--text-secondary)]">
            Published campaigns appear here only after formal client release and
            verified metric sign-off.
          </p>
          <button
            type="button"
            onClick={() => setFilter("all")}
            className="sk-btn mt-4 !min-h-[40px] !text-[13px]"
          >
            Show all slots
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((work, idx) => (
            <article
              key={work.id}
              className="flex flex-col overflow-hidden rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#101013] transition-colors hover:border-[rgba(239,64,83,0.48)]"
            >
              <figure className="m-0 border-b border-[rgba(244,240,232,0.14)]">
                <PlaceholderSvg index={idx} />
                <figcaption className="border-t border-[rgba(244,240,232,0.1)] px-4 py-2 font-display text-xs text-[var(--text-muted)]">
                  Visual awaiting owner clearance
                </figcaption>
              </figure>

              <div className="flex flex-1 flex-col p-6">
                <span className="mb-3 self-start rounded-[2px] border border-[rgba(239,64,83,0.4)] bg-[rgba(239,64,83,0.12)] px-2.5 py-1 font-display text-xs font-medium text-[#F4F0E8]">
                  {work.status}
                </span>
                <span className="font-display text-xs font-medium text-[#EF4053]">
                  {work.industry}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-medium text-[#F4F0E8]">
                  {work.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {work.objective}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedWork(work)}
                  className="sk-btn mt-5 self-start !min-h-[40px] !px-4 !text-[13px]"
                >
                  View Placeholder Spec
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Native <dialog> preview modal */}
      <dialog
        ref={dialogRef}
        aria-labelledby="case-preview-title"
        onClose={() => setSelectedWork(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setSelectedWork(null);
        }}
        className="m-auto w-[min(680px,calc(100vw-32px))] rounded-[2px] border border-[rgba(244,240,232,0.22)] bg-[#121216] p-6 text-[#F4F0E8] sm:p-9"
      >
        {selectedWork && (
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#EF4053]">
                  {selectedWork.status}
                </p>
                <h1
                  id="case-preview-title"
                  className="mt-1.5 font-display text-2xl font-semibold text-[#F4F0E8] sm:text-3xl"
                >
                  {selectedWork.title}
                </h1>
              </div>
              <button
                type="button"
                aria-label="Close placeholder spec"
                onClick={() => setSelectedWork(null)}
                autoFocus
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] border border-[rgba(244,240,232,0.24)] bg-transparent text-lg text-[#F4F0E8] hover:border-[#EF4053]"
              >
                ×
              </button>
            </div>

            <dl className="my-5 grid grid-cols-1 gap-4 border-y border-[rgba(244,240,232,0.14)] py-4 sm:grid-cols-3">
              <div>
                <dt className="font-display text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  Industry
                </dt>
                <dd className="mt-1 font-display text-sm font-medium text-[#F4F0E8]">
                  {selectedWork.industry}
                </dd>
              </div>
              <div>
                <dt className="font-display text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  Platforms
                </dt>
                <dd className="mt-1 font-display text-sm font-medium text-[#F4F0E8]">
                  {selectedWork.platforms.join(", ")}
                </dd>
              </div>
              <div>
                <dt className="font-display text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  Verification Status
                </dt>
                <dd className="mt-1 font-display text-sm font-medium text-[#EF4053]">
                  Pending Release
                </dd>
              </div>
            </dl>

            <div className="space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              <div>
                <h2 className="font-display text-base font-semibold text-[#F4F0E8]">
                  Planned Objective
                </h2>
                <p className="mt-1">{selectedWork.objective}</p>
              </div>
              <div>
                <h2 className="font-display text-base font-semibold text-[#F4F0E8]">
                  Approach
                </h2>
                <p className="mt-1">{selectedWork.approach}</p>
              </div>
              <div className="border border-l-2 border-[rgba(244,240,232,0.16)] border-l-[#EF4053] bg-[#0a0a0c] p-4 text-xs text-[var(--text-muted)]">
                Verification policy: Campaign metrics (impressions, engagement
                rate, comments, clicks) are displayed only once client approval
                and authentic analytics are provided.
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
