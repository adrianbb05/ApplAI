-- Run this script in the Supabase SQL Editor for a new or reset project.
-- The application accesses these tables through its server-side PostgreSQL connection.

begin;

create table if not exists public.addresses (
  id integer generated always as identity primary key,
  street_and_house_nr varchar(256),
  postal_code varchar,
  city varchar(256),
  country varchar(256)
);

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  first_name varchar(256),
  last_name varchar(256),
  address_id integer references public.addresses (id) on delete set null,
  email varchar(256),
  phone_number varchar(256),
  onboarding_completed timestamp without time zone
);

create table if not exists public.skills (
  id integer generated always as identity primary key,
  skill varchar(256) unique
);

create table if not exists public.user_skill_id_relation (
  id integer generated always as identity primary key,
  user_id uuid references public.profiles (id) on delete cascade,
  skill_id integer references public.skills (id) on delete cascade,
  constraint user_skill_id_relation_user_skill_unique unique (user_id, skill_id)
);

create table if not exists public.interests (
  id integer generated always as identity primary key,
  interest varchar(256) unique
);

create table if not exists public.user_interest_id_relation (
  id integer generated always as identity primary key,
  user_id uuid references public.profiles (id) on delete cascade,
  interest_id integer references public.interests (id) on delete cascade,
  constraint user_interest_id_relation_user_interest_unique unique (user_id, interest_id)
);

create table if not exists public.generated_documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles (id) on delete cascade,
  cover_letter text,
  creation_date timestamp without time zone default now(),
  cover_letter_title text
);

create table if not exists public.samples (
  id integer generated always as identity primary key,
  sample_title text not null,
  sample text not null
);

create table if not exists public.user_sample_id_relation (
  id integer generated always as identity primary key,
  user_id uuid references public.profiles (id) on delete cascade,
  sample_id integer references public.samples (id) on delete cascade,
  constraint user_sample_id_relation_user_sample_unique unique (user_id, sample_id)
);

create index if not exists user_skill_id_relation_user_id_idx
  on public.user_skill_id_relation (user_id);
create index if not exists user_interest_id_relation_user_id_idx
  on public.user_interest_id_relation (user_id);
create index if not exists user_sample_id_relation_user_id_idx
  on public.user_sample_id_relation (user_id);
create index if not exists generated_documents_user_id_idx
  on public.generated_documents (user_id);

create or replace function public.create_profile_for_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.create_profile_for_new_auth_user();

alter table public.addresses enable row level security;
alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.user_skill_id_relation enable row level security;
alter table public.interests enable row level security;
alter table public.user_interest_id_relation enable row level security;
alter table public.generated_documents enable row level security;
alter table public.samples enable row level security;
alter table public.user_sample_id_relation enable row level security;

commit;
