import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Progress can load asynchronously before the dashboard anchor exists.
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); return }
    let id
    try { id = decodeURIComponent(hash.slice(1)) } catch { return }
    const scrollToTarget = () => {
      const target = document.getElementById(id)
      if (!target) return false
      target.scrollIntoView()
      return true
    }
    if (scrollToTarget()) return
    const observer = new MutationObserver(() => { if (scrollToTarget()) observer.disconnect() })
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [pathname, hash])
  return null
}
