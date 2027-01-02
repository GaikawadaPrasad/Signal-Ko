import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { createAdminSupabaseClient } from "./supabase/server";
import type {
  BrandInquiryRecord,
  BrandLeadStatus,
  ContactMessageRecord,
  CreatorApplicationRecord,
  CreatorStatus,
  PublicCreatorShowcase,
  ShortlistEntry,
} from "./types";

interface DevDatabase {
  brand_inquiries: BrandInquiryRecord[];
  creator_applications: CreatorApplicationRecord[];
  contact_messages: ContactMessageRecord[];
  campaign_shortlists: ShortlistEntry[];
}

const DEV_DB_PATH = path.join(process.cwd(), ".data", "signal-ko-dev-db.json");

function generateReferenceId(prefix: "SK-BR" | "SK-CR" | "SK-CT"): string {
  const year = new Date().getFullYear();
  const code = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `${prefix}-${year}-${code}`;
}

async function readDevDb(): Promise<DevDatabase> {
  try {
    const raw = await fs.readFile(DEV_DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<DevDatabase>;
    return {
      brand_inquiries: parsed.brand_inquiries ?? [],
      creator_applications: parsed.creator_applications ?? [],
      contact_messages: parsed.contact_messages ?? [],
      campaign_shortlists: parsed.campaign_shortlists ?? [],
    };
  } catch {
    return {
      brand_inquiries: [],
      creator_applications: [],
      contact_messages: [],
      campaign_shortlists: [],
    };
  }
}

async function writeDevDb(db: DevDatabase): Promise<void> {
  await fs.mkdir(path.dirname(DEV_DB_PATH), { recursive: true });
  await fs.writeFile(DEV_DB_PATH, JSON.stringify(db, null, 2), "utf8");
}

export async function createBrandInquiry(
  payload: Omit<
    BrandInquiryRecord,
    "id" | "reference_id" | "status" | "admin_notes" | "notification_state" | "created_at"
  >
): Promise<{ record: BrandInquiryRecord; storageMode: "supabase" | "local-dev" }> {
  const reference_id = generateReferenceId("SK-BR");
  const supabase = createAdminSupabaseClient();

  if (supabase) {
    const { data, error } = await supabase
      .from("brand_inquiries")
      .insert({
        reference_id,
        company_name: payload.company_name,
        contact_name: payload.contact_name,
        email: payload.email,
        phone: payload.phone,
        industry: payload.industry,
        budget_range: payload.budget_range,
        timeline: payload.timeline,
        platforms: payload.platforms,
        campaign_brief: payload.campaign_brief,
        consent_storage: payload.consent_storage,
        status: "New",
        notification_state: "Saved (WhatsApp/Email Provider Pending)",
      })
      .select()
      .single();

    if (!error && data) {
      return { record: data as BrandInquiryRecord, storageMode: "supabase" };
    }
  }

  const db = await readDevDb();
  const record: BrandInquiryRecord = {
    id: crypto.randomUUID(),
    reference_id,
    ...payload,
    status: "New",
    admin_notes: "",
    notification_state: "Saved Locally (Connect Supabase for Production)",
    created_at: new Date().toISOString(),
  };
  db.brand_inquiries.unshift(record);
  await writeDevDb(db);
  return { record, storageMode: "local-dev" };
}

export async function updateNotificationState(
  table: "brand_inquiries" | "creator_applications",
  id: string,
  notification_state: string
): Promise<void> {
  const supabase = createAdminSupabaseClient();
  if (supabase) {
    const { error } = await supabase
      .from(table)
      .update({ notification_state })
      .eq("id", id);
    if (!error) return;
  }

  const db = await readDevDb();
  const list = table === "brand_inquiries" ? db.brand_inquiries : db.creator_applications;
  const target = list.find((row) => row.id === id);
  if (!target) return;
  target.notification_state = notification_state;
  await writeDevDb(db);
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isMissingAvatarColumnError(error: { message?: string } | null): boolean {
  return Boolean(error?.message && error.message.toLowerCase().includes("avatar_path"));
}

export async function createCreatorApplication(
  payload: Omit<
    CreatorApplicationRecord,
    "id" | "reference_id" | "status" | "admin_notes" | "notification_state" | "created_at"
  >
): Promise<{ record: CreatorApplicationRecord; storageMode: "supabase" | "local-dev" }> {
  const reference_id = generateReferenceId("SK-CR");
  const supabase = createAdminSupabaseClient();

  if (supabase) {
    const baseRow: Record<string, unknown> = {
      reference_id,
      full_name: payload.full_name,
      email: payload.email,
      phone: payload.phone,
      city_country: payload.city_country,
      primary_niche: payload.primary_niche,
      platforms: payload.platforms,
      portfolio_url: payload.portfolio_url,
      rate_card_range: payload.rate_card_range,
      availability: payload.availability,
      bio: payload.bio,
      consent_storage: payload.consent_storage,
      consent_public_profile: payload.consent_public_profile,
      status: "Pending Review",
      notification_state: "Saved (WhatsApp/Email Provider Pending)",
    };

    const insertRow: Record<string, unknown> = payload.avatar_path
      ? { ...baseRow, avatar_path: payload.avatar_path }
      : baseRow;

    let result = await supabase
      .from("creator_applications")
      .insert(insertRow)
      .select()
      .single();

    if (result.error && payload.avatar_path && isMissingAvatarColumnError(result.error)) {
      result = await supabase
        .from("creator_applications")
        .insert(baseRow)
        .select()
        .single();
    }

    if (!result.error && result.data) {
      return { record: result.data as CreatorApplicationRecord, storageMode: "supabase" };
    }
  }

  const db = await readDevDb();
  const record: CreatorApplicationRecord = {
    id: crypto.randomUUID(),
    reference_id,
    ...payload,
    avatar_path: payload.avatar_path ?? null,
    status: "Pending Review",
    admin_notes: "",
    notification_state: "Saved Locally (Connect Supabase for Production)",
    created_at: new Date().toISOString(),
  };
  db.creator_applications.unshift(record);
  await writeDevDb(db);
  return { record, storageMode: "local-dev" };
}

export async function createContactMessage(
  payload: Omit<ContactMessageRecord, "id" | "reference_id" | "created_at">
): Promise<{ record: ContactMessageRecord; storageMode: "supabase" | "local-dev" }> {
  const reference_id = generateReferenceId("SK-CT");
  const supabase = createAdminSupabaseClient();

  if (supabase) {
    const { data, error } = await supabase
      .from("contact_messages")
      .insert({
        reference_id,
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        message: payload.message,
      })
      .select()
      .single();

    if (!error && data) {
      return { record: data as ContactMessageRecord, storageMode: "supabase" };
    }
  }

  const db = await readDevDb();
  const record: ContactMessageRecord = {
    id: crypto.randomUUID(),
    reference_id,
    ...payload,
    created_at: new Date().toISOString(),
  };
  db.contact_messages.unshift(record);
  await writeDevDb(db);
  return { record, storageMode: "local-dev" };
}

// Strict privacy-by-default: ONLY approved creators who explicitly opted in to public showcase,
// and NEVER exposing email, phone, rate_card_range, or internal storage paths.
export async function listPublicShowcaseCreators(): Promise<PublicCreatorShowcase[]> {
  const supabase = createAdminSupabaseClient();
  if (supabase) {
    const withAvatar = await supabase
      .from("creator_applications")
      .select(
        "id, full_name, city_country, primary_niche, platforms, availability, bio, avatar_path"
      )
      .eq("status", "Approved")
      .eq("consent_public_profile", true)
      .order("created_at", { ascending: false });

    if (!withAvatar.error && withAvatar.data) {
      return withAvatar.data.map((row) => ({
        id: row.id,
        full_name: row.full_name,
        city_country: row.city_country,
        primary_niche: row.primary_niche,
        platforms: row.platforms,
        availability: row.availability,
        bio: row.bio,
        has_avatar: Boolean(row.avatar_path),
      })) as PublicCreatorShowcase[];
    }

    if (isMissingAvatarColumnError(withAvatar.error)) {
      const { data, error } = await supabase
        .from("creator_applications")
        .select("id, full_name, city_country, primary_niche, platforms, availability, bio")
        .eq("status", "Approved")
        .eq("consent_public_profile", true)
        .order("created_at", { ascending: false });

      if (!error && data) {
        return data.map((row) => ({
          ...row,
          has_avatar: false,
        })) as PublicCreatorShowcase[];
      }
    }
  }

  const db = await readDevDb();
  return db.creator_applications
    .filter((c) => c.status === "Approved" && c.consent_public_profile === true)
    .map((c) => ({
      id: c.id,
      full_name: c.full_name,
      city_country: c.city_country,
      primary_niche: c.primary_niche,
      platforms: c.platforms,
      availability: c.availability,
      bio: c.bio,
      has_avatar: Boolean(c.avatar_path),
    }));
}

export async function getCreatorAvatarAccessInfo(id: string): Promise<{
  avatar_path: string | null;
  status: CreatorStatus;
  consent_public_profile: boolean;
} | null> {
  if (!UUID_REGEX.test(id)) return null;

  const supabase = createAdminSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from("creator_applications")
      .select("avatar_path, status, consent_public_profile")
      .eq("id", id)
      .maybeSingle();

    if (!error && data) {
      return {
        avatar_path: (data.avatar_path as string | null) ?? null,
        status: data.status as CreatorStatus,
        consent_public_profile: Boolean(data.consent_public_profile),
      };
    }

    if (isMissingAvatarColumnError(error)) {
      return null;
    }
  }

  const db = await readDevDb();
  const target = db.creator_applications.find((c) => c.id === id);
  if (!target) return null;
  return {
    avatar_path: target.avatar_path ?? null,
    status: target.status,
    consent_public_profile: target.consent_public_profile,
  };
}

export async function getAdminOverview(): Promise<{
  storageMode: "supabase" | "local-dev";
  inquiries: BrandInquiryRecord[];
  creators: CreatorApplicationRecord[];
  messages: ContactMessageRecord[];
  shortlists: ShortlistEntry[];
}> {
  const supabase = createAdminSupabaseClient();
  if (supabase) {
    const [inqRes, crRes, msgRes, slRes] = await Promise.all([
      supabase.from("brand_inquiries").select("*").order("created_at", { ascending: false }),
      supabase.from("creator_applications").select("*").order("created_at", { ascending: false }),
      supabase.from("contact_messages").select("*").order("created_at", { ascending: false }),
      supabase.from("campaign_shortlists").select("*").order("created_at", { ascending: false }),
    ]);

    if (!inqRes.error && !crRes.error && !msgRes.error && !slRes.error) {
      return {
        storageMode: "supabase",
        inquiries: (inqRes.data ?? []) as BrandInquiryRecord[],
        creators: (crRes.data ?? []) as CreatorApplicationRecord[],
        messages: (msgRes.data ?? []) as ContactMessageRecord[],
        shortlists: (slRes.data ?? []) as ShortlistEntry[],
      };
    }
  }

  const db = await readDevDb();
  return {
    storageMode: "local-dev",
    inquiries: db.brand_inquiries,
    creators: db.creator_applications,
    messages: db.contact_messages,
    shortlists: db.campaign_shortlists,
  };
}

export async function updateBrandInquiryStatus(
  id: string,
  status: BrandLeadStatus,
  admin_notes?: string
): Promise<BrandInquiryRecord | null> {
  const supabase = createAdminSupabaseClient();
  if (supabase) {
    const patch: Record<string, string> = { status };
    if (typeof admin_notes === "string") patch.admin_notes = admin_notes;
    const { data, error } = await supabase
      .from("brand_inquiries")
      .update(patch)
      .eq("id", id)
      .select()
      .single();
    if (!error && data) return data as BrandInquiryRecord;
  }

  const db = await readDevDb();
  const target = db.brand_inquiries.find((i) => i.id === id);
  if (!target) return null;
  target.status = status;
  if (typeof admin_notes === "string") target.admin_notes = admin_notes;
  await writeDevDb(db);
  return target;
}

export async function updateCreatorStatus(
  id: string,
  status: CreatorStatus,
  admin_notes?: string
): Promise<CreatorApplicationRecord | null> {
  const supabase = createAdminSupabaseClient();
  if (supabase) {
    const patch: Record<string, string> = { status };
    if (typeof admin_notes === "string") patch.admin_notes = admin_notes;
    const { data, error } = await supabase
      .from("creator_applications")
      .update(patch)
      .eq("id", id)
      .select()
      .single();
    if (!error && data) return data as CreatorApplicationRecord;
  }

  const db = await readDevDb();
  const target = db.creator_applications.find((c) => c.id === id);
  if (!target) return null;
  target.status = status;
  if (typeof admin_notes === "string") target.admin_notes = admin_notes;
  await writeDevDb(db);
  return target;
}

export async function toggleShortlistEntry(
  inquiry_id: string,
  creator_id: string,
  notes = ""
): Promise<{ added: boolean }> {
  const supabase = createAdminSupabaseClient();
  if (supabase) {
    const { data: existing } = await supabase
      .from("campaign_shortlists")
      .select("id")
      .eq("inquiry_id", inquiry_id)
      .eq("creator_id", creator_id)
      .maybeSingle();

    if (existing?.id) {
      await supabase.from("campaign_shortlists").delete().eq("id", existing.id);
      return { added: false };
    }
    await supabase
      .from("campaign_shortlists")
      .insert({ inquiry_id, creator_id, notes });
    return { added: true };
  }

  const db = await readDevDb();
  const idx = db.campaign_shortlists.findIndex(
    (s) => s.inquiry_id === inquiry_id && s.creator_id === creator_id
  );
  if (idx >= 0) {
    db.campaign_shortlists.splice(idx, 1);
    await writeDevDb(db);
    return { added: false };
  }
  db.campaign_shortlists.unshift({
    id: crypto.randomUUID(),
    inquiry_id,
    creator_id,
    notes,
    created_at: new Date().toISOString(),
  });
  await writeDevDb(db);
  return { added: true };
}
