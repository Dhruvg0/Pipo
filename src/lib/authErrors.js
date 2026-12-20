// Turn Supabase errors into short, safe messages. We never reveal whether an email already has an account.
export function friendlyAuthError(error, action) {
  const code = error?.code ?? ''
  const status = error?.status ?? 0
  if (status === 429 || code === 'over_request_rate_limit' || code === 'over_email_send_rate_limit') {
    return 'Too many attempts. Please wait a minute and try again.'
  }
  if (action === 'login') {
    if (code === 'email_not_confirmed') return 'Please confirm your email first. Check your inbox for the link.'
    return 'Invalid email or password.'
  }
  if (action === 'password') {
    if (code === 'weak_password') return 'That password is too weak. Try a longer one.'
    if (code === 'same_password') return 'Choose a password you have not used before.'
    return 'We could not update your password. The link may have expired, so please request a new one.'
  }
  if (code === 'weak_password') return 'That password is too weak. Try a longer one.'
  if (code === 'signup_disabled') return 'Sign-ups are currently closed.'
  return 'We could not create your account. Please check your details and try again.'
}
