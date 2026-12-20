import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import Mascot from '../ui/Mascot'

// Pipo hangs out in the corner of lesson pages and reacts to what you do.
export default function PipoCompanion({ mood, message, onDismiss }) {
  return createPortal(
    <div className="lesson-coach pointer-events-none flex items-end gap-2">
      <motion.div key={mood} initial={{ scale: 0.8, rotate: -6 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 14 }} className="pointer-events-auto w-16 shrink-0 sm:w-20">
        <Mascot mood={mood} float={mood !== 'oops'} />
      </motion.div>
      <AnimatePresence mode="wait">
        <motion.div
          key={message}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 8, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.2 }}
          className="lesson-coach-message pointer-events-auto relative rounded-2xl rounded-bl-sm border-[3px] border-[#e6d6ad] bg-cream px-3.5 py-2.5 pr-8 text-sm font-semibold text-ink shadow-[0_5px_0_0_rgb(0_0_0/0.35)]"
        >
          {message}
          <button type="button" onClick={onDismiss} aria-label="Hide Pipo" className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-full text-slate-500 hover:bg-ink/10 hover:text-ink">
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </motion.div>
      </AnimatePresence>
    </div>, document.body
  )
}
