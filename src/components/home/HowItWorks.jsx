import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'

const steps = [
  { title: 'Create your hero', description: 'Sign up in a minute and Pipo sets up your adventure.', color: 'bg-pipo-teal' },
  { title: 'Pick a world', description: 'Follow the map island by island, or jump back to where you left off.', color: 'bg-pipo-pink' },
  { title: 'Code, run, level up', description: 'Solve challenges with real Python, get instant feedback and earn XP.', color: 'bg-sun' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="px-6 pb-24 pt-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="How it works" title="Three steps to your first program" />
        <ol className="relative grid gap-10 md:grid-cols-3">
          <div aria-hidden="true" className="absolute left-[16%] right-[16%] top-8 hidden border-t-4 border-dashed border-white/20 md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <li className="relative list-none text-center">
                <span className={`mx-auto grid size-16 place-items-center rounded-full border-4 border-ink font-display text-3xl font-extrabold text-ink shadow-[0_5px_0_0_rgb(255_255_255/0.18)] ${s.color}`}>
                  {i + 1}
                </span>
                <h3 className="mt-5 text-2xl font-extrabold">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs leading-relaxed text-slate-300">{s.description}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
