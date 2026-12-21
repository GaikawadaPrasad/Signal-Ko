"use client";

import { useEffect, useRef, useState } from "react";

interface RollingNumberProps {
  value: number;
  durationMs?: number;
}

/**
 * Smoothly rolls numeric KPI counters between integer states (e.g. Admin metrics)
 * with immediate fallback under prefers-reduced-motion.
 */
export function RollingNumber({ value, durationMs = 360 }: RollingNumberProps) {
  const [display, setDisplay] = useState(value);
  const currentRef = useRef(value);

  useEffect(() => {
    const startVal = currentRef.current;
    if (startVal === value) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      currentRef.current = value;
      setDisplay(value);
      return;
    }

    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(startVal + (value - startVal) * eased);
      currentRef.current = next;
      setDisplay(next);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentRef.current = value;
        setDisplay(value);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [value, durationMs]);

  return <>{display}</>;
}
