import { useCallback, useMemo, useRef, useState } from 'react'
import { ProgressContext } from './ProgressContext'
import { useAuth } from './useAuth'
import { getLessons } from '../data/lessons'
import { applyExercise, emptyProgress, liveStreak, todayString } from '../lib/progress'

// Progress is stored in this browser's localStorage, per account.
// To sync across devices, replace load()/save() with API calls to your backend.
const load = (key, today) => {
  try {
    const raw = localStorage.getItem(key)
    const state = raw ? { ...emptyProgress(), ...JSON.parse(raw) } : emptyProgress()
    return { ...state, streak: liveStreak(state, today) }
  } catch {
    return emptyProgress()
  }
}

const save = (key, state) => {
  try {
    localStorage.setItem(key, JSON.stringify(state))
  } catch {
    /* storage unavailable – progress lasts for this visit only */
  }
}

function ProgressStore({ storageKey, children }) {
  const [state, setState] = useState(() => load(storageKey, todayString()))
  const stateRef = useRef(state)

  const completeExercise = useCallback(
    (worldId, lessonNo, exerciseId) => {
      const lesson = getLessons(worldId)?.[lessonNo - 1]
      if (!lesson) return { xpGained: 0, lessonCompleted: false }
      const result = applyExercise(stateRef.current, {
        lessonKey: `${worldId}-${lessonNo}`,
        exerciseId,
        lessonExerciseIds: lesson.exercises.map((e) => e.id),
        today: todayString(),
      })
      stateRef.current = result.state
      setState(result.state)
      save(storageKey, result.state)
      return { xpGained: result.xpGained, lessonCompleted: result.lessonCompleted }
    },
    [storageKey],
  )

  const value = useMemo(() => {
    const isExerciseDone = (id) => Boolean(state.exercises[id])
    const isLessonDone = (worldId, lessonNo) => Boolean(state.lessons[`${worldId}-${lessonNo}`])
    const isLessonUnlocked = (worldId, lessonNo) => lessonNo === 1 || isLessonDone(worldId, lessonNo - 1)
    const worldLessonsDone = (worldId) => (getLessons(worldId) ?? []).filter((l) => isLessonDone(worldId, l.id)).length
    const lessonsDone = Object.keys(state.lessons).length
    return { xp: state.xp, streak: state.streak, lessonsDone, isExerciseDone, isLessonDone, isLessonUnlocked, worldLessonsDone, completeExercise }
  }, [state, completeExercise])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export default function ProgressProvider({ children }) {
  const { user } = useAuth()
  const storageKey = `pipo.progress.v1.${user?.email ?? 'guest'}`
  // Remount the store when the learner changes so each account sees its own progress
  return (
    <ProgressStore key={storageKey} storageKey={storageKey}>
      {children}
    </ProgressStore>
  )
}
