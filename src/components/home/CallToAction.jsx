import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import Sky from '../ui/Sky'
import Mascot from '../ui/Mascot'

export default function CallToAction() {
  return (
    <section className="px-6 py-24">
      <Reveal>
        <div className="relative isolate mx-auto grid max-w-5xl items-center gap-8 overflow-hidden rounded-[2rem] border-4 border-[#27348a] px-8 py-14 shadow-[0_10px_0_0_rgb(0_0_0/0.4)] sm:px-14 md:grid-cols-[1fr_auto]">
          <Sky />
          <div className="relative">
            <h2 className="text-4xl font-extrabold sm:text-5xl">Ready to write your first line of Python?</h2>
            <p className="mt-4 max-w-lg text-lg text-slate-200">Create your account and begin world one today. Your progress is saved as you go.</p>
            <div className="mt-8">
              <Button to="/signup" size="lg" variant="sun">
                Start your journey <ArrowRight className="size-5" aria-hidden="true" />
              </Button>
            </div>
          </div>
          <Mascot className="relative mx-auto w-40 md:w-52" />
        </div>
      </Reveal>
    </section>
  )
}
