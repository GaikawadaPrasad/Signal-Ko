-- Signal & Ko. — Creator Avatar Storage (Private by Default)
-- 1. Adds nullable avatar_path column to creator_applications.
-- 2. Creates a private Supabase Storage bucket (no public listing or anonymous read).
--    Avatars are served exclusively via /api/creator-avatar/[id], which enforces
--    admin authorization OR (status = 'Approved' AND consent_public_profile = true).

alter table public.creator_applications
  add column if not exists avatar_path text;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'creator-avatars',
  'creator-avatars',
  false,
  2097152,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;
