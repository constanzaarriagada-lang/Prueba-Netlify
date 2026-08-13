// Cliente de Supabase. Se activa solo cuando existen las variables de entorno
// VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY (configuradas en Netlify o en un .env local).
// Mientras no existan, isSupabaseConfigured queda en false y el resto de la app
// usa los datos de ejemplo (ver src/lib/dataService.js) — nunca datos calculados
// a mano ni llamadas a otras APIs externas.
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
