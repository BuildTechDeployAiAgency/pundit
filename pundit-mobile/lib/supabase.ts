// ============================================================
// Supabase client. URL + anon key come from EXPO_PUBLIC_* env vars
// (see .env — gitignored). Anon key is publishable; RLS enforces
// per-tenant access. This is the seam the app's data layer uses to
// read pools/predictions and subscribe to live `results` changes.
// ============================================================

import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';
import type { Database } from './database.types';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  // Surface a clear error rather than a cryptic network failure later.
  console.warn('[supabase] Missing EXPO_PUBLIC_SUPABASE_URL / ANON_KEY — check .env');
}

export const supabase = createClient<Database>(url ?? '', anonKey ?? '', {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    // On web the magic link returns the session in the URL; native uses deep links.
    detectSessionInUrl: Platform.OS === 'web',
  },
});
