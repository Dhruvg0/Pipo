import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Star } from 'lucide-react'
import { getLessons } from '../data/lessons'
import { modules } from '../data/curriculum'
import { useProgress } from '../context/useProgress'
import { XP_PER_LESSON } from '../lib/progress'
import Button from '../components/ui/Button'
import Confetti from '../components/ui/Confetti'
import CodeBlock from '../components/learn/CodeBlock'
import ExercisePanel from '../components/learn/ExercisePanel'
import RichText from '../components/learn/RichText'
import NotFound from './NotFound'

export default function Lesson() {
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

  if (!lessons || !lesson || !mod) return <NotFound />
  if (!progress.isLessonUnlocked(wid, lid)) return <Navigate to={`/learn/${wid}`} replace />

  const lessonDone = progress.isLessonDone(wid, lid)
  const exercise = lesson.exercises[exIdx]
  const isLastExercise = exIdx === lesson.exercises.length - 1
  const nextLesson = lessons[lid] ?? null

  const onPass = (exerciseId) => {
    const result = progress.completeExercise(wid, lid, exerciseId)
    if (result.lessonCompleted) setCelebrate(true)
    return result
  }

  const onNext = () => {
    if (!isLastExercise) setExIdx(exIdx + 1)
    else document.getElementById('lesson-done')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="px-4 pb-24 pt-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link to={`/learn/${wid}`} className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-300 hover:text-sun">
            <ArrowLeft className="size-4" aria-hidden="true" /> {mod.world}
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-night px-4 py-1.5 text-sm font-bold text-white">
            <Star className="size-4 text-sun" aria-hidden="true" /> {progress.xp} XP
          </span>
        </div>

        <header className="mb-8 mt-4">
          <p className="font-mono text-sm font-bold text-sun">Lesson {lid} of {lessons.length} · {lesson.minutes} min</p>
          <h1 className="mt-1 text-4xl font-extrabold sm:text-5xl">{lesson.title}</h1>
          <p className="mt-2 max-w-2xl text-lg text-slate-300">{lesson.intro}</p>
        </header>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.05fr]">
          <article className="panel min-w-0 p-6 sm:p-8">
            <p className="mb-2 inline-block rounded-full bg-pipo-teal px-3 py-0.5 text-xs font-extrabold uppercase tracking-widest text-ink">Learn</p>
            {lesson.sections.map((s) => (
              <section key={s.heading} className="mt-6 first-of-type:mt-3">
                <h2 className="text-2xl font-extrabold">{s.heading}</h2>
                {s.body.map((p, i) => (
                  <p key={i} className="mt-3 leading-relaxed text-slate-700">
                    <RichText text={p} />
                  </p>
                ))}
                {s.code && <CodeBlock code={s.code} output={s.output} inputs={s.inputs} />}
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
              <p className="mb-3 inline-block rounded-full bg-sun px-3 py-0.5 text-xs font-extrabold uppercase tracking-widest text-ink">Practice</p>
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
