export interface NormalizedSocialProfile {
  platform: string;
  /** Cleaned display label (e.g. "@username", "in/slug", or "example.com") */
  display: string;
  /** Safe validated external https:// (or http://) URL, or null when only non-URL text was entered */
  url: string | null;
}

function tryParseHttpUrl(raw: string): URL | null {
  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    if (!parsed.hostname || !parsed.hostname.includes(".")) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function stripLeadingAt(value: string): string {
  return value.replace(/^@+/, "").trim();
}

function looksLikeDomainOrUrl(raw: string): boolean {
  if (/^https?:\/\//i.test(raw)) return true;
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(raw);
}

function firstPathSegment(pathname: string): string {
  return pathname.split("/").filter(Boolean)[0] ?? "";
}

/**
 * Normalizes creator handles or profile URLs across all supported platforms
 * into a clean display label and safe external profile URL.
 */
export function normalizeSocialHandle(
  platform: string,
  rawInput: string
): NormalizedSocialProfile {
  const trimmed = rawInput.trim();
  const normalizedPlatform = platform.trim();

  if (!trimmed) {
    return { platform: normalizedPlatform, display: "", url: null };
  }

  switch (normalizedPlatform) {
    case "Instagram": {
      if (looksLikeDomainOrUrl(trimmed)) {
        const parsed = tryParseHttpUrl(trimmed);
        if (parsed && /(^|\.)instagram\.com$/i.test(parsed.hostname)) {
          const user = stripLeadingAt(firstPathSegment(parsed.pathname));
          if (user && /^[a-zA-Z0-9._]{1,30}$/.test(user)) {
            return {
              platform: normalizedPlatform,
              display: `@${user}`,
              url: `https://www.instagram.com/${encodeURIComponent(user)}/`,
            };
          }
        }
        return {
          platform: normalizedPlatform,
          display: parsed ? `${parsed.hostname.replace(/^www\./i, "")}${parsed.pathname.replace(/\/$/, "")}` : trimmed,
          url: parsed ? parsed.toString() : null,
        };
      }

      const handle = stripLeadingAt(trimmed).replace(/\/+$/, "");
      const valid = /^[a-zA-Z0-9._]{1,30}$/.test(handle);
      return {
        platform: normalizedPlatform,
        display: handle ? `@${handle}` : trimmed,
        url: valid ? `https://www.instagram.com/${encodeURIComponent(handle)}/` : null,
      };
    }

    case "X": {
      if (looksLikeDomainOrUrl(trimmed)) {
        const parsed = tryParseHttpUrl(trimmed);
        if (parsed && /(^|\.)(x\.com|twitter\.com)$/i.test(parsed.hostname)) {
          const user = stripLeadingAt(firstPathSegment(parsed.pathname));
          if (user && /^[a-zA-Z0-9_]{1,15}$/.test(user)) {
            return {
              platform: normalizedPlatform,
              display: `@${user}`,
              url: `https://x.com/${encodeURIComponent(user)}`,
            };
          }
        }
        return {
          platform: normalizedPlatform,
          display: parsed ? `${parsed.hostname.replace(/^www\./i, "")}${parsed.pathname.replace(/\/$/, "")}` : trimmed,
          url: parsed ? parsed.toString() : null,
        };
      }

      const handle = stripLeadingAt(trimmed).replace(/\/+$/, "");
      const valid = /^[a-zA-Z0-9_]{1,15}$/.test(handle);
      return {
        platform: normalizedPlatform,
        display: handle ? `@${handle}` : trimmed,
        url: valid ? `https://x.com/${encodeURIComponent(handle)}` : null,
      };
    }

    case "YouTube": {
      if (looksLikeDomainOrUrl(trimmed)) {
        const parsed = tryParseHttpUrl(trimmed);
        if (parsed && /(^|\.)(youtube\.com|youtu\.be)$/i.test(parsed.hostname)) {
          const parts = parsed.pathname.split("/").filter(Boolean);
          const display =
            parts[0]?.startsWith("@")
              ? parts[0]
              : parts.length >= 2
                ? `${parts[0]}/${parts[1]}`
                : parts[0] || parsed.hostname.replace(/^www\./i, "");
          return {
            platform: normalizedPlatform,
            display,
            url: parsed.toString(),
          };
        }
        return {
          platform: normalizedPlatform,
          display: parsed ? `${parsed.hostname.replace(/^www\./i, "")}${parsed.pathname.replace(/\/$/, "")}` : trimmed,
          url: parsed ? parsed.toString() : null,
        };
      }

      const handle = stripLeadingAt(trimmed).replace(/\/+$/, "");
      const valid = /^[a-zA-Z0-9._-]{1,60}$/.test(handle);
      return {
        platform: normalizedPlatform,
        display: handle ? `@${handle}` : trimmed,
        url: valid ? `https://www.youtube.com/@${encodeURIComponent(handle)}` : null,
      };
    }

    case "LinkedIn": {
      if (looksLikeDomainOrUrl(trimmed)) {
        const parsed = tryParseHttpUrl(trimmed);
        if (parsed && /(^|\.)linkedin\.com$/i.test(parsed.hostname)) {
          const parts = parsed.pathname.split("/").filter(Boolean);
          const display = parts.length >= 2 ? `${parts[0]}/${parts[1]}` : parts[0] || "LinkedIn";
          return {
            platform: normalizedPlatform,
            display,
            url: parsed.toString(),
          };
        }
        return {
          platform: normalizedPlatform,
          display: parsed ? `${parsed.hostname.replace(/^www\./i, "")}${parsed.pathname.replace(/\/$/, "")}` : trimmed,
          url: parsed ? parsed.toString() : null,
        };
      }

      const cleaned = trimmed.replace(/^\/+|\/+$/g, "");
      if (/^(in|company|pub)\/[a-zA-Z0-9._%-]+$/i.test(cleaned)) {
        const [kind, slug] = cleaned.split("/");
        return {
          platform: normalizedPlatform,
          display: `${kind.toLowerCase()}/${slug}`,
          url: `https://www.linkedin.com/${kind.toLowerCase()}/${encodeURIComponent(slug)}/`,
        };
      }
      const slug = stripLeadingAt(cleaned);
      const valid = /^[a-zA-Z0-9._%-]{2,100}$/.test(slug);
      return {
        platform: normalizedPlatform,
        display: slug ? `in/${slug}` : trimmed,
        url: valid ? `https://www.linkedin.com/in/${encodeURIComponent(slug)}/` : null,
      };
    }

    case "Threads": {
      if (looksLikeDomainOrUrl(trimmed)) {
        const parsed = tryParseHttpUrl(trimmed);
        if (parsed && /(^|\.)threads\.(net|com)$/i.test(parsed.hostname)) {
          const user = stripLeadingAt(firstPathSegment(parsed.pathname));
          if (user && /^[a-zA-Z0-9._]{1,30}$/.test(user)) {
            return {
              platform: normalizedPlatform,
              display: `@${user}`,
              url: `https://www.threads.net/@${encodeURIComponent(user)}`,
            };
          }
        }
        return {
          platform: normalizedPlatform,
          display: parsed ? `${parsed.hostname.replace(/^www\./i, "")}${parsed.pathname.replace(/\/$/, "")}` : trimmed,
          url: parsed ? parsed.toString() : null,
        };
      }

      const handle = stripLeadingAt(trimmed).replace(/\/+$/, "");
      const valid = /^[a-zA-Z0-9._]{1,30}$/.test(handle);
      return {
        platform: normalizedPlatform,
        display: handle ? `@${handle}` : trimmed,
        url: valid ? `https://www.threads.net/@${encodeURIComponent(handle)}` : null,
      };
    }

    case "Podcast":
    case "Newsletter / Blog":
    case "Other":
    default: {
      if (looksLikeDomainOrUrl(trimmed)) {
        const parsed = tryParseHttpUrl(trimmed);
        if (parsed) {
          const cleanPath = parsed.pathname.replace(/\/$/, "");
          const display = `${parsed.hostname.replace(/^www\./i, "")}${cleanPath}`;
          return {
            platform: normalizedPlatform,
            display: display.length > 34 ? `${display.slice(0, 31)}...` : display,
            url: parsed.toString(),
          };
        }
      }
      return {
        platform: normalizedPlatform,
        display: trimmed,
        url: null,
      };
    }
  }
}

export function getPlatformPlaceholder(platform: string): string {
  switch (platform) {
    case "Instagram":
      return "@handle or instagram.com/...";
    case "YouTube":
      return "@channel or youtube.com/...";
    case "X":
      return "@handle or x.com/...";
    case "LinkedIn":
      return "in/yourname or linkedin.com/in/...";
    case "Threads":
      return "@handle or threads.net/@...";
    case "Podcast":
      return "https://open.spotify.com/...";
    case "Newsletter / Blog":
      return "https://yourname.substack.com";
    default:
      return "Handle or https://...";
  }
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "SK";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}
