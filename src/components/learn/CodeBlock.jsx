import { highlight } from '../../lib/highlight'

const colors = {
  comment: 'text-slate-500 italic',
  string: 'text-pipo-teal',
  number: 'text-sun',
  keyword: 'text-pipo-pink',
  builtin: 'text-sky-300',
  plain: 'text-slate-100',
}

export default function CodeBlock({ code, output, inputs }) {
  return (
    <figure className="my-4 min-w-0 max-w-full overflow-hidden rounded-2xl border-[3px] border-ink bg-[#0e1430]">
      <pre className="overflow-x-auto p-4 font-mono text-sm leading-7">
        <code>
          {highlight(code).map((t, i) => (
            <span key={i} className={colors[t.type]}>
              {t.text}
            </span>
          ))}
        </code>
      </pre>
      {(output !== undefined || inputs) && (
        <div className="border-t-2 border-white/10 bg-ink/60 px-4 py-3">
          {inputs && (
            <p className="mb-2 font-mono text-xs text-slate-400">
              You type: <span className="font-bold text-sun">{inputs.join(', ')}</span>
            </p>
          )}
          {output !== undefined && (
            <>
              <p className="mb-1 text-[11px] font-bold uppercase tracking-widest text-slate-500">Output</p>
              <pre className="whitespace-pre-wrap font-mono text-sm leading-6 text-emerald-300">{output}</pre>
            </>
          )}
        </div>
      )}
    </figure>
  )
}
