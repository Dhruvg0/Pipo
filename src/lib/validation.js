const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const USERNAME = /^[A-Za-z0-9_]{3,20}$/

export function validateLogin({ email, password }) {
  const errors = {}
  if (!email.trim()) errors.email = 'Enter your email address.'
  else if (!EMAIL.test(email.trim())) errors.email = 'Enter a valid email address.'
  if (!password) errors.password = 'Enter your password.'
  return errors
}

export function validateSignup({ username, email, password }) {
  const errors = {}
  const nameError = validateUsername(username)
  if (nameError) errors.username = nameError

  if (!email.trim()) errors.email = 'Enter your email address.'
  else if (!EMAIL.test(email.trim())) errors.email = 'Enter a valid email address.'

  const passwordError = validatePassword(password)
  if (passwordError) errors.password = passwordError
  return errors
}

export const MIN_PASSWORD = 10

export function validatePassword(password) {
  if (!password) return 'Create a password.'
  if (password.length < MIN_PASSWORD) return `Use at least ${MIN_PASSWORD} characters.`
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) return 'Include at least one letter and one number.'
  return ''
}

export function validateEmail(email) {
  if (!email.trim()) return 'Enter your email address.'
  if (!EMAIL.test(email.trim())) return 'Enter a valid email address.'
  return ''
}

export function validateUsername(username) {
  if (!username.trim()) return 'Choose a username.'
  if (!USERNAME.test(username.trim())) return 'Use 3–20 letters, numbers or underscores.'
  return ''
}
