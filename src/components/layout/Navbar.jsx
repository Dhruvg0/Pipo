import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import { useAuth } from '../../context/useAuth'

const links = [
  { label: 'Play', to: '/#play' },
  { label: 'Worlds', to: '/#worlds' },
  { label: 'How it works', to: '/#how-it-works' },
  { label: 'FAQ', to: '/#faq' },
]

const linkClass = 'rounded-lg px-3 py-2 font-display text-[15px] font-bold text-slate-200 transition-colors hover:text-sun'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  // The menu is "open" only for the location it was opened on, so it closes itself on navigation
  const [openKey, setOpenKey] = useState(null)
  const location = useLocation()
  const open = openKey === location.key
  const setOpen = (next) => setOpenKey(next ? location.key : null)
  const { user, logout } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpenKey(null)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? 'border-white/10 bg-ink/90 backdrop-blur-lg'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Logo />

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                Dashboard
              </NavLink>
              <Button variant="cream" size="sm" onClick={logout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" className={linkClass}>
                Log in
              </Link>
              <Button to="/signup" size="sm" variant="sun">
                Get started
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-lg text-white hover:bg-white/5 md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 px-6 pb-6 pt-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <Link key={l.to} to={l.to} className="rounded-lg px-3 py-3 font-display text-lg font-bold text-slate-100 hover:bg-white/5">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {user ? (
              <>
                <Button to="/dashboard">Dashboard</Button>
                <Button variant="cream" onClick={logout}>
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Button to="/signup" variant="sun">Get started</Button>
                <Button to="/login" variant="cream">
                  Log in
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
