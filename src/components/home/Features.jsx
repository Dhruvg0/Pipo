import { Code, Gauge, Trophy, Zap } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import TiltCard from '../ui/TiltCard'
import Reveal from '../ui/Reveal'

const features = [
  { icon: Code, title: 'Write real Python', description: 'Every challenge is real code. You learn the syntax professionals use, one small step at a time.', bg: 'bg-pipo-teal' },
  { icon: Zap, title: 'Instant feedback', description: 'Run your code and see what happens right away. Friendly messages point you to the exact line to fix.', bg: 'bg-sun' },
  { icon: Trophy, title: 'XP, streaks & trophies', description: 'Every challenge earns XP. Keep your streak alive and collect trophies as you master new ideas.', bg: 'bg-pipo-pink' },
  { icon: Gauge, title: 'Your own pace', description: 'No deadlines. Short lessons fit into a coffee break, and you pick up exactly where you stopped.', bg: 'bg-leaf' },
]

export default function Features() {
  return (
    <section id="features" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Why it works" title="Made for people who learn by doing" />
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description, bg }, i) => (
            <Reveal key={title} delay={i * 0.07}>
              <TiltCard className="h-full">
                <article className="panel h-full p-7">
                  <span className={`mb-5 grid size-14 place-items-center rounded-2xl border-[3px] border-ink ${bg} shadow-[0_4px_0_0_rgb(11_16_38/0.9)]`}>
                    <Icon className="size-7 text-ink" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-extrabold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-700">{description}</p>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
