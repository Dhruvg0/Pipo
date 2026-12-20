import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import Confetti from '../ui/Confetti'

export default function LevelUpBanner({ rank }) {
  return (
    <motion.div
      role="status"
      aria-live="assertive"
      initial={{ opacity: 0, y: -30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className="fixed inset-x-0 top-20 z-50 mx-auto w-[min(92vw,26rem)] overflow-hidden rounded-3xl border-4 border-[#b87a08] bg-sun px-6 py-5 text-center text-ink shadow-[0_8px_0_0_rgb(0_0_0/0.4)]"
    >
      <Confetti key={rank.name} count={30} />
      <Trophy className="mx-auto size-9" aria-hidden="true" />
      <p className="mt-1 font-display text-xs font-extrabold uppercase tracking-widest">Rank up!</p>
      <p className="font-display text-3xl font-extrabold">You are now {/^[aeiou]/i.test(rank.name) ? 'an' : 'a'} {rank.name}</p>
    </motion.div>
  )
}
