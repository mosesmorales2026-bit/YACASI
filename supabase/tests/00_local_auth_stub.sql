-- Minimal stand-in for Supabase's built-in `auth` schema, sufficient to let
-- this project's real migrations (001-019) apply unmodified and to exercise
-- RLS with SQL-level user simulation. This is NOT Supabase — no GoTrue, no
-- PostgREST, no JWT issuance. auth.uid() reads a session GUC that our test
-- harness sets via SET LOCAL, mirroring how PostgREST injects
-- request.jwt.claim.sub from a verified JWT in the real product.
create schema if not exists auth;

create table if not exists auth.users (
  id uuid primary key default gen_random_uuid(),
  email text,
  raw_user_meta_data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create or replace function auth.uid() returns uuid
language sql stable
as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid;
$$;

-- Roles mirroring Supabase's anon / authenticated split, since the real
-- migrations don't grant to them explicitly (Supabase's platform does this
-- automatically) but RLS "using"/"with check" clauses assume some role is
-- executing the query.
do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then
    create role anon nologin;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then
    create role authenticated nologin;
  end if;
end $$;

grant usage on schema public to anon, authenticated;
grant usage on schema auth to anon, authenticated;
alter default privileges in schema public grant select, insert, update, delete on tables to anon, authenticated;
