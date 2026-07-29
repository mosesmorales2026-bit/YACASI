create table if not exists public.crash_reports (
  id bigint generated always as identity primary key,
  crash_id text not null unique,
  learner_id uuid
    references public.learner_profiles(id)
    on delete set null,
  environment text not null
    check (
      environment in (
        'development',
        'preview',
        'production'
      )
    ),
  app_version text not null,
  build_number text not null,
  platform text not null
    check (
      platform in (
        'ios',
        'android',
        'web',
        'unknown'
      )
    ),
  error_name text not null,
  message text not null,
  stack text,
  route text,
  context jsonb not null default '{}',
  occurred_at timestamptz not null,
  received_at timestamptz not null default now()
);

alter table public.crash_reports
  enable row level security;

create policy "Users insert own crash reports"
on public.crash_reports
for insert
with check (
  learner_id is null or auth.uid() = learner_id
);

create index if not exists
crash_reports_environment_time_idx
on public.crash_reports (
  environment,
  occurred_at desc
);
