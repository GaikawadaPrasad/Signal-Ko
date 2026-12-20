import Link from "next/link";
import { OFFICIAL_SOCIALS } from "@/lib/data";

export function SiteFooter() {
  return (
    <footer className="border-t border-[rgba(244,240,232,0.14)] bg-[#080808] pb-[32px] pt-[64px] text-[#F4F0E8]">
      <div className="mx-auto max-w-[var(--container-max)] px-[clamp(18px,4vw,48px)]">
        <div className="grid gap-[32px] md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-[22px] font-bold tracking-[-0.02em] text-[#F4F0E8]">
              SIGNAL <span className="text-[#EF4053]">&amp;</span> KO.
            </p>
            <p className="mt-2 max-w-[34ch] text-sm text-[rgba(244,240,232,0.75)]">
              Make your brand impossible to ignore.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-display text-[14px] font-bold text-[#EF4053]">
              Explore
            </h4>
            <ul className="m-0 grid list-none gap-2 p-0 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-[rgba(244,240,232,0.85)] no-underline hover:text-white hover:underline"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-[rgba(244,240,232,0.85)] no-underline hover:text-white hover:underline"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/creators"
                  className="text-[rgba(244,240,232,0.85)] no-underline hover:text-white hover:underline"
                >
                  Creators
                </Link>
              </li>
              <li>
                <Link
                  href="/work"
                  className="text-[rgba(244,240,232,0.85)] no-underline hover:text-white hover:underline"
                >
                  Our Work
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[rgba(244,240,232,0.85)] no-underline hover:text-white hover:underline"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-display text-[14px] font-bold text-[#EF4053]">
              Connect
            </h4>
            <ul className="m-0 grid list-none gap-2 p-0 text-sm">
              <li>
                <Link
                  href="/brands"
                  className="text-[rgba(244,240,232,0.85)] no-underline hover:text-white hover:underline"
                >
                  For Brands
                </Link>
              </li>
              <li>
                <Link
                  href="/join-as-creator"
                  className="text-[rgba(244,240,232,0.85)] no-underline hover:text-white hover:underline"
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
                    className="text-[rgba(244,240,232,0.85)] no-underline hover:text-white hover:underline"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/admin"
                  className="text-[rgba(244,240,232,0.65)] no-underline hover:text-[#EF4053] hover:underline"
                >
                  Agency Admin
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-display text-[14px] font-bold text-[#EF4053]">
              Legal
            </h4>
            <ul className="m-0 grid list-none gap-2 p-0 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="text-[rgba(244,240,232,0.85)] no-underline hover:text-white hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-[rgba(244,240,232,0.85)] no-underline hover:text-white hover:underline"
                >
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-[40px] text-[14px] text-[rgba(244,240,232,0.6)]">
          © {new Date().getFullYear()} Signal &amp; Ko. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
