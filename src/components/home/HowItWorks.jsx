import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import SectionHeading from '../ui/SectionHeading'

const steps = [
  { title: 'Create your hero', description: 'Sign up in a minute and Pipo sets up your adventure.' },
  { title: 'Pick a world', description: 'Follow the map island by island, or jump back to where you left off.' },
  { title: 'Code, run, level up', description: 'Solve challenges with real Python, get instant feedback and earn XP.' },
]
const thresholds = [0, 0.45, 0.9]

// The line fills as you scroll, and each step lights up when the line reaches it.
export default function HowItWorks() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] })
  const [reached, setReached] = useState(reduce ? 3 : 1)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setReached(thresholds.filter((t) => v >= t).length || 1))

  return (
    <section id="how-it-works" className="px-6 pb-24 pt-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Three steps to your first program" />
        <ol ref={ref} className="relative grid gap-12 md:grid-cols-3">
          <div aria-hidden="true" className="absolute bottom-8 left-1/2 top-8 w-1 -translate-x-1/2 rounded-full bg-white/10 md:bottom-auto md:left-[16%] md:right-[16%] md:top-8 md:h-1 md:w-auto md:translate-x-0">
            <motion.div style={reduce ? undefined : { scaleX: scrollYProgress }} className="hidden h-full origin-left rounded-full bg-pipo-teal md:block" />
            <motion.div style={reduce ? undefined : { scaleY: scrollYProgress }} className="h-full origin-top rounded-full bg-pipo-teal md:hidden" />
          </div>
          {steps.map((s, i) => {
            const on = reached > i
            return (
              <li key={s.title} className="relative list-none text-center">
                <motion.span
                  animate={{ scale: on ? 1 : 0.88 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 16 }}
                  className={`relative mx-auto grid size-16 place-items-center rounded-full border-4 font-display text-3xl font-extrabold transition-colors duration-300 ${on ? 'border-ink bg-pipo-teal text-ink' : 'border-[#27348a] bg-night text-slate-500'}`}
                >
                  {i + 1}
                </motion.span>
                <h3 className="mt-5 text-2xl font-extrabold">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs leading-relaxed text-slate-300">{s.description}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
