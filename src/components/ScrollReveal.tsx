"use client";

import { useEffect, useRef, useState } from "react";

export type ScrollRevealVariant = "up" | "left" | "right" | "scale";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: ScrollRevealVariant;
}

/**
 * Scroll-triggered GPU reveal supporting directional vertical/horizontal slide and micro-stagger.
 * Immediately reveals elements already in or above the viewport and respects reduced motion.
 */
export function ScrollReveal({
  children,
  className = "",
  delayMs = 0,
  variant = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-variant={variant}
      style={
        delayMs
          ? ({ "--sr-delay": `${delayMs}ms` } as React.CSSProperties)
          : undefined
      }
      className={`sk-sr ${inView ? "is-in" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
