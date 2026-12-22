import Link from "next/link";
import { OFFICIAL_SOCIALS, WHATSAPP_CONTACT } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-[rgba(244,240,232,0.14)] bg-[#080808] pb-[32px] pt-[64px] text-[#F4F0E8]">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
        <div className="grid gap-[32px] md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-[22px] font-semibold tracking-[-0.02em] text-[#F4F0E8]">
              SIGNAL <span className="text-[#EF4053]">&amp;</span> KO.
            </p>
            <p className="mt-2 max-w-[34ch] text-sm text-[var(--text-secondary)]">
              Make your brand impossible to ignore.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-display text-[14px] font-semibold text-[#EF4053]">
              Explore
            </h4>
            <ul className="m-0 grid list-none gap-0.5 p-0 text-sm">
              <li>
                <Link
                  href="/about"
                  className="sk-footer-link text-[var(--text-secondary)] hover:text-white hover:underline"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="sk-footer-link text-[var(--text-secondary)] hover:text-white hover:underline"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/creators"
                  className="sk-footer-link text-[var(--text-secondary)] hover:text-white hover:underline"
                >
                  Creators
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="sk-footer-link text-[var(--text-secondary)] hover:text-white hover:underline"
                >
                  Our Work
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="sk-footer-link text-[var(--text-secondary)] hover:text-white hover:underline"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-display text-[14px] font-semibold text-[#EF4053]">
              Connect
            </h4>
            <ul className="m-0 grid list-none gap-0.5 p-0 text-sm">
              <li>
                <Link
                  href="/brands"
                  className="sk-footer-link text-[var(--text-secondary)] hover:text-white hover:underline"
                >
                  For Brands
                </Link>
              </li>
              <li>
                <Link
                  href="/join-as-creator"
                  className="sk-footer-link text-[var(--text-secondary)] hover:text-white hover:underline"
                >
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
                    className="sk-footer-link text-[var(--text-secondary)] hover:text-white hover:underline"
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
                  className="sk-footer-link text-[var(--text-secondary)] hover:text-[#25D366] hover:underline"
                >
                  {WHATSAPP_CONTACT.label}
                </a>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="sk-footer-link text-[var(--text-muted)] hover:text-[#EF4053] hover:underline"
                >
                  Agency Admin
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-display text-[14px] font-semibold text-[#EF4053]">
              Legal
            </h4>
            <ul className="m-0 grid list-none gap-0.5 p-0 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="sk-footer-link text-[var(--text-secondary)] hover:text-white hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="sk-footer-link text-[var(--text-secondary)] hover:text-white hover:underline"
                >
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-[40px] flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(244,240,232,0.1)] pt-6">
          <p className="m-0 text-[14px] text-[var(--text-muted)]">
            © {new Date().getFullYear()} Signal &amp; Ko. All rights reserved.
          </p>
          <a
            href="#main-content"
            className="inline-flex min-h-[44px] items-center gap-2 font-display text-xs font-medium text-[var(--text-muted)] no-underline transition-colors duration-150 hover:text-[#F4F0E8]"
          >
            <span>Back to top</span>
            <span aria-hidden="true" className="text-[#EF4053]">
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
