// Tiny synthesized sound effects (no audio files). Off by default; the learner opts in.
const KEY = 'pipo.sound'
let ctx = null

export function isSoundEnabled() {
  try {
    return localStorage.getItem(KEY) === 'on'
  } catch {
    return false
  }
}

export function setSoundEnabled(on) {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off')
  } catch {
    /* storage unavailable */
  }
  if (on) play('toggle', true)
}

function tone(freq, at, duration, type = 'sine', volume = 0.07) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration)
  osc.connect(gain).connect(ctx.destination)
  osc.start(at)
  osc.stop(at + duration + 0.03)
}

export function play(name, force = false) {
  if (!force && !isSoundEnabled()) return
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return
  ctx ??= new AudioCtx()
  if (ctx.state === 'suspended') ctx.resume()
  const t = ctx.currentTime
  if (name === 'pass') [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, t + i * 0.08, 0.2, 'triangle'))
  else if (name === 'fail') {
    tone(240, t, 0.12, 'square', 0.04)
    tone(190, t + 0.12, 0.2, 'square', 0.04)
  } else if (name === 'levelup') [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, t + i * 0.1, 0.3, 'triangle', 0.08))
  else if (name === 'toggle') tone(660, t, 0.1, 'sine', 0.06)
}
