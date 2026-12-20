import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// Safety net: refuse to run if someone pastes the powerful secret key into the browser app.
function looksSecret(value) {
  if (!value) return false
  if (value.startsWith('sb_secret_')) return true
  try {
    const payload = JSON.parse(atob(value.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))
    return payload.role === 'service_role'
  } catch {
    return false
  }
}

const secretKeyUsed = looksSecret(key)
if (secretKeyUsed) {
  console.error('VITE_SUPABASE_ANON_KEY is a SECRET key. Use the public anon/publishable key. Refusing to start auth.')
}

export const isSupabaseConfigured = Boolean(url && key) && !secretKeyUsed

// supabase     -> real accounts and database
// demo         -> simulated accounts in this browser (development only, or when VITE_ALLOW_DEMO_AUTH=true)
// unconfigured -> production build without keys: sign-in is disabled instead of pretending to work
export const authMode = isSupabaseConfigured
  ? 'supabase'
  : import.meta.env.DEV || import.meta.env.VITE_ALLOW_DEMO_AUTH === 'true'
    ? 'demo'
    : 'unconfigured'

export const supabase = isSupabaseConfigured
  ? createClient(url, key, {
      auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
  : null

export const siteUrl = () => (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/, '')
