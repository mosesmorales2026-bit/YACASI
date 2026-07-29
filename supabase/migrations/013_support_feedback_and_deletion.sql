create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null
    references public.learner_profiles(id)
    on delete cascade,
  ticket_type text not null
    check (
      ticket_type in (
        'general_question',
        'billing',
        'technical_issue',
        'content_feedback',
        'safety_or_privacy',
        'bug_report'
      )
    ),
  subject text not null,
  message text not null,
  status text not null default 'open'
    check (
      status in (
        'open',
        'in_review',
        'waiting_on_user',
        'resolved',
        'closed'
      )
    ),
  diagnostic_context jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.feedback_submissions (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null
    references public.learner_profiles(id)
    on delete cascade,
  category text not null
    check (
      category in (
        'curriculum',
        'conversation',
        'pronunciation',
        'navigation',
        'performance',
        'other'
      )
    ),
  rating integer
    check (rating between 1 and 5),
  message text not null,
  mission_id text,
  created_at timestamptz not null default now()
);

create table if not exists public.account_deletion_requests (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null
    references public.learner_profiles(id)
    on delete cascade,
  status text not null default 'requested'
    check (
      status in (
        'requested',
        'verification_pending',
        'scheduled',
        'completed',
        'canceled',
        'failed'
      )
    ),
  reason text,
  requested_at timestamptz not null default now(),
  scheduled_for timestamptz,
  completed_at timestamptz,
  canceled_at timestamptz
);

alter table public.support_tickets
  enable row level security;

alter table public.feedback_submissions
  enable row level security;

alter table public.account_deletion_requests
  enable row level security;

create policy "Users manage own support tickets"
on public.support_tickets
for all
using (auth.uid() = learner_id)
with check (auth.uid() = learner_id);

create policy "Users submit own feedback"
on public.feedback_submissions
for insert
with check (auth.uid() = learner_id);

create policy "Users read own feedback"
on public.feedback_submissions
for select
using (auth.uid() = learner_id);

create policy "Users manage own deletion requests"
on public.account_deletion_requests
for all
using (auth.uid() = learner_id)
with check (auth.uid() = learner_id);

create index if not exists
support_tickets_learner_created_idx
on public.support_tickets (
  learner_id,
  created_at desc
);

create index if not exists
account_deletion_learner_requested_idx
on public.account_deletion_requests (
  learner_id,
  requested_at desc
);
