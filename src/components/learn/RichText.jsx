// Renders `inline code` and **bold** inside lesson text
export default function RichText({ text }) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith('`')) {
      return (
        <code key={i} className="rounded-md bg-ink/10 px-1.5 py-0.5 font-mono text-[0.9em] font-bold text-ink">
          {part.slice(1, -1)}
        </code>
      )
    }
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    return part
  })
}
