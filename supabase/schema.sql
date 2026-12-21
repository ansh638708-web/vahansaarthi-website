-- =====================================================================
-- VahanSaarthi: database setup (run once in Supabase > SQL Editor)
-- Tables: admins, bookings, drivers  + private storage bucket driver-docs
-- Before running: create the admin user in Authentication > Users
-- (your admin email + password, "Auto Confirm User" ticked) and replace
-- ADMIN_EMAIL_HERE at the bottom with that email.
-- Safe to run again.
-- =====================================================================

-- ---------- admins ----------
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

drop policy if exists "admin reads own row" on public.admins;
create policy "admin reads own row" on public.admins for select to authenticated using (user_id = auth.uid());
grant select on public.admins to authenticated;

-- ---------- bookings (customer enquiries) ----------
create table if not exists public.bookings (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  name          text check (char_length(name) <= 100),
  phone         text not null check (phone ~ '^[6-9][0-9]{9}$'),
  service       text not null check (service in ('full-time','part-time','occasion','airport','station','bus','outstation','car-cleaning','driving-training','enquiry')),
  city          text check (char_length(city) <= 80),
  pickup        text check (char_length(pickup) <= 200),
  drop_location text check (char_length(drop_location) <= 200),
  travel_date   date,
  travel_time   time,
  duration      text check (char_length(duration) <= 60),
  car           text check (char_length(car) <= 80),
  notes         text check (char_length(notes) <= 500),
  status        text not null default 'new' check (status in ('new','contacted','confirmed','completed','cancelled')),
  admin_notes   text check (char_length(admin_notes) <= 2000)
);
alter table public.bookings enable row level security;

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$ begin new.updated_at := now(); return new; end $$;
drop trigger if exists bookings_touch on public.bookings;
create trigger bookings_touch before update on public.bookings for each row execute function public.touch_updated_at();

drop policy if exists "anyone books" on public.bookings;
create policy "anyone books" on public.bookings for insert to anon, authenticated
  with check (status = 'new' and admin_notes is null);
drop policy if exists "admin manages bookings" on public.bookings;
create policy "admin manages bookings" on public.bookings for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
grant insert on public.bookings to anon, authenticated;
grant select, update, delete on public.bookings to authenticated;

-- ---------- drivers (one profile per signed-up driver) ----------
create table if not exists public.drivers (
  id               uuid primary key references auth.users(id) on delete cascade,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  full_name        text not null check (char_length(full_name) between 2 and 100),
  phone            text not null check (phone ~ '^[6-9][0-9]{9}$'),
  email            text check (char_length(email) <= 150),
  city             text check (char_length(city) <= 80),
  area             text check (char_length(area) <= 120),
  experience       int  check (experience between 0 and 60),
  vehicles         text[] not null default '{}',
  license_type     text check (char_length(license_type) <= 60),
  availability     text check (char_length(availability) <= 60),
  languages        text check (char_length(languages) <= 120),
  about            text check (char_length(about) <= 600),
  photo_path       text check (char_length(photo_path) <= 300),
  id_type          text check (id_type in ('Aadhaar card','PAN card','Voter ID','Passport')),
  id_doc_path      text check (char_length(id_doc_path) <= 300),
  license_doc_path text check (char_length(license_doc_path) <= 300),
  consent_at       timestamptz,
  status           text not null default 'pending' check (status in ('pending','approved','rejected')),
  reject_reason    text check (char_length(reject_reason) <= 500),
  admin_notes      text check (char_length(admin_notes) <= 2000)
);
alter table public.drivers enable row level security;

-- Drivers cannot approve themselves; any driver edit goes back to review.
create or replace function public.drivers_guard()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  new.updated_at := now();
  if not public.is_admin() then
    if tg_op = 'INSERT' then
      new.status := 'pending'; new.admin_notes := null; new.reject_reason := null;
    else
      new.id := old.id; new.created_at := old.created_at; new.status := 'pending';
      new.admin_notes := old.admin_notes; new.reject_reason := old.reject_reason;
    end if;
  end if;
  return new;
end $$;
drop trigger if exists drivers_guard on public.drivers;
create trigger drivers_guard before insert or update on public.drivers for each row execute function public.drivers_guard();

drop policy if exists "driver creates own profile" on public.drivers;
create policy "driver creates own profile" on public.drivers for insert to authenticated with check (id = auth.uid());
drop policy if exists "driver or admin reads" on public.drivers;
create policy "driver or admin reads" on public.drivers for select to authenticated using (id = auth.uid() or public.is_admin());
drop policy if exists "driver or admin updates" on public.drivers;
create policy "driver or admin updates" on public.drivers for update to authenticated
  using (id = auth.uid() or public.is_admin()) with check (id = auth.uid() or public.is_admin());
drop policy if exists "admin deletes drivers" on public.drivers;
create policy "admin deletes drivers" on public.drivers for delete to authenticated using (public.is_admin());
grant select, insert, update, delete on public.drivers to authenticated;

-- ---------- private storage for photos and documents (10 MB) ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('driver-docs', 'driver-docs', false, 10485760, array['image/jpeg','image/png','image/webp','application/pdf'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "driver docs: own folder or admin" on storage.objects;
create policy "driver docs: own folder or admin" on storage.objects for all to authenticated
  using      (bucket_id = 'driver-docs' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()))
  with check (bucket_id = 'driver-docs' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));

-- ---------- make the admin ----------
insert into public.admins (user_id)
  select id from auth.users where email = 'vahansaarthi@gmail.com'
  on conflict do nothing;

select 'VahanSaarthi setup done. Admins: ' || count(*) as result from public.admins;

-- ---------- 002: allow quick call-back enquiries from the welcome popup ----------
alter table public.bookings drop constraint if exists bookings_service_check;
alter table public.bookings add constraint bookings_service_check
  check (service in ('full-time','part-time','occasion','airport','station','bus','outstation','car-cleaning','driving-training','enquiry'));
