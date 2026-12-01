// A tiny, safe interpreter for the Code Quest mini-game.
// It understands Python-style calls and `for i in range(n):` loops – nothing else is ever executed.
export class PipoError extends Error {
  constructor(message, line) {
    super(message)
    this.line = line
  }
}

const COMMANDS = ['move', 'turn_left', 'turn_right']
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]]
const MAX_STEPS = 150

function distance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]
    row[0] = i
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j]
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1))
      prev = tmp
    }
  }
  return row[b.length]
}

function suggest(name) {
  const best = COMMANDS.map((c) => [c, distance(name.toLowerCase(), c)]).sort((x, y) => x[1] - y[1])[0]
  return best[1] <= 3 ? best[0] : null
}

export function parse(source) {
  const lines = source.split('\n')
  const root = []
  const frames = [{ indent: 0, body: root }]
  let pending = null

  for (let i = 0; i < lines.length; i++) {
    const lineNo = i + 1
    const raw = lines[i].replace(/\t/g, '    ').replace(/\s+$/, '')
    const text = raw.trim()
    if (!text || text.startsWith('#')) continue
    const indent = raw.length - raw.trimStart().length

    if (pending) {
      if (indent <= pending.indent) throw new PipoError('A "for" line needs an indented line under it.', pending.line)
      frames.push({ indent, body: pending.node.body })
      pending = null
    } else {
      while (frames.length > 1 && indent < frames[frames.length - 1].indent) frames.pop()
      if (indent !== frames[frames.length - 1].indent) {
        throw new PipoError('This line is indented differently from the lines around it.', lineNo)
      }
    }
    const top = frames[frames.length - 1]

    const loop = text.match(/^for\s+[A-Za-z_]\w*\s+in\s+range\(\s*(\d+)\s*\)\s*:$/)
    if (loop) {
      const count = Number(loop[1])
      if (count < 1 || count > 30) throw new PipoError('Pick a loop count between 1 and 30.', lineNo)
      const node = { type: 'for', count, body: [], line: lineNo }
      top.body.push(node)
      pending = { node, indent, line: lineNo }
      continue
    }
    if (/^for\b/.test(text)) throw new PipoError('Write loops like this:  for i in range(3):', lineNo)

    const call = text.match(/^(?:pipo\.)?([A-Za-z_]\w*)\s*\(\s*\)$/)
    if (!call) throw new PipoError('I can\u2019t read this line. Commands look like move()', lineNo)
    if (!COMMANDS.includes(call[1])) {
      const near = suggest(call[1])
      throw new PipoError(
        near
          ? `I don\u2019t know \u201C${call[1]}()\u201D. Did you mean ${near}()?`
          : `I don\u2019t know \u201C${call[1]}()\u201D. Try move(), turn_left() or turn_right().`,
        lineNo,
      )
    }
    top.body.push({ type: 'call', name: call[1], line: lineNo })
  }
  if (pending) throw new PipoError('A "for" line needs an indented line under it.', pending.line)
  return root
}

export function usesLoop(nodes) {
  return nodes.some((n) => n.type === 'for')
}

export function flatten(nodes, out = []) {
  for (const n of nodes) {
    if (n.type === 'call') out.push({ name: n.name, line: n.line })
    else for (let i = 0; i < n.count; i++) flatten(n.body, out)
    if (out.length > MAX_STEPS) throw new PipoError('That is a lot of steps! Try a shorter program.', n.line)
  }
  return out
}

export function simulate(level, steps) {
  let { x, y, dir } = level.start
  const frames = [{ x, y, dir }]
  let blocked = null
  for (const s of steps) {
    if (s.name === 'move') {
      const nx = x + DIRS[dir][0]
      const ny = y + DIRS[dir][1]
      const outside = nx < 0 || ny < 0 || nx >= level.w || ny >= level.h
      const rock = level.rocks.some((r) => r.x === nx && r.y === ny)
      if (outside || rock) {
        frames.push({ x, y, dir, bump: true })
        blocked = { line: s.line, reason: rock ? 'a rock' : 'the edge of the island' }
        break
      }
      x = nx
      y = ny
    } else if (s.name === 'turn_left') dir = (dir + 3) % 4
    else dir = (dir + 1) % 4
    frames.push({ x, y, dir })
  }
  return { frames, blocked, reached: !blocked && x === level.goal.x && y === level.goal.y, final: { x, y } }
}

export function runProgram(level, source) {
  const ast = parse(source)
  const steps = flatten(ast)
  return { ...simulate(level, steps), usedLoop: usesLoop(ast), stepCount: steps.length }
}
