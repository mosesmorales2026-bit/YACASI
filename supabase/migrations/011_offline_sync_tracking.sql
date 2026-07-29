create table if not exists public.sync_receipts (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null
    references public.learner_profiles(id)
    on delete cascade,
  operation_id text not null,
  operation_type text not null,
  entity_id text not null,
  client_version text,
  server_version text,
  result text not null
    check (
      result in (
        'accepted',
        'merged',
        'rejected',
        'duplicate'
      )
    ),
  payload_hash text,
  processed_at timestamptz not null default now(),
  unique (learner_id, operation_id)
);

alter table public.sync_receipts
  enable row level security;

create policy "Users read own sync receipts"
on public.sync_receipts
for select
using (auth.uid() = learner_id);

create index if not exists
sync_receipts_learner_processed_idx
on public.sync_receipts (
  learner_id,
  processed_at desc
);
