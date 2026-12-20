-- Signal & Ko. — Initial Database Schema & Strict Privacy-by-Default RLS
-- Follows Supabase Postgres Best Practices:
-- 1. RLS enabled on all public tables.
-- 2. Private creator fields (email, phone, rate_card_range) are never readable by anon.
-- 3. Admin role checks app_metadata (never user-editable user_metadata).

create extension if not exists pgcrypto;

-- 1. Brand Campaign Inquiries
create table if not exists public.brand_inquiries (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  company_name text not null,
  contact_name text not null,
  email text not null,
  phone text,
  industry text not null,
  budget_range text not null,
  timeline text not null,
  platforms text[] not null default '{}',
  campaign_brief text not null,
  consent_storage boolean not null default false check (consent_storage = true),
  status text not null default 'New' check (
    status in ('New', 'In Review', 'Shortlisting', 'Contacted', 'Won / Converted', 'Archived')
  ),
  admin_notes text default '',
  notification_state text not null default 'Saved (Provider Pending)',
  created_at timestamptz not null default now()
);

-- 2. Creator Network Applications (Private by Default)
create table if not exists public.creator_applications (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  full_name text not null,
  email text not null,
  phone text,
  city_country text not null,
  primary_niche text not null,
  platforms jsonb not null default '[]'::jsonb,
  portfolio_url text,
  rate_card_range text,
  availability text not null default 'Available for Briefs',
  bio text not null,
  consent_storage boolean not null default false check (consent_storage = true),
  consent_public_profile boolean not null default false,
  status text not null default 'Pending Review' check (
    status in ('Pending Review', 'Approved', 'Shortlisted', 'Archived')
  ),
  admin_notes text default '',
  notification_state text not null default 'Saved (Provider Pending)',
  created_at timestamptz not null default now()
);

-- 3. General Contact Messages
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- 4. Campaign Shortlists (Linking Inquiries & Approved/Pending Creators)
create table if not exists public.campaign_shortlists (
  id uuid primary key default gen_random_uuid(),
  inquiry_id uuid not null references public.brand_inquiries(id) on delete cascade,
  creator_id uuid not null references public.creator_applications(id) on delete cascade,
  notes text default '',
  created_at timestamptz not null default now(),
  unique (inquiry_id, creator_id)
);

-- Indexes for fast Admin filtering
create index if not exists idx_brand_inquiries_status on public.brand_inquiries (status, created_at desc);
create index if not exists idx_creator_applications_status on public.creator_applications (status, primary_niche, created_at desc);

-- Enable RLS
alter table public.brand_inquiries enable row level security;
alter table public.creator_applications enable row level security;
alter table public.contact_messages enable row level security;
alter table public.campaign_shortlists enable row level security;

-- Public Insert Policies (Submissions only; no public reads of private data)
create policy "Public can submit brand inquiries"
  on public.brand_inquiries for insert
  to anon, authenticated
  with check (consent_storage = true);

create policy "Public can submit creator applications"
  on public.creator_applications for insert
  to anon, authenticated
  with check (consent_storage = true);

create policy "Public can submit contact messages"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

-- Admin Full Access Policies (Strictly checks raw_app_meta_data / app_metadata)
create policy "Admins manage brand inquiries"
  on public.brand_inquiries for all
  to authenticated
  using (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin')
  with check (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin');

create policy "Admins manage creator applications"
  on public.creator_applications for all
  to authenticated
  using (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin')
  with check (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin');

create policy "Admins manage contact messages"
  on public.contact_messages for all
  to authenticated
  using (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin')
  with check (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin');

create policy "Admins manage shortlists"
  on public.campaign_shortlists for all
  to authenticated
  using (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin')
  with check (coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin');
