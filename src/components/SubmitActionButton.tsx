"use client";

import { ArrowUpRight, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

interface SubmitActionButtonProps {
  isSubmitting: boolean;
  idleLabel: string;
  stages: string[];
  className?: string;
}

/**
 * Morphs CTA button smoothly into a pill spinner while cycling stepped
 * labor-illusion progress text so wait states feel responsive and transparent.
 */
export function SubmitActionButton({
  isSubmitting,
  idleLabel,
  stages,
  className = "",
}: SubmitActionButtonProps) {
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    if (!isSubmitting) {
      setStageIndex(0);
      return;
    }
    const id = window.setInterval(() => {
      setStageIndex((i) => Math.min(stages.length - 1, i + 1));
    }, 380);
    return () => window.clearInterval(id);
  }, [isSubmitting, stages.length]);

  const activeStage = stages[stageIndex] ?? idleLabel;

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        aria-label={isSubmitting ? activeStage : idleLabel}
        data-loading={isSubmitting ? "true" : "false"}
        className={`sk-btn sk-btn-red sk-morph-pill disabled:opacity-90 ${className}`}
      >
        {!isSubmitting && <span>{idleLabel}</span>}
        <span className="sk-icon-morph" aria-hidden="true">
          <ArrowUpRight
            className={`sk-icon-layer h-4 w-4 ${!isSubmitting ? "is-active" : ""}`}
          />
          <Loader2
            className={`sk-icon-layer h-4 w-4 animate-spin ${isSubmitting ? "is-active" : ""}`}
          />
        </span>
      </button>

      {isSubmitting && (
        <span
          role="status"
          aria-live="polite"
          className="font-display text-xs font-medium tracking-[0.04em] text-[var(--text-secondary)]"
        >
          {activeStage}
        </span>
      )}
    </div>
  );
}
