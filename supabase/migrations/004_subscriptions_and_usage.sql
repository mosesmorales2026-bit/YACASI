create table if not exists public.subscriptions (
  learner_id uuid primary key references public.learner_profiles(id) on delete cascade,
  tier text not null default 'free' check (tier in ('free','pro','organization')),
  status text not null default 'free' check (status in ('active','trialing','past_due','canceled','free')),
  provider text check (provider in ('stripe','revenuecat','manual')),
  provider_customer_id text,
  provider_subscription_id text,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.daily_usage (
  learner_id uuid not null references public.learner_profiles(id) on delete cascade,
  usage_date date not null default current_date,
  missions_started integer not null default 0,
  ai_conversations_started integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (learner_id, usage_date)
);

alter table public.subscriptions enable row level security;
alter table public.daily_usage enable row level security;

create policy "Users read own subscription"
on public.subscriptions
for select
using (auth.uid() = learner_id);

create policy "Users read own usage"
on public.daily_usage
for select
using (auth.uid() = learner_id);

create policy "Users insert own usage"
on public.daily_usage
for insert
with check (auth.uid() = learner_id);

create policy "Users update own usage"
on public.daily_usage
for update
using (auth.uid() = learner_id)
with check (auth.uid() = learner_id);

create or replace function public.sync_profile_subscription_tier()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  update public.learner_profiles
  set
    subscription_tier = new.tier,
    updated_at = now()
  where id = new.learner_id;

  return new;
end;
$$;

drop trigger if exists sync_profile_subscription_tier_after_change
on public.subscriptions;

create trigger sync_profile_subscription_tier_after_change
after insert or update on public.subscriptions
for each row execute procedure public.sync_profile_subscription_tier();
