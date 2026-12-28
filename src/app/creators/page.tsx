import type { Metadata } from "next";
import Link from "next/link";
import { CoralCtaBand } from "@/components/CoralCtaBand";
import { CreatorOpportunities } from "@/components/CreatorOpportunities";
import { PageHeader } from "@/components/PageHeader";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { CREATOR_NICHES, CREATOR_PROCESS_STEPS } from "@/lib/data";
import { listPublicShowcaseCreators } from "@/lib/store";

export const metadata: Metadata = {
  title: "For Creators",
  description:
    "Your creativity deserves to be seen. Join the private-by-default Signal & Ko. creator network—no minimum followers required.",
};

export const dynamic = "force-dynamic";

const CREATOR_BENEFITS = [
  {
    title: "Brand Opportunities",
    desc: "Relevant paid, sponsored, and UGC campaigns matched to your voice and niche.",
  },
  {
    title: "Creative Freedom",
    desc: "Produce content around what makes your audience trust you.",
  },
  {
    title: "Private by Default",
    desc: "Phone numbers, email addresses, and rates stay hidden unless separately approved.",
  },
  {
    title: "Clear Support",
    desc: "One dedicated team coordinating briefs, timelines, and deliverables.",
  },
];

export default async function CreatorsPage() {
  const publicCreators = await listPublicShowcaseCreators();

  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader
        eyebrow="For Creators"
        title="Your creativity deserves to be seen."
        description="Join our private-by-default creator network to collaborate with ambitious brands and build opportunities around your authentic voice."
      >
        <Link href="/join-as-creator" className="sk-btn sk-btn-red">
          Join Our Network
        </Link>
        <a href="#creator-opportunities" className="sk-btn">
          Explore Opportunities
        </a>
      </PageHeader>

      {/* Why join our network */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0c0c0e] py-[clamp(56px,8vw,100px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <p className="mb-3 font-display text-xs font-medium text-[#EF4053]">
            Why join our network?
          </p>
          <h2 className="mb-10 font-display text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.04]">
            More than a network. A creative partnership.
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {CREATOR_BENEFITS.map((item, idx) => (
              <div
                key={item.title}
                className="h-full rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#121216] p-6 transition-colors hover:border-[rgba(239,64,83,0.48)]"
              >
                <span className="mb-3 block font-display text-xs font-medium text-[#EF4053] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-medium text-[#F4F0E8]">
                  {item.title}
                </h3>
                <p className="mt-2 mb-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12 Niches Horizontal Rail (No minimum followers required) */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-[clamp(56px,8vw,100px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <h2 className="font-display text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.04]">
            Every voice has a place here.
          </h2>
          <p className="mt-3 max-w-[58ch] text-sm text-[var(--text-secondary)]">
            No minimum follower count is required. Micro-creators and emerging
            voices are always welcome to register.
          </p>

          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">
            {CREATOR_NICHES.map((niche) => (
              <div
                key={niche}
                className="min-w-[220px] shrink-0 snap-start rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#121216] p-6 transition-colors hover:border-[#EF4053]"
              >
                <h3 className="m-0 font-display text-base font-medium text-[#F4F0E8]">
                  {niche}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration Opportunities Split */}
      <section
        id="creator-opportunities"
        className="border-t border-[rgba(244,240,232,0.12)] bg-[#0c0c0e] py-[clamp(56px,8vw,100px)]"
      >
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <p className="mb-3 font-display text-xs font-medium text-[#EF4053]">
            Collaboration types
          </p>
          <h2 className="mb-10 font-display text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.04]">
            Find your next creative opportunity.
          </h2>
          <CreatorOpportunities />
        </div>
      </section>

      {/* 5-step journey */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-[clamp(56px,8vw,100px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <ProcessTimeline
            eyebrow="How It Works"
            heading="Your journey with Signal & Ko."
            steps={CREATOR_PROCESS_STEPS}
          />
        </div>
      </section>

      {/* Private Roster Showcase Status (Strict privacy guarantee) */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0c0c0e] py-[clamp(48px,6vw,88px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          {publicCreators.length === 0 ? (
            <div className="border-l-2 border-[#EF4053] bg-[#121216] p-6 sm:p-8">
              <p className="font-display text-xs font-medium text-[#EF4053]">
                Public roster status
              </p>
              <h3 className="mt-2 font-display text-[clamp(20px,2.2vw,28px)] font-medium text-[#F4F0E8]">
                Creator profiles remain private by default
              </h3>
              <p className="mt-2 max-w-[62ch] text-sm text-[var(--text-secondary)]">
                Profiles appear publicly only after admin approval and separate
                opt-in showcase permission. Contact details and rates stay
                confidential.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {publicCreators.map((creator) => (
                <article
                  key={creator.id}
                  className="h-full rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#101013] p-6"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-medium text-[#F4F0E8]">
                        {creator.full_name}
                      </h3>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                        {creator.city_country}
                      </p>
                    </div>
                    <span className="rounded-[2px] border border-[rgba(239,64,83,0.4)] bg-[rgba(239,64,83,0.12)] px-2.5 py-0.5 font-display text-xs font-medium text-[#EF4053]">
                      {creator.primary_niche}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-[var(--text-secondary)]">
                    {creator.bio}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CoralCtaBand
        eyebrow="Creator Registration"
        headline="Your voice. Your creativity. Your next opportunity."
        ctaLabel="Join Our Network"
        ctaHref="/join-as-creator"
      />
    </div>
  );
}
