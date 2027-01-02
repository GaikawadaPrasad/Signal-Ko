import { NextResponse } from "next/server";
import { notifyAdminCreatorApplication } from "@/lib/email";
import { createCreatorApplication, updateNotificationState } from "@/lib/store";
import type { CreatorPlatformEntry } from "@/lib/types";

function parsePlatforms(raw: unknown): CreatorPlatformEntry[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item: unknown) => {
      if (!item || typeof item !== "object") return null;
      const entry = item as Record<string, unknown>;
      const platform = String(entry.platform ?? "").trim();
      const handle = String(entry.handle ?? "").trim();
      const followers = String(entry.followers ?? "").trim();
      if (!platform || !handle) return null;
      return { platform, handle, followers };
    })
    .filter((x: CreatorPlatformEntry | null): x is CreatorPlatformEntry => x !== null);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const full_name = String(body.full_name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const city_country = String(body.city_country ?? "").trim();
    const primary_niche = String(body.primary_niche ?? "").trim();
    const portfolio_url = String(body.portfolio_url ?? "").trim();
    const rate_card_range = String(body.rate_card_range ?? "").trim();
    const availability = String(body.availability ?? "Available for Briefs").trim();
    const bio = String(body.bio ?? "").trim();
    const consent_storage = Boolean(body.consent_storage);
    const consent_public_profile = Boolean(body.consent_public_profile);
    const platforms = parsePlatforms(body.platforms);

    if (
      !full_name ||
      !email ||
      !email.includes("@") ||
      !city_country ||
      !primary_niche ||
      !bio ||
      platforms.length === 0 ||
      !consent_storage
    ) {
      return NextResponse.json(
        {
          error:
            "Please fill in your required details, add at least one platform handle, and confirm private storage consent.",
        },
        { status: 400 }
      );
    }

    const result = await createCreatorApplication({
      full_name,
      email,
      phone,
      city_country,
      primary_niche,
      platforms,
      portfolio_url,
      rate_card_range,
      availability,
      bio,
      consent_storage,
      consent_public_profile,
      avatar_path: null,
    });

    const notifyResult = await notifyAdminCreatorApplication(result.record);
    await updateNotificationState(
      "creator_applications",
      result.record.id,
      notifyResult.notificationState
    );

    return NextResponse.json(
      {
        reference_id: result.record.reference_id,
        status: result.record.status,
        privacy_default: "Private by Default",
        consent_public_profile: result.record.consent_public_profile,
        notification_state: notifyResult.notificationState,
        storageMode: result.storageMode,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process creator registration right now." },
      { status: 500 }
    );
  }
}
