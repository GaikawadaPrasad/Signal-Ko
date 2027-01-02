export type BrandLeadStatus =
  | "New"
  | "In Review"
  | "Shortlisting"
  | "Contacted"
  | "Won / Converted"
  | "Archived";

export type CreatorStatus =
  | "Pending Review"
  | "Approved"
  | "Shortlisted"
  | "Archived";

export interface CreatorPlatformEntry {
  platform: string;
  handle: string;
  followers: string;
}

export interface BrandInquiryRecord {
  id: string;
  reference_id: string;
  company_name: string;
  contact_name: string;
  email: string;
  phone: string;
  industry: string;
  budget_range: string;
  timeline: string;
  platforms: string[];
  campaign_brief: string;
  consent_storage: boolean;
  status: BrandLeadStatus;
  admin_notes: string;
  notification_state: string;
  created_at: string;
}

export interface CreatorApplicationRecord {
  id: string;
  reference_id: string;
  full_name: string;
  email: string;
  phone: string;
  city_country: string;
  primary_niche: string;
  platforms: CreatorPlatformEntry[];
  portfolio_url: string;
  rate_card_range: string;
  availability: string;
  bio: string;
  consent_storage: boolean;
  consent_public_profile: boolean;
  status: CreatorStatus;
  admin_notes: string;
  notification_state: string;
  avatar_path?: string | null;
  created_at: string;
}

export interface ContactMessageRecord {
  id: string;
  reference_id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
}

export interface ShortlistEntry {
  id: string;
  inquiry_id: string;
  creator_id: string;
  notes: string;
  created_at: string;
}

export interface PublicCreatorShowcase {
  id: string;
  full_name: string;
  city_country: string;
  primary_niche: string;
  platforms: CreatorPlatformEntry[];
  availability: string;
  bio: string;
  has_avatar?: boolean;
}
