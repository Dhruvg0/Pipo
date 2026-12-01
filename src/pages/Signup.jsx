import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Mail, User, UserPlus } from 'lucide-react'
import AuthCard from '../components/auth/AuthCard'
import TextField from '../components/auth/TextField'
import PasswordField from '../components/auth/PasswordField'
import FormAlert from '../components/auth/FormAlert'
import Button from '../components/ui/Button'
import { useAuth } from '../context/useAuth'
import { validateSignup } from '../lib/validation'

export default function Signup() {
  const { user, signup } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState({ username: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (user && !submitting) return <Navigate to="/dashboard" replace />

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
      await signup({
        username: values.username.trim(),
        email: values.email.trim(),
        password: values.password,
      })
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setFormError(err.message || 'We could not create your account. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Start learning Python in a few minutes."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-extrabold text-[#0e8f80] underline decoration-2 underline-offset-2 hover:text-ink">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <FormAlert>{formError}</FormAlert>
        <TextField
          id="username"
          name="username"
          label="Username"
          icon={User}
          autoComplete="username"
          placeholder="your_name"
          value={values.username}
          onChange={onChange}
          error={errors.username}
        />
        <TextField
          id="email"
          name="email"
          type="email"
          label="Email address"
          icon={Mail}
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={onChange}
          error={errors.email}
        />
        <PasswordField
          id="password"
          name="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          hint="Use 8+ characters with a letter and a number."
          value={values.password}
          onChange={onChange}
          error={errors.password}
        />
        <Button type="submit" size="lg" className="w-full" disabled={submitting}>
          <UserPlus className="size-5" aria-hidden="true" />
          {submitting ? 'Creating account…' : 'Create account'}
        </Button>
      </form>
    </AuthCard>
  )
}
