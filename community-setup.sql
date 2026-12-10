-- Workout Log community: paste all of this into Supabase > SQL Editor > New query, then press Run.

create table public.profiles (
  id uuid primary key default auth.uid() references auth.users on delete cascade,
  name text not null check (char_length(name) between 1 and 30),
  avatar text check (avatar is null or (char_length(avatar) < 60000 and avatar like 'data:image/jpeg;base64,%')),
  streak int not null default 0,
  last_log date,
  updated_at timestamptz not null default now()
);

create table public.bests (
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  exercise text not null check (char_length(exercise) <= 80),
  e1rm numeric not null check (e1rm >= 0 and e1rm < 2000),
  weight numeric not null check (weight >= 0 and weight < 2000),
  reps int not null check (reps between 1 and 100),
  unit text not null default 'kg' check (unit in ('kg','lb')),
  updated_at timestamptz not null default now(),
  primary key (user_id, exercise)
);

create table public.events (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  exercise text not null check (char_length(exercise) <= 80),
  e1rm numeric not null check (e1rm >= 0 and e1rm < 2000),
  weight numeric not null check (weight >= 0 and weight < 2000),
  reps int not null check (reps between 1 and 100),
  unit text not null default 'kg' check (unit in ('kg','lb')),
  created_at timestamptz not null default now()
);
create index on public.events (created_at desc);

alter table public.profiles enable row level security;
alter table public.bests enable row level security;
alter table public.events enable row level security;

-- Everyone can read; each person can only write their own rows.
create policy "read all" on public.profiles for select using (true);
create policy "own insert" on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "own update" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "own delete" on public.profiles for delete to authenticated using (id = auth.uid());

create policy "read all" on public.bests for select using (true);
create policy "own insert" on public.bests for insert to authenticated with check (user_id = auth.uid());
create policy "own update" on public.bests for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own delete" on public.bests for delete to authenticated using (user_id = auth.uid());

create policy "read all" on public.events for select using (true);
create policy "own insert" on public.events for insert to authenticated with check (user_id = auth.uid());
create policy "own delete" on public.events for delete to authenticated using (user_id = auth.uid());

-- Workout Log community, step 2: let the app read and write the tables (security rules still apply).
grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.bests, public.events to anon, authenticated;
grant insert, update, delete on public.profiles, public.bests to authenticated;
grant insert, delete on public.events to authenticated;
grant usage on all sequences in schema public to authenticated;
