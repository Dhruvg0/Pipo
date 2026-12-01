import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from './AuthContext'
import { loginRequest, signupRequest } from '../services/auth'

const STORAGE_KEY = 'pipo.session'

function readSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writeSession(user) {
  try {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* storage unavailable – session lasts for this tab only */
  }
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(readSession)

  const login = useCallback(async (credentials) => {
    const next = await loginRequest(credentials)
    writeSession(next)
    setUser(next)
  }, [])

  const signup = useCallback(async (details) => {
    const next = await signupRequest(details)
    writeSession(next)
    setUser(next)
  }, [])

  const logout = useCallback(() => {
    writeSession(null)
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, login, signup, logout }), [user, login, signup, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
