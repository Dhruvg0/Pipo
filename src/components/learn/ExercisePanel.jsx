import { useEffect, useState } from 'react'
import { ArrowRight, Check, Lightbulb, Loader2, Play, ShieldCheck, X } from 'lucide-react'
import { checkCode, preloadPython, PyTimeoutError, runCode } from '../../lib/pyClient'
import { describeError } from '../../lib/pyChecks'
import Button from '../ui/Button'
import { AnimatePresence, motion } from 'framer-motion'
import Confetti from '../ui/Confetti'
import { play } from '../../lib/sound'
import CodeBlock from './CodeBlock'
import CodeEditor from './CodeEditor'
import RichText from './RichText'
import { companyTags } from '../../data/interviews'

export default function ExercisePanel({ exercise, index, total, alreadyDone, onPass, onNext, isLast, onCoach }) {
  const [code, setCode] = useState(exercise.starter)
  const [stdin, setStdin] = useState('')
  const [engine, setEngine] = useState('loading') // loading | ready | error
  const [busy, setBusy] = useState(null) // 'run' | 'check' | null
  const [runResult, setRunResult] = useState(null)
  const [report, setReport] = useState(null)
  const [fails, setFails] = useState(0)
  const [showHint, setShowHint] = useState(false)
  const [showSolution, setShowSolution] = useState(false)
  const [reward, setReward] = useState(null)
  const [passed, setPassed] = useState(alreadyDone)

  useEffect(() => {
    let alive = true
    preloadPython()
      .then(() => alive && setEngine('ready'))
      .catch(() => alive && setEngine('error'))
    return () => {
      alive = false
    }
  }, [])

  const wantsInput = /input\s*\(/.test(code)
  const ready = engine === 'ready'

  const run = async () => {
    if (busy || !ready) return
    onCoach?.({ type: 'run' })
    setBusy('run')
    setReport(null)
    try {
      const r = await runCode(code, wantsInput ? stdin.split('\n') : [], exercise.sampleFiles ?? {})
      setRunResult(r)
    } catch (e) {
      setRunResult({ out: '', error: { message: e instanceof PyTimeoutError ? e.message : 'Python had a problem. Please try again.' } })
    }
    setBusy(null)
  }

  const check = async () => {
    if (busy || !ready) return
    setBusy('check')
    setRunResult(null)
    try {
      const r = await checkCode(code, exercise.checks, exercise.sampleFiles ?? {})
      setReport(r)
      if (r.passed) {
        setPassed(true)
        const result = onPass(exercise.id)
        setReward(result)
        play('pass')
        onCoach?.({ type: 'pass', xp: result.xpGained, lesson: result.lessonCompleted })
      } else {
        setFails((f) => f + 1)
        play('fail')
        onCoach?.({ type: 'fail', count: fails + 1 })
      }
    } catch (e) {
      setReport({ passed: false, results: [], message: e instanceof PyTimeoutError ? e.message : 'Python had a problem. Please try again.' })
    }
    setBusy(null)
  }

  return (
    <div className="relative">
      {reward && <Confetti key={exercise.id} />}
      <AnimatePresence>
        {reward?.xpGained > 0 && (
          <motion.div key="xp" initial={{ opacity: 0, y: 10, scale: 0.8 }} animate={{ opacity: [0, 1, 1, 0], y: [10, -10, -30, -52], scale: [0.8, 1.1, 1, 1] }} transition={{ duration: 1.8, times: [0, 0.2, 0.7, 1] }} className="pointer-events-none absolute right-2 top-0 z-30 rounded-full border-[3px] border-[#b87a08] bg-sun px-4 py-1.5 font-display text-lg font-extrabold text-ink shadow-lg" aria-hidden="true">
            +{reward.xpGained} XP
          </motion.div>
        )}
      </AnimatePresence>
      <div className="mb-1 flex items-center justify-between gap-3">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">
          Exercise {index + 1} of {total}
        </p>
        {passed && (
          <span className="inline-flex items-center gap-1 rounded-full bg-leaf px-3 py-0.5 text-xs font-extrabold text-[#0b4a28]">
            <Check className="size-3.5" aria-hidden="true" /> Completed
          </span>
        )}
      </div>
      <h3 className="text-2xl font-extrabold">{exercise.title}</h3>
      {exercise.difficulty && <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-bold">
        <span className="rounded-lg bg-ink px-2 py-1 text-white">{exercise.difficulty}</span>
        {exercise.lc && <a className="rounded-lg bg-white px-2 py-1 text-ink underline" href={`https://leetcode.com/problems/${exercise.lc}/`} target="_blank" rel="noreferrer">Related LeetCode problem ↗</a>}
        {companyTags(exercise.lc).map(c=><a key={c.name} title="Community-reported association; open source" href={c.url} target="_blank" rel="noreferrer" className="rounded-lg border border-ink/20 px-2 py-1 text-ink">{c.name} ↗</a>)}
      </div>}
      {exercise.complexity && <p className="mt-2 text-xs font-semibold text-slate-600">Target: {exercise.complexity}</p>}
      <p className="mt-2 leading-relaxed text-slate-700">
        <RichText text={exercise.prompt} />
      </p>

      {exercise.examples?.length>0 && <div className="arena-examples" aria-label="Sample cases"><strong>Sample cases</strong>{exercise.examples.map((item,i)=><div key={i}><code>{item.call}</code><span aria-hidden="true">→</span><code>{item.expected}</code></div>)}</div>}
      <div className="mt-4">
        <CodeEditor value={code} onChange={setCode} onRun={run} label={`Python editor for ${exercise.title}`} />
      </div>

      {wantsInput && (
        <div className="mt-3">
          <label htmlFor={`stdin-${exercise.id}`} className="mb-1 block text-xs font-bold text-slate-600">
            Test input for Run (one line per input() call)
          </label>
          <textarea
            id={`stdin-${exercise.id}`}
            value={stdin}
            onChange={(e) => setStdin(e.target.value)}
            rows={2}
            spellCheck={false}
            className="w-full rounded-xl border-[3px] border-[#d9c79a] bg-white px-3 py-2 font-mono text-sm text-ink focus:border-pipo-teal focus:outline-none"
            placeholder={'Sam\n12'}
          />
        </div>
      )}

      {exercise.sampleFiles && (
        <details className="mt-3 rounded-xl border-2 border-[#d9c79a] bg-white px-4 py-3 text-sm">
          <summary className="cursor-pointer font-bold text-ink">Sample files available when you press Run</summary>
          {Object.entries(exercise.sampleFiles).map(([name, content]) => (
            <div key={name} className="mt-2">
              <p className="font-mono text-xs font-bold text-slate-600">{name}</p>
              <pre className="mt-1 overflow-x-auto rounded-lg bg-ink px-3 py-2 font-mono text-xs text-slate-100">{content}</pre>
            </div>
          ))}
        </details>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button variant="cream" onClick={run} disabled={!ready || Boolean(busy)}>
          {busy === 'run' ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Play className="size-4 fill-ink" aria-hidden="true" />} Run
        </Button>
        <Button onClick={check} disabled={!ready || Boolean(busy)}>
          {busy === 'check' ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <ShieldCheck className="size-5" aria-hidden="true" />} Check answer
        </Button>
        <Button variant="cream" onClick={() => {
            if (!showHint) onCoach?.({ type: 'hint' })
            setShowHint((v) => !v)
          }} aria-expanded={showHint}>
          <Lightbulb className="size-4" aria-hidden="true" /> Hint
        </Button>
      </div>

      <div aria-live="polite" className="mt-3 space-y-3">
        {engine === 'loading' && (
          <p className="flex items-center gap-2 rounded-xl bg-slate-200/70 px-4 py-3 text-sm font-semibold text-slate-700">
            <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Starting Python… the first time takes a few seconds.
          </p>
        )}
        {engine === 'error' && (
          <p className="rounded-xl bg-coral/20 px-4 py-3 text-sm font-semibold text-[#9c2f14]">
            Python could not start in this browser. Try refreshing the page or using a recent version of Chrome, Firefox, Edge or Safari.
          </p>
        )}
        {showHint && <p className="rounded-xl bg-sun/30 px-4 py-3 text-sm font-medium text-[#6b4500]">{exercise.hint}</p>}

        {runResult && (
          <div className="overflow-hidden rounded-xl border-2 border-ink/80 bg-ink">
            <p className="border-b border-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-500">Your output</p>
            <pre className="whitespace-pre-wrap px-4 py-3 font-mono text-sm leading-6 text-emerald-300">{runResult.out || (runResult.error ? '' : '(nothing was printed)')}</pre>
            {runResult.error && <p className="border-t border-white/10 px-4 py-3 font-mono text-sm text-rose-300">{describeError(runResult.error)}</p>}
          </div>
        )}

        {report && exercise.title.startsWith('Boss battle') && <div className="boss-hud rounded-xl bg-ink p-4 text-white">
          <div className="flex items-center justify-between text-sm font-bold"><span>{report.passed?'Boss defeated!':'Boss shield'}</span><span>{report.results.filter(r=>!r.passed).length}/{report.results.length} shields</span></div>
          <div className="mt-3 flex gap-2">{report.results.map((r,i)=><div key={i} className={`h-3 flex-1 rounded-full transition-colors ${r.passed?'bg-leaf':'bg-coral'}`}/>)}</div>
        </div>}
        {report && (
          <div className={`rounded-xl border-2 px-4 py-3 ${report.passed ? 'border-leaf bg-leaf/30' : 'border-coral/70 bg-coral/10'}`}>
            <p className={`font-display text-lg font-extrabold ${report.passed ? 'text-[#0b5c2e]' : 'text-[#9c2f14]'}`}>
              {report.passed ? `Nice work!${reward?.xpGained ? ` +${reward.xpGained} XP` : ''}` : 'Not quite yet. Read the notes below and try again.'}
            </p>
            {report.message && <p className="mt-1 text-sm font-semibold text-[#9c2f14]">{report.message}</p>}
            <ul className="mt-2 space-y-2">
              {report.results.map((r) => (
                <li key={r.label} className="flex gap-2 text-sm">
                  {r.passed ? (
                    <Check className="mt-0.5 size-4 shrink-0 text-[#0b5c2e]" aria-label="Passed" />
                  ) : (
                    <X className="mt-0.5 size-4 shrink-0 text-[#b8361a]" aria-label="Failed" />
                  )}
                  <span>
                    <span className="font-bold text-ink">{r.label}</span>
                    {r.detail && <span className="block text-slate-700">{r.detail}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {fails >= 2 && !passed && !showSolution && (
          <Button variant="cream" size="sm" onClick={() => {
            onCoach?.({ type: 'solution' })
            setShowSolution(true)
          }}>
            Stuck? Show the solution
          </Button>
        )}
        {showSolution && (
          <div>
            <p className="text-sm font-bold text-slate-700">One possible solution:</p>
            <CodeBlock code={exercise.solution} />
          </div>
        )}
      </div>

      {passed && (
        <div className="mt-5">
          <Button onClick={onNext} variant="pink">
            {isLast ? 'Finish lesson' : 'Next exercise'} <ArrowRight className="size-5" aria-hidden="true" />
          </Button>
        </div>
      )}
    </div>
  )
}
