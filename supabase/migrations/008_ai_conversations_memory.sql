create table if not exists public.conversation_sessions (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references public.learner_profiles(id) on delete cascade,
  mission_id text,
  scenario_id text,
  language text not null check (language in ('en','es')),
  status text not null default 'active'
    check (status in ('active','completed','abandoned')),
  turn_count integer not null default 0,
  summary text,
  overall_score integer check (overall_score between 0 and 100),
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  updated_at timestamptz not null default now()
);

create table if not exists public.conversation_messages (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.conversation_sessions(id) on delete cascade,
  role text not null check (role in ('learner','assistant','system')),
  content text not null,
  sequence integer not null,
  created_at timestamptz not null default now(),
  unique (session_id, sequence)
);

create table if not exists public.conversation_corrections (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.conversation_sessions(id) on delete cascade,
  message_id uuid references public.conversation_messages(id) on delete set null,
  category text not null check (
    category in (
      'grammar',
      'vocabulary',
      'pronunciation',
      'fluency',
      'task_completion',
      'register'
    )
  ),
  original_text text not null,
  corrected_text text not null,
  explanation jsonb not null,
  severity integer not null check (severity between 1 and 5),
  confidence numeric not null check (confidence between 0 and 1),
  tags text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.conversation_memories (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references public.learner_profiles(id) on delete cascade,
  memory_type text not null check (
    memory_type in (
      'preference',
      'goal',
      'recurring_error',
      'known_strength',
      'personal_context',
      'conversation_summary'
    )
  ),
  key text not null,
  value text not null,
  confidence numeric not null default 0.5 check (confidence between 0 and 1),
  source_session_id uuid references public.conversation_sessions(id) on delete set null,
  last_used_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (learner_id, memory_type, key)
);

alter table public.conversation_sessions enable row level security;
alter table public.conversation_messages enable row level security;
alter table public.conversation_corrections enable row level security;
alter table public.conversation_memories enable row level security;

create policy "Users manage own conversation sessions"
on public.conversation_sessions
for all
using (auth.uid() = learner_id)
with check (auth.uid() = learner_id);

create policy "Users manage messages in own conversations"
on public.conversation_messages
for all
using (
  exists (
    select 1 from public.conversation_sessions
    where conversation_sessions.id = conversation_messages.session_id
      and conversation_sessions.learner_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.conversation_sessions
    where conversation_sessions.id = conversation_messages.session_id
      and conversation_sessions.learner_id = auth.uid()
  )
);

create policy "Users manage corrections in own conversations"
on public.conversation_corrections
for all
using (
  exists (
    select 1 from public.conversation_sessions
    where conversation_sessions.id = conversation_corrections.session_id
      and conversation_sessions.learner_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.conversation_sessions
    where conversation_sessions.id = conversation_corrections.session_id
      and conversation_sessions.learner_id = auth.uid()
  )
);

create policy "Users manage own conversation memories"
on public.conversation_memories
for all
using (auth.uid() = learner_id)
with check (auth.uid() = learner_id);

create index if not exists conversation_sessions_learner_started_idx
on public.conversation_sessions (learner_id, started_at desc);

create index if not exists conversation_messages_session_sequence_idx
on public.conversation_messages (session_id, sequence);

create index if not exists conversation_memories_learner_confidence_idx
on public.conversation_memories (learner_id, confidence desc);
