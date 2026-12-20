// Where completions are saved. Supabase accounts use the database; demo mode uses localStorage.
import { authMode, supabase } from './supabase'

const demoKey = (user) => `pipo.demo.completions.${user.id}`

export async function loadCompletions(user) {
  if (authMode === 'supabase') {
    const { data, error } = await supabase.from('exercise_completions').select('exercise_id, completed_at')
    if (error) throw error
    return Object.fromEntries(data.map((r) => [r.exercise_id, r.completed_at]))
  }
  try {
    return JSON.parse(localStorage.getItem(demoKey(user)) ?? '{}')
  } catch {
    return {}
  }
}

export async function saveCompletion(user, exerciseId, completions) {
  if (authMode === 'supabase') {
    // Only exercise_id is sent. The database fills in user_id and the timestamp (see supabase/schema.sql).
    const { error } = await supabase.from('exercise_completions').insert({ exercise_id: exerciseId })
    if (error && error.code !== '23505') throw error // 23505 = already saved, which is fine
    return
  }
  try {
    localStorage.setItem(demoKey(user), JSON.stringify(completions))
  } catch {
    /* storage unavailable */
  }
}
