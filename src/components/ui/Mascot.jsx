// 2D version of Pipo for places that don't need WebGL (auth pages, 404, call to action).
export default function Mascot({ className = '', mood = 'happy', float = true }) {
  return (
    <svg viewBox="0 0 120 130" role="img" aria-label="Pipo, the friendly Python mascot" className={`${float ? 'anim-float' : ''} ${className}`}>
      <ellipse cx="60" cy="122" rx="30" ry="6" fill="#000" opacity="0.25" />
      <ellipse cx="60" cy="98" rx="34" ry="12" fill="none" stroke="#ffc14d" strokeWidth="9" />
      <ellipse cx="60" cy="62" rx="40" ry="42" fill="#2dd4bf" stroke="#0e8f80" strokeWidth="5" />
      <ellipse cx="60" cy="76" rx="25" ry="24" fill="#a7f3e6" />
      <circle cx="43" cy="52" r="12" fill="#fff" />
      <circle cx="77" cy="52" r="12" fill="#fff" />
      <circle cx="45" cy="54" r="5.5" fill="#0b1026" />
      <circle cx="79" cy="54" r="5.5" fill="#0b1026" />
      <circle cx="47" cy="52" r="1.8" fill="#fff" />
      <circle cx="81" cy="52" r="1.8" fill="#fff" />
      <circle cx="30" cy="70" r="6" fill="#ff6eb4" opacity="0.6" />
      <circle cx="90" cy="70" r="6" fill="#ff6eb4" opacity="0.6" />
      {mood === 'happy' ? (
        <path d="M46 75q14 14 28 0" fill="#0b1026" stroke="#0b1026" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M48 80q12 -8 24 0" fill="none" stroke="#0b1026" strokeWidth="3.5" strokeLinecap="round" />
      )}
    </svg>
  )
}
