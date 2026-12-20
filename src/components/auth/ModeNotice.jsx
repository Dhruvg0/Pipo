import { useAuth } from '../../context/useAuth'

// Makes it obvious when accounts are not real (development) or not configured (production without keys)
export default function ModeNotice() {
  const { mode } = useAuth()
  if (mode === 'supabase') return null
  const text =
    mode === 'demo'
      ? 'Demo mode — progress stays in this browser.'
      : 'Accounts are unavailable until Supabase is configured.'
  return <p className="account-notice" role="note">{text}</p>
}
