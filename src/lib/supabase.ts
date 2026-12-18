import { createClient } from '@supabase/supabase-js';

/**
 * Public project credentials. The publishable/anon key is designed to be shipped
 * in client code — row-level security on the `film-screenshots` bucket decides
 * what it may do. Override with VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY.
 */
export const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || 'https://qmsuxzcajcndlausvdei.supabase.co').replace(
  /\/$/,
  '',
);

export const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFtc3V4emNhamNuZGxhdXN2ZGVpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwOTU2ODUsImV4cCI6MjExMjY3MTY4NX0.SaRUSQiJFhusZ2lRHyPUhVBTISBG6znfD3FhUebHnSs';

export const BUCKET = 'film-screenshots';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export function publicUrlFor(path: string) {
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}
