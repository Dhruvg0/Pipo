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
  if (!username.trim()) errors.username = 'Choose a username.'
  else if (!USERNAME.test(username.trim()))
    errors.username = 'Use 3–20 letters, numbers or underscores.'

  if (!email.trim()) errors.email = 'Enter your email address.'
  else if (!EMAIL.test(email.trim())) errors.email = 'Enter a valid email address.'

  if (!password) errors.password = 'Create a password.'
  else if (password.length < 8) errors.password = 'Use at least 8 characters.'
  else if (!/[A-Za-z]/.test(password) || !/\d/.test(password))
    errors.password = 'Include at least one letter and one number.'
  return errors
}
