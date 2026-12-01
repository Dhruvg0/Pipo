// Pure helpers that run learner code on a Pyodide instance and grade it.
// Used by the web worker (browser) and by scripts/verify-lessons.mjs (Node).
const decoder = new TextDecoder()

export function parseError(err) {
  const msg = String(err?.message ?? err)
  const lines = msg.split('\n').map((l) => l.trimEnd()).filter(Boolean)
  const message = lines[lines.length - 1] ?? 'Error'
  const matches = [...msg.matchAll(/File "<exec>", line (\d+)/g)]
  const line = matches.length ? Number(matches[matches.length - 1][1]) : null
  return { message, line }
}

export function describeError(error) {
  if (error.message.startsWith('EOFError')) {
    return 'Your program asked for input() more times than expected.'
  }
  return error.line ? `${error.message} (line ${error.line})` : error.message
}

export function normalize(text) {
  return text.split('\n').map((l) => l.trimEnd()).join('\n').trim()
}

// Run code in a fresh namespace. Optionally run assertion code in the same namespace afterwards.
export function runOnce(pyodide, code, { inputs = [], assertCode = '' } = {}) {
  let out = ''
  pyodide.setStdout({ write: (buf) => { out += decoder.decode(buf); return buf.length } })
  pyodide.setStderr({ write: (buf) => buf.length })
  let i = 0
  pyodide.setStdin({ stdin: () => (i < inputs.length ? inputs[i++] : undefined) })
  const ns = pyodide.globals.get('dict')()
  let error = null
  let assertError = null
  try {
    pyodide.runPython(code, { globals: ns })
  } catch (e) {
    error = parseError(e)
  }
  if (!error && assertCode) {
    try {
      pyodide.runPython(assertCode, { globals: ns })
    } catch (e) {
      assertError = parseError(e)
    }
  }
  ns.destroy()
  return { out, error, assertError }
}

const show = (text) => (text === '' ? 'nothing' : `\u201C${text.split('\n').join(' \u21B5 ')}\u201D`)

export function evaluate(pyodide, code, checks) {
  const results = []
  for (const c of checks) {
    if (c.type === 'source') {
      const ok = new RegExp(c.pattern).test(code)
      results.push({ label: c.label, passed: ok, detail: ok ? null : c.message })
    } else if (c.type === 'output') {
      const r = runOnce(pyodide, code, { inputs: c.inputs })
      if (r.error) {
        results.push({ label: c.label, passed: false, detail: describeError(r.error) })
        continue
      }
      const got = normalize(r.out)
      const want = normalize(c.expected)
      const mode = c.match ?? 'exact'
      const ok = mode === 'exact' ? got === want : mode === 'endsWith' ? got.endsWith(want) : got.includes(want)
      const prefix = c.inputs?.length ? `With input ${c.inputs.map((x) => `\u201C${x}\u201D`).join(', ')}: ` : ''
      results.push({
        label: c.label,
        passed: ok,
        detail: ok ? null : `${prefix}expected ${show(want)} but your program printed ${show(got)}.`,
      })
    } else if (c.type === 'assert') {
      const r = runOnce(pyodide, code, { inputs: c.inputs, assertCode: c.code })
      if (r.error) results.push({ label: c.label, passed: false, detail: describeError(r.error) })
      else if (r.assertError) {
        const text = r.assertError.message.replace(/^AssertionError:\s*/, '')
        results.push({ label: c.label, passed: false, detail: text })
      } else results.push({ label: c.label, passed: true, detail: null })
    }
  }
  return { passed: results.length > 0 && results.every((r) => r.passed), results }
}
