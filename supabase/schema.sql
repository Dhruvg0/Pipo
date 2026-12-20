-- =============================================================================
-- Pipo – Supabase database schema
-- Run this once in: Supabase dashboard → SQL Editor → New query → paste → Run.
--
-- Security model
--   * Row Level Security (RLS) is ON for every table. Learners can only touch their own rows.
--   * XP, levels and streaks are NOT stored. They are derived from completion rows, so there is no
--     "xp" column a learner could edit. Timestamps come from the server, never from the browser.
--   * The browser only ever uses the public "anon" key. Never put the service_role key in the app.
-- =============================================================================

-- ---------- Profiles ---------------------------------------------------------
create table if not exists public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  username    text not null check (username ~ '^[A-Za-z0-9_]{3,20}$'),
  created_at  timestamptz not null default now()
);
create unique index if not exists profiles_username_lower_key on public.profiles (lower(username));

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select to authenticated using (id = (select auth.uid()));

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (username) on public.profiles to authenticated;

-- Create the profile automatically when someone signs up. The username comes from the signup form
-- but is validated here, and made unique if somebody already has it.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  wanted text := coalesce(new.raw_user_meta_data ->> 'username', '');
begin
  if wanted !~ '^[A-Za-z0-9_]{3,20}$' then
    wanted := 'learner_' || substr(replace(new.id::text, '-', ''), 1, 8);
  end if;
  begin
    insert into public.profiles (id, username) values (new.id, wanted);
  exception when unique_violation then
    insert into public.profiles (id, username)
    values (new.id, left(wanted, 15) || '_' || substr(md5(random()::text || new.id::text), 1, 4));
  end;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Exercise completions ---------------------------------------------
create table if not exists public.exercise_completions (
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  exercise_id   text not null check (exercise_id ~ '^[0-9]{1,2}-[0-9]{1,2}-[a-z]$'),
  completed_at  timestamptz not null default now(),
  primary key (user_id, exercise_id)
);

alter table public.exercise_completions enable row level security;

drop policy if exists "completions_select_own" on public.exercise_completions;
create policy "completions_select_own" on public.exercise_completions
  for select to authenticated using (user_id = (select auth.uid()));

drop policy if exists "completions_insert_own" on public.exercise_completions;
create policy "completions_insert_own" on public.exercise_completions
  for insert to authenticated with check (user_id = (select auth.uid()));

-- No update or delete policies: a completion can never be edited or removed from the browser.
-- Column-level grant: the browser may only send exercise_id. user_id and completed_at are filled in
-- by the database (auth.uid() and now()), so they cannot be forged.
revoke all on public.exercise_completions from anon, authenticated;
grant select on public.exercise_completions to authenticated;
grant insert (exercise_id) on public.exercise_completions to authenticated;

-- Abuse guard: nobody legitimately needs more than a few hundred completions.
create or replace function public.limit_completions()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (select count(*) from public.exercise_completions where user_id = new.user_id) >= 500 then
    raise exception 'completion limit reached';
  end if;
  return new;
end;
$$;

drop trigger if exists limit_completions_trg on public.exercise_completions;
create trigger limit_completions_trg
  before insert on public.exercise_completions
  for each row execute function public.limit_completions();
