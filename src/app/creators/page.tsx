import { LifeBuoy, Link2, Lock, PenTool } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CoralCtaBand } from "@/components/CoralCtaBand";
import { CreatorAvatar } from "@/components/CreatorAvatar";
import { CreatorOpportunities } from "@/components/CreatorOpportunities";
import { PageHeroOrbit } from "@/components/PageHeroOrbit";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { SocialPlatformBadge } from "@/components/SocialPlatformBadge";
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
    icon: Link2,
  },
  {
    title: "Creative Freedom",
    desc: "Produce content around what makes your audience trust you.",
    icon: PenTool,
  },
  {
    title: "Private by Default",
    desc: "Phone numbers, email addresses, and rates stay hidden unless separately approved.",
    icon: Lock,
  },
  {
    title: "Clear Support",
    desc: "One dedicated team coordinating briefs, timelines, and deliverables.",
    icon: LifeBuoy,
  },
] as const;

export default async function CreatorsPage() {
  const publicCreators = await listPublicShowcaseCreators();

  return (
    <div className="bg-[#060607] text-[#F5F1E8]">
      <PageHeroOrbit
        eyebrow="For Creators"
        headline={
          <>
            Your creativity deserves{" "}
            <span className="sk-italic-accent">to be seen.</span>
          </>
        }
        description="Join our private-by-default creator network to collaborate with ambitious brands and build opportunities around your authentic voice."
        orbitShape="squircle"
        actions={
          <>
            <Link href="/join-as-creator" className="sk-btn sk-btn-red">
              Join our network
            </Link>
            <a href="#creator-opportunities" className="sk-btn">
              Explore opportunities
            </a>
          </>
        }
      />

      {/* Why join our network */}
      <section className="py-[clamp(72px,9vw,132px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <div className="mb-[clamp(36px,4.5vw,58px)] max-w-[68ch]">
            <p className="mb-3 font-display text-[13.5px] font-medium text-[#EF4053]">
              Why join our network?
            </p>
            <h2 className="font-display text-[clamp(30px,4vw,54px)] font-bold leading-[1.04] tracking-[-0.028em] text-[#F5F1E8]">
              More than a network. A creative partnership.
            </h2>
          </div>

          <div className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {CREATOR_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="sk-spotlight-card h-full rounded-[14px] border border-[rgba(245,241,232,0.10)] p-[28px]"
                >
                  <Icon
                    className="mb-4 h-7 w-7 text-[#EF4053]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-[19px] font-semibold text-[#F5F1E8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 mb-0 text-[15px] leading-[1.62] text-[#ACA8A0]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12 Niches Grid (No horizontal scroll; no minimum followers required) */}
      <section className="border-t border-[rgba(245,241,232,0.10)] py-[clamp(72px,9vw,132px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <h2 className="font-display text-[clamp(30px,4vw,54px)] font-bold leading-[1.04] tracking-[-0.028em] text-[#F5F1E8]">
            Every voice has a place here.
          </h2>
          <p className="mt-3 max-w-[58ch] text-base text-[#ACA8A0]">
            No minimum follower count is required. Micro-creators and emerging
            voices are always welcome to register.
          </p>

          <ul
            aria-label="Creator niches"
            className="m-0 mt-8 grid list-none grid-cols-1 gap-3.5 p-0 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {CREATOR_NICHES.map((niche) => (
              <li
                key={niche}
                className="sk-spotlight-card rounded-[14px] border border-[rgba(245,241,232,0.10)] p-6"
              >
                <h3 className="m-0 font-display text-base font-semibold text-[#F5F1E8]">
                  {niche}
                </h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Collaboration Opportunities Split */}
      <section
        id="creator-opportunities"
        className="border-t border-[rgba(245,241,232,0.10)] py-[clamp(72px,9vw,132px)]"
      >
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <div className="mb-[clamp(36px,4.5vw,58px)] max-w-[68ch]">
            <p className="mb-3 font-display text-[13.5px] font-medium text-[#EF4053]">
              Collaboration types
            </p>
            <h2 className="font-display text-[clamp(30px,4vw,54px)] font-bold leading-[1.04] tracking-[-0.028em] text-[#F5F1E8]">
              Find your next creative opportunity.
            </h2>
          </div>
          <CreatorOpportunities />
        </div>
      </section>

      {/* 5-step journey */}
      <section className="border-t border-[rgba(245,241,232,0.10)] py-[clamp(72px,9vw,132px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <ProcessTimeline
            eyebrow="How It Works"
            heading="Your journey with Signal & Ko."
            steps={CREATOR_PROCESS_STEPS}
          />
        </div>
      </section>

      {/* Private Roster Showcase Status (Strict privacy guarantee) */}
      <section className="border-t border-[rgba(245,241,232,0.10)] py-[clamp(56px,7vw,96px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          {publicCreators.length === 0 ? (
            <div className="rounded-[14px] border border-[rgba(245,241,232,0.10)] border-l-2 border-l-[#EF4053] bg-gradient-to-br from-[#18181D] to-[#121216] p-7 sm:p-9">
              <p className="font-display text-[13.5px] font-medium text-[#EF4053]">
                Public roster status
              </p>
              <h3 className="mt-2 font-display text-[clamp(20px,2.2vw,28px)] font-semibold text-[#F5F1E8]">
                Creator profiles remain private by default
              </h3>
              <p className="mt-2 max-w-[62ch] text-sm text-[#ACA8A0]">
                Profiles appear publicly only after admin approval and separate
                opt-in showcase permission. Contact details and rates stay
                confidential.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {publicCreators.map((creator) => (
                <article
                  key={creator.id}
                  className="sk-spotlight-card flex h-full flex-col rounded-[14px] border border-[rgba(245,241,232,0.10)] p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <CreatorAvatar
                        name={creator.full_name}
                        src={
                          creator.has_avatar
                            ? `/api/creator-avatar/${creator.id}`
                            : null
                        }
                        size="md"
                      />
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-xl font-semibold text-[#F5F1E8]">
                          {creator.full_name}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-[#7F7B74]">
                          {creator.city_country}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-[rgba(239,64,83,0.4)] bg-[rgba(239,64,83,0.12)] px-3 py-1 font-sans text-xs font-medium text-[#EF4053]">
                      {creator.primary_niche}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-[#ACA8A0]">
                    {creator.bio}
                  </p>
                  {creator.platforms.length > 0 && (
                    <div className="mt-auto flex flex-wrap gap-2 pt-5">
                      {creator.platforms.map((p, idx) => (
                        <SocialPlatformBadge
                          key={`${p.platform}-${idx}`}
                          platform={p.platform}
                          handle={p.handle}
                          followers={p.followers}
                          compact
                        />
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <CoralCtaBand
        eyebrow="Creator Registration"
        headline="Your voice. Your creativity. Your next opportunity."
        ctaLabel="Join our network"
        ctaHref="/join-as-creator"
      />
    </div>
  );
}
