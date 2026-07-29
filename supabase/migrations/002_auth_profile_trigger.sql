create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.learner_profiles (
    id,
    display_name,
    native_language,
    learning_language
  )
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name', 'Learner'),
    coalesce(new.raw_user_meta_data->>'native_language', 'es'),
    coalesce(new.raw_user_meta_data->>'learning_language', 'en')
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();
