// Pure progress logic (XP, streaks, completion) so it is easy to test and swap for a backend.
export const XP_PER_EXERCISE = 15
export const XP_PER_LESSON = 20

export const emptyProgress = () => ({ xp: 0, streak: 0, lastActive: null, exercises: {}, lessons: {} })

export function todayString(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function dayBefore(day) {
  const [y, m, d] = day.split('-').map(Number)
  return todayString(new Date(y, m - 1, d - 1))
}

// A streak is only "alive" if the learner was active today or yesterday
export function liveStreak(state, today) {
  if (!state.lastActive) return 0
  return state.lastActive === today || state.lastActive === dayBefore(today) ? state.streak : 0
}

export function applyExercise(state, { lessonKey, exerciseId, lessonExerciseIds, today }) {
  if (state.exercises[exerciseId]) return { state, xpGained: 0, lessonCompleted: false }

  const exercises = { ...state.exercises, [exerciseId]: true }
  let xpGained = XP_PER_EXERCISE
  const lessonCompleted = !state.lessons[lessonKey] && lessonExerciseIds.every((id) => exercises[id])
  const lessons = lessonCompleted ? { ...state.lessons, [lessonKey]: true } : state.lessons
  if (lessonCompleted) xpGained += XP_PER_LESSON

  let streak = state.streak
  if (state.lastActive !== today) streak = state.lastActive === dayBefore(today) ? state.streak + 1 : 1

  return {
    state: { xp: state.xp + xpGained, streak, lastActive: today, exercises, lessons },
    xpGained,
    lessonCompleted,
  }
}
