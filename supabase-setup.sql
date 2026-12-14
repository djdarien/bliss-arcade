-- ============================================================================
-- Bliss Arcade — AIM lobby chat: Supabase setup
-- Run this ONCE in the Supabase dashboard: SQL Editor → New query → paste →
-- Run. (Free project, no card needed: https://supabase.com/dashboard)
--
-- What it does:
--   1. Creates a `messages` table for the public lobby chat.
--   2. Turns on Row Level Security (RLS) so the public anon key is safe.
--   3. Adds two policies: anyone can READ messages, anyone can SEND one.
--      There is deliberately NO delete/update policy for anonymous users —
--      only Darien (from the Supabase dashboard, Table Editor → messages)
--      can delete a message. That is the moderation.
--   4. Adds the table to the Realtime publication so every open lobby
--      sees new messages instantly, with no refresh.
--
-- Safe to re-run: `create table if not exists` and the `drop policy`
-- lines make it idempotent. The last line may report "already a member
-- of publication" on a re-run — that just means Realtime was already on.
-- ============================================================================

create table if not exists public.messages (
  id          bigint generated always as identity primary key,
  screen_name text not null check (char_length(screen_name) >= 1 and char_length(screen_name) <= 24),
  body        text not null check (char_length(body) >= 1 and char_length(body) <= 500),
  client_id   text,  -- lets the sender's own window match its echo and not double-post
  created_at  timestamptz not null default now()
);

-- RLS ON: without this, the anon key could do anything. With it, the anon
-- key can only do what the policies below allow.
alter table public.messages enable row level security;

drop policy if exists "Anyone can read lobby messages" on public.messages;
create policy "Anyone can read lobby messages"
  on public.messages for select
  using (true);

drop policy if exists "Anyone can send lobby messages" on public.messages;
create policy "Anyone can send lobby messages"
  on public.messages for insert
  with check (true);

-- Realtime: new rows stream to every connected lobby window instantly.
alter publication supabase_realtime add table public.messages;

-- Optional housekeeping (run by hand whenever the lobby gets long in the
-- tooth — e.g. delete everything older than 30 days):
--   delete from public.messages where created_at < now() - interval '30 days';
