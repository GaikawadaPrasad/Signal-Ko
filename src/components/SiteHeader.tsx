"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PRIMARY_NAV_ITEMS } from "@/lib/data";

export function SiteHeader() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<number | null>(null);
  const lastDragRef = useRef<{ x: number; t: number } | null>(null);
  const flingVelRef = useRef<number>(0);

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setDragX(0);
    dialog.showModal();
    setMenuOpen(true);
  };

  const closeMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;
    setDragX(0);
    setIsDragging(false);
    flingVelRef.current = 0;
    dialog.close();
    setMenuOpen(false);
  };

  const handleDrawerPointerDown = (e: React.PointerEvent<HTMLDialogElement>) => {
    if (e.pointerType !== "touch" && e.pointerType !== "pen") return;
    dragStartRef.current = e.clientX;
    lastDragRef.current = { x: e.clientX, t: performance.now() };
    flingVelRef.current = 0;
    setIsDragging(true);
  };

  const handleDrawerPointerMove = (e: React.PointerEvent<HTMLDialogElement>) => {
    if (!isDragging || dragStartRef.current === null) return;
    const now = performance.now();
    if (lastDragRef.current) {
      const dt = Math.max(1, now - lastDragRef.current.t);
      flingVelRef.current = (e.clientX - lastDragRef.current.x) / dt;
    }
    lastDragRef.current = { x: e.clientX, t: now };

    const dx = e.clientX - dragStartRef.current;
    if (dx < 0) {
      // Logarithmic rubber-band resistance past the left open edge
      const resistance =
        -(1 - 1 / ((Math.abs(dx) * 0.55) / 320 + 1)) * 64;
      setDragX(resistance);
    } else {
      setDragX(dx);
    }
  };

  const handleDrawerPointerEnd = () => {
    if (!isDragging) return;
    const finalDx = dragX;
    const velocityX = flingVelRef.current;
    dragStartRef.current = null;
    lastDragRef.current = null;
    flingVelRef.current = 0;
    setIsDragging(false);
    if (finalDx > 88 || (velocityX > 0.42 && finalDx > 18)) {
      closeMenu();
    } else {
      setDragX(0);
    }
  };

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => setMenuOpen(false);
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[rgba(244,240,232,0.12)] bg-[#080808]/95 backdrop-blur-md">
        <div className="sk-scroll-progress" aria-hidden="true" />
        <div className="mx-auto flex max-w-[var(--container-max)] items-center gap-[18px] px-[var(--container-pad)] pb-[14px] pt-[20px] sm:pb-[16px] sm:pt-[24px]">
          {/* Left: Signal & Ko. Wordmark (shared element transition anchor) */}
          <Link
            href="/"
            className="sk-vt-wordmark flex flex-none flex-col gap-[4px] no-underline"
            aria-label="Signal & Ko. home"
          >
            <Image
              src="/brand/signal-ko-wordmark.png"
              alt="Signal & Ko."
              width={205}
              height={26}
              priority
              className="block h-[26px] w-auto object-contain"
            />
            <span className="hidden whitespace-nowrap font-display text-[8.5px] font-semibold uppercase leading-none tracking-[0.11em] text-[#EF4053] sm:block">
              Make your brand impossible to ignore
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden flex-1 items-center justify-center min-[1260px]:flex"
          >
            <ul className="m-0 flex list-none items-center gap-[clamp(12px,1.25vw,18px)] p-0 font-display text-[13.5px] font-medium">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isCurrent =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href} className="whitespace-nowrap">
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`sk-nav-link whitespace-nowrap ${
                        isCurrent
                          ? "text-[#F4F0E8]"
                          : "text-[var(--text-secondary)] hover:text-[#F4F0E8]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Dual Pathway CTAs */}
          <div className="hidden shrink-0 items-center gap-[10px] min-[1260px]:flex">
            <Link
              href="/start-a-campaign"
              className="sk-btn sk-btn-red whitespace-nowrap !min-h-[40px] !px-[20px] !text-[14px]"
            >
              For Brands
            </Link>
            <Link
              href="/join-as-creator"
              className="sk-btn whitespace-nowrap !min-h-[40px] !px-[20px] !text-[14px]"
            >
              Join as a Creator
            </Link>
          </div>

          {/* Mobile Menu Trigger — blur-crossfading Menu <-> X icon */}
          <button
            type="button"
            onClick={() => (menuOpen ? closeMenu() : openMenu())}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="ml-auto flex h-[44px] w-[44px] items-center justify-center rounded-[10px] border border-[rgba(244,240,232,0.22)] bg-[rgba(255,255,255,0.03)] text-[#F4F0E8] transition-colors duration-150 hover:border-[#EF4053] min-[1260px]:hidden"
          >
            <span className="sk-icon-morph" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="square"
                className={`sk-icon-layer ${!menuOpen ? "is-active" : ""}`}
              >
                <line x1="2" y1="5" x2="18" y2="5" />
                <line x1="2" y1="10" x2="18" y2="10" />
                <line x1="2" y1="15" x2="18" y2="15" />
              </svg>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="square"
                className={`sk-icon-layer ${menuOpen ? "is-active" : ""}`}
              >
                <line x1="4" y1="4" x2="16" y2="16" />
                <line x1="16" y1="4" x2="4" y2="16" />
              </svg>
            </span>
          </button>
        </div>
      </header>

      {/* Native <dialog> Mobile Drawer with rubber-band edge resistance */}
      <dialog
        ref={dialogRef}
        id="mobile-navigation-drawer"
        aria-label="Mobile Navigation"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeMenu();
        }}
        onPointerDown={handleDrawerPointerDown}
        onPointerMove={handleDrawerPointerMove}
        onPointerUp={handleDrawerPointerEnd}
        onPointerCancel={handleDrawerPointerEnd}
        style={
          dragX !== 0
            ? {
                transform: `translateX(${dragX}px)`,
                transition: isDragging ? "none" : "transform 280ms var(--ease-out)",
              }
            : undefined
        }
        className="mobile-nav-dialog sk-drawer-surface m-0 ml-auto h-[100svh] max-h-none w-full max-w-[360px] border-l border-[rgba(244,240,232,0.14)] bg-[#080808] p-0 text-[#F4F0E8]"
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-[rgba(244,240,232,0.14)] pb-4">
              <span className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#EF4053]">
                Menu
              </span>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[rgba(244,240,232,0.22)] font-display text-lg text-[#F4F0E8] transition-colors hover:border-[#EF4053] hover:text-[#EF4053]"
              >
                ×
              </button>
            </div>

            <nav aria-label="Mobile Primary" className="mt-4">
              <ul className="m-0 list-none divide-y divide-[rgba(244,240,232,0.14)] p-0">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const isCurrent =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`flex min-h-[52px] items-center justify-between py-3 font-display text-[18px] font-medium no-underline transition-colors ${
                          isCurrent
                            ? "text-[#EF4053]"
                            : "text-[var(--text-secondary)] hover:text-[#EF4053]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isCurrent && (
                          <span className="text-xs text-[var(--text-muted)]">
                            Current
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="space-y-3 border-t border-[rgba(244,240,232,0.14)] pt-6">
            <Link
              href="/start-a-campaign"
              onClick={closeMenu}
              className="sk-btn sk-btn-red !w-full !min-h-[52px]"
            >
              For Brands
            </Link>
            <Link
              href="/join-as-creator"
              onClick={closeMenu}
              className="sk-btn !w-full !min-h-[52px]"
            >
              Join as a Creator
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
