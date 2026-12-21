import { MaskReveal } from "@/components/MaskReveal";
import { ScrollReveal } from "@/components/ScrollReveal";

export function FounderJourneySection() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-[clamp(48px,6vw,72px)]"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
        {/* Editorial Masthead */}
        <ScrollReveal>
          <div className="mb-[clamp(28px,4vw,48px)] flex justify-between gap-4 border-b border-[rgba(244,240,232,0.12)] pb-[16px]">
            <p className="m-0 font-display text-[12px] font-semibold uppercase tracking-[0.12em] text-[#EF4053]">
              Signal &amp; Ko. / The Founder
            </p>
            <p className="m-0 font-display text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] tabular-nums">
              04 — Our story
            </p>
          </div>

          <h2
            id="founder-heading"
            className="mb-[0.28em] font-display text-[clamp(34px,5.4vw,72px)] font-semibold uppercase leading-[1.02] tracking-[-0.025em] text-[#F4F0E8]"
          >
            My journey as founder.
          </h2>

          <p className="mb-[clamp(32px,4vw,56px)] max-w-[30ch] font-display text-[clamp(18px,2.3vw,28px)] font-medium uppercase leading-[1.2] text-[#F4F0E8]">
            A big dream. <span className="text-[#EF4053]">A bold vision.</span>{" "}
            A journey still unfolding.
          </p>
        </ScrollReveal>

        {/* Desktop: 3fr / 2fr with sticky portrait on right; Mobile: intro -> portrait -> rest */}
        <div className="grid grid-cols-1 gap-x-[clamp(28px,5vw,80px)] min-[861px]:grid-cols-[3fr_2fr] min-[861px]:grid-rows-[auto_1fr]">
          {/* Intro (left top) */}
          <ScrollReveal className="min-[861px]:col-start-1 min-[861px]:row-start-1">
            <p className="mb-[0.65em] font-display text-[clamp(22px,2.4vw,30px)] font-medium text-[#F4F0E8]">
              Hey, I’m <span className="font-semibold text-[#F4F0E8]">Olpu Krishnaveni.</span>
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[var(--text-secondary)]">
              21 years old. A B.Tech graduate. A girl from a middle-class
              background with dreams that have always been{" "}
              <span className="font-medium text-[#EF4053]">
                bigger than her circumstances.
              </span>
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[var(--text-secondary)]">
              I didn’t start with a big team, a fancy office, or years of
              industry experience. I started with curiosity, ideas, a laptop, a
              lot of questions, and{" "}
              <span className="font-medium text-[#EF4053]">an unshakable belief</span>{" "}
              that I could build something of my own.
            </p>
            <p className="mt-[1.6em] font-display text-[13px] font-medium text-[#EF4053]">
              The beginning
            </p>
          </ScrollReveal>

          {/* Sticky Portrait Container */}
          <figure
            aria-label="Founder portrait, photo to be added"
            className="my-4 mb-10 flex aspect-[4/5] w-full max-w-[400px] flex-col justify-between overflow-hidden rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#101012] min-[861px]:col-start-2 min-[861px]:row-span-2 min-[861px]:row-start-1 min-[861px]:sticky min-[861px]:top-[96px] min-[861px]:my-0 min-[861px]:max-w-none"
          >
            <div className="px-5 pt-4 text-[12px] font-display font-medium text-[var(--text-muted)]">
              Founder portrait
            </div>
            <div className="px-6 text-center">
              <p className="m-0 font-display text-[13px] font-medium text-[var(--text-secondary)]">
                Portrait frame reserved
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Olpu Krishnaveni, Founder
              </p>
            </div>
            <figcaption className="flex items-center justify-between px-5 pb-4 text-xs text-[var(--text-muted)]">
              <span className="font-display font-medium text-[#F4F0E8]">
                Olpu Krishnaveni
              </span>
              <span>Founder</span>
            </figcaption>
          </figure>

          {/* Rest of Story (left bottom) */}
          <div className="min-[861px]:col-start-1 min-[861px]:row-start-2">
            <MaskReveal>
              <blockquote className="relative my-[clamp(28px,4vw,44px)] border-l-2 border-[#EF4053] bg-[#0e0e10] px-[clamp(20px,3vw,34px)] py-[clamp(20px,3vw,30px)]">
                <span className="mb-[10px] block font-display text-[12px] font-medium text-[#EF4053]">
                  A personal belief
                </span>
                <p className="m-0 max-w-none font-display text-[clamp(20px,2.6vw,32px)] font-medium italic leading-[1.28] text-[#F4F0E8]">
                  “Great brands aren’t just seen. They’re remembered.”
                </p>
              </blockquote>
            </MaskReveal>

            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[var(--text-secondary)]">
              I’ve always been fascinated by how brands become more than just
              businesses. How an idea becomes a story. How a story creates
              influence. And how the right strategy can turn a brand into
              something people recognise, remember, and connect with.
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[var(--text-secondary)]">
              That curiosity slowly became{" "}
              <span className="font-medium text-[#EF4053]">a bigger ambition.</span>
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[var(--text-secondary)]">
              I began exploring the world of marketing, understanding audiences,
              studying brands, observing campaigns, connecting ideas, and
              thinking beyond what already existed. Every day became an
              opportunity to learn something, experiment with an idea, and get
              one step closer to the vision in my mind.
            </p>
            <p className="mt-[1.6em] font-display text-[13px] font-medium text-[#EF4053]">
              The idea
            </p>

            {/* WHAT I BELIEVE IN */}
            <h3 className="mb-[24px] mt-[clamp(40px,6vw,64px)] border-t border-[rgba(244,240,232,0.12)] pt-[clamp(28px,4vw,44px)] font-display text-[clamp(20px,2.2vw,28px)] font-semibold uppercase text-[#F4F0E8]">
              What I believe in
            </h3>

            <div className="sk-steps-grid mb-2 grid grid-cols-1 gap-6 min-[701px]:grid-cols-3">
              {[
                { title: "Think Beyond the Ordinary" },
                { title: "Create With Purpose" },
                { title: "Build With Impact" },
              ].map((item, idx) => (
                <ScrollReveal
                  key={item.title}
                  variant="left"
                  delayMs={idx * 55}
                  className="sk-step-col"
                >
                  <span className="font-display text-[clamp(17px,1.5vw,19px)] font-medium leading-[1.3] text-[#F4F0E8]">
                    {item.title}
                  </span>
                </ScrollReveal>
              ))}
            </div>

            {/* THE VISION BEHIND SIGNAL & KO. */}
            <h3 className="mb-[20px] mt-[clamp(40px,6vw,64px)] border-t border-[rgba(244,240,232,0.12)] pt-[clamp(28px,4vw,44px)] font-display text-[clamp(20px,2.2vw,28px)] font-semibold uppercase text-[#F4F0E8]">
              The vision behind Signal &amp; Ko.
            </h3>

            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[var(--text-secondary)]">
              That’s how <span className="font-medium text-[#F4F0E8]">Signal &amp; Ko.</span>{" "}
              began to take shape.
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[var(--text-secondary)]">
              Not just as an agency, but as an opportunity to bring together
              creativity, strategy, culture, communication, and influence — and
              turn them into meaningful growth for businesses.
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[var(--text-secondary)]">
              I believe every brand has a story worth telling. But not every
              story gets the attention it deserves. Sometimes, what a brand needs
              isn’t simply more marketing. It needs a sharper perspective, a
              stronger idea, and a strategy that understands people.
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[var(--text-secondary)]">
              That’s the kind of thinking I want to bring to the table.
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[var(--text-secondary)]">
              I’m still learning. Still experimenting. Still building. And I
              don’t pretend to have all the answers. But I bring something I
              deeply believe in: the willingness to think differently, work
              relentlessly, and turn ideas into action.
            </p>
            <p className="my-[1.2em] max-w-[36ch] font-display text-[clamp(19px,2vw,25px)] font-medium leading-[1.4] text-[#F4F0E8]">
              I’m not here just to build an agency. I’m here to build a point of
              view, a creative force, and a company that makes brands{" "}
              <span className="text-[#EF4053]">impossible to ignore.</span>
            </p>
          </div>
        </div>

        {/* Closing Statement + Handwritten Signature */}
        <div className="mt-[clamp(28px,4vw,44px)] border-t border-[rgba(244,240,232,0.12)] pt-[clamp(24px,3.5vw,36px)]">
          <MaskReveal>
            <h2 className="mb-[0.35em] font-display text-[clamp(34px,6vw,84px)] font-bold uppercase leading-[1.02] tracking-[-0.025em] text-[#F4F0E8]">
              This is only the{" "}
              <em className="sk-gradient-text sk-gradient-scroll not-italic">beginning.</em>
            </h2>
          </MaskReveal>
          <div>
            <div className="founder-sig my-[8px] mb-[6px]">
              Olpu Krishnaveni
            </div>
            <p className="m-0 font-display text-[15px] font-semibold uppercase tracking-[0.08em] text-[#F4F0E8]">
              Olpu Krishnaveni
            </p>
            <p className="m-0 mt-1 font-display text-[13px] font-medium uppercase tracking-[0.1em] text-[var(--text-muted)]">
              Founder, Signal &amp; Ko.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
