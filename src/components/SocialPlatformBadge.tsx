import { ExternalLink, Globe, Mic, Newspaper } from "lucide-react";
import { normalizeSocialHandle } from "@/lib/social";

interface SocialPlatformBadgeProps {
  platform: string;
  handle: string;
  followers?: string;
  compact?: boolean;
}

function PlatformIcon({ platform }: { platform: string }) {
  const iconClass = "h-3.5 w-3.5 shrink-0 text-[#EF4053]";

  switch (platform) {
    case "Instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={iconClass}
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "YouTube":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={iconClass}
        >
          <rect x="2.5" y="5" width="19" height="14" rx="4" />
          <path d="M10 9.5l5 2.5-5 2.5v-5z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "X":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={iconClass}
        >
          <path d="M4.5 4l15 16M19.5 4l-15 16" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={iconClass}
        >
          <rect x="3" y="3" width="18" height="18" rx="3.5" />
          <path d="M8 10.5v6M8 7.5v.01M12 16.5v-6m0 2.5c0-1.6 1.2-2.5 2.5-2.5s2 .9 2 2.5v3.5" />
        </svg>
      );
    case "Threads":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={iconClass}
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M15.5 12c0 2-1.4 3.5-3.5 3.5S8.5 14 8.5 12s1.4-3.5 3.5-3.5c1.7 0 2.8.8 3.2 2M15.5 12c0 1.4.6 2.2 1.6 2.2 1 0 1.7-1 1.7-2.6" />
        </svg>
      );
    case "Podcast":
      return <Mic className={iconClass} strokeWidth={1.9} aria-hidden="true" />;
    case "Newsletter / Blog":
      return <Newspaper className={iconClass} strokeWidth={1.9} aria-hidden="true" />;
    default:
      return <Globe className={iconClass} strokeWidth={1.9} aria-hidden="true" />;
  }
}

export function SocialPlatformBadge({
  platform,
  handle,
  followers,
  compact = false,
}: SocialPlatformBadgeProps) {
  const normalized = normalizeSocialHandle(platform, handle);
  if (!normalized.display) return null;

  const baseClass = compact
    ? "inline-flex max-w-full items-center gap-1.5 rounded-full border border-[rgba(244,240,232,0.16)] bg-[#14141A] px-2.5 py-1 text-xs text-[#F4F0E8] no-underline transition-colors"
    : "inline-flex max-w-full items-center gap-2 rounded-full border border-[rgba(244,240,232,0.16)] bg-[#14141A] px-3 py-1.5 text-xs text-[#F4F0E8] no-underline transition-colors";

  const content = (
    <>
      <PlatformIcon platform={normalized.platform} />
      <span className="truncate font-display font-medium">{normalized.display}</span>
      {followers?.trim() && (
        <span className="shrink-0 text-[var(--text-muted)] tabular-nums">
          {followers.trim()}
        </span>
      )}
      {normalized.url && (
        <ExternalLink
          className="h-3 w-3 shrink-0 text-[var(--text-muted)]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (normalized.url) {
    return (
      <a
        href={normalized.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${normalized.platform}: ${normalized.display} (opens in a new tab)`}
        className={`${baseClass} hover:border-[#EF4053] hover:text-white`}
      >
        {content}
      </a>
    );
  }

  return <span className={baseClass}>{content}</span>;
}
