create table if not exists public.speech_sessions (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null
    references public.learner_profiles(id)
    on delete cascade,
  conversation_session_id uuid
    references public.conversation_sessions(id)
    on delete set null,
  mission_id text,
  language text not null
    check (language in ('en','es')),
  status text not null default 'recording'
    check (
      status in (
        'recording',
        'recorded',
        'transcribing',
        'scored',
        'failed'
      )
    ),
  local_uri text,
  remote_path text,
  duration_ms integer,
  transcript text,
  confidence numeric
    check (confidence between 0 and 1),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.pronunciation_assessments (
  id uuid primary key default gen_random_uuid(),
  speech_session_id uuid not null unique
    references public.speech_sessions(id)
    on delete cascade,
  overall_score integer not null
    check (overall_score between 0 and 100),
  transcript text not null,
  reference_text text,
  metrics jsonb not null,
  words jsonb not null,
  strongest_area text not null,
  focus_area text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.speech_sessions
  enable row level security;

alter table public.pronunciation_assessments
  enable row level security;

create policy "Users manage own speech sessions"
on public.speech_sessions
for all
using (auth.uid() = learner_id)
with check (auth.uid() = learner_id);

create policy "Users manage own pronunciation assessments"
on public.pronunciation_assessments
for all
using (
  exists (
    select 1
    from public.speech_sessions
    where speech_sessions.id =
      pronunciation_assessments.speech_session_id
      and speech_sessions.learner_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.speech_sessions
    where speech_sessions.id =
      pronunciation_assessments.speech_session_id
      and speech_sessions.learner_id = auth.uid()
  )
);

create index if not exists
speech_sessions_learner_created_idx
on public.speech_sessions (
  learner_id,
  created_at desc
);
