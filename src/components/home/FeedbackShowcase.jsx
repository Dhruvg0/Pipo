import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import CodeBlock from '../learn/CodeBlock'
import { feedbackExamples } from '../../data/feedbackExamples'

// Shows real grader output for three common mistakes, so learners know what to expect.
export default function FeedbackShowcase() {
  const [index, setIndex] = useState(0)
  const example = feedbackExamples[index]

  return (
    <section id="feedback" className="px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <h2 className="text-4xl font-extrabold sm:text-5xl">Mistakes explain themselves</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-300">
            Most practice sites say &ldquo;wrong answer&rdquo; and stop. Pipo runs your code on several inputs, then tells you which call failed and what actually came back.
          </p>
          <p className="mt-3 max-w-md text-slate-400">These are real results from real lessons.</p>
          <div className="mt-8 flex flex-col gap-3" role="group" aria-label="Pick a common mistake">
            {feedbackExamples.map((e, i) => (
              <button
                key={e.title}
                type="button"
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
                className={`rounded-2xl border-[3px] px-5 py-3 text-left font-display text-lg font-extrabold transition-colors ${
                  i === index ? 'jelly-world-active' : 'jelly-world-idle'
                }`}
              >
                {e.title}
              </button>
            ))}
          </div>
        </div>

        <div className="panel min-w-0 p-5 sm:p-6" aria-live="polite">
          <p className="font-display text-xl font-extrabold">{example.exercise}</p>
          <CodeBlock code={example.code} />
          <ul className="space-y-2.5">
            {example.results.map((r, i) => (
              <motion.li key={`${index}-${r.label}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.15, duration: 0.3, ease: [0.16, 1, 0.3, 1] }} className="flex gap-2.5 text-sm">
                {r.passed ? <Check className="mt-0.5 size-4 shrink-0 text-[#0b5c2e]" aria-label="Passed" /> : <X className="mt-0.5 size-4 shrink-0 text-[#b8361a]" aria-label="Failed" />}
                <span>
                  <span className="font-bold text-ink">{r.label}</span>
                  {r.detail && <span className="block text-slate-700">{r.detail}</span>}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
