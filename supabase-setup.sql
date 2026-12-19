-- Adorsho Khamar: per-user cloud data storage
create table if not exists public.farm_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.farm_data enable row level security;

drop policy if exists "Users can read own farm data" on public.farm_data;
create policy "Users can read own farm data"
  on public.farm_data for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own farm data" on public.farm_data;
create policy "Users can insert own farm data"
  on public.farm_data for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own farm data" on public.farm_data;
create policy "Users can update own farm data"
  on public.farm_data for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

grant select, insert, update on public.farm_data to authenticated;
