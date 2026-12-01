// -----------------------------------------------------------------------------
// Auth service – frontend stand-in.
//
// These functions simulate a network request so the UI flow (loading state,
// errors, redirect, protected routes) is complete. Replace the bodies with
// real calls to your backend, e.g.:
//
//   const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ email, password }),
//     credentials: 'include',
//   })
//   if (!res.ok) throw new Error((await res.json()).message ?? 'Login failed')
//   return res.json()
//
// Never store passwords in the browser. Prefer httpOnly cookie sessions.
// -----------------------------------------------------------------------------
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function loginRequest({ email }) {
  await delay(700)
  return { username: email.split('@')[0], email }
}

export async function signupRequest({ username, email }) {
  await delay(900)
  return { username, email }
}
