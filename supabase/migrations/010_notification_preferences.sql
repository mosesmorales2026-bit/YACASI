create table if not exists public.notification_preferences (
  learner_id uuid primary key
    references public.learner_profiles(id)
    on delete cascade,
  enabled boolean not null default true,
  timezone text not null default 'UTC',
  daily_practice_enabled boolean not null default true,
  daily_practice_hour integer not null default 19
    check (daily_practice_hour between 0 and 23),
  daily_practice_minute integer not null default 0
    check (daily_practice_minute between 0 and 59),
  streak_risk_enabled boolean not null default true,
  review_due_enabled boolean not null default true,
  weekly_progress_enabled boolean not null default true,
  weekly_progress_day integer not null default 0
    check (weekly_progress_day between 0 and 6),
  quiet_hours_enabled boolean not null default true,
  quiet_hours_start integer not null default 22
    check (quiet_hours_start between 0 and 23),
  quiet_hours_end integer not null default 8
    check (quiet_hours_end between 0 and 23),
  push_token text,
  updated_at timestamptz not null default now()
);

create table if not exists public.notification_delivery_log (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null
    references public.learner_profiles(id)
    on delete cascade,
  reminder_type text not null
    check (
      reminder_type in (
        'daily_practice',
        'streak_risk',
        'review_due',
        'weekly_progress'
      )
    ),
  scheduled_for timestamptz,
  delivered_at timestamptz,
  opened_at timestamptz,
  status text not null default 'scheduled'
    check (
      status in (
        'scheduled',
        'delivered',
        'opened',
        'canceled',
        'failed'
      )
    ),
  provider_message_id text,
  created_at timestamptz not null default now()
);

alter table public.notification_preferences
  enable row level security;

alter table public.notification_delivery_log
  enable row level security;

create policy "Users manage own notification preferences"
on public.notification_preferences
for all
using (auth.uid() = learner_id)
with check (auth.uid() = learner_id);

create policy "Users read own notification delivery log"
on public.notification_delivery_log
for select
using (auth.uid() = learner_id);

create index if not exists
notification_log_learner_scheduled_idx
on public.notification_delivery_log (
  learner_id,
  scheduled_for desc
);
