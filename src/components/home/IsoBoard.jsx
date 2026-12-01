// Isometric 3D-style board drawn in SVG. dir: 0 east, 1 south, 2 west, 3 north.
const TW = 76
const TH = 38
const D = 16
const proj = (x, y) => ({ x: ((x - y) * TW) / 2, y: ((x + y) * TH) / 2 })
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]]

const starPoints = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 === 0 ? 14 : 6
  const a = (Math.PI / 5) * i - Math.PI / 2
  return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`
}).join(' ')

function Rock({ cx, cy }) {
  return (
    <g transform={`translate(${cx} ${cy + 2})`}>
      <ellipse cx="0" cy="5" rx="17" ry="7" fill="#000" opacity="0.25" />
      <path d="M-16 4 L-10 -12 L3 -17 L16 -7 L14 5 L0 10Z" fill="#8b93a8" stroke="#586079" strokeWidth="2" strokeLinejoin="round" />
      <path d="M-10 -12 L3 -17 L7 -7 L-4 -3Z" fill="#b4bacb" />
    </g>
  )
}

export default function IsoBoard({ level, pipo, status, bump }) {
  const { w, h, rocks, goal } = level
  const pad = 22
  const top = 62
  const ox = (h * TW) / 2 + pad
  const width = ((w + h) * TW) / 2 + pad * 2
  const height = ((w + h) * TH) / 2 + D + top + pad
  const center = (x, y) => {
    const p = proj(x, y)
    return { cx: ox + p.x, cy: top + p.y + TH / 2 }
  }

  const tiles = []
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) tiles.push({ x, y })
  tiles.sort((a, b) => a.x + a.y - (b.x + b.y))

  const pc = center(pipo.x, pipo.y)
  const pDepth = pipo.x + pipo.y
  const [dx, dy] = DIRS[pipo.dir]
  const ex = (dx - dy) * 2.2
  const ey = (dx + dy) * 1.1
  const goalC = center(goal.x, goal.y)
  const won = status === 'won'

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="mx-auto h-auto w-full" role="img"
      aria-label={`Isometric board, ${w} by ${h}. Pipo is at column ${pipo.x + 1}, row ${pipo.y + 1}. The star is at column ${goal.x + 1}, row ${goal.y + 1}.`}>
      {tiles.map(({ x, y }) => {
        const p = proj(x, y)
        const X = ox + p.x
        const Y = top + p.y
        const isGoal = x === goal.x && y === goal.y
        const topFill = isGoal ? '#ffe08a' : (x + y) % 2 ? '#43d17b' : '#52dc87'
        return (
          <g key={`${x}-${y}`}>
            <polygon points={`${X - TW / 2},${Y + TH / 2} ${X},${Y + TH} ${X},${Y + TH + D} ${X - TW / 2},${Y + TH / 2 + D}`} fill="#9a5f33" />
            <polygon points={`${X + TW / 2},${Y + TH / 2} ${X},${Y + TH} ${X},${Y + TH + D} ${X + TW / 2},${Y + TH / 2 + D}`} fill="#7a4726" />
            <polygon points={`${X},${Y} ${X + TW / 2},${Y + TH / 2} ${X},${Y + TH} ${X - TW / 2},${Y + TH / 2}`} fill={topFill} stroke="#2a9e5c" strokeWidth="1" strokeOpacity="0.5" />
          </g>
        )
      })}

      <g transform={`translate(${goalC.cx} ${goalC.cy - 16})`}>
        <ellipse cx="0" cy="16" rx="12" ry="5" fill="#b87a08" opacity="0.35" />
        <g className="anim-float">
          <polygon points={starPoints} fill="#ffc14d" stroke="#b87a08" strokeWidth="2.5" strokeLinejoin="round" />
        </g>
      </g>

      <g>{rocks.filter((r) => r.x + r.y < pDepth).map((r) => <Rock key={`${r.x}-${r.y}`} {...center(r.x, r.y)} />)}</g>

      <g style={{ transform: `translate(${pc.cx}px, ${pc.cy}px)`, transition: 'transform 380ms cubic-bezier(.3,.7,.3,1)' }}>
        <g className={bump ? 'anim-shake' : won ? 'anim-hop' : ''}>
          <ellipse cx="0" cy="3" rx="16" ry="7" fill="#000" opacity="0.28" />
          <ellipse cx="0" cy="-2" rx="14" ry="5.5" fill="none" stroke="#ffc14d" strokeWidth="5" />
          <ellipse cx="0" cy="-17" rx="16" ry="18" fill="#2dd4bf" stroke="#0e8f80" strokeWidth="3" />
          <ellipse cx="0" cy="-10" rx="9.5" ry="9" fill="#a7f3e6" />
          <circle cx="-5.5" cy="-20" r="4.8" fill="#fff" />
          <circle cx="5.5" cy="-20" r="4.8" fill="#fff" />
          <circle cx={-5.5 + ex} cy={-20 + ey} r="2.4" fill="#0b1026" />
          <circle cx={5.5 + ex} cy={-20 + ey} r="2.4" fill="#0b1026" />
          {won || status === 'idle' ? (
            <path d="M-5 -10q5 5 10 0" fill="none" stroke="#0b1026" strokeWidth="2.4" strokeLinecap="round" />
          ) : (
            <ellipse cx="0" cy="-9" rx="2.6" ry="2" fill="#0b1026" />
          )}
        </g>
      </g>

      <g>{rocks.filter((r) => r.x + r.y > pDepth).map((r) => <Rock key={`${r.x}-${r.y}`} {...center(r.x, r.y)} />)}</g>
    </svg>
  )
}
