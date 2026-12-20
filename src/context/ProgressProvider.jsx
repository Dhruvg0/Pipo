import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ProgressContext } from './ProgressContext'
import { useAuth } from './useAuth'
import { worlds, getLessons } from '../data/lessons'
import { deriveProgress, todayString } from '../lib/progress'
import { loadCompletions, saveCompletion } from '../lib/progressStore'

function ProgressStore({ userId, children }) {
  const user = useMemo(() => userId ? { id: userId } : null, [userId])
  const [state, setState] = useState({ loading: Boolean(user), completions: {}, syncError: false })
  const ref = useRef(state.completions)

  useEffect(() => {
    if (!user) return
    let alive = true
    loadCompletions(user)
      .then((completions) => {
        if (!alive) return
        ref.current = completions
        setState({ loading: false, completions, syncError: false })
      })
      .catch(() => alive && setState({ loading: false, completions: {}, syncError: true }))
    return () => {
      alive = false
    }
  }, [user])

  const derived = useMemo(() => deriveProgress(state.completions, worlds, todayString()), [state.completions])

  const completeExercise = useCallback(
    (worldId, lessonNo, exerciseId) => {
      if (ref.current[exerciseId]) return { xpGained: 0, lessonCompleted: false }
      const before = deriveProgress(ref.current, worlds)
      const next = { ...ref.current, [exerciseId]: new Date().toISOString() }
      const after = deriveProgress(next, worlds)
      ref.current = next
      setState((s) => ({ ...s, completions: next }))
      saveCompletion(user, exerciseId, next).catch(() => setState((s) => ({ ...s, syncError: true })))
      return { xpGained: after.xp - before.xp, lessonCompleted: after.lessonsDone > before.lessonsDone }
    },
    [user],
  )

  const value = useMemo(() => {
    const isExerciseDone = (id) => Boolean(state.completions[id])
    const isLessonDone = (worldId, lessonNo) => Boolean(derived.lessons[`${worldId}-${lessonNo}`])
    const isLessonUnlocked = (worldId, lessonNo) => lessonNo === 1 || isLessonDone(worldId, lessonNo - 1)
    const worldLessonsDone = (worldId) => (getLessons(worldId) ?? []).filter((l) => isLessonDone(worldId, l.id)).length
    const isWorldUnlocked = (worldId) => {
      if (worldId === 1) return true
      const previous = getLessons(worldId - 1)
      return Boolean(previous) && worldLessonsDone(worldId - 1) === previous.length
    }
    return {
      loading: state.loading,
      syncError: state.syncError,
      xp: derived.xp,
      streak: derived.streak,
      lessonsDone: derived.lessonsDone,
      exercisesDone: derived.exercises,
      bestStreak: derived.bestStreak,
      worldsDone: derived.worldsDone,
      isExerciseDone,
      isLessonDone,
      isLessonUnlocked,
      isWorldUnlocked,
      worldLessonsDone,
      completeExercise,
    }
  }, [state, derived, completeExercise])

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export default function ProgressProvider({ children }) {
  const { user } = useAuth()
  // Remount when the learner changes so each account only ever sees its own progress
  return (
    <ProgressStore key={user?.id ?? 'guest'} userId={user?.id}>
      {children}
    </ProgressStore>
  )
}
