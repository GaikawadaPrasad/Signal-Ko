"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { WHATSAPP_CONTACT } from "@/lib/data";

/**
 * Floating bottom-right action dock: reveals WhatsApp quick-chat (+91 891 958 0904)
 * and Back-to-Top only after the user scrolls down past the Hero.
 */
export function FloatingBackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 transition-[opacity,transform] duration-250 ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <a
        href={WHATSAPP_CONTACT.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className="sk-chip inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#25D366]/60 bg-[#121215]/95 text-[#25D366] shadow-[0_8px_24px_rgba(0,0,0,0.48)] backdrop-blur-md transition-colors duration-150 hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#111117]"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.59 5.96L0 24l6.32-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.44-8.42ZM12.06 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.22-3.75.98 1-3.65-.24-.38a9.87 9.87 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.45 9.9-9.9 9.9Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.64-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </a>

      <button
        type="button"
        onClick={() => {
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        }}
        aria-label="Scroll back to top"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className="sk-chip inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,240,232,0.22)] bg-[#121215]/95 text-[#F4F0E8] shadow-[0_8px_24px_rgba(0,0,0,0.48)] backdrop-blur-md transition-colors duration-150 hover:border-[#EF4053] hover:bg-[#1a1a1f]"
      >
        <ArrowUp className="h-4 w-4 text-[#EF4053]" aria-hidden="true" />
      </button>
    </div>
  );
}
