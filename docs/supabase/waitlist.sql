-- Waitlist for the landing page (gymi-mathe landing repo, src/app/actions/waitlist.ts).
-- The landing page inserts with the anon key. Nobody but the service role may read the rows.
create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique
    check (char_length(email) between 3 and 254)
    check (email = lower(email)),  -- the server action trims and lowercases; this keeps the unique check honest
  locale text not null check (locale in ('de', 'en')),
  source text not null check (source in ('hero', 'final')),  -- which form on the page
  created_at timestamptz not null default now()
);
alter table public.waitlist enable row level security;
create policy "anyone can join the waitlist" on public.waitlist
  for insert to anon, authenticated
  with check (
    char_length(email) between 3 and 254
    and email = lower(email)
    and locale in ('de', 'en')
    and source in ('hero', 'final')
  );

-- Insert only. No select, update or delete policy, and no grants for them either, so a leaked
-- anon key cannot list, change or truncate the emails (truncate ignores RLS, so revoke all).
-- Clients may only set these three columns; id and created_at always take their defaults.
revoke all on public.waitlist from anon, authenticated;
grant insert (email, locale, source) on public.waitlist to anon, authenticated;
