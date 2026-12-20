import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Star } from 'lucide-react'
import { getLessons } from '../data/lessons'
import { modules } from '../data/curriculum'
import { useProgress } from '../context/useProgress'
import { XP_PER_LESSON } from '../lib/progress'
import Button from '../components/ui/Button'
import Confetti from '../components/ui/Confetti'
import AlgorithmLab from '../components/learn/AlgorithmLab'
import CodeBlock from '../components/learn/CodeBlock'
import ExercisePanel from '../components/learn/ExercisePanel'
import RichText from '../components/learn/RichText'
import PipoCompanion from '../components/learn/PipoCompanion'
import LevelUpBanner from '../components/learn/LevelUpBanner'
import { rankFor } from '../lib/ranks'
import { play } from '../lib/sound'
import NotFound from './NotFound'

// Wait for saved progress before choosing which exercise to open
export default function Lesson() {
  const progress = useProgress()
  if (progress.loading) return <div role="status" className="grid min-h-screen place-items-center text-slate-300">Loading your progress…</div>
  return <LessonRoute />
}

function LessonRoute(){
  const {worldId,lessonId}=useParams()
  return <LessonView key={worldId+'-'+lessonId}/>
}
const FAIL_LINES = [
  'So close! Each ✗ below tells you exactly what to fix.',
  'Tricky, right? Try the Hint button. Everyone does.',
  'You are learning more from every try. The solution button is there if you want to compare.',
]
const PASS_LINES = ['Yes! That is exactly it.', 'Nailed it! Great thinking.', 'Boom! Your code works.', 'Look at you go!']

function coachFor(event, tick) {
  switch (event.type) {
    case 'run':
      return { mood: 'think', message: 'Let me see what your code does…' }
    case 'pass':
      return { mood: 'cheer', message: event.lesson ? 'Lesson complete! You earned a bonus.' : `${PASS_LINES[tick % PASS_LINES.length]} +${event.xp} XP` }
    case 'fail':
      return { mood: 'oops', message: FAIL_LINES[Math.min(event.count, FAIL_LINES.length) - 1] }
    case 'hint':
      return { mood: 'think', message: 'Good idea. Real programmers look things up all the time.' }
    case 'solution':
      return { mood: 'happy', message: 'Study it, then try writing it again from memory.' }
    default:
      return { mood: 'happy', message: 'Hi, I am Pipo! Read the lesson, then try the exercise.' }
  }
}

function LessonView() {
  const { worldId, lessonId } = useParams()
  const wid = Number(worldId)
  const lid = Number(lessonId)
  const lessons = getLessons(wid)
  const lesson = lessons?.[lid - 1]
  const progress = useProgress()
  const mod = modules.find((m) => m.id === wid)

  const firstOpen = lesson ? Math.max(0, lesson.exercises.findIndex((e) => !progress.isExerciseDone(e.id))) : 0
  const [exIdx, setExIdx] = useState(firstOpen)
  const [celebrate, setCelebrate] = useState(false)
  const [coach, setCoach] = useState(() => coachFor({}, 0))
  const [coachTick, setCoachTick] = useState(0)
  const [coachHidden, setCoachHidden] = useState(false)
  const [levelUp, setLevelUp] = useState(null)

  if (!lessons || !lesson || !mod) return <NotFound />
  if (!progress.isWorldUnlocked(wid) || !progress.isLessonUnlocked(wid, lid)) return <Navigate to={`/learn/${wid}`} replace />

  const lessonDone = progress.isLessonDone(wid, lid)
  const exercise = lesson.exercises[exIdx]
  const isLastExercise = exIdx === lesson.exercises.length - 1
  const nextLesson = lessons[lid] ?? null

  const onPass = (exerciseId) => {
    const before = rankFor(progress.xp)
    const result = progress.completeExercise(wid, lid, exerciseId)
    if (result.lessonCompleted) setCelebrate(true)
    const after = rankFor(progress.xp + result.xpGained)
    if (after.index > before.index) {
      setLevelUp(after.rank)
      play('levelup')
      setTimeout(() => setLevelUp(null), 4800)
    }
    return result
  }

  const onCoach = (event) => {
    setCoachHidden(false)
    setCoachTick((t) => t + 1)
    setCoach(coachFor(event, coachTick))
  }

  const onNext = () => {
    if (!isLastExercise) setExIdx(exIdx + 1)
    else document.getElementById('lesson-done')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="px-4 pb-24 pt-24 sm:px-6">
      <AnimatePresence>{levelUp && <LevelUpBanner rank={levelUp} />}</AnimatePresence>
      {!coachHidden && <PipoCompanion mood={coach.mood} message={coach.message} onDismiss={() => setCoachHidden(true)} />}
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link to={`/learn/${wid}`} className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-300 hover:text-sun">
            <ArrowLeft className="size-4" aria-hidden="true" /> {mod.world}
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-night px-4 py-1.5 text-sm font-bold text-white">
            <Star className="size-4 text-sun" aria-hidden="true" /> {progress.xp} XP
          </span>
        </div>

        {progress.syncError && (
          <p role="alert" className="mt-4 rounded-xl border-2 border-coral bg-coral/20 px-4 py-3 text-sm font-semibold text-[#933d2a]">
            We could not save your progress to your account. Check your connection; your work on this page is safe until you leave it.
          </p>
        )}

        <header className="lesson-hero mb-8 mt-4">
          <h1 className="mt-1 text-4xl font-extrabold sm:text-5xl">{lesson.title}</h1>
          <p className="mt-2 max-w-2xl text-lg text-slate-300">{lesson.intro}</p>
          <p className="mt-3 text-sm font-semibold text-slate-400">Lesson {lid} of {lessons.length}, about {lesson.minutes} minutes</p><Link className="world-notes-link" to={'/patterns?world='+wid}>Review chapter notes ↗</Link>
        </header>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.05fr]">
          <article className="panel min-w-0 p-6 sm:p-8">
            <h2 className="sr-only">Learn</h2>
            <AlgorithmLab slug={lesson.slug}/>
            {lesson.sections.map((s) => (
              <section key={s.heading} className="mt-6 first-of-type:mt-3">
                <h2 className="text-2xl font-extrabold">{s.heading}</h2>
                {s.body.map((p, i) => (
                  <p key={i} className="mt-3 leading-relaxed text-slate-700">
                    <RichText text={p} />
                  </p>
                ))}
                {s.code && (s.collapsible ? <details className="mt-4 rounded-xl border border-ink/20 p-3"><summary className="cursor-pointer font-bold text-ink">Reveal reference walkthrough</summary><CodeBlock code={s.code} output={s.output} inputs={s.inputs}/></details> : <CodeBlock code={s.code} output={s.output} inputs={s.inputs} />)}
              </section>
            ))}
            <aside className="mt-8 rounded-2xl border-[3px] border-[#d9c79a] bg-white p-5">
              <h2 className="text-lg font-extrabold">Remember</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
                {lesson.takeaways.map((t) => (
                  <li key={t}>
                    <RichText text={t} />
                  </li>
                ))}
              </ul>
            </aside>
          </article>

          <div className="min-w-0 space-y-6 lg:sticky lg:top-24">
            <div className="panel p-6 sm:p-8">
              <h2 className="sr-only">Practice</h2>
              <div className="mb-4 flex gap-2" role="group" aria-label="Choose an exercise">
                {lesson.exercises.map((e, i) => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => setExIdx(i)}
                    aria-current={i === exIdx ? 'step' : undefined}
                    className={`inline-flex items-center gap-1.5 rounded-xl border-[3px] px-3 py-1.5 font-display text-sm font-extrabold ${
                      i === exIdx ? 'border-[#b87a08] bg-sun text-ink' : progress.isExerciseDone(e.id) ? 'border-[#0e8f80] bg-pipo-teal text-ink' : 'border-[#d9c79a] bg-white text-ink'
                    }`}
                  >
                    {progress.isExerciseDone(e.id) && <Check className="size-4" aria-hidden="true" />} {i + 1}
                  </button>
                ))}
              </div>
              <ExercisePanel
                key={exercise.id}
                exercise={exercise}
                index={exIdx}
                total={lesson.exercises.length}
                alreadyDone={progress.isExerciseDone(exercise.id)}
                onPass={onPass}
                onNext={onNext}
                isLast={isLastExercise}
                onCoach={onCoach}
              />
            </div>

            {lessonDone && (
              <div id="lesson-done" className="panel relative overflow-hidden p-6 text-center sm:p-8">
                {celebrate && <Confetti key="lesson" />}
                <p className="font-display text-3xl font-extrabold">Lesson complete!</p>
                <p className="mt-1 text-slate-600">{celebrate ? `You earned a ${XP_PER_LESSON} XP bonus. ` : ''}Great job finishing “{lesson.title}”.</p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  {nextLesson ? (
                    <Button to={`/learn/${wid}/${nextLesson.id}`} variant="pink">
                      Next lesson <ArrowRight className="size-5" aria-hidden="true" />
                    </Button>
                  ) : (
                    <Button to={`/learn/${wid}`} variant="sun">World complete – back to the map</Button>
                  )}
                  <Button to={`/learn/${wid}`} variant="cream">All lessons</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
