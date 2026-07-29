create table if not exists public.xp_ledger (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null
    references auth.users(id)
    on delete cascade,
  source_type text not null,
  source_id text,
  xp integer not null
    check (
      xp between 0 and 500
    ),
  reason text not null,
  occurred_at timestamptz not null default now(),
  unique (
    learner_id,
    source_type,
    source_id
  )
);

create table if not exists public.learner_achievements (
  learner_id uuid not null
    references auth.users(id)
    on delete cascade,
  achievement_id text not null,
  progress integer not null default 0,
  earned_at timestamptz,
  primary key (
    learner_id,
    achievement_id
  )
);

create table if not exists public.learner_streaks (
  learner_id uuid primary key
    references auth.users(id)
    on delete cascade,
  current_streak integer not null default 0,
  longest_streak integer not null default 0,
  last_qualifying_date date,
  freeze_balance integer not null default 0
    check (
      freeze_balance between 0 and 5
    ),
  freeze_used_date date,
  updated_at timestamptz not null default now()
);

create table if not exists public.learning_challenges (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  type text not null
    check (
      type in (
        'individual',
        'accountability_group',
        'community'
      )
    ),
  status text not null
    check (
      status in (
        'draft',
        'active',
        'completed',
        'cancelled'
      )
    ),
  start_date date not null,
  end_date date not null,
  target_metric text not null,
  target_value integer not null
    check (
      target_value > 0
    ),
  owner_learner_id uuid
    references auth.users(id)
    on delete set null,
  group_id uuid,
  participant_limit integer
);

create table if not exists public.challenge_progress (
  challenge_id uuid not null
    references public.learning_challenges(id)
    on delete cascade,
  learner_id uuid not null
    references auth.users(id)
    on delete cascade,
  progress integer not null default 0,
  completed_at timestamptz,
  primary key (
    challenge_id,
    learner_id
  )
);

create table if not exists public.accountability_groups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_by uuid not null
    references auth.users(id)
    on delete cascade,
  max_members integer not null default 6
    check (
      max_members between 2 and 12
    ),
  visibility text not null default 'invite_only'
    check (
      visibility = 'invite_only'
    ),
  created_at timestamptz not null default now()
);

create table if not exists public.accountability_group_members (
  group_id uuid not null
    references public.accountability_groups(id)
    on delete cascade,
  learner_id uuid not null
    references auth.users(id)
    on delete cascade,
  alias text not null,
  role text not null
    check (
      role in (
        'owner',
        'member'
      )
    ),
  share_streak boolean not null default false,
  share_weekly_progress boolean not null default false,
  joined_at timestamptz not null default now(),
  primary key (
    group_id,
    learner_id
  )
);

create table if not exists public.community_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_learner_id uuid not null
    references auth.users(id)
    on delete cascade,
  target_type text not null,
  target_id text not null,
  reason text not null,
  details text,
  status text not null default 'submitted',
  created_at timestamptz not null default now()
);

alter table public.xp_ledger
  enable row level security;

alter table public.learner_achievements
  enable row level security;

alter table public.learner_streaks
  enable row level security;

alter table public.learning_challenges
  enable row level security;

alter table public.challenge_progress
  enable row level security;

alter table public.accountability_groups
  enable row level security;

alter table public.accountability_group_members
  enable row level security;

alter table public.community_reports
  enable row level security;

create policy "Learners read own XP"
on public.xp_ledger
for select
using (
  learner_id = auth.uid()
);

create policy "Learners read own achievements"
on public.learner_achievements
for select
using (
  learner_id = auth.uid()
);

create policy "Learners read own streak"
on public.learner_streaks
for select
using (
  learner_id = auth.uid()
);

create policy "Learners read active challenges"
on public.learning_challenges
for select
using (
  status = 'active'
);

create policy "Learners manage own challenge progress"
on public.challenge_progress
for all
using (
  learner_id = auth.uid()
)
with check (
  learner_id = auth.uid()
);

create policy "Members read their groups"
on public.accountability_groups
for select
using (
  exists (
    select 1
    from public.accountability_group_members member
    where member.group_id = accountability_groups.id
      and member.learner_id = auth.uid()
  )
);

create policy "Members read group aliases"
on public.accountability_group_members
for select
using (
  exists (
    select 1
    from public.accountability_group_members viewer
    where viewer.group_id =
      accountability_group_members.group_id
      and viewer.learner_id = auth.uid()
  )
);

create policy "Learners submit reports"
on public.community_reports
for insert
with check (
  reporter_learner_id = auth.uid()
);

create index if not exists
xp_ledger_learner_time_idx
on public.xp_ledger (
  learner_id,
  occurred_at desc
);

create index if not exists
challenge_progress_learner_idx
on public.challenge_progress (
  learner_id
);

create index if not exists
community_reports_status_idx
on public.community_reports (
  status,
  created_at
);
