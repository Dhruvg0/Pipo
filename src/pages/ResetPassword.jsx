import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { KeyRound } from 'lucide-react'
import AuthCard from '../components/auth/AuthCard'
import PasswordField from '../components/auth/PasswordField'
import Button from '../components/ui/Button'
import { useAuth } from '../context/useAuth'
import { MIN_PASSWORD, validatePassword } from '../lib/validation'

export default function ResetPassword() {
  const { user, loading, recovery, updatePassword } = useAuth()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (loading) return null
  if (!user || !recovery) {
    return (
      <AuthCard title="Link expired" subtitle="This reset link is invalid or has expired." footer={null}>
        <Button to="/forgot-password" size="lg" className="w-full">Request a new link</Button>
      </AuthCard>
    )
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const problem = validatePassword(password)
    setError(problem)
    if (problem) return
    setBusy(true)
    try {
      await updatePassword(password)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <AuthCard title="Choose a new password" subtitle="Pick something you have not used before." footer={<Link to="/login" className="font-extrabold text-[#0e8f80] underline decoration-2 underline-offset-2 hover:text-ink">Cancel</Link>}>
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <PasswordField id="new-password" label="New password" autoComplete="new-password" placeholder={`At least ${MIN_PASSWORD} characters`} hint={`Use ${MIN_PASSWORD}+ characters with a letter and a number.`} value={password} onChange={(e) => setPassword(e.target.value)} error={error} />
        <Button type="submit" size="lg" className="w-full" disabled={busy}>
          <KeyRound className="size-5" aria-hidden="true" /> {busy ? 'Saving…' : 'Save new password'}
        </Button>
      </form>
    </AuthCard>
  )
}
