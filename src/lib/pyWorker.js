// Runs Python (Pyodide) off the main thread so the page never freezes.
import { evaluate, runOnce } from './pyChecks.js'

let pyodidePromise = null

function getPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      const base = new URL(`${import.meta.env.BASE_URL}pyodide/`, self.location.origin).href
      const { loadPyodide } = await import(/* @vite-ignore */ `${base}pyodide.mjs`)
      return loadPyodide({ indexURL: base })
    })()
  }
  return pyodidePromise
}

self.onmessage = async ({ data }) => {
  const { id, type, payload } = data
  try {
    const py = await getPyodide()
    if (type === 'init') self.postMessage({ id, ok: true, result: true })
    else if (type === 'run') self.postMessage({ id, ok: true, result: runOnce(py, payload.code, { inputs: payload.inputs, files: payload.files }) })
    else if (type === 'check') self.postMessage({ id, ok: true, result: evaluate(py, payload.code, payload.checks, payload.files) })
  } catch (e) {
    self.postMessage({ id, ok: false, error: String(e?.message ?? e) })
  }
}
