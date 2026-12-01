import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'
import { BookOpen, Map, Zap } from 'lucide-react'
import { totals } from '../../data/curriculum'
import Reveal from '../ui/Reveal'

function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node || !inView) return
    if (reduceMotion) {
      node.textContent = `${to}${suffix}`
      return
    }
    const controls = animate(0, to, {
      duration: 1.5,
      ease: 'easeOut',
      onUpdate: (v) => {
        node.textContent = `${Math.round(v)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, reduceMotion, to, suffix])

  return (
    <>
      <span ref={ref} aria-hidden="true">0{suffix}</span>
      <span className="sr-only">{to}{suffix}</span>
    </>
  )
}

const stats = [
  { label: 'Worlds', value: totals.modules, suffix: '', icon: Map, color: 'bg-pipo-teal' },
  { label: 'Lessons', value: totals.lessonsLabel, suffix: '+', icon: BookOpen, color: 'bg-pipo-pink' },
  { label: 'Challenges', value: totals.exercisesLabel, suffix: '+', icon: Zap, color: 'bg-sun' },
]

export default function Stats() {
  return (
    <section aria-label="Course at a glance" className="relative z-10 -mt-6 px-6">
      <Reveal>
        <dl className="panel mx-auto grid max-w-4xl grid-cols-1 gap-2 p-4 sm:grid-cols-3">
          {stats.map(({ label, value, suffix, icon: Icon, color }) => (
            <div key={label} className="flex items-center gap-4 rounded-2xl px-5 py-4">
              <span className={`grid size-14 shrink-0 place-items-center rounded-2xl border-[3px] border-ink/80 ${color}`}>
                <Icon className="size-7 text-ink" aria-hidden="true" />
              </span>
              <div>
                <dd className="font-display text-4xl font-extrabold leading-none text-ink">
                  <Counter to={value} suffix={suffix} />
                </dd>
                <dt className="mt-1 text-sm font-semibold uppercase tracking-wider text-slate-600">{label}</dt>
              </div>
            </div>
          ))}
        </dl>
        <p className="mx-auto mt-4 max-w-4xl text-center text-sm font-medium text-slate-400">
          Planned curriculum. World 1 (8 lessons, 16 challenges) is live now, and more worlds are on the way.
        </p>
      </Reveal>
    </section>
  )
}
