create extension if not exists "pgcrypto";

create table if not exists public.learner_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  native_language text not null check (native_language in ('en','es')),
  learning_language text not null check (learning_language in ('en','es')),
  estimated_level text not null default 'A1' check (estimated_level in ('A1','A2','B1','B2')),
  current_mission_sequence integer not null default 1 check (current_mission_sequence between 1 and 70),
  total_xp integer not null default 0,
  streak_days integer not null default 0,
  subscription_tier text not null default 'free' check (subscription_tier in ('free','pro','organization')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.mission_progress (
  learner_id uuid not null references public.learner_profiles(id) on delete cascade,
  mission_id text not null,
  completed boolean not null default false,
  score integer not null default 0 check (score between 0 and 100),
  xp_earned integer not null default 0,
  attempts integer not null default 0,
  last_completed_at timestamptz,
  primary key (learner_id, mission_id)
);

create table if not exists public.learning_weaknesses (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references public.learner_profiles(id) on delete cascade,
  category text not null,
  weakness_key text not null,
  severity numeric not null default 0,
  evidence_count integer not null default 1,
  last_observed_at timestamptz not null default now(),
  unique (learner_id, category, weakness_key)
);

create table if not exists public.achievement_unlocks (
  learner_id uuid not null references public.learner_profiles(id) on delete cascade,
  achievement_id text not null,
  unlocked_at timestamptz not null default now(),
  primary key (learner_id, achievement_id)
);

create table if not exists public.vocabulary_mastery (
  learner_id uuid not null references public.learner_profiles(id) on delete cascade,
  vocabulary_id text not null,
  exposure_count integer not null default 0,
  correct_recall_count integer not null default 0,
  mastery_score numeric not null default 0,
  last_reviewed_at timestamptz,
  next_review_at timestamptz,
  primary key (learner_id, vocabulary_id)
);

alter table public.learner_profiles enable row level security;
alter table public.mission_progress enable row level security;
alter table public.learning_weaknesses enable row level security;
alter table public.achievement_unlocks enable row level security;
alter table public.vocabulary_mastery enable row level security;

create policy "Users manage own profile" on public.learner_profiles for all using (auth.uid()=id) with check (auth.uid()=id);
create policy "Users manage own progress" on public.mission_progress for all using (auth.uid()=learner_id) with check (auth.uid()=learner_id);
create policy "Users manage own weaknesses" on public.learning_weaknesses for all using (auth.uid()=learner_id) with check (auth.uid()=learner_id);
create policy "Users read own achievements" on public.achievement_unlocks for select using (auth.uid()=learner_id);
create policy "Users manage own vocabulary" on public.vocabulary_mastery for all using (auth.uid()=learner_id) with check (auth.uid()=learner_id);
