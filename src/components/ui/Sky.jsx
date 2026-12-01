// Decorative twilight sky with twinkling stars
export default function Sky({ className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <div className="sky absolute inset-0" />
      <div className="stars absolute inset-0" />
    </div>
  )
}
