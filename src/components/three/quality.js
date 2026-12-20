// Pick a graphics tier. Phones and weak devices skip heavy effects. Override with ?quality=low or ?quality=high
export function detectQuality() {
  const forced = new URLSearchParams(window.location.search).get('quality')
  if (forced === 'low' || forced === 'high') return forced
  const small = window.matchMedia('(max-width: 767px)').matches
  const cores = navigator.hardwareConcurrency ?? 4
  const memory = navigator.deviceMemory ?? 8
  return small || cores <= 2 || memory <= 2 ? 'low' : 'high'
}
