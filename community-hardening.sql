-- Workout Log community, step 3 (optional hardening): paste into Supabase > SQL Editor > New query, then press Run.
-- Safe to run more than once.

-- At most 30 PR posts per person per day, so nobody can flood the Recent PRs feed.
create or replace function public.limit_pr_posts() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.events where user_id = new.user_id and created_at > now() - interval '1 day') >= 30 then
    raise exception 'Too many PR posts today';
  end if;
  return new;
end $$;
drop trigger if exists limit_pr_posts on public.events;
create trigger limit_pr_posts before insert on public.events for each row execute function public.limit_pr_posts();

-- Streaks can't be longer than about 3 years.
alter table public.profiles drop constraint if exists streak_range;
alter table public.profiles add constraint streak_range check (streak between 0 and 1100);
