import { Link } from 'react-router-dom'
import { useProgress } from '../../context/useProgress'
import { rankFor } from '../../lib/ranks'

// Compact rank + XP indicator for the navbar
export default function XpChip() {
  const { xp } = useProgress()
  const { rank, next, progress } = rankFor(xp)
  return (
    <Link to="/dashboard" className="flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 transition-colors hover:bg-white/10" aria-label={`Rank ${rank.name}, ${xp} XP${next ? `, ${next.xp - xp} XP to ${next.name}` : ''}`}>
      <span className="size-3 rounded-full" style={{ background: rank.color, boxShadow: `0 0 10px ${rank.color}` }} aria-hidden="true" />
      <span className="leading-tight">
        <span className="block font-display text-sm font-extrabold text-white">{rank.name}</span>
        <span className="mt-0.5 block h-1.5 w-20 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
          <span className="block h-full rounded-full" style={{ width: `${Math.round(progress * 100)}%`, background: rank.color }} />
        </span>
      </span>
      <span className="font-mono text-xs font-bold text-slate-300">{xp} XP</span>
    </Link>
  )
}
