export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'
  return (
    <div className={`mb-12 max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="mb-3 inline-block rounded-full bg-sun px-3.5 py-1 font-display text-xs font-extrabold uppercase tracking-widest text-ink">
          {eyebrow}
        </p>
      )}
      <h2 className="text-4xl font-extrabold sm:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-lg leading-relaxed text-slate-300">{description}</p>}
    </div>
  )
}
