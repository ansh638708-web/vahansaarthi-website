import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// VahanSaarthi Supabase project (Mumbai).
// The publishable key is meant to be public; data is protected by row level security
// (see supabase/schema.sql). Never put the secret / service_role key here.
const SUPABASE_URL = 'https://tykhwleeswrkpafnfmdr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_pO2HPX7hUw5O5Yy5I6rwMw_qacQlUZX';

export const db: SupabaseClient | null =
  SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

export const DOC_BUCKET = 'driver-docs';

export type Booking = {
  id: number;
  created_at: string;
  name: string | null;
  phone: string;
  service: string;
  city: string | null;
  pickup: string | null;
  drop_location: string | null;
  travel_date: string | null;
  travel_time: string | null;
  duration: string | null;
  car: string | null;
  notes: string | null;
  status: 'new' | 'contacted' | 'confirmed' | 'completed' | 'cancelled';
  admin_notes: string | null;
};

export type Driver = {
  id: string;
  created_at: string;
  updated_at: string;
  full_name: string;
  phone: string;
  email: string | null;
  city: string | null;
  area: string | null;
  experience: number | null;
  vehicles: string[];
  license_type: string | null;
  availability: string | null;
  languages: string | null;
  about: string | null;
  photo_path: string | null;
  id_type: string | null;
  id_doc_path: string | null;
  license_doc_path: string | null;
  consent_at: string | null;
  status: 'pending' | 'approved' | 'rejected';
  reject_reason: string | null;
  admin_notes: string | null;
};
