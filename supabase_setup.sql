-- =========================================================
-- Supabase Schema for Shivangi Hun Nutritionist Portfolio
-- Copy and run this in your Supabase Dashboard -> SQL Editor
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

-- 3. Policies for consultation submissions and dashboard
-- Allow public booking requests
create policy "Allow public consultation submissions"
  on public.appointments
  for insert
  with check (true);

-- Allow reading enquiries on dashboard
create policy "Allow reading appointments"
  on public.appointments
  for select
  using (true);

-- Allow updating status from dashboard
create policy "Allow updating appointment status"
  on public.appointments
  for update
  using (true);

-- Allow deleting appointments from dashboard
create policy "Allow deleting appointments"
  on public.appointments
  for delete
  using (true);

-- 4. Enable Realtime updates so the dashboard updates live without refreshing
alter publication supabase_realtime add table public.appointments;
