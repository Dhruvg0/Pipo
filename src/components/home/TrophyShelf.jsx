import { BookOpen, Flame, Lock, Map, Rocket, Star, Trophy, Zap } from 'lucide-react'
import { ACHIEVEMENTS } from '../../lib/achievements'

const icons = { zap: Zap, book: BookOpen, flame: Flame, trophy: Trophy, rocket: Rocket, star: Star, map: Map }

export default function TrophyShelf({ snapshot }) {
  const items = ACHIEVEMENTS.map((a) => ({ ...a, unlocked: a.test(snapshot) }))
  const count = items.filter((i) => i.unlocked).length
  return (
    <section aria-labelledby="trophies" className="mt-14">
      <div className="mb-5 flex items-baseline justify-between gap-3">
        <h2 id="trophies" className="text-2xl font-extrabold">Trophy shelf</h2>
        <p className="text-sm font-bold text-slate-300">{count} of {items.length} unlocked</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((a) => {
          const Icon = icons[a.icon] ?? Trophy
          return (
            <li key={a.id} className={`flex items-center gap-3 rounded-2xl border-[3px] p-4 ${a.unlocked ? 'border-[#b87a08] bg-sun text-ink shadow-[0_5px_0_0_rgb(0_0_0/0.35)]' : 'border-[#dedce6] bg-[#eeecf4] text-[#535068]'}`}>
              <span className={`grid size-11 shrink-0 place-items-center rounded-xl border-[3px] ${a.unlocked ? 'border-ink bg-cream' : 'border-[#d7d2e5] bg-[#e6e1f1]'}`}>
                {a.unlocked ? <Icon className="size-5 text-ink" aria-hidden="true" /> : <Lock className="size-4" aria-hidden="true" />}
              </span>
              <span>
                <span className="block font-display text-sm font-extrabold leading-tight">{a.title}</span>
                <span className={`block text-xs leading-snug ${a.unlocked ? 'text-[#5b3b00]' : 'text-slate-500'}`}>{a.description}</span>
                <span className="sr-only">{a.unlocked ? 'Unlocked' : 'Locked'}</span>
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
