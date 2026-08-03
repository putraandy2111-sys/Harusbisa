import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '').trim();
const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || '').trim();

if (!supabaseUrl || !supabaseUrl.startsWith('http')) {
	// Helpful server-side log for debugging missing/invalid env
	// Next.js will show this in terminal when compiling/serving pages
	// eslint-disable-next-line no-console
	console.error('Invalid or missing Supabase URL at runtime:', JSON.stringify(supabaseUrl));
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;
