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

  const openMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setMenuOpen(true);
  };

  const closeMenu = () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;
    dialog.close();
    setMenuOpen(false);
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
        <div className="mx-auto flex h-[72px] max-w-[var(--container-max)] items-center gap-[18px] px-[clamp(18px,4vw,48px)]">
          {/* Left: Signal & Ko. Wordmark */}
          <Link
            href="/"
            className="flex flex-none flex-col gap-[4px] no-underline"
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
            <span className="hidden font-display text-[8.5px] font-semibold uppercase leading-none tracking-[0.11em] text-[#EF4053] min-[1101px]:block">
              Make your brand impossible to ignore
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden flex-1 items-center justify-center min-[1101px]:flex"
          >
            <ul className="m-0 flex list-none items-center gap-[22px] p-0 font-display text-[14px] font-medium">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isCurrent =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`inline-block border-b-2 px-[2px] py-[8px] no-underline transition-colors duration-150 ${
                        isCurrent
                          ? "border-[#EF4053] text-[#F4F0E8]"
                          : "border-transparent text-[rgba(244,240,232,0.74)] hover:border-[#EF4053] hover:text-[#F4F0E8]"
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
          <div className="hidden items-center gap-[10px] min-[1101px]:flex">
            <Link
              href="/start-a-campaign"
              className="sk-btn sk-btn-red !min-h-[40px] !px-[16px] !text-[13px]"
            >
              For Brands
              <span className="sk-ix" aria-hidden="true">
                ↗
              </span>
            </Link>
            <Link
              href="/join-as-creator"
              className="sk-btn !min-h-[40px] !px-[16px] !text-[13px]"
            >
              Join as a Creator
              <span className="sk-ix" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className="ml-auto flex h-[44px] w-[46px] flex-col items-center justify-center gap-[5px] rounded-[2px] border border-[rgba(244,240,232,0.28)] bg-transparent transition-colors duration-150 hover:border-[#EF4053] min-[1101px]:hidden"
          >
            <span className="block h-[2px] w-[20px] bg-[#F4F0E8]" />
            <span className="block h-[2px] w-[20px] bg-[#F4F0E8]" />
            <span className="block h-[2px] w-[20px] bg-[#F4F0E8]" />
          </button>
        </div>
      </header>

      {/* Native <dialog> Mobile Drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-navigation-drawer"
        aria-label="Mobile Navigation"
        onClick={(e) => {
          if (e.target === dialogRef.current) closeMenu();
        }}
        className="mobile-nav-dialog m-0 ml-auto h-[100svh] max-h-none w-full max-w-[360px] border-l border-[rgba(244,240,232,0.14)] bg-[#080808] p-0 text-[#F4F0E8]"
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
                className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-[rgba(244,240,232,0.22)] font-display text-lg text-[#F4F0E8] hover:border-[#EF4053] hover:text-[#EF4053]"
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
                            : "text-[rgba(244,240,232,0.85)] hover:text-[#EF4053]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isCurrent && (
                          <span className="text-xs text-[rgba(244,240,232,0.55)]">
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
              className="sk-btn sk-btn-red !w-full !min-h-[50px]"
            >
              For Brands
              <span className="sk-ix" aria-hidden="true">
                ↗
              </span>
            </Link>
            <Link
              href="/join-as-creator"
              onClick={closeMenu}
              className="sk-btn !w-full !min-h-[50px]"
            >
              Join as a Creator
              <span className="sk-ix" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
