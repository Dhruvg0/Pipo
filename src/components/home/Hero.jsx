import { lazy, useRef } from 'react'
import { ArrowRight, Play } from 'lucide-react'
import Button from '../ui/Button'
import Sky from '../ui/Sky'
import Mascot from '../ui/Mascot'
import Safe3D from '../three/Safe3D'

const HeroCanvas = lazy(() => import('../three/HeroCanvas'))

const perks = ['Real Python syntax', 'XP, streaks & trophies', 'No experience needed']

function SceneFallback() {
  return (
    <div className="grid h-[320px] place-items-center">
      <Mascot className="w-48 sm:w-64" />
    </div>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)
  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden pb-28 pt-28 sm:pt-32 lg:pb-36 lg:pt-36">
      <Sky />
      <div className="mx-auto grid max-w-7xl items-center gap-4 px-6 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative z-10">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-sun px-4 py-1.5 font-display text-sm font-extrabold text-ink">
            <Play className="size-4 fill-ink" aria-hidden="true" /> Python for beginners
          </p>
          <h1 className="text-5xl font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
            Learn Python by{' '}
            <span className="relative inline-block text-pipo-teal">
              playing.
              <svg viewBox="0 0 220 14" aria-hidden="true" className="absolute -bottom-2 left-0 w-full">
                <path d="M3 9 C 40 2, 80 14, 120 7 S 190 3, 217 9" fill="none" stroke="#ffc14d" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-slate-200">
            Hop between six floating worlds, solve coding puzzles and level up with every line you write. Pipo guides you
            from your first command to real projects.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button to="/#play" size="lg" variant="sun">
              <Play className="size-5 fill-ink" aria-hidden="true" /> Play level 1
            </Button>
            <Button to="/signup" size="lg" variant="cream">
              Create account <ArrowRight className="size-5" aria-hidden="true" />
            </Button>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-200">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-pipo-teal" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <Safe3D fallback={<SceneFallback />} loading={<SceneFallback />}>
          <HeroCanvas eventSource={sectionRef} />
        </Safe3D>
      </div>

      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 bottom-[-1px] h-14 w-full sm:h-20">
        <path fill="#0b1026" d="M0 90V52c40-30 90-30 130-6 30-34 90-40 135-8 40-26 95-22 125 8 36-30 100-30 140 2 34-24 90-24 125 4 38-34 104-30 140 0 36-26 92-22 122 6 38-30 98-28 135 4 34-22 88-18 118 8 40-32 104-28 140 4 20-16 40-20 55-14V90z" />
      </svg>
    </section>
  )
}
