-- VahanSaarthi 002: allow quick call-back enquiries from the website welcome popup.
-- Run once in Supabase > SQL Editor. Safe to run again.
alter table public.bookings drop constraint if exists bookings_service_check;
alter table public.bookings add constraint bookings_service_check
  check (service in ('full-time','part-time','occasion','airport','station','bus','outstation','car-cleaning','driving-training','enquiry'));
select 'Popup enquiries enabled' as result;
