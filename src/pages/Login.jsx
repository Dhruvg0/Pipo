import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { LogIn, Mail } from 'lucide-react'
import AuthCard from '../components/auth/AuthCard'
import TextField from '../components/auth/TextField'
import PasswordField from '../components/auth/PasswordField'
import FormAlert from '../components/auth/FormAlert'
import ModeNotice from '../components/auth/ModeNotice'
import Button from '../components/ui/Button'
import { useAuth } from '../context/useAuth'
import { safePath } from '../lib/safeRedirect'
import { validateLogin } from '../lib/validation'

export default function Login() {
  const { user, loading, mode, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [values, setValues] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (loading) return null
  if (user && !submitting) return <Navigate to={safePath(location.state?.from)} replace />

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validateLogin(values)
    setErrors(found)
    setFormError('')
    if (Object.keys(found).length) return
    setSubmitting(true)
    try {
      await login({ email: values.email.trim(), password: values.password })
      navigate(safePath(location.state?.from), { replace: true })
    } catch (err) {
      setFormError(err.message || 'We could not log you in. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to continue where you left off."
      footer={
        <>
          New to Pipo?{' '}
          <Link to="/signup" state={location.state} className="font-extrabold text-[#0e8f80] underline decoration-2 underline-offset-2 hover:text-ink">
            Create an account
          </Link>
        </>
      }
    >
      <ModeNotice />
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <FormAlert>{formError}</FormAlert>
        <TextField id="email" name="email" type="email" label="Email address" icon={Mail} autoComplete="email" placeholder="you@example.com" value={values.email} onChange={onChange} error={errors.email} />
        <PasswordField id="password" name="password" autoComplete="current-password" placeholder="Your password" value={values.password} onChange={onChange} error={errors.password} />
        {mode === 'supabase' && (
          <p className="text-right text-sm">
            <Link to="/forgot-password" className="font-bold text-[#0e8f80] underline underline-offset-2 hover:text-ink">Forgot password?</Link>
          </p>
        )}
        <Button type="submit" size="lg" className="w-full" disabled={submitting || mode === 'unconfigured'}>
          <LogIn className="size-5" aria-hidden="true" />
          {submitting ? 'Logging in…' : 'Log in'}
        </Button>
      </form>
    </AuthCard>
  )
}
