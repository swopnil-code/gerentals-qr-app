create extension if not exists pgcrypto;
create extension if not exists uuid-ossp;

create table if not exists public.equipment (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  fleet_no text not null,
  make text not null,
  model text not null,
  category text not null,
  working_height_m numeric,
  capacity_kg integer,
  width_m numeric,
  power text,
  manual_url text,
  photo_url text,
  notify_email text not null,
  is_active boolean default true
);

create table if not exists public.service_history (
  id uuid primary key default gen_random_uuid(),
  equipment_id uuid references public.equipment(id) on delete cascade,
  service_date date not null,
  type text not null,
  notes text,
  created_at timestamptz default now()
);

create table if not exists public.offhire_requests (
  id uuid primary key default gen_random_uuid(),
  equipment_id uuid references public.equipment(id) on delete set null,
  company text, site_address text, contact text, phone text,
  requested_at timestamptz,
  notes text,
  created_at timestamptz default now()
);

create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  equipment_id uuid references public.equipment(id) on delete set null,
  company text, site_address text, contact text, phone text,
  issue text, requested_at timestamptz,
  notes text,
  created_at timestamptz default now()
);

insert into public.equipment
(slug,fleet_no,make,model,category,working_height_m,capacity_kg,width_m,power,manual_url,photo_url,notify_email)
values
('haulotte-1930e-unit-12','Unit #12','Haulotte','Compact 1930E','scissor_lift',5.8,230,0.80,'24V Electric',
 'https://YOUR-PROJECT.supabase.co/storage/v1/object/public/equipment-docs/haulotte-1930e-manual.pdf',
 'https://YOUR-PROJECT.supabase.co/storage/v1/object/public/equipment-docs/haulotte-1930e.jpg',
 'swopnil@gerentals.com.au,broberts@gerentals.com.au')
on conflict (slug) do nothing;
