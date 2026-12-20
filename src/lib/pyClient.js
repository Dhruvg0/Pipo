// Talks to the Python worker. Restarts it automatically if learner code runs too long (infinite loop).
export class PyTimeoutError extends Error {}

let worker = null
let ready = null
let nextId = 1
const pending = new Map()

function spawn() {
  worker = new Worker(new URL('./pyWorker.js', import.meta.url), { type: 'module' })
  worker.onmessage = ({ data }) => {
    const p = pending.get(data.id)
    if (!p) return
    pending.delete(data.id)
    clearTimeout(p.timer)
    if (data.ok) p.resolve(data.result)
    else p.reject(new Error(data.error))
  }
  worker.onerror = (e) => {
    for (const [id, p] of pending) {
      clearTimeout(p.timer)
      p.reject(new Error(e.message || 'The Python worker crashed.'))
      pending.delete(id)
    }
    worker = null
    ready = null
  }
}

function kill() {
  worker?.terminate()
  worker = null
  ready = null
}

function call(type, payload, timeoutMs = 0) {
  if (!worker) spawn()
  return new Promise((resolve, reject) => {
    const id = nextId++
    const timer = timeoutMs
      ? setTimeout(() => {
          pending.delete(id)
          kill()
          reject(new PyTimeoutError('Your code ran for too long. Is there a loop that never ends?'))
        }, timeoutMs)
      : null
    pending.set(id, { resolve, reject, timer })
    worker.postMessage({ id, type, payload })
  })
}

export function preloadPython() {
  if (!worker) ready = null
  ready ??= call('init', {})
  return ready
}

export async function runCode(code, inputs = [], files = {}) {
  await preloadPython()
  return call('run', { code, inputs, files }, 8000)
}

export async function checkCode(code, checks, files = {}) {
  await preloadPython()
  return call('check', { code, checks, files }, 12000)
}
