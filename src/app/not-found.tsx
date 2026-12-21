import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-[#080808] py-[clamp(80px,12vw,160px)] text-[#F4F0E8]">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
        <p className="mb-4 font-display text-xs font-medium text-[#EF4053]">
          404 — Page not found
        </p>
        <h1 className="mb-5 max-w-[16ch] font-display text-[clamp(36px,5vw,68px)] font-bold leading-[1.05] tracking-[-0.025em]">
          This route doesn’t exist.
        </h1>
        <p className="mb-8 max-w-[46ch] text-[var(--text-secondary)]">
          The page you’re looking for may have moved. Head back to the Signal
          &amp; Ko. homepage or start a campaign inquiry.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="sk-btn sk-btn-red">
            Back to home
          </Link>
          <Link href="/start-a-campaign" className="sk-btn">
            Start a campaign
          </Link>
        </div>
      </div>
    </div>
  );
}
