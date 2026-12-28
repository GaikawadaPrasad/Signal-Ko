import { MaskReveal } from "@/components/MaskReveal";

export function FounderJourneySection() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
        {/* Editorial Masthead */}
        <div className="mb-10 flex justify-between gap-4 border-b border-[rgba(244,240,232,0.12)] pb-4">
          <p className="m-0 font-display text-xs font-medium text-[#EF4053]">
            Signal &amp; Ko. / The Founder
          </p>
          <p className="m-0 font-display text-xs font-medium text-[var(--text-muted)] tabular-nums">
            Our story
          </p>
        </div>

        <h2
          id="founder-heading"
          className="mb-3 font-display text-[clamp(34px,5.2vw,68px)] font-semibold leading-[1.04] tracking-[-0.025em] text-[#F4F0E8]"
        >
          My journey as founder.
        </h2>

        <p className="mb-12 max-w-[32ch] font-display text-[clamp(18px,2.2vw,26px)] font-medium leading-[1.25] text-[#F4F0E8]">
          A big dream. <span className="text-[#EF4053]">A bold vision.</span> A
          journey still unfolding.
        </p>

        {/* Desktop: 3fr / 2fr asymmetric split with sticky portrait + signature column on right */}
        <div className="grid grid-cols-1 gap-x-[clamp(28px,5vw,80px)] gap-y-10 min-[861px]:grid-cols-[3fr_2fr] min-[861px]:grid-rows-[auto_1fr]">
          {/* Intro (left top) */}
          <div className="min-[861px]:col-start-1 min-[861px]:row-start-1">
            <h3 className="mb-4 font-display text-[clamp(22px,2.4vw,30px)] font-semibold leading-tight text-[#F4F0E8]">
              Hey, I’m Olpu Krishnaveni.
            </h3>
            <p className="max-w-[60ch] text-[clamp(16px,1.2vw,18px)] leading-[1.75] text-[var(--text-secondary)]">
              21 years old. A B.Tech graduate. A girl from a middle-class
              background with dreams that have always been{" "}
              <span className="font-medium text-[#EF4053]">
                bigger than her circumstances.
              </span>
            </p>
            <p className="mt-4 max-w-[60ch] text-[clamp(16px,1.2vw,18px)] leading-[1.75] text-[var(--text-secondary)]">
              I didn’t start with a big team, a fancy office, or years of
              industry experience. I started with curiosity, ideas, a laptop, a
              lot of questions, and{" "}
              <span className="font-medium text-[#EF4053]">
                an unshakable belief
              </span>{" "}
              that I could build something of my own.
            </p>
            <p className="mt-6 mb-0 font-display text-xs font-medium text-[#EF4053]">
              The beginning
            </p>
          </div>

          {/* Sticky Right Column: Portrait Placeholder Card + Handwritten Signature Block */}
          <div className="min-[861px]:col-start-2 min-[861px]:row-span-2 min-[861px]:row-start-1 min-[861px]:sticky min-[861px]:top-24 min-[861px]:self-start">
            <figure
              aria-label="Founder portrait, photo to be added"
              className="m-0 grid aspect-[4/5] w-full max-w-[400px] place-items-center overflow-hidden rounded-xl border border-[rgba(244,240,232,0.12)] bg-[#141416] p-6 text-center min-[861px]:max-w-none"
            >
              <div className="flex flex-col items-center gap-2 text-[var(--text-muted)]">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                  className="mb-1 opacity-75"
                >
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <circle cx="9" cy="10" r="2" />
                  <path d="M21 16l-5-5-8 8" />
                </svg>
                <span className="font-display text-xs font-medium text-[var(--text-secondary)]">
                  Founder portrait
                </span>
                <small className="text-xs text-[var(--text-muted)]">
                  Photo coming soon
                </small>
              </div>
            </figure>

            <div className="mt-6">
              <div className="founder-sig my-1">Olpu Krishnaveni</div>
              <p className="m-0 mt-1 font-display text-sm font-medium text-[#F4F0E8]">
                Olpu Krishnaveni
              </p>
              <p className="m-0 mt-0.5 text-xs text-[var(--text-muted)]">
                Founder, Signal &amp; Ko.
              </p>
            </div>
          </div>

          {/* Rest of Story (left bottom) */}
          <div className="min-[861px]:col-start-1 min-[861px]:row-start-2">
            <blockquote className="my-8 rounded-xl border border-[rgba(244,240,232,0.12)] border-l-2 border-l-[#EF4053] bg-[#111114] p-6 sm:p-8">
              <span className="mb-2 block font-display text-xs font-medium text-[#EF4053]">
                A personal belief
              </span>
              <p className="m-0 max-w-none font-display text-[clamp(20px,2.5vw,30px)] font-medium leading-[1.3] text-[#F4F0E8]">
                “Great brands aren’t just seen. They’re remembered.”
              </p>
            </blockquote>

            <p className="max-w-[60ch] text-[clamp(16px,1.2vw,18px)] leading-[1.75] text-[var(--text-secondary)]">
              I’ve always been fascinated by how brands become more than just
              businesses. How an idea becomes a story. How a story creates
              influence. And how the right strategy can turn a brand into
              something people recognise, remember, and connect with.
            </p>
            <p className="mt-4 max-w-[60ch] text-[clamp(16px,1.2vw,18px)] leading-[1.75] text-[var(--text-secondary)]">
              That curiosity slowly became{" "}
              <span className="font-medium text-[#EF4053]">
                a bigger ambition.
              </span>
            </p>
            <p className="mt-4 max-w-[60ch] text-[clamp(16px,1.2vw,18px)] leading-[1.75] text-[var(--text-secondary)]">
              I began exploring the world of marketing, understanding audiences,
              studying brands, observing campaigns, connecting ideas, and
              thinking beyond what already existed. Every day became an
              opportunity to learn something, experiment with an idea, and get
              one step closer to the vision in my mind.
            </p>
            <p className="mt-6 font-display text-xs font-medium text-[#EF4053]">
              The idea
            </p>

            {/* What I believe in */}
            <h3 className="mt-12 mb-6 border-t border-[rgba(244,240,232,0.12)] pt-10 font-display text-[clamp(20px,2.2vw,26px)] font-semibold text-[#F4F0E8]">
              What I believe in.
            </h3>

            <div className="mb-2 grid grid-cols-1 gap-6 min-[701px]:grid-cols-3">
              {[
                "Think Beyond the Ordinary.",
                "Create With Purpose.",
                "Build With Impact.",
              ].map((title) => (
                <div
                  key={title}
                  className="border-t border-[rgba(244,240,232,0.12)] pt-4"
                >
                  <span className="font-display text-base font-medium leading-[1.35] text-[#F4F0E8]">
                    {title}
                  </span>
                </div>
              ))}
            </div>

            {/* The vision behind Signal & Ko. */}
            <h3 className="mt-12 mb-5 border-t border-[rgba(244,240,232,0.12)] pt-10 font-display text-[clamp(20px,2.2vw,26px)] font-semibold text-[#F4F0E8]">
              The vision behind Signal &amp; Ko.
            </h3>

            <p className="max-w-[60ch] text-[clamp(16px,1.2vw,18px)] leading-[1.75] text-[var(--text-secondary)]">
              That’s how{" "}
              <span className="font-medium text-[#F4F0E8]">Signal &amp; Ko.</span>{" "}
              began to take shape.
            </p>
            <p className="mt-4 max-w-[60ch] text-[clamp(16px,1.2vw,18px)] leading-[1.75] text-[var(--text-secondary)]">
              Not just as an agency, but as an opportunity to bring together
              creativity, strategy, culture, communication, and influence — and
              turn them into meaningful growth for businesses.
            </p>
            <p className="mt-4 max-w-[60ch] text-[clamp(16px,1.2vw,18px)] leading-[1.75] text-[var(--text-secondary)]">
              I believe every brand has a story worth telling. But not every
              story gets the attention it deserves. Sometimes, what a brand needs
              isn’t simply more marketing. It needs a sharper perspective, a
              stronger idea, and a strategy that understands people.
            </p>
            <p className="mt-4 max-w-[60ch] text-[clamp(16px,1.2vw,18px)] leading-[1.75] text-[var(--text-secondary)]">
              That’s the kind of thinking I want to bring to the table.
            </p>
            <p className="mt-4 max-w-[60ch] text-[clamp(16px,1.2vw,18px)] leading-[1.75] text-[var(--text-secondary)]">
              I’m still learning. Still experimenting. Still building. And I
              don’t pretend to have all the answers. But I bring something I
              deeply believe in: the willingness to think differently, work
              relentlessly, and turn ideas into action.
            </p>
            <p className="my-6 max-w-[36ch] font-display text-[clamp(19px,2vw,24px)] font-medium leading-[1.4] text-[#F4F0E8]">
              I’m not here just to build an agency. I’m here to build a point of
              view, a creative force, and a company that makes brands{" "}
              <span className="text-[#EF4053]">impossible to ignore.</span>
            </p>
          </div>
        </div>

        {/* Closing Statement */}
        <div className="mt-10 border-t border-[rgba(244,240,232,0.12)] pt-8">
          <MaskReveal>
            <h2 className="m-0 font-display text-[clamp(34px,5.6vw,76px)] font-semibold leading-[1.04] tracking-[-0.025em] text-[#F4F0E8]">
              This is only the{" "}
              <span className="text-[#EF4053]">beginning.</span>
            </h2>
          </MaskReveal>
        </div>
      </div>
    </section>
  );
}
