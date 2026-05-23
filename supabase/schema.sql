create extension if not exists pgcrypto;

create table if not exists public.server_listings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  name text not null,
  platform text not null,
  tags text not null,
  description text not null,
  discord_url text,
  player_count integer,
  hiring_status text,
  staff_list text,
  media_links text,
  created_at timestamptz not null default now()
);

create table if not exists public.talent_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  display_name text not null,
  role text not null,
  specialties text not null,
  bio text not null,
  portfolio_links text,
  past_work text,
  pricing text,
  availability text,
  social_links text,
  created_at timestamptz not null default now()
);

create table if not exists public.hiring_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  title text not null,
  role_type text not null,
  budget text,
  timeline text,
  requirements text not null,
  description text not null,
  discord_url text,
  created_at timestamptz not null default now()
);

alter table public.server_listings enable row level security;
alter table public.talent_profiles enable row level security;
alter table public.hiring_posts enable row level security;

create policy "Anyone can read approved server listings"
on public.server_listings for select
using (status = 'approved' or auth.uid() = user_id);

create policy "Users can insert own server listings"
on public.server_listings for insert
with check (auth.uid() = user_id and status = 'pending');

create policy "Users can update own pending server listings"
on public.server_listings for update
using (auth.uid() = user_id and status = 'pending')
with check (auth.uid() = user_id and status = 'pending');

create policy "Anyone can read approved talent profiles"
on public.talent_profiles for select
using (status = 'approved' or auth.uid() = user_id);

create policy "Users can insert own talent profiles"
on public.talent_profiles for insert
with check (auth.uid() = user_id and status = 'pending');

create policy "Users can update own pending talent profiles"
on public.talent_profiles for update
using (auth.uid() = user_id and status = 'pending')
with check (auth.uid() = user_id and status = 'pending');

create policy "Anyone can read approved hiring posts"
on public.hiring_posts for select
using (status = 'approved' or auth.uid() = user_id);

create policy "Users can insert own hiring posts"
on public.hiring_posts for insert
with check (auth.uid() = user_id and status = 'pending');

create policy "Users can update own pending hiring posts"
on public.hiring_posts for update
using (auth.uid() = user_id and status = 'pending')
with check (auth.uid() = user_id and status = 'pending');
