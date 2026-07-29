create table if not exists public.analytics_events (
  id bigint generated always as identity primary key,
  event_id text not null unique,
  learner_id uuid
    references public.learner_profiles(id)
    on delete set null,
  anonymous_id text not null,
  event_name text not null,
  occurred_at timestamptz not null,
  session_id text,
  app_version text not null,
  platform text
    check (
      platform is null or
      platform in ('ios','android','web')
    ),
  properties jsonb not null default '{}',
  received_at timestamptz not null default now()
);

create table if not exists public.analytics_consent (
  learner_id uuid primary key
    references public.learner_profiles(id)
    on delete cascade,
  product_analytics_enabled boolean not null default true,
  learning_analytics_enabled boolean not null default true,
  personalization_enabled boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.analytics_events
  enable row level security;

alter table public.analytics_consent
  enable row level security;

create policy "Users insert own analytics events"
on public.analytics_events
for insert
with check (
  learner_id is null or auth.uid() = learner_id
);

create policy "Users manage own analytics consent"
on public.analytics_consent
for all
using (auth.uid() = learner_id)
with check (auth.uid() = learner_id);

create index if not exists
analytics_events_name_time_idx
on public.analytics_events (
  event_name,
  occurred_at desc
);

create index if not exists
analytics_events_learner_time_idx
on public.analytics_events (
  learner_id,
  occurred_at desc
);

create or replace function public.get_product_health_summary(
  p_period_start timestamptz,
  p_period_end timestamptz
)
returns jsonb
language sql
security definer
set search_path = public
as $$
with scoped as (
  select *
  from public.analytics_events
  where occurred_at >= p_period_start
    and occurred_at < p_period_end
),
users_by_event as (
  select
    event_name,
    count(
      distinct coalesce(
        learner_id::text,
        anonymous_id
      )
    ) as users
  from scoped
  group by event_name
),
sync_totals as (
  select
    coalesce(
      sum(
        (properties->>'processed')::numeric
      ),
      0
    ) as processed,
    coalesce(
      sum(
        (properties->>'completed')::numeric
      ),
      0
    ) as completed
  from scoped
  where event_name = 'sync_completed'
)
select jsonb_build_object(
  'active_learners',
    (
      select count(
        distinct coalesce(
          learner_id::text,
          anonymous_id
        )
      )
      from scoped
    ),
  'new_learners',
    coalesce(
      (
        select users
        from users_by_event
        where event_name = 'onboarding_completed'
      ),
      0
    ),
  'onboarding_completion_rate',
    coalesce(
      (
        select completed.users::numeric /
          nullif(started.users, 0)
        from users_by_event completed
        join users_by_event started
          on true
        where completed.event_name =
          'onboarding_completed'
          and started.event_name =
          'onboarding_started'
      ),
      0
    ),
  'placement_completion_rate',
    coalesce(
      (
        select completed.users::numeric /
          nullif(started.users, 0)
        from users_by_event completed
        join users_by_event started
          on true
        where completed.event_name =
          'placement_completed'
          and started.event_name =
          'placement_started'
      ),
      0
    ),
  'mission_completion_rate',
    coalesce(
      (
        select completed.users::numeric /
          nullif(started.users, 0)
        from users_by_event completed
        join users_by_event started
          on true
        where completed.event_name =
          'mission_completed'
          and started.event_name =
          'mission_started'
      ),
      0
    ),
  'daily_practice_completion_rate',
    coalesce(
      (
        select completed.users::numeric /
          nullif(started.users, 0)
        from users_by_event completed
        join users_by_event started
          on true
        where completed.event_name =
          'daily_practice_completed'
          and started.event_name =
          'daily_practice_started'
      ),
      0
    ),
  'seven_day_retention_rate',
    0,
  'ai_conversation_completion_rate',
    coalesce(
      (
        select completed.users::numeric /
          nullif(started.users, 0)
        from users_by_event completed
        join users_by_event started
          on true
        where completed.event_name =
          'ai_conversation_completed'
          and started.event_name =
          'ai_conversation_started'
      ),
      0
    ),
  'pronunciation_completion_rate',
    coalesce(
      (
        select completed.users::numeric /
          nullif(started.users, 0)
        from users_by_event completed
        join users_by_event started
          on true
        where completed.event_name =
          'speech_assessment_completed'
          and started.event_name =
          'speech_recording_started'
      ),
      0
    ),
  'paywall_conversion_rate',
    coalesce(
      (
        select completed.users::numeric /
          nullif(started.users, 0)
        from users_by_event completed
        join users_by_event started
          on true
        where completed.event_name =
          'subscription_started'
          and started.event_name =
          'paywall_viewed'
      ),
      0
    ),
  'offline_sync_success_rate',
    coalesce(
      (
        select completed / nullif(processed, 0)
        from sync_totals
      ),
      0
    )
);
$$;
