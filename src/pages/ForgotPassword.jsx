import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Send } from 'lucide-react'
import AuthCard from '../components/auth/AuthCard'
import TextField from '../components/auth/TextField'
import FormAlert from '../components/auth/FormAlert'
import Button from '../components/ui/Button'
import { useAuth } from '../context/useAuth'
import { validateEmail } from '../lib/validation'

export default function ForgotPassword() {
  const { requestPasswordReset } = useAuth()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    const problem = validateEmail(email)
    setError(problem)
    if (problem) return
    setBusy(true)
    try {
      await requestPasswordReset(email.trim())
      setSent(true)
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  return (
    <AuthCard title="Reset your password" subtitle="We will email you a link to choose a new one." footer={<Link to="/login" className="font-extrabold text-[#0e8f80] underline decoration-2 underline-offset-2 hover:text-ink">Back to log in</Link>}>
      {sent ? (
        <p role="status" className="text-center text-slate-700">If an account exists for <strong className="break-all">{email.trim()}</strong>, a reset link is on its way. The link expires after a short time.</p>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-5">
          <FormAlert>{error && !validateEmail(email) ? error : ''}</FormAlert>
          <TextField id="email" type="email" label="Email address" icon={Mail} autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} error={validateEmail(email) && error ? error : undefined} />
          <Button type="submit" size="lg" className="w-full" disabled={busy}>
            <Send className="size-5" aria-hidden="true" /> {busy ? 'Sending…' : 'Send reset link'}
          </Button>
        </form>
      )}
    </AuthCard>
  )
}
