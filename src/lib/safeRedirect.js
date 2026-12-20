// Only allow redirects to pages on this site (blocks "open redirect" tricks like //evil.com or https://evil.com)
export function safePath(path, fallback = '/dashboard') {
  if (typeof path !== 'string') return fallback
  if (!path.startsWith('/') || path.startsWith('//') || path.includes('\\')) return fallback
  return path
}
