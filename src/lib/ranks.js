// Ranks are derived from XP, so they cannot be edited directly.
export const RANKS = [
  { name: 'Newbie', xp: 0, color: '#94a3b8' },
  { name: 'Explorer', xp: 100, color: '#2dd4bf' },
  { name: 'Coder', xp: 300, color: '#6ee7a0' },
  { name: 'Wizard', xp: 700, color: '#ffc14d' },
  { name: 'Architect', xp: 1200, color: '#ff6eb4' },
  { name: 'Pipo Master', xp: 2000, color: '#a5b4fc' },
  { name: 'Algorithm Knight', xp: 2800, color: '#78ccfc' },
  { name: 'Quest Champion', xp: 3700, color: '#ed96e8' },
  { name: 'Grandmaster', xp: 4700, color: '#ffcd76' },
]

export function rankFor(xp) {
  let index = 0
  RANKS.forEach((r, i) => {
    if (xp >= r.xp) index = i
  })
  const rank = RANKS[index]
  const next = RANKS[index + 1] ?? null
  const progress = next ? (xp - rank.xp) / (next.xp - rank.xp) : 1
  return { rank, next, progress, index }
}
