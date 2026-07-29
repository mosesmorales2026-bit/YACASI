alter table public.vocabulary_mastery
  add column if not exists interval_days integer not null default 0,
  add column if not exists ease_factor numeric not null default 2.5,
  add column if not exists repetitions integer not null default 0;

create index if not exists vocabulary_mastery_due_idx
on public.vocabulary_mastery (learner_id, next_review_at);

create table if not exists public.vocabulary_exposures (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references public.learner_profiles(id) on delete cascade,
  vocabulary_id text not null,
  mission_id text,
  exposed_at timestamptz not null default now()
);

alter table public.vocabulary_exposures enable row level security;

create policy "Users manage own vocabulary exposures"
on public.vocabulary_exposures
for all
using (auth.uid() = learner_id)
with check (auth.uid() = learner_id);
