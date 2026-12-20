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
// Each run happens in its own empty temporary folder, so files made by one run (or one test)
// never leak into another. `files` pre-creates files ({ 'notes.txt': 'text' }) before the code runs.
export function runOnce(pyodide, code, { inputs = [], assertCode = '', files = {} } = {}) {
  let out = ''
  pyodide.setStdout({ write: (buf) => { out += decoder.decode(buf); return buf.length } })
  pyodide.setStderr({ write: (buf) => buf.length })
  let i = 0
  pyodide.setStdin({ stdin: () => (i < inputs.length ? inputs[i++] : undefined) })
  pyodide.runPython('import os, tempfile, shutil\n_pipo_old = os.getcwd()\n_pipo_tmp = tempfile.mkdtemp()\nos.chdir(_pipo_tmp)')
  const dir = pyodide.runPython('_pipo_tmp')
  for (const [name, content] of Object.entries(files)) pyodide.FS.writeFile(`${dir}/${name}`, content)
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
  try {
    pyodide.runPython('os.chdir(_pipo_old)\nshutil.rmtree(_pipo_tmp, ignore_errors=True)')
  } catch {
    /* nothing to clean up */
  }
  return { out, error, assertError }
}

// Replace (or add) variable assignments so one program can be tested with several values.
// e.g. set: { score: '30' } turns "score = 72" into "score = 30" before running.
function applySet(code, set) {
  let out = code
  for (const [name, literal] of Object.entries(set)) {
    const re = new RegExp(`^${name}\\s*=(?!=).*$`, 'm')
    out = re.test(out) ? out.replace(re, `${name} = ${literal}`) : `${name} = ${literal}\n${out}`
  }
  return out
}

const describeInputs = (c) => {
  const parts = []
  if (c.set) parts.push(Object.entries(c.set).map(([k, v]) => `${k} = ${v}`).join(', '))
  if (c.inputs?.length) parts.push(`input ${c.inputs.map((x) => `\u201C${x}\u201D`).join(', ')}`)
  return parts.length ? `With ${parts.join(' and ')}: ` : ''
}

const show = (text) => (text === '' ? 'nothing' : `\u201C${text.split('\n').join(' \u21B5 ')}\u201D`)

// baseFiles: files every check can see (the exercise's sample files); a check's own `files` override them
export function evaluate(pyodide, code, checks, baseFiles = {}) {
  const results = []
  for (const c of checks) {
    if (c.type === 'source') {
      const ok = new RegExp(c.pattern).test(code)
      results.push({ label: c.label, passed: ok, detail: ok ? null : c.message })
    } else if (c.type === 'output') {
      const r = runOnce(pyodide, c.set ? applySet(code, c.set) : code, { inputs: c.inputs, files: { ...baseFiles, ...c.files } })
      if (r.error) {
        results.push({ label: c.label, passed: false, detail: describeError(r.error) })
        continue
      }
      const got = normalize(r.out)
      const want = normalize(c.expected)
      const mode = c.match ?? 'exact'
      const ok = mode === 'exact' ? got === want : mode === 'endsWith' ? got.endsWith(want) : got.includes(want)
      const prefix = describeInputs(c)
      results.push({
        label: c.label,
        passed: ok,
        detail: ok ? null : `${prefix}expected ${show(want)} but your program printed ${show(got)}.`,
      })
    } else if (c.type === 'assert') {
      const r = runOnce(pyodide, c.set ? applySet(code, c.set) : code, { inputs: c.inputs, assertCode: c.code, files: { ...baseFiles, ...c.files } })
      if (r.error) results.push({ label: c.label, passed: false, detail: describeError(r.error) })
      else if (r.assertError) {
        const text = r.assertError.message.replace(/^AssertionError:\s*/, '')
        results.push({ label: c.label, passed: false, detail: text })
      } else results.push({ label: c.label, passed: true, detail: null })
    }
  }
  return { passed: results.length > 0 && results.every((r) => r.passed), results }
}
