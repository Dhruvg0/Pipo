export default function TextField({ id, label, icon: Icon, error, hint, right, className = '', ...props }) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-display text-sm font-bold text-ink">
        {label}
      </label>
      <div className="relative">
        {Icon && <Icon aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-slate-500" />}
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={`w-full rounded-xl border-[3px] bg-white py-3 text-ink placeholder-slate-400 transition-colors focus:border-pipo-teal focus:outline-none focus:ring-4 focus:ring-pipo-teal/25 ${
            Icon ? 'pl-11' : 'pl-4'
          } ${right ? 'pr-12' : 'pr-4'} ${error ? 'border-coral' : 'border-[#d9c79a]'} ${className}`}
          {...props}
        />
        {right}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-semibold text-[#b8361a]">{error}</p>
      ) : (
        hint && <p id={`${id}-hint`} className="mt-1.5 text-sm text-slate-500">{hint}</p>
      )}
    </div>
  )
}
