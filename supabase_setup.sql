-- =========================================================
-- Supabase Schema for Shivangi Hun Nutritionist Portfolio
-- Copy and run this in your Supabase Dashboard -> SQL Editor
-- (Make sure both developers connect to the same Supabase project URL & Anon Key in .env)
-- =========================================================

-- 1. Create the appointments table
create table if not exists public.appointments (
  id uuid default gen_random_uuid() primary key,
  full_name text not null,
  email text not null,
  phone text,
  program text default 'Elite Athlete High-Performance Fueling',
  diet_preference text default 'Vegetarian / Eggetarian',
  preferred_date text,
  time_slot text default 'Morning (09:00 AM - 12:00 PM)',
  notes text,
  status text default 'pending', -- 'pending', 'contacted', 'confirmed', 'completed', 'cancelled'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 2. Enable Row Level Security (RLS)
alter table public.appointments enable row level security;

-- 3. Policies for consultation submissions and practitioner dashboard
-- Allow public booking requests from website visitors (anyone can submit an enquiry)
drop policy if exists "Allow public consultation submissions" on public.appointments;
create policy "Allow public consultation submissions"
  on public.appointments
  for insert
  with check (true);

-- Allow ONLY authenticated practitioners to read enquiries
drop policy if exists "Allow reading appointments" on public.appointments;
create policy "Allow reading appointments"
  on public.appointments
  for select
  to authenticated
  using (true);

-- Allow ONLY authenticated practitioners to update appointment status
drop policy if exists "Allow updating appointment status" on public.appointments;
create policy "Allow updating appointment status"
  on public.appointments
  for update
  to authenticated
  using (true);

-- Allow ONLY authenticated practitioners to delete appointments
drop policy if exists "Allow deleting appointments" on public.appointments;
create policy "Allow deleting appointments"
  on public.appointments
  for delete
  to authenticated
  using (true);


-- 4. Enable Realtime updates so the dashboard updates live without refreshing
do $$
begin
  if not exists (
    select 1 from pg_publication_tables 
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'appointments'
  ) then
    alter publication supabase_realtime add table public.appointments;
  end if;
end $$;

