"use client";

import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { OFFICIAL_SOCIALS, WHATSAPP_CONTACT } from "@/lib/data";
import { FooterLiquidBackground } from "./FooterLiquidBackground";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        setInView(true);
      }
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    const footerEl = footerRef.current;
    if (!footerEl) {
      return () => mediaQuery.removeEventListener("change", handleMotionChange);
    }

    if (mediaQuery.matches) {
      setInView(true);
      return () => mediaQuery.removeEventListener("change", handleMotionChange);
    }

    const revealIfVisible = () => {
      const rect = footerEl.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        setInView(true);
        return true;
      }
      return false;
    };

    if (revealIfVisible()) {
      return () => mediaQuery.removeEventListener("change", handleMotionChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(footerEl);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  const handleBackToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const animationPaused = isPaused || prefersReducedMotion;

  return (
    <footer
      ref={footerRef}
      data-inview={inView ? "true" : "false"}
      className={styles.footer}
    >
      <FooterLiquidBackground paused={animationPaused} />

      <div className={styles.inner}>
        <div className={styles.columns}>
          {/* Brand Section */}
          <div
            className={`${styles.brandCol} ${styles.revealCol}`}
            style={{ "--col-delay": "0ms" } as React.CSSProperties}
          >
            <Link
              href="/"
              aria-label="Signal & Ko. home"
              className={styles.logoLink}
            >
              <Image
                src="/brand/signal-ko-wordmark.png"
                alt="Signal & Ko."
                width={724}
                height={92}
                className={styles.logoImage}
              />
            </Link>
            <p className={styles.tagline}>
              Make your brand impossible to ignore.
            </p>
          </div>

          {/* Explore */}
          <div
            className={styles.revealCol}
            style={{ "--col-delay": "80ms" } as React.CSSProperties}
          >
            <h4 className={styles.columnHeading}>Explore</h4>
            <ul className={styles.linkList}>
              <li>
                <Link href="/about" className={styles.footerLink}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className={styles.footerLink}>
                  Services
                </Link>
              </li>
              <li>
                <Link href="/creators" className={styles.footerLink}>
                  Creators
                </Link>
              </li>
              <li>
                <Link href="/work" className={styles.footerLink}>
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.footerLink}>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div
            className={styles.revealCol}
            style={{ "--col-delay": "160ms" } as React.CSSProperties}
          >
            <h4 className={styles.columnHeading}>Connect</h4>
            <ul className={styles.linkList}>
              <li>
                <Link href="/brands" className={styles.footerLink}>
                  For Brands
                </Link>
              </li>
              <li>
                <Link href="/join-as-creator" className={styles.footerLink}>
                  Join as a Creator
                </Link>
              </li>
              {/* AGENTS.md Rule 3: LinkedIn & X only */}
              {OFFICIAL_SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.footerLink}
                  >
                    {social.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={WHATSAPP_CONTACT.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className={`${styles.footerLink} ${styles.footerLinkWhatsapp}`}
                >
                  {WHATSAPP_CONTACT.label}
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className={`${styles.footerLink} ${styles.footerLinkMuted} ${styles.footerLinkAdmin}`}
                >
                  Agency Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div
            className={styles.revealCol}
            style={{ "--col-delay": "240ms" } as React.CSSProperties}
          >
            <h4 className={styles.columnHeading}>Legal</h4>
            <ul className={styles.linkList}>
              <li>
                <Link href="/privacy" className={styles.footerLink}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className={styles.footerLink}>
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.divider} aria-hidden="true" />

        {/* Oversized solid ivory brand typography */}
        <div className={styles.giantWrap} aria-hidden="true">
          <div className={styles.giantMask}>
            <p className={styles.giantWordmark}>SIGNAL &amp; KO.</p>
          </div>
        </div>

        {/* Bottom copyright, pause control & Back to Top */}
        <div className={styles.bottom}>
          <p className={styles.copyright} suppressHydrationWarning>
            © {new Date().getFullYear()} Signal &amp; Ko. All rights reserved.
          </p>

          <div className={styles.controls}>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={animationPaused}
              disabled={prefersReducedMotion}
              title={
                prefersReducedMotion
                  ? "Animation paused due to reduced motion preference"
                  : undefined
              }
              className={`${styles.controlButton} disabled:cursor-not-allowed disabled:opacity-60`}
            >
              {animationPaused ? (
                <Play className="h-3.5 w-3.5 text-[#EF4053]" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5 text-[#EF4053]" aria-hidden="true" />
              )}
              <span>{animationPaused ? "Play animation" : "Pause animation"}</span>
            </button>

            <button
              type="button"
              onClick={handleBackToTop}
              className={`${styles.controlButton} ${styles.backToTopButton}`}
            >
              <span>Back to top</span>
              <span aria-hidden="true" className={styles.backToTopArrow}>
                ↑
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
