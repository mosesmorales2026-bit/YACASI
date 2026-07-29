alter table public.learning_weaknesses add column if not exists source_mission_id text;
create table if not exists public.daily_practice_sessions (
 id uuid primary key default gen_random_uuid(), learner_id uuid not null references public.learner_profiles(id) on delete cascade,
 practice_date date not null default current_date, language text not null check(language in ('en','es')), level text not null check(level in ('A1','A2','B1','B2')),
 activities jsonb not null default '[]'::jsonb, status text not null default 'planned' check(status in ('planned','in_progress','completed')),
 completed_activity_ids jsonb not null default '[]'::jsonb, total_xp_earned integer not null default 0, created_at timestamptz not null default now(), completed_at timestamptz,
 unique(learner_id,practice_date)
);
alter table public.daily_practice_sessions enable row level security;
create policy "Users manage own daily practice" on public.daily_practice_sessions for all using(auth.uid()=learner_id) with check(auth.uid()=learner_id);
create index if not exists daily_practice_learner_date_idx on public.daily_practice_sessions(learner_id,practice_date desc);
