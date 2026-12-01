const colors = ['#ffc14d', '#2dd4bf', '#ff6eb4', '#6ee7a0', '#ff7a59', '#ffffff']

// Deterministic "random" so renders stay pure
const rand = (i, salt) => {
  const v = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453
  return v - Math.floor(v)
}

export default function Confetti({ count = 36 }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-20 h-full overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="absolute top-0 block h-3 w-2 rounded-[2px]"
          style={{
            left: `${rand(i, 1) * 100}%`,
            background: colors[i % colors.length],
            '--dx': `${(rand(i, 2) - 0.5) * 120}px`,
            '--rot': `${(rand(i, 3) - 0.5) * 900}deg`,
            animation: `confetti-fall ${1.3 + rand(i, 4) * 1.1}s ease-out ${rand(i, 5) * 0.35}s both`,
          }}
        />
      ))}
    </div>
  )
}
