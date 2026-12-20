import { world1Lessons } from './world1.js'
import { world2Lessons } from './world2.js'
import { world3Lessons } from './world3.js'
import { world4Lessons } from './world4.js'
import { world5Lessons } from './world5.js'

import { expansionWorlds } from './expansion.js'

// Worlds that have real lesson content. Add new worlds here as you write them.
export const worlds = { 1: world1Lessons, 2: world2Lessons, 3: world3Lessons, 4: world4Lessons, 5: world5Lessons, ...expansionWorlds }

export const getLessons = (worldId) => worlds[worldId] ?? null
export const hasLessons = (worldId) => Boolean(worlds[worldId])
