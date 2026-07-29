create table if not exists public.admin_users (
  user_id uuid primary key
    references auth.users(id)
    on delete cascade,
  email text not null,
  role text not null
    check (
      role in (
        'support_agent',
        'operations_manager',
        'analyst',
        'super_admin'
      )
    ),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_audit_events (
  id bigint generated always as identity primary key,
  audit_id text not null unique,
  actor_id uuid not null
    references public.admin_users(user_id)
    on delete restrict,
  action text not null,
  target_type text not null,
  target_id text,
  reason text,
  metadata jsonb not null default '{}',
  occurred_at timestamptz not null
);

create table if not exists public.business_kpi_daily (
  date date primary key,
  mau integer not null default 0,
  dau integer not null default 0,
  activated_learners integer not null default 0,
  paid_subscribers integer not null default 0,
  free_to_paid_conversion_rate numeric not null default 0,
  monthly_recurring_revenue numeric not null default 0,
  day7_retention_rate numeric not null default 0,
  day30_retention_rate numeric not null default 0,
  paid_monthly_churn_rate numeric not null default 0,
  mission_completion_rate numeric not null default 0,
  crash_free_session_rate numeric not null default 0,
  open_support_cases integer not null default 0,
  urgent_support_cases integer not null default 0,
  ai_cost_usd numeric not null default 0,
  speech_cost_usd numeric not null default 0,
  generated_at timestamptz not null default now()
);

alter table public.admin_users
  enable row level security;

alter table public.admin_audit_events
  enable row level security;

alter table public.business_kpi_daily
  enable row level security;

create or replace function public.current_admin_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role
  from public.admin_users
  where user_id = auth.uid()
    and active = true
  limit 1;
$$;

create policy "Admins read own admin profile"
on public.admin_users
for select
using (
  user_id = auth.uid()
  or public.current_admin_role() = 'super_admin'
);

create policy "Authorized admins read audit events"
on public.admin_audit_events
for select
using (
  public.current_admin_role() in (
    'operations_manager',
    'super_admin'
  )
);

create policy "Authorized admins insert audit events"
on public.admin_audit_events
for insert
with check (
  actor_id = auth.uid()
  and public.current_admin_role() is not null
);

create policy "Authorized admins read KPIs"
on public.business_kpi_daily
for select
using (
  public.current_admin_role() in (
    'analyst',
    'operations_manager',
    'super_admin'
  )
);

create index if not exists
admin_audit_events_actor_time_idx
on public.admin_audit_events (
  actor_id,
  occurred_at desc
);

create index if not exists
admin_audit_events_target_idx
on public.admin_audit_events (
  target_type,
  target_id
);
