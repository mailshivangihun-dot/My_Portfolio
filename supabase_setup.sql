-- =========================================================
-- Supabase Schema for Shivangi Hun Nutritionist Portfolio
-- Copy and run this in your Supabase Dashboard -> SQL Editor
-- (Make sure both developers connect to the same Supabase project URL & Anon Key in .env)
--
-- enquiries    - requests submitted through the website
-- clients      - the Client Roster, filled from confirmed enquiries
-- appointments - sessions booked with the Book Appointment button
--
-- Safe to run on a new or existing database, and more than once.
-- =========================================================

begin;

-- 1. Enquiries
-- Enquiries used to be stored in a table called appointments. Rename it, keeping all rows.
do $$
begin
  if to_regclass('public.enquiries') is null and to_regclass('public.appointments') is not null then
    alter table public.appointments rename to enquiries;
    alter index if exists public.appointments_pkey rename to enquiries_pkey;
  end if;
end $$;

create table if not exists public.enquiries (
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

-- 2. Clients
-- One row per confirmed enquiry. Deleting the enquiry keeps the client.
create table if not exists public.clients (
  id uuid default gen_random_uuid() primary key,
  enquiry_id uuid unique references public.enquiries (id) on delete set null,
  full_name text not null,
  email text not null,
  phone text,
  program text,
  diet_preference text,
  status text not null default 'active' check (status in ('active', 'inactive')),
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

-- 3. Appointments
-- A client can have many. Contact details are copied in at booking, so the
-- record stays complete even if the client is deleted.
create table if not exists public.appointments (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references public.clients (id) on delete set null,
  full_name text not null,
  email text,
  phone text,
  program text,
  diet_preference text,
  appointment_date date not null,
  appointment_time time not null,
  notes text,
  status text not null default 'confirmed'
    check (status in ('pending', 'contacted', 'confirmed', 'completed', 'cancelled')),
  whatsapp_sent boolean not null default false,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

create index if not exists appointments_client_id_idx on public.appointments (client_id);
create index if not exists appointments_date_idx on public.appointments (appointment_date);

-- 4. Access rules
-- Visitors can only submit enquiries. Everything else needs a signed-in practitioner.
alter table public.enquiries enable row level security;
alter table public.clients enable row level security;
alter table public.appointments enable row level security;

grant insert on public.enquiries to anon;
revoke all on public.clients, public.appointments from anon;
grant select, insert, update, delete
  on public.enquiries, public.clients, public.appointments to authenticated;

-- Names used before the table was renamed
drop policy if exists "Allow public consultation submissions" on public.enquiries;
drop policy if exists "Allow reading appointments" on public.enquiries;
drop policy if exists "Allow updating appointment status" on public.enquiries;
drop policy if exists "Allow deleting appointments" on public.enquiries;

drop policy if exists "Allow public enquiry submissions" on public.enquiries;
create policy "Allow public enquiry submissions"
  on public.enquiries for insert
  with check (true);

drop policy if exists "Allow practitioners to manage enquiries" on public.enquiries;
create policy "Allow practitioners to manage enquiries"
  on public.enquiries for all to authenticated
  using (true) with check (true);

drop policy if exists "Allow practitioners to manage clients" on public.clients;
create policy "Allow practitioners to manage clients"
  on public.clients for all to authenticated
  using (true) with check (true);

drop policy if exists "Allow practitioners to manage appointments" on public.appointments;
create policy "Allow practitioners to manage appointments"
  on public.appointments for all to authenticated
  using (true) with check (true);

-- 5. Keep the roster in step with enquiry status:
-- confirmed adds (or reactivates) the client, any other status makes them inactive.
-- Runs with the caller's permissions, so public visitors cannot add clients.
create or replace function public.sync_client_from_enquiry()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if lower(new.status) = 'confirmed' then
    insert into public.clients (enquiry_id, full_name, email, phone, program, diet_preference)
    values (new.id, new.full_name, new.email, new.phone, new.program, new.diet_preference)
    on conflict (enquiry_id) do update
      set status = 'active', updated_at = now();
  elsif tg_op = 'UPDATE' then
    update public.clients
      set status = 'inactive', updated_at = now()
      where enquiry_id = new.id and status = 'active';
  end if;
  return new;
end;
$$;

drop trigger if exists sync_client_on_status_change on public.enquiries;
create trigger sync_client_on_status_change
  after insert or update of status on public.enquiries
  for each row
  execute function public.sync_client_from_enquiry();

-- 6. Move existing data into the new tables
-- Enquiries that are already confirmed join the roster
insert into public.clients (enquiry_id, full_name, email, phone, program, diet_preference, created_at)
select id, full_name, email, phone, program, diet_preference, created_at
from public.enquiries
where lower(status) = 'confirmed'
on conflict (enquiry_id) do nothing;

-- Booking used to write the exact time (e.g. 10:30) onto the enquiry. Copy those bookings
-- to appointments and clear the time, so running this again does not copy them twice.
with booked as (
  update public.enquiries e
    set time_slot = null
    from public.enquiries old
    where e.id = old.id
      and old.preferred_date ~ '^\d{4}-\d{2}-\d{2}$'
      and old.time_slot ~ '^([01]?\d|2[0-3]):[0-5]\d$'
    returning old.*
)
insert into public.appointments (
  client_id, full_name, email, phone, program, diet_preference,
  appointment_date, appointment_time, notes, status
)
select
  c.id, b.full_name, b.email, b.phone, b.program, b.diet_preference,
  b.preferred_date::date, b.time_slot::time, b.notes,
  case
    when lower(b.status) in ('pending', 'contacted', 'completed', 'cancelled') then lower(b.status)
    else 'confirmed'
  end
from booked b
left join public.clients c on c.enquiry_id = b.id;

-- 7. Enable Realtime updates so the dashboard updates live without refreshing
do $$
declare
  v_table text;
begin
  foreach v_table in array array['enquiries', 'appointments'] loop
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = v_table
    ) then
      execute format('alter publication supabase_realtime add table public.%I', v_table);
    end if;
  end loop;
end $$;

-- Make the new tables visible to the API immediately
notify pgrst, 'reload schema';

commit;
