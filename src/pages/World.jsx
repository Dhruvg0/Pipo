import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Clock, Lock, Play, Swords } from 'lucide-react'
import { modules } from '../data/curriculum'
import { getLessons } from '../data/lessons'
import { useProgress } from '../context/useProgress'
import Button from '../components/ui/Button'
import Mascot from '../components/ui/Mascot'
import Sky from '../components/ui/Sky'
import NotFound from './NotFound'

export default function World() {
  const { worldId } = useParams()
  const id = Number(worldId)
  const mod = modules.find((m) => m.id === id)
  const lessons = getLessons(id)
  const progress = useProgress()

  if (!mod) return <NotFound />
  if (progress.loading) return <div role="status" className="grid min-h-screen place-items-center text-slate-300">Loading your progress…</div>

  if (!lessons) {
    return (
      <div className="relative isolate flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
        <Sky />
        <Mascot className="w-32" />
        <h1 className="mt-6 text-4xl font-extrabold">{mod.world} is coming soon</h1>
        <p className="mt-3 max-w-md text-slate-200">We are still building the lessons for this world. Finish the earlier worlds first and check back soon.</p>
        <Button to="/worlds" variant="sun" size="lg" className="mt-8">Back to dashboard</Button>
      </div>
    )
  }

  if (!progress.isWorldUnlocked(id)) {
    const previous = modules.find((m) => m.id === id - 1)
    return (
      <div className="relative isolate flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center">
        <Sky />
        <span className="grid size-20 place-items-center rounded-3xl border-4 border-ink bg-slate-300 text-slate-600">
          <Lock className="size-10" aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-4xl font-extrabold">{mod.world} is locked</h1>
        <p className="mt-3 max-w-md text-slate-200">Finish every lesson in {previous?.world ?? 'the previous world'} to unlock it.</p>
        <Button to={`/learn/${id - 1}`} variant="sun" size="lg" className="mt-8">Go to {previous?.world}</Button>
      </div>
    )
  }

  const done = progress.worldLessonsDone(id)
  const nextLesson = lessons.find((l) => !progress.isLessonDone(id, l.id)) ?? null

  return (
    <div className="world-station pt-24">
      <section className="world-station-banner relative isolate overflow-hidden px-6 pb-14 pt-10">
        <div className="mx-auto max-w-4xl">
          <Link to="/worlds" className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-200 hover:text-sun">
            <ArrowLeft className="size-4" aria-hidden="true" /> World atlas
          </Link>
          <h1 className="mt-1 text-4xl font-extrabold sm:text-6xl">{mod.world}</h1>
          <p className="mt-3 max-w-xl text-lg text-slate-200">{mod.summary}</p>
          <p className="mt-2 text-sm font-semibold text-slate-400">World {mod.id}, {mod.level} level</p>
          <div className="mt-6 max-w-md">
            <div className="mb-1 flex justify-between text-sm font-bold text-[#245b4b]">
              <span>Progress</span>
              <span>{done} / {lessons.length} lessons</span>
            </div>
            <div role="progressbar" aria-label="World progress" aria-valuemin={0} aria-valuemax={lessons.length} aria-valuenow={done} className="h-3 overflow-hidden rounded-full bg-ink/70">
              <div className="h-full rounded-full bg-gradient-to-r from-pipo-teal to-sun transition-all duration-500" style={{ width: `${(done / lessons.length) * 100}%` }} />
            </div>
          </div>
          <Link to={'/patterns?world='+id} className="world-notes-link">Review this chapter’s notes <span aria-hidden="true">↗</span></Link>
          {nextLesson && (
            <Button to={`/learn/${id}/${nextLesson.id}`} variant="sun" size="lg" className="mt-8">
              <Play className="size-5 fill-ink" aria-hidden="true" /> {done === 0 ? 'Start lesson 1' : `Continue: lesson ${nextLesson.id}`}
            </Button>
          )}
        </div>
      </section>

      <section className="px-6 pb-24">
        <ol className="mx-auto max-w-4xl space-y-4">
          {lessons.map((l) => {
            const isDone = progress.isLessonDone(id, l.id)
            const unlocked = progress.isLessonUnlocked(id, l.id)
            const inner = (
              <>
                <span className={`grid size-14 shrink-0 place-items-center rounded-2xl border-[3px] border-ink font-display text-2xl font-extrabold ${isDone ? 'bg-leaf text-[#0b4a28]' : unlocked ? 'bg-sun text-ink' : 'bg-slate-300 text-slate-500'}`}>
                  {isDone ? <Check className="size-7" aria-label="Completed" /> : unlocked ? (l.title.startsWith('Boss:') ? <Swords className="size-7"/> : l.id) : <Lock className="size-6" aria-label="Locked" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-xl font-extrabold text-ink">{l.title}</span>
                  <span className="block text-sm text-slate-600">{l.intro}</span>
                </span>
                <span className="hidden shrink-0 items-center gap-1.5 text-sm font-bold text-slate-500 sm:flex">
                  <Clock className="size-4" aria-hidden="true" /> {l.minutes} min
                </span>
              </>
            )
            return (
              <li key={l.id}>
                {unlocked ? (
                  <Link to={`/learn/${id}/${l.id}`} className={`panel flex items-center gap-4 p-4 transition-transform hover:-translate-y-0.5 ${l.title.startsWith("Boss:")?"boss-quest":""}`}>
                    {inner}
                  </Link>
                ) : (
                  <div className="panel flex items-center gap-4 p-4 opacity-70" aria-disabled="true">
                    {inner}
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      </section>
    </div>
  )
}
