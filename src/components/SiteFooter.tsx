"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { OFFICIAL_SOCIALS, WHATSAPP_CONTACT } from "@/lib/data";
import { FooterLiquidBackground } from "./FooterLiquidBackground";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setInView(true);
      }
    };
    mediaQuery.addEventListener("change", handleMotionChange);

    const footerEl = footerRef.current;
    if (!footerEl || mediaQuery.matches) {
      setInView(true);
      return () => mediaQuery.removeEventListener("change", handleMotionChange);
    }

    const revealIfVisible = () => {
      const rect = footerEl.getBoundingClientRect();
      if (rect.top < window.innerHeight + 200) {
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
      { threshold: 0, rootMargin: "0px 0px 200px 0px" }
    );

    observer.observe(footerEl);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      data-inview={inView ? "true" : "false"}
      className={styles.footer}
    >
      <FooterLiquidBackground />

      <div className={styles.inner}>
        <div className={styles.columns}>
          {/* Editorial masthead thesis without duplicating the closing wordmark below */}
          <div
            className={`${styles.brandCol} ${styles.revealCol}`}
            style={{ "--col-delay": "0ms" } as React.CSSProperties}
          >
            <svg
              viewBox="0 0 24 14"
              fill="none"
              aria-hidden="true"
              className={styles.signalSlashes}
              focusable="false"
            >
              <path
                d="M3 13L10 1M13.5 13L20.5 1"
                stroke="#EF4053"
                strokeWidth="1.8"
                strokeLinecap="square"
              />
            </svg>
            <p className={styles.tagline}>
              Make your brand impossible to ignore.
            </p>
            <p className={styles.summary}>
              Creative marketing studio and private-by-default creator casting
              network.
            </p>
          </div>

          {/* Explore */}
          <div
            className={styles.revealCol}
            style={{ "--col-delay": "30ms" } as React.CSSProperties}
          >
            <h2 className={styles.columnHeading}>Explore</h2>
            <ul className={styles.linkList}>
              <li>
                <Link href="/about" className={styles.footerLink}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/why" className={styles.footerLink}>
                  Why Signal &amp; Ko.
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
                <Link href="/testimonials" className={styles.footerLink}>
                  Testimonials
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
            style={{ "--col-delay": "60ms" } as React.CSSProperties}
          >
            <h2 className={styles.columnHeading}>Connect</h2>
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
            </ul>
          </div>

          {/* Legal */}
          <div
            className={`${styles.legalCol} ${styles.revealCol}`}
            style={{ "--col-delay": "180ms" } as React.CSSProperties}
          >
            <h2 className={styles.columnHeading}>Legal</h2>
            <ul className={`${styles.linkList} ${styles.legalLinkList}`}>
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
              <li>
                <Link href="/cookie" className={styles.footerLink}>
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  prefetch={false}
                  className={`${styles.footerLink} ${styles.footerLinkMuted} ${styles.footerLinkAdmin}`}
                >
                  Agency Admin
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental Warm Ivory closing brand signature */}
        <div className={styles.giantWrap} aria-hidden="true">
          <div className={styles.giantMask}>
            <p className={styles.giantWordmark}>SIGNAL &amp; KO.</p>
          </div>
        </div>

        {/* Bottom colophon & architectural motion toggle (floating dock handles Back to Top) */}
        <div className={styles.bottom}>
          <p className={styles.copyright} suppressHydrationWarning>
            © {new Date().getFullYear()} Signal &amp; Ko. All rights reserved.
          </p>

          
        </div>
      </div>
    </footer>
  );
}
