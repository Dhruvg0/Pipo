import { Link } from 'react-router-dom'
import Logo from '../ui/Logo'
import {useAuth} from '../../context/useAuth'

const guestColumns = [
  {
    title: 'Learn',
    links: [
      { label: 'Play Code Quest', to: '/#play' },
      { label: 'World map', to: '/#worlds' },
      { label: 'Study notes', to: '/patterns' },
      { label: 'Interview arena', to: '/arena' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Log in', to: '/login' },
      { label: 'Create account', to: '/signup' },
      { label: 'Dashboard', to: '/dashboard' },
    ],
  },
]

export default function Footer() {
  const {user} = useAuth()
  const columns = user ? [
    {title:'Adventure', links:[{label:'Dashboard',to:'/dashboard'},{label:'World map',to:'/dashboard#worlds'},{label:'Jelly Trail',to:'/play'}]},
    {title:'Practice',links:[{label:'Battle Arena',to:'/arena'},{label:'Pattern notebook',to:'/patterns'},{label:'Trophy collection',to:'/dashboard#trophies'}]},
  ] : guestColumns
  return (
    <footer className="jelly-footer border-t">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo to={user ? "/dashboard" : "/"} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            Learn Python and DSA by playing. Real code and a little green friend to guide you.
          </p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-white">{col.title}</h2>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-slate-400 transition-colors hover:text-sun">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-6 py-6 text-sm text-slate-500">
          © {new Date().getFullYear()} Pipo. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
