import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';
import { ENV } from '../env';

export const supabase = createClient(ENV.SUPABASE_PROJECT_URL || "", ENV.SUPABASE_ANON_KEY || "", {
  auth: {
    storage: require('@react-native-async-storage/async-storage').default,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
