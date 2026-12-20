import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthContext } from './AuthContext'
import { authMode, siteUrl, supabase } from '../lib/supabase'
import { friendlyAuthError } from '../lib/authErrors'

const DEMO_KEY = 'pipo.demo.session'
const DEMO_PROFILES_KEY = 'pipo.demo.profiles'
const readDemoProfiles = () => {
  try { return JSON.parse(localStorage.getItem(DEMO_PROFILES_KEY) || '{}') || {} } catch { return {} }
}
const NOT_CONFIGURED = 'Sign-in is not available right now. Please try again later.'

const readDemo = () => {
  try {
    return JSON.parse(localStorage.getItem(DEMO_KEY) ?? 'null')
  } catch {
    return null
  }
}

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(authMode === 'supabase')
  const [profile, setProfile] = useState(null) // { id, name }
  const [demoUser, setDemoUser] = useState(() => (authMode === 'demo' ? readDemo() : null))
  const [recovery, setRecovery] = useState(false)

  useEffect(() => {
    if (authMode !== 'supabase') return
    let alive = true
    supabase.auth.getSession().then(({ data }) => {
      if (!alive) return
      setSession(data.session)
      setLoading(false)
    })
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, next) => {
      setSession(next)
      if (event === 'PASSWORD_RECOVERY') setRecovery(true)
      if (event === 'SIGNED_OUT') setRecovery(false)
    })
    return () => {
      alive = false
      subscription.unsubscribe()
    }
  }, [])

  const userId = session?.user?.id
  useEffect(() => {
    if (!userId) return
    let alive = true
    supabase
      .from('profiles')
      .select('username')
      .eq('id', userId)
      .maybeSingle()
      .then(({ data }) => {
        if (alive && data) setProfile({ id: userId, name: data.username })
      })
    return () => {
      alive = false
    }
  }, [userId])

  const user = useMemo(() => {
    if (authMode === 'demo') return demoUser
    if (!session) return null
    const u = session.user
    const name = profile?.id === u.id ? profile.name : (u.user_metadata?.username ?? u.email?.split('@')[0] ?? 'learner')
    return { id: u.id, email: u.email, username: name }
  }, [session, profile, demoUser])

  const login = useCallback(async ({ email, password }) => {
    if (authMode === 'demo') {
      const id = email.toLowerCase()
      const previous = readDemoProfiles()[id]
      const next = { id, email, username: previous?.username || email.split('@')[0] }
      localStorage.setItem(DEMO_KEY, JSON.stringify(next))
      setDemoUser(next)
      return
    }
    if (authMode !== 'supabase') throw new Error(NOT_CONFIGURED)
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw new Error(friendlyAuthError(error, 'login'))
    setSession(data.session)
  }, [])

  // Resolves { needsConfirmation: true } when the project requires email confirmation
  const signup = useCallback(async ({ username, email, password }) => {
    if (authMode === 'demo') {
      const next = { id: email.toLowerCase(), email, username }
      localStorage.setItem(DEMO_PROFILES_KEY, JSON.stringify({...readDemoProfiles(), [next.id]: {username}}))
      localStorage.setItem(DEMO_KEY, JSON.stringify(next))
      setDemoUser(next)
      return { needsConfirmation: false }
    }
    if (authMode !== 'supabase') throw new Error(NOT_CONFIGURED)
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { username }, emailRedirectTo: `${siteUrl()}/login` },
    })
    if (error) throw new Error(friendlyAuthError(error, 'signup'))
    if (data.session) setSession(data.session)
    return { needsConfirmation: !data.session }
  }, [])

  const logout = useCallback(async () => {
    if (authMode === 'demo') {
      localStorage.removeItem(DEMO_KEY)
      setDemoUser(null)
      return
    }
    if (authMode === 'supabase') {
      const {error} = await supabase.auth.signOut()
      if (error) throw new Error(friendlyAuthError(error, 'login'))
      setSession(null)
    }
  }, [])

  // Always resolves, so the page never reveals whether an email has an account
  const requestPasswordReset = useCallback(async (email) => {
    if (authMode !== 'supabase') return
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${siteUrl()}/reset-password` })
    if (error && (error.status === 429 || error.code?.startsWith('over_'))) throw new Error(friendlyAuthError(error, 'login'))
  }, [])

  const updatePassword = useCallback(async (password) => {
    if (authMode !== 'supabase') throw new Error(NOT_CONFIGURED)
    const { error } = await supabase.auth.updateUser({ password })
    if (error) throw new Error(friendlyAuthError(error, 'password'))
    setRecovery(false)
  }, [])

  const value = useMemo(
    () => ({ user, loading, mode: authMode, recovery, login, signup, logout, requestPasswordReset, updatePassword }),
    [user, loading, recovery, login, signup, logout, requestPasswordReset, updatePassword],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
