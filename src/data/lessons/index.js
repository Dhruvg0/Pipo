import { world1Lessons } from './world1.js'

// Worlds that have real lesson content. Add new worlds here as you write them.
const worlds = { 1: world1Lessons }

export const getLessons = (worldId) => worlds[worldId] ?? null
export const hasLessons = (worldId) => Boolean(worlds[worldId])
