"use client";

import { useEffect, useRef, useState } from "react";

interface MaskRevealProps {
  children: React.ReactNode;
  className?: string;
}

export function MaskReveal({ children, className = "" }: MaskRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight * 0.88) {
      setVisible(true);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`sk-mask-wipe ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
