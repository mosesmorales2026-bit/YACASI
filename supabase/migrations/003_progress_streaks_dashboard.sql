create table if not exists public.learner_stats (
  learner_id uuid primary key references public.learner_profiles(id) on delete cascade,
  current_streak integer not null default 0,
  longest_streak integer not null default 0,
  last_practice_date date,
  updated_at timestamptz not null default now()
);

alter table public.learner_stats enable row level security;

create policy "Users manage own learner stats"
on public.learner_stats
for all
using (auth.uid() = learner_id)
with check (auth.uid() = learner_id);

create or replace function public.sync_profile_totals()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  update public.learner_profiles
  set
    total_xp = (
      select coalesce(sum(xp_earned), 0)
      from public.mission_progress
      where learner_id = new.learner_id
        and completed = true
    ),
    updated_at = now()
  where id = new.learner_id;

  return new;
end;
$$;

drop trigger if exists sync_profile_totals_after_progress on public.mission_progress;

create trigger sync_profile_totals_after_progress
after insert or update on public.mission_progress
for each row execute procedure public.sync_profile_totals();
