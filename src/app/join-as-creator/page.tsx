import type { Metadata } from "next";
import { CreatorRegistrationForm } from "@/components/CreatorRegistrationForm";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Join as a Creator",
  description:
    "Private-by-default creator registration for Signal & Ko. Your contact details and rates remain confidential.",
};

export default function JoinCreatorPage() {
  return (
    <div className="bg-[#080808] text-[var(--text-ivory)]">
      <PageHeader
        eyebrow="Private-by-default registration"
        title="Join Our Creator Network"
        description="Submit your channels, niche, and availability. Every profile is private by default—phone numbers, email addresses, and rate expectations are never shown publicly."
      />

      <section className="py-[clamp(40px,6vw,90px)]">
        <div className="mx-auto grid max-w-[var(--container-max)] gap-10 px-[var(--container-pad)] lg:grid-cols-12">
          <div className="lg:col-span-8">
            <CreatorRegistrationForm />
          </div>
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#121212] p-6">
              <p className="font-display text-xs font-medium text-[var(--accent-red)]">
                Privacy guarantee
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                <li>
                  <strong className="text-[var(--text-ivory)]">Zero minimum followers:</strong>{" "}
                  Micro-creators and emerging voices are welcome regardless of
                  audience size.
                </li>
                <li>
                  <strong className="text-[var(--text-ivory)]">Private by default:</strong>{" "}
                  Your email, phone/WhatsApp, and rates are visible only to
                  Signal &amp; Ko. admins.
                </li>
                <li>
                  <strong className="text-[var(--text-ivory)]">Separate public opt-in:</strong>{" "}
                  Public showcase permission is unchecked by default and only
                  applies after approval.
                </li>
                <li>
                  <strong className="text-[var(--text-ivory)]">Tracked submission:</strong>{" "}
                  You receive an <code className="text-[var(--text-ivory)]">SK-CR-</code>{" "}
                  Reference ID on completion.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
