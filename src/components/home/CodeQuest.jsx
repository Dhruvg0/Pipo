import { lazy, useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Lightbulb, Play, RotateCcw, Trophy } from 'lucide-react'
import { levels, ranks, XP_PER_LEVEL } from '../../data/levels'
import { PipoError, runProgram } from '../../lib/pipoInterpreter'
import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import Confetti from '../ui/Confetti'
import IsoBoard from './IsoBoard'
import {useReducedMotion} from 'framer-motion'
import Safe3D from '../three/Safe3D'
const JellyBoard=lazy(()=>import('../three/JellyBoard'))

const STEP_MS = 420

const tones = {
  info: 'bg-slate-200/70 text-slate-700',
  error: 'bg-coral/20 text-[#9c2f14]',
  warn: 'bg-sun/30 text-[#7a4f00]',
  success: 'bg-leaf/40 text-[#0b5c2e]',
}

function Game({ level, onComplete, onNext, isLast }) {
  const reduced=useReducedMotion()
  const [code, setCode] = useState(level.starter)
  const [pipo, setPipo] = useState({ ...level.start })
  const [phase, setPhase] = useState('idle')
  const [bump, setBump] = useState(false)
  const [message, setMessage] = useState({ tone: 'info', text: 'Edit the code, then press Run.' })
  const [showHint, setShowHint] = useState(false)
  const [burst, setBurst] = useState(0)
  const timers = useRef([])
  const tabTrap = useRef(true)

  useEffect(() => {
    const list = timers.current
    return () => list.forEach(clearTimeout)
  }, [])

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current.length = 0
  }

  const finish = (result) => {
    if (result.frames.length === 1) {
      setPhase('failed')
      setMessage({ tone: 'warn', text: 'Pipo didn\u2019t move. Add a command like move() and run again.' })
    } else if (result.blocked) {
      setPhase('failed')
      setMessage({ tone: 'error', text: `Ouch! Pipo bumped into ${result.blocked.reason} on line ${result.blocked.line}. Try another route.` })
    } else if (result.reached && level.requiresLoop && !result.usedLoop) {
      setPhase('failed')
      setMessage({ tone: 'warn', text: 'You got there \u2014 but this level is about loops! Use a for loop instead of repeating move().' })
    } else if (result.reached) {
      setPhase('won')
      setBurst((b) => b + 1)
      setMessage({ tone: 'success', text: `Level complete! +${XP_PER_LEVEL} XP` })
      onComplete(level.id)
    } else {
      setPhase('failed')
      setMessage({ tone: 'warn', text: `Pipo stopped at column ${result.final.x + 1}, row ${result.final.y + 1} \u2014 not on the star yet.` })
    }
  }

  const run = () => {
    if (phase === 'running') return
    clearTimers()
    let result
    try {
      result = runProgram(level, code)
    } catch (err) {
      if (err instanceof PipoError) {
        setPhase('error')
        setBump(false)
        setMessage({ tone: 'error', text: `Line ${err.line}: ${err.message}` })
        return
      }
      throw err
    }
    setPhase('running')
    setBump(false)
    setPipo({ ...level.start })
    setMessage({ tone: 'info', text: 'Running\u2026' })
    result.frames.forEach((f, i) => {
      if (i === 0) return
      timers.current.push(
        setTimeout(() => {
          setPipo({ x: f.x, y: f.y, dir: f.dir })
          setBump(Boolean(f.bump))
        }, i * STEP_MS),
      )
    })
    timers.current.push(setTimeout(() => finish(result), result.frames.length * STEP_MS + 150))
  }

  const reset = () => {
    clearTimers()
    setPipo({ ...level.start })
    setPhase('idle')
    setBump(false)
    setMessage({ tone: 'info', text: 'Edit the code, then press Run.' })
  }

  const addChip = (text) => {
    setCode((c) => `${c === '' || c.endsWith('\n') ? c : `${c}\n`}${text}\n`)
  }

  const onKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault()
      run()
    } else if (e.key === 'Escape') {
      tabTrap.current = false // lets keyboard users Tab out of the editor
    } else if (e.key === 'Tab' && tabTrap.current && !e.shiftKey) {
      e.preventDefault()
      const { selectionStart: s, selectionEnd: en, value } = e.target
      const target = e.target
      setCode(`${value.slice(0, s)}    ${value.slice(en)}`)
      requestAnimationFrame(() => target.setSelectionRange(s + 4, s + 4))
    }
  }

  const lineCount = code.split('\n').length
  const running = phase === 'running'

  return (
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="jelly-game-board relative overflow-hidden rounded-3xl p-5">
        {phase === 'won' && <Confetti key={burst} />}
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <h3 className="text-xl font-extrabold text-white">Level {level.id}: {level.title}</h3>
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">{level.concept}</span>
        </div>
        <div className="mx-auto max-w-[560px]">
          {reduced?<IsoBoard level={level} pipo={pipo} status={phase} bump={bump}/>:<Safe3D fallback={<IsoBoard level={level} pipo={pipo} status={phase} bump={bump}/>} loading={<IsoBoard level={level} pipo={pipo} status={phase} bump={bump}/>}>
            <JellyBoard key={level.id} level={level} pipo={pipo} status={phase} bump={bump}/>
          </Safe3D>}
        </div>
        <p className="mt-2 text-center text-sm text-slate-300">Guide Pipo to the star with code.</p>
      </div>

      <div className="panel flex flex-col p-5">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-bold text-slate-600">Add:</span>
          {level.chips.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => addChip(chip.text)}
              className="rounded-lg border-2 border-[#d9c79a] bg-white px-2.5 py-1 font-mono text-xs font-bold text-ink transition-colors hover:bg-sun/40"
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div className="flex overflow-hidden rounded-2xl border-[3px] border-ink bg-[#0e1430]">
          <div aria-hidden="true" className="select-none py-4 pl-4 pr-3 text-right font-mono text-sm leading-7 text-slate-600">
            {Array.from({ length: Math.max(7, lineCount) }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={onKeyDown}
            onFocus={() => {
              tabTrap.current = true
            }}
            rows={Math.max(7, lineCount)}
            wrap="off"
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            aria-label={`Python code editor for level ${level.id}. Press Control Enter to run. Press Escape then Tab to leave the editor.`}
            className="w-full resize-none overflow-x-auto whitespace-pre bg-transparent py-4 pr-4 font-mono text-sm leading-7 text-slate-100 outline-none focus-visible:ring-0"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button onClick={run} disabled={running}>
            <Play className="size-5 fill-ink" aria-hidden="true" /> {running ? 'Running…' : 'Run code'}
          </Button>
          <Button variant="cream" onClick={reset}>
            <RotateCcw className="size-4" aria-hidden="true" /> Reset
          </Button>
          <Button variant="cream" onClick={() => setShowHint((v) => !v)} aria-expanded={showHint}>
            <Lightbulb className="size-4" aria-hidden="true" /> Hint
          </Button>
        </div>

        {showHint && <p className="mt-2 rounded-xl bg-sun/30 px-4 py-3 text-sm font-medium text-[#6b4500]">{level.hint}</p>}

        <div role="status" aria-live="polite" className={`mt-4 rounded-xl px-4 py-3 text-sm font-semibold ${tones[message.tone]}`}>
          {message.text}
        </div>

        {phase === 'won' && (
          <div className="mt-4">
            {isLast ? (
              <div className="rounded-2xl bg-ink p-4 text-white">
                <p className="font-display text-lg font-extrabold">You finished Code Quest!</p>
                <p className="mt-1 text-sm text-slate-300">That was just the first island. A whole campaign of Python and DSA worlds is waiting.</p>
                <Button to="/signup" variant="sun" className="mt-4">
                  Continue the adventure <ArrowRight className="size-5" aria-hidden="true" />
                </Button>
              </div>
            ) : (
              <Button onClick={onNext} variant="pink">
                Next level <ArrowRight className="size-5" aria-hidden="true" />
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default function CodeQuest() {
  const [levelIdx, setLevelIdx] = useState(0)
  const [done, setDone] = useState(() => new Set())
  const level = levels[levelIdx]
  const xp = done.size * XP_PER_LEVEL
  const maxXp = levels.length * XP_PER_LEVEL
  const rank = ranks[Math.min(done.size, ranks.length - 1)]

  const complete = (id) => setDone((prev) => (prev.has(id) ? prev : new Set(prev).add(id)))

  return (
    <section id="play" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="Play the Jelly Trail"
          description="Write a few lines of code. Guide Pipo across the board. Find the star."
        />

        <div className="jelly-hud mb-6 flex flex-col gap-4 rounded-2xl px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Choose a level">
            {levels.map((l, i) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLevelIdx(i)}
                aria-current={i === levelIdx ? 'step' : undefined}
                aria-label={`Level ${l.id}: ${l.title}${done.has(l.id) ? ', completed' : ''}`}
                className={`relative grid size-11 place-items-center rounded-xl border-[3px] font-display text-lg font-extrabold transition-colors ${
                  i === levelIdx
                    ? 'border-[#b87a08] bg-sun text-ink'
                    : done.has(l.id)
                      ? 'border-[#0e8f80] bg-pipo-teal text-ink'
                      : 'border-[#d4cbe9] bg-white text-[#342b56] hover:bg-[#e5defb]'
                }`}
              >
                {done.has(l.id) && i !== levelIdx ? <Check className="size-5" aria-hidden="true" /> : l.id}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Trophy className="size-5 text-sun" aria-hidden="true" />
              {rank}
            </div>
            <div className="w-40">
              <div className="mb-1 flex justify-between text-xs font-bold text-slate-300">
                <span>XP</span>
                <span>{xp} / {maxXp}</span>
              </div>
              <div role="progressbar" aria-label="Quest XP" aria-valuemin={0} aria-valuemax={maxXp} aria-valuenow={xp} className="h-3 overflow-hidden rounded-full bg-ink">
                <div className="h-full rounded-full bg-gradient-to-r from-pipo-teal to-sun transition-all duration-500" style={{ width: `${(xp / maxXp) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>

        <Game
          key={level.id}
          level={level}
          onComplete={complete}
          onNext={() => setLevelIdx((i) => Math.min(i + 1, levels.length - 1))}
          isLast={levelIdx === levels.length - 1}
        />
      </div>
    </section>
  )
}
