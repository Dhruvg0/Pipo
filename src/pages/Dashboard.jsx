import { Flame, Star, BookOpen } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import { useProgress } from '../context/useProgress'
import { getLessons } from '../data/lessons'
import Button from '../components/ui/Button'
import { totals } from '../data/curriculum'
import WorldMap from '../components/home/WorldMap'
import Mascot from '../components/ui/Mascot'

export default function Dashboard() {
  const { user } = useAuth()
  const progress = useProgress()
  const lessons = getLessons(1)
  const worldOneDone = progress.worldLessonsDone(1) === lessons.length
  const nextLesson = lessons.find((l) => !progress.isLessonDone(1, l.id))
  const summary = [
    { icon: Star, label: 'Total XP', value: String(progress.xp), color: 'bg-sun' },
    { icon: Flame, label: 'Day streak', value: String(progress.streak), color: 'bg-pipo-pink' },
    { icon: BookOpen, label: 'Lessons done', value: `${progress.lessonsDone} / ${totals.lessons}`, color: 'bg-pipo-teal' },
  ]
  return (
    <div className="pt-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-center gap-5">
          <Mascot className="w-20 shrink-0" />
          <div>
            <h1 className="text-3xl font-extrabold sm:text-5xl">Welcome, {user.username}!</h1>
            <p className="mt-1 text-slate-300">{progress.lessonsDone === 0 ? 'Your adventure starts on the first island.' : 'Ready for your next challenge?'}</p>
            <Button to={nextLesson ? `/learn/1/${nextLesson.id}` : '/learn/1'} variant="sun" className="mt-4">
              {progress.lessonsDone === 0 ? 'Start learning' : nextLesson ? `Continue lesson ${nextLesson.id}` : 'Review World 1'}
            </Button>
          </div>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {summary.map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="panel flex items-center gap-4 p-5">
              <span className={`grid size-14 place-items-center rounded-2xl border-[3px] border-ink ${color}`}>
                <Icon className="size-7 text-ink" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-3xl font-extrabold leading-none text-ink">{value}</p>
                <p className="mt-1 text-sm font-semibold text-slate-600">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-14">
        <WorldMap unlockedCount={worldOneDone ? 2 : 1} showHeading={false} />
      </div>
    </div>
  )
}
