import { useRef } from 'react'

// Simple code editor: line numbers, Tab inserts spaces (Esc then Tab leaves the field), Ctrl/Cmd+Enter runs.
export default function CodeEditor({ value, onChange, onRun, label, minRows = 8 }) {
  const trap = useRef(true)
  const lines = value.split('\n').length

  const onKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault()
      onRun?.()
    } else if (e.key === 'Escape') {
      trap.current = false
    } else if (e.key === 'Tab' && trap.current && !e.shiftKey) {
      e.preventDefault()
      const target = e.target
      const { selectionStart: s, selectionEnd: en } = target
      onChange(`${value.slice(0, s)}    ${value.slice(en)}`)
      requestAnimationFrame(() => target.setSelectionRange(s + 4, s + 4))
    }
  }

  return (
    <div className="flex overflow-hidden rounded-2xl border-[3px] border-ink bg-[#0e1430]">
      <div aria-hidden="true" className="select-none py-4 pl-4 pr-3 text-right font-mono text-sm leading-7 text-slate-600">
        {Array.from({ length: Math.max(minRows, lines) }, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        onFocus={() => {
          trap.current = true
        }}
        rows={Math.max(minRows, lines)}
        wrap="off"
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-label={`${label}. Press Control Enter to run. Press Escape then Tab to leave the editor.`}
        className="min-w-0 flex-1 resize-none overflow-x-auto whitespace-pre bg-transparent py-4 pr-4 font-mono text-sm leading-7 text-slate-100 outline-none"
      />
    </div>
  )
}
