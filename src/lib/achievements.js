import { modules } from '../data/curriculum'

// Trophies are derived from progress (never stored), so they cannot be faked from the browser.
// `snapshot` = { xp, exercises, lessonsDone, bestStreak, worldsDone }
const general = [
  { id: 'first', title: 'First spark', description: 'Pass your first exercise', icon: 'zap', test: (s) => s.exercises >= 1 },
  { id: 'lesson', title: 'Lesson learned', description: 'Finish a whole lesson', icon: 'book', test: (s) => s.lessonsDone >= 1 },
  { id: 'ten', title: 'On a roll', description: 'Pass 10 exercises', icon: 'flame', test: (s) => s.exercises >= 10 },
  { id: 'streak3', title: 'Three-day streak', description: 'Learn three days in a row', icon: 'flame', test: (s) => s.bestStreak >= 3 },
  { id: 'streak7', title: 'Week warrior', description: 'Learn seven days in a row', icon: 'trophy', test: (s) => s.bestStreak >= 7 },
  { id: 'fifty', title: 'Unstoppable', description: 'Pass 50 exercises', icon: 'rocket', test: (s) => s.exercises >= 50 },
  { id: 'xp1000', title: 'XP hoarder', description: 'Earn 1000 XP', icon: 'star', test: (s) => s.xp >= 1000 },
]

const worldTrophies = modules.map((m) => ({
  id: `world-${m.id}`,
  title: `${m.world} cleared`,
  description: `Finish every lesson in ${m.world}`,
  icon: 'map',
  test: (s) => Boolean(s.worldsDone[m.id]),
}))

export const ACHIEVEMENTS = [...general, ...worldTrophies]
