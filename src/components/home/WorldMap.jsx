import { lazy, useState } from 'react'
import { BookOpen, Lock, Zap } from 'lucide-react'
import { modules } from '../../data/curriculum'
import { useAuth } from '../../context/useAuth'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import Mascot from '../ui/Mascot'
import Safe3D from '../three/Safe3D'

const WorldCanvas = lazy(() => import('../three/WorldCanvas'))

const levelStyle = { Beginner: 'bg-leaf text-[#0b4a28]', Intermediate: 'bg-sun text-[#6b4500]' }

function MapFallback({ text }) {
  return (
    <div className="grid h-[320px] place-items-center px-8 text-center">
      <div>
        <Mascot className="mx-auto w-28" />
        <p className="mt-3 text-sm text-slate-300">{text}</p>
      </div>
    </div>
  )
}

export default function WorldMap({ unlockedCount = modules.length, showHeading = true }) {
  const { user } = useAuth()
  const [selectedId, setSelectedId] = useState(1)
  const mod = modules.find((m) => m.id === selectedId)
  const locked = mod.id > unlockedCount

  return (
    <section id="worlds" className="border-y-4 border-night bg-night/60 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        {showHeading && (
          <SectionHeading
            eyebrow="The world map"
            title="Six worlds to explore"
            description="Each world is a floating island with its own challenges. Tap an island and see what you'll learn."
          />
        )}

        <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr]">
          <div className="relative overflow-hidden rounded-3xl border-4 border-[#27348a] shadow-[0_8px_0_0_rgb(0_0_0/0.4)]">
            <div aria-hidden="true" className="sky stars absolute inset-0" />
            <Safe3D
              fallback={<MapFallback text="The 3D map isn't available on this device. Use the world buttons below instead." />}
              loading={<MapFallback text="Loading the world map…" />}
            >
              <WorldCanvas selectedId={selectedId} onSelect={setSelectedId} unlockedCount={unlockedCount} />
            </Safe3D>
            <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-xs font-semibold text-white/70">
              Tap an island or use the buttons below
            </p>
          </div>

          <aside className="panel flex flex-col p-7" aria-live="polite">
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-slate-500">World {String(mod.id).padStart(2, '0')}</span>
              <span className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${levelStyle[mod.level]}`}>{mod.level}</span>
              <span className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${mod.available ? 'bg-pipo-teal text-ink' : 'bg-slate-300 text-slate-600'}`}>
                {mod.available ? 'Live now' : 'Coming soon'}
              </span>
            </div>
            <h3 className="mt-3 text-3xl font-extrabold">{mod.world}</h3>
            <p className="mt-1 font-display text-lg font-bold text-slate-500">{mod.title}</p>
            <p className="mt-4 leading-relaxed text-slate-700">{mod.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics covered">
              {mod.topics.map((t) => (
                <li key={t} className="rounded-lg border-2 border-[#d9c79a] bg-white px-2.5 py-1 font-mono text-xs font-bold text-ink">{t}</li>
              ))}
            </ul>
            <div className="mt-6 flex gap-5 text-sm font-bold text-slate-600">
              <span className="flex items-center gap-1.5"><BookOpen className="size-4" aria-hidden="true" /> {mod.lessons} lessons</span>
              <span className="flex items-center gap-1.5"><Zap className="size-4" aria-hidden="true" /> {mod.exercises} challenges</span>
            </div>
            <div className="mt-auto pt-8">
              {locked ? (
                <Button disabled variant="cream" className="w-full">
                  <Lock className="size-4" aria-hidden="true" /> Finish world {mod.id - 1} to unlock
                </Button>
              ) : !mod.available ? (
                <Button disabled variant="cream" className="w-full">Coming soon</Button>
              ) : user ? (
                <Button to={`/learn/${mod.id}`} className="w-full">Enter this world</Button>
              ) : (
                <Button to="/signup" className="w-full">Start this world</Button>
              )}
            </div>
          </aside>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-6" role="group" aria-label="Choose a world">
          {modules.map((m) => {
            const isLocked = m.id > unlockedCount
            const active = m.id === selectedId
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedId(m.id)}
                aria-pressed={active}
                aria-label={`World ${m.id}: ${m.world}${isLocked ? ' (locked)' : ''}`}
                className={`flex flex-col items-center gap-1 rounded-2xl border-[3px] px-2 py-3 transition-colors ${
                  active ? 'border-[#b87a08] bg-sun text-ink' : 'border-[#27348a] bg-[#1b2459] text-white hover:bg-[#27348a]'
                } ${isLocked && !active ? 'opacity-60' : ''}`}
              >
                <span className="font-display text-xl font-extrabold">{isLocked ? <Lock className="size-5" aria-hidden="true" /> : m.id}</span>
                <span className="text-center text-[11px] font-bold leading-tight sm:text-xs">{m.world}</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
