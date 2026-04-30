import { createClient } from '@supabase/supabase-js';

// Reemplaza estos valores con los que aparecen en Settings > API en tu panel de Supabase
const supabaseUrl = 'https://rjkbezfgppzeuebnmduf.supabase.co';
const supabaseAnonKey = 'sb_publishable_LXSvegSU0kcABccdcma1Pw_-4FayWb1';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);