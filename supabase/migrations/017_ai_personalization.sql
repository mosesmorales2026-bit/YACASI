create table if not exists public.learner_goals (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null
    references auth.users(id)
    on delete cascade,
  title text not null,
  target_language text not null,
  target_date date,
  priority integer not null default 50,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.learner_preferences (
  learner_id uuid primary key
    references auth.users(id)
    on delete cascade,
  preferred_session_minutes integer not null default 15
    check (
      preferred_session_minutes between 5 and 60
    ),
  preferred_difficulty text not null default 'balanced'
    check (
      preferred_difficulty in (
        'comfortable',
        'balanced',
        'challenging'
      )
    ),
  preferred_practice_modes jsonb not null default '[]',
  correction_style text not null default 'summary'
    check (
      correction_style in (
        'immediate',
        'end_of_turn',
        'summary'
      )
    ),
  coaching_tone text not null default 'balanced'
    check (
      coaching_tone in (
        'encouraging',
        'direct',
        'balanced'
      )
    ),
  explanation_language text not null default 'bilingual'
    check (
      explanation_language in (
        'english',
        'spanish',
        'bilingual'
      )
    ),
  memory_controls jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

create table if not exists public.learner_memories (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null
    references auth.users(id)
    on delete cascade,
  category text not null,
  content text not null,
  sensitivity text not null default 'standard'
    check (
      sensitivity in (
        'standard',
        'sensitive',
        'restricted'
      )
    ),
  confidence numeric not null
    check (
      confidence between 0 and 1
    ),
  source text not null,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.learner_skill_signals (
  learner_id uuid not null
    references auth.users(id)
    on delete cascade,
  dimension text not null,
  skill_key text not null,
  score numeric not null
    check (
      score between 0 and 1
    ),
  confidence numeric not null
    check (
      confidence between 0 and 1
    ),
  evidence_count integer not null default 0,
  last_observed_at timestamptz not null,
  primary key (
    learner_id,
    dimension,
    skill_key
  )
);

create table if not exists public.learner_daily_plans (
  learner_id uuid not null
    references auth.users(id)
    on delete cascade,
  date date not null,
  target_minutes integer not null,
  recommendations jsonb not null,
  focus_dimensions jsonb not null,
  explanation text not null,
  created_at timestamptz not null default now(),
  primary key (
    learner_id,
    date
  )
);

alter table public.learner_goals
  enable row level security;

alter table public.learner_preferences
  enable row level security;

alter table public.learner_memories
  enable row level security;

alter table public.learner_skill_signals
  enable row level security;

alter table public.learner_daily_plans
  enable row level security;

create policy "Learners manage own goals"
on public.learner_goals
for all
using (
  learner_id = auth.uid()
)
with check (
  learner_id = auth.uid()
);

create policy "Learners manage own preferences"
on public.learner_preferences
for all
using (
  learner_id = auth.uid()
)
with check (
  learner_id = auth.uid()
);

create policy "Learners read own memories"
on public.learner_memories
for select
using (
  learner_id = auth.uid()
);

create policy "Learners delete own memories"
on public.learner_memories
for delete
using (
  learner_id = auth.uid()
);

create policy "Learners read own skill signals"
on public.learner_skill_signals
for select
using (
  learner_id = auth.uid()
);

create policy "Learners read own daily plans"
on public.learner_daily_plans
for select
using (
  learner_id = auth.uid()
);

create index if not exists
learner_memories_learner_updated_idx
on public.learner_memories (
  learner_id,
  updated_at desc
);

create index if not exists
learner_skill_signals_weakness_idx
on public.learner_skill_signals (
  learner_id,
  score asc,
  confidence desc
);
