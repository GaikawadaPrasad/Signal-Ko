import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { OFFICIAL_SOCIALS, WHATSAPP_CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Say hello to Signal & Ko. — connect for brand campaign inquiries, creator applications, or general questions.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader title="Say hello." />

      <section className="py-[clamp(40px,6vw,90px)]">
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-[clamp(24px,5vw,80px)] px-[var(--container-pad)] min-[801px]:grid-cols-[1fr_1.3fr]">
          <div className="space-y-6">
            <div>
              <p className="font-display text-sm font-semibold text-[#F4F0E8]">
                Email
              </p>
              <span className="mt-1.5 inline-block rounded-[2px] bg-[#D92B3F] px-[10px] py-[3px] font-display text-[11px] font-semibold text-white">
                hello@ address to be supplied
              </span>
            </div>

            <div>
              <p className="font-display text-sm font-semibold text-[#F4F0E8]">
                WhatsApp
              </p>
              <a
                href={WHATSAPP_CONTACT.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex min-h-[36px] items-center gap-1.5 font-display text-sm font-medium text-[#25D366] no-underline hover:underline"
              >
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div>
              <p className="font-display text-sm font-semibold text-[#F4F0E8]">
                Official channels
              </p>
              <p className="mt-2 flex flex-wrap items-center gap-3 text-sm text-[var(--text-secondary)]">
                {OFFICIAL_SOCIALS.map((social, idx) => (
                  <span key={social.label} className="inline-flex items-center gap-3">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 no-underline hover:text-[#EF4053] hover:underline"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#EF4053]" aria-hidden="true" />
                    </a>
                  </span>
                ))}
              </p>
            </div>

            <div className="space-y-3 border-t border-[rgba(244,240,232,0.14)] pt-6">
              <p className="font-display text-xs font-medium text-[#EF4053]">
                Direct pathways
              </p>
              <Link
                href="/start-a-campaign"
                className="flex min-h-[44px] items-center justify-between rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#121212] px-4 py-2.5 text-sm font-medium text-[#F4F0E8] no-underline transition-colors hover:border-[#EF4053]"
              >
                <span>Start a Brand Campaign</span>
                <ArrowUpRight className="h-4 w-4 text-[#EF4053]" aria-hidden="true" />
              </Link>
              <Link
                href="/join-as-creator"
                className="flex min-h-[44px] items-center justify-between rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#121212] px-4 py-2.5 text-sm font-medium text-[#F4F0E8] no-underline transition-colors hover:border-[#EF4053]"
              >
                <span>Join Our Creator Network</span>
                <ArrowUpRight className="h-4 w-4 text-[#EF4053]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
