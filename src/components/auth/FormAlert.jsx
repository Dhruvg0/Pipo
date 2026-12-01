export default function FormAlert({ children }) {
  if (!children) return null
  return (
    <div role="alert" className="rounded-xl border-2 border-coral bg-coral/15 px-4 py-3 text-sm font-semibold text-[#9c2f14]">
      {children}
    </div>
  )
}
