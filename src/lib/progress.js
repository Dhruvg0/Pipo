// Progress is DERIVED from a map of completions { exerciseId: ISO timestamp }.
// XP, streaks and finished lessons are never stored, so they cannot be edited by a learner.
export const XP_PER_EXERCISE = 15
export const XP_PER_LESSON = 20

export function todayString(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const dayBefore = (day) => {
  const [y, m, d] = day.split('-').map(Number)
  return todayString(new Date(y, m - 1, d - 1))
}

export function deriveProgress(completions, worlds, today = todayString()) {
  let exercises = 0
  const lessons = {}
  for (const [worldId, list] of Object.entries(worlds)) {
    for (const lesson of list) {
      const done = lesson.exercises.filter((e) => completions[e.id]).length
      exercises += done
      if (done === lesson.exercises.length) lessons[`${worldId}-${lesson.id}`] = true
    }
  }
  const lessonsDone = Object.keys(lessons).length
  const worldsDone = {}
  for (const [worldId, list] of Object.entries(worlds)) {
    worldsDone[worldId] = list.every((lesson) => lessons[`${worldId}-${lesson.id}`])
  }

  const days = new Set(Object.values(completions).map((t) => todayString(new Date(t))))
  let cursor = days.has(today) ? today : days.has(dayBefore(today)) ? dayBefore(today) : null
  let streak = 0
  while (cursor && days.has(cursor)) {
    streak++
    cursor = dayBefore(cursor)
  }

  // Longest run of consecutive active days ever
  let bestStreak = 0
  let run = 0
  let previous = null
  for (const day of [...days].sort()) {
    const [y, m, d] = day.split('-').map(Number)
    const t = Date.UTC(y, m - 1, d) / 86400000
    run = previous !== null && t - previous === 1 ? run + 1 : 1
    bestStreak = Math.max(bestStreak, run)
    previous = t
  }

  return { xp: exercises * XP_PER_EXERCISE + lessonsDone * XP_PER_LESSON, streak, bestStreak, lessons, lessonsDone, worldsDone, exercises }
}
