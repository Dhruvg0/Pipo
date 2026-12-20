export default function SectionHeading({ title, description, align = 'center' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'
  return (
    <div className={`mb-12 max-w-2xl ${alignment}`}>
      <h2 className="text-4xl font-extrabold sm:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-lg leading-relaxed text-[#59596a]">{description}</p>}
    </div>
  )
}
