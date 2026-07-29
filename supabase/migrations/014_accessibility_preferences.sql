create table if not exists public.accessibility_preferences (
  learner_id uuid primary key
    references public.learner_profiles(id)
    on delete cascade,
  text_scale numeric not null default 1
    check (text_scale between 0.9 and 1.6),
  reduce_motion boolean not null default false,
  high_contrast boolean not null default false,
  screen_reader_hints boolean not null default true,
  preferred_locale text not null default 'en'
    check (preferred_locale in ('en','es')),
  updated_at timestamptz not null default now()
);

alter table public.accessibility_preferences
  enable row level security;

create policy "Users manage own accessibility preferences"
on public.accessibility_preferences
for all
using (auth.uid() = learner_id)
with check (auth.uid() = learner_id);
