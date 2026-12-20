import { Link } from 'react-router-dom'

export default function Logo({ className = '', to = '/' }) {
  return (
    <Link to={to} aria-label="Pipo home" className={`flex items-center gap-2.5 ${className}`}>
      <img src="/pipo-favicon.svg" alt="" width="36" height="36" className="size-9 rounded-xl" />
      <span className="font-display text-2xl font-extrabold tracking-tight text-[#16152b]">Pipo</span>
    </Link>
  )
}
