// Tiny Python syntax highlighter (good enough for lesson snippets).
const KEYWORDS = new Set(['if', 'elif', 'else', 'for', 'while', 'in', 'def', 'return', 'import', 'from', 'and', 'or', 'not', 'True', 'False', 'None', 'is'])
const BUILTINS = new Set(['print', 'input', 'int', 'float', 'str', 'len', 'type', 'round', 'range', 'bool'])
const TOKEN = /(#[^\n]*)|("""[\s\S]*?"""|f?"(?:\\.|[^"\\\n])*"|f?'(?:\\.|[^'\\\n])*')|(\b\d+\.?\d*\b)|(\b[A-Za-z_]\w*\b)|([\s\S])/g

export function highlight(code) {
  const out = []
  for (const m of code.matchAll(TOKEN)) {
    if (m[1]) out.push({ type: 'comment', text: m[1] })
    else if (m[2]) out.push({ type: 'string', text: m[2] })
    else if (m[3]) out.push({ type: 'number', text: m[3] })
    else if (m[4]) out.push({ type: KEYWORDS.has(m[4]) ? 'keyword' : BUILTINS.has(m[4]) ? 'builtin' : 'plain', text: m[4] })
    else out.push({ type: 'plain', text: m[5] })
  }
  return out
}
