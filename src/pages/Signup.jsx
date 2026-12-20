import { useState } from 'react'
import { Link, Navigate, useNavigate, useLocation } from 'react-router-dom'
import { MailCheck, Mail, User, UserPlus } from 'lucide-react'
import AuthCard from '../components/auth/AuthCard'
import TextField from '../components/auth/TextField'
import PasswordField from '../components/auth/PasswordField'
import FormAlert from '../components/auth/FormAlert'
import ModeNotice from '../components/auth/ModeNotice'
import Button from '../components/ui/Button'
import { useAuth } from '../context/useAuth'
import {safePath} from '../lib/safeRedirect'
import { MIN_PASSWORD, validateSignup } from '../lib/validation'

export default function Signup() {
  const { user, loading, mode, signup } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const destination = safePath(location.state?.from)
  const [values, setValues] = useState({ username: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [confirmEmail, setConfirmEmail] = useState('')

  if (loading) return null
  if (user && !submitting) return <Navigate to={destination} replace />

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validateSignup(values)
    setErrors(found)
    setFormError('')
    if (Object.keys(found).length) return
    setSubmitting(true)
    try {
      const result = await signup({ username: values.username.trim(), email: values.email.trim(), password: values.password })
      if (result.needsConfirmation) {
        setConfirmEmail(values.email.trim())
        setSubmitting(false)
      } else {
        navigate(destination, { replace: true })
      }
    } catch (err) {
      setFormError(err.message || 'We could not create your account. Please try again.')
      setSubmitting(false)
    }
  }

  if (confirmEmail) {
    return (
      <AuthCard title="Check your email" subtitle="One last step before you start." footer={<Link to="/login" state={location.state} className="font-extrabold text-[#0e8f80] underline decoration-2 underline-offset-2 hover:text-ink">Back to log in</Link>}>
        <div role="status" className="text-center">
          <MailCheck className="mx-auto size-12 text-[#0e8f80]" aria-hidden="true" />
          <p className="mt-4 text-slate-700">
            If this email can be used, we have sent a confirmation link to <strong className="break-all">{confirmEmail}</strong>. Open it to activate your account, then log in.
          </p>
        </div>
      </AuthCard>
    )
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Start learning Python in a few minutes."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" state={location.state} className="font-extrabold text-[#0e8f80] underline decoration-2 underline-offset-2 hover:text-ink">Log in</Link>
        </>
      }
    >
      <ModeNotice />
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <FormAlert>{formError}</FormAlert>
        <TextField id="username" name="username" label="Username" icon={User} autoComplete="username" placeholder="your_name" hint="3–20 letters, numbers or underscores." value={values.username} onChange={onChange} error={errors.username} />
        <TextField id="email" name="email" type="email" label="Email address" icon={Mail} autoComplete="email" placeholder="you@example.com" value={values.email} onChange={onChange} error={errors.email} />
        <PasswordField id="password" name="password" autoComplete="new-password" placeholder={`At least ${MIN_PASSWORD} characters`} hint={`Use ${MIN_PASSWORD}+ characters with a letter and a number.`} value={values.password} onChange={onChange} error={errors.password} />
        <Button type="submit" size="lg" className="w-full" disabled={submitting || mode === 'unconfigured'}>
          <UserPlus className="size-5" aria-hidden="true" />
          {submitting ? 'Creating account…' : 'Create account'}
        </Button>
      </form>
    </AuthCard>
  )
}
