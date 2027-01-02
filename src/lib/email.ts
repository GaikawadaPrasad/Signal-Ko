import { normalizeSocialHandle } from "./social";
import type {
  BrandInquiryRecord,
  ContactMessageRecord,
  CreatorApplicationRecord,
} from "./types";

interface AdminEmailField {
  label: string;
  value: string;
}

interface AdminEmailOptions {
  eyebrow: string;
  title: string;
  referenceId: string;
  subject: string;
  replyTo?: string;
  fields: AdminEmailField[];
  bodyLabel: string;
  bodyText: string;
  footerNote?: string;
}

export interface EmailNotificationResult {
  sent: boolean;
  notificationState: string;
}

const DEFAULT_FROM_EMAIL = "Signal & Ko. <onboarding@resend.dev>";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeHeader(value: string): string {
  return value.replaceAll(/[\r\n]+/g, " ").trim();
}

function parseRecipients(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((item) => sanitizeHeader(item))
    .filter((item) => item.includes("@"));
}

function buildAdminDashboardUrl(): string {
  const base = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  return base ? `${base}/admin` : "";
}

function buildEmailContent(options: AdminEmailOptions): {
  html: string;
  text: string;
} {
  const adminUrl = buildAdminDashboardUrl();
  const nonEmptyFields = options.fields.filter((f) => f.value.trim().length > 0);

  const textLines = [
    `${options.eyebrow} — ${options.title}`,
    `Reference ID: ${options.referenceId}`,
    "",
    ...nonEmptyFields.map((f) => `${f.label}: ${f.value}`),
    "",
    `${options.bodyLabel}:`,
    options.bodyText,
  ];
  if (options.footerNote) {
    textLines.push("", options.footerNote);
  }
  if (adminUrl) {
    textLines.push("", `Open Admin Workspace: ${adminUrl}`);
  }

  const rowsHtml = nonEmptyFields
    .map(
      (field) => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px solid #26262b;color:#a8a49c;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;width:160px;vertical-align:top;">
            ${escapeHtml(field.label)}
          </td>
          <td style="padding:10px 12px;border-bottom:1px solid #26262b;color:#f4f0e8;font-size:14px;vertical-align:top;">
            ${escapeHtml(field.value)}
          </td>
        </tr>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#080808;color:#f4f0e8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background-color:#121216;border:1px solid #26262b;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;border-bottom:1px solid #26262b;">
          <p style="margin:0 0 8px;color:#ef4053;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;">
            ${escapeHtml(options.eyebrow)}
          </p>
          <h1 style="margin:0 0 6px;color:#f4f0e8;font-size:22px;font-weight:600;line-height:1.25;">
            ${escapeHtml(options.title)}
          </h1>
          <p style="margin:0;color:#a8a49c;font-size:13px;">
            Reference ID: <strong style="color:#f4f0e8;">${escapeHtml(options.referenceId)}</strong>
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            ${rowsHtml}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:8px 28px 24px;">
          <p style="margin:0 0 8px;color:#a8a49c;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;">
            ${escapeHtml(options.bodyLabel)}
          </p>
          <div style="padding:14px 16px;background-color:#0b0b0e;border:1px solid #26262b;border-radius:8px;color:#f4f0e8;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(options.bodyText)}</div>
          ${
            options.footerNote
              ? `<p style="margin:14px 0 0;color:#a8a49c;font-size:12px;line-height:1.5;">${escapeHtml(options.footerNote)}</p>`
              : ""
          }
          ${
            adminUrl
              ? `<p style="margin:20px 0 0;"><a href="${escapeHtml(adminUrl)}" style="display:inline-block;padding:11px 20px;background-color:#ef4053;color:#ffffff;font-size:13px;font-weight:600;text-decoration:none;border-radius:999px;">Open Admin Workspace</a></p>`
              : ""
          }
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { html, text: textLines.join("\n") };
}

async function sendAdminNotificationEmail(
  options: AdminEmailOptions
): Promise<EmailNotificationResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipients = parseRecipients(process.env.ADMIN_NOTIFICATION_EMAIL);
  const from = sanitizeHeader(process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL);

  if (!apiKey || recipients.length === 0) {
    return {
      sent: false,
      notificationState: "Saved (Email Alerts Pending Setup)",
    };
  }

  const { html, text } = buildEmailContent(options);
  const payload: Record<string, unknown> = {
    from,
    to: recipients,
    subject: sanitizeHeader(options.subject),
    html,
    text,
  };

  if (options.replyTo && options.replyTo.includes("@")) {
    payload.reply_to = sanitizeHeader(options.replyTo);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error("[Signal & Ko. Email] Resend API returned status", response.status);
      return {
        sent: false,
        notificationState: "Saved in CRM (Email Alert Deferred)",
      };
    }

    return {
      sent: true,
      notificationState: "Admin Emailed",
    };
  } catch (err) {
    console.error(
      "[Signal & Ko. Email] Failed to dispatch notification:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return {
      sent: false,
      notificationState: "Saved in CRM (Email Alert Deferred)",
    };
  }
}

export async function notifyAdminBrandInquiry(
  record: BrandInquiryRecord
): Promise<EmailNotificationResult> {
  return sendAdminNotificationEmail({
    eyebrow: "New Brand Campaign Brief",
    title: `${record.company_name} (${record.contact_name})`,
    referenceId: record.reference_id,
    subject: `[Signal & Ko.] New Brand Brief: ${record.company_name} (${record.reference_id})`,
    replyTo: record.email,
    fields: [
      { label: "Company / Brand", value: record.company_name },
      { label: "Contact Name", value: record.contact_name },
      { label: "Work Email", value: record.email },
      { label: "Phone / WhatsApp", value: record.phone || "Not provided" },
      { label: "Industry", value: record.industry },
      { label: "Budget Range", value: record.budget_range },
      { label: "Timeline", value: record.timeline },
      {
        label: "Platforms / Scope",
        value: record.platforms.length > 0 ? record.platforms.join(", ") : "None specified",
      },
    ],
    bodyLabel: "Campaign Brief",
    bodyText: record.campaign_brief,
    footerNote: "Reply directly to this email to reach the brand contact.",
  });
}

export async function notifyAdminCreatorApplication(
  record: CreatorApplicationRecord
): Promise<EmailNotificationResult> {
  const platformSummary = record.platforms
    .map((p) => {
      const normalized = normalizeSocialHandle(p.platform, p.handle);
      const handleLabel = normalized.url
        ? `${normalized.display} (${normalized.url})`
        : normalized.display;
      return `${p.platform}: ${handleLabel}${p.followers ? ` [${p.followers}]` : ""}`;
    })
    .join(" | ");

  return sendAdminNotificationEmail({
    eyebrow: "New Creator Application",
    title: `${record.full_name} — ${record.primary_niche}`,
    referenceId: record.reference_id,
    subject: `[Signal & Ko.] New Creator Application: ${record.full_name} (${record.reference_id})`,
    replyTo: record.email,
    fields: [
      { label: "Full Name", value: record.full_name },
      { label: "Email", value: record.email },
      { label: "Phone / WhatsApp", value: record.phone || "Not provided" },
      { label: "City & Country", value: record.city_country },
      { label: "Primary Niche", value: record.primary_niche },
      { label: "Platforms", value: platformSummary || "None specified" },
      { label: "Portfolio URL", value: record.portfolio_url || "Not provided" },
      { label: "Rate Card Range", value: record.rate_card_range || "Not provided" },
      { label: "Availability", value: record.availability },
      {
        label: "Directory Privacy",
        value: record.consent_public_profile
          ? "Opted in for public showcase (pending admin approval)"
          : "Private by Default",
      },
    ],
    bodyLabel: "Creator Bio",
    bodyText: record.bio,
    footerNote: "Private contact & rate details remain hidden from public pages.",
  });
}

export async function notifyAdminContactMessage(
  record: ContactMessageRecord
): Promise<EmailNotificationResult> {
  return sendAdminNotificationEmail({
    eyebrow: "New Contact Message",
    title: `${record.subject}`,
    referenceId: record.reference_id,
    subject: `[Signal & Ko.] Contact: ${record.subject} (${record.reference_id})`,
    replyTo: record.email,
    fields: [
      { label: "From", value: record.name },
      { label: "Email", value: record.email },
      { label: "Subject", value: record.subject },
    ],
    bodyLabel: "Message",
    bodyText: record.message,
    footerNote: "Reply directly to this email to respond to the sender.",
  });
}
