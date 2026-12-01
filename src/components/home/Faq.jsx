import { ChevronDown } from 'lucide-react'
import { faqs } from '../../data/faq'
import SectionHeading from '../ui/SectionHeading'

export default function Faq() {
  return (
    <section id="faq" className="border-t-4 border-night bg-night/60 px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="space-y-4">
          {faqs.map((item) => (
            <details key={item.q} className="panel group px-6 py-5 open:shadow-[0_8px_0_0_rgb(255_193_77/0.6)]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-display text-lg font-extrabold text-ink [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 leading-relaxed text-slate-700">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
