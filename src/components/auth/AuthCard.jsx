import { motion } from 'framer-motion'
import Sky from '../ui/Sky'
import Mascot from '../ui/Mascot'

export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="relative isolate flex min-h-screen items-center justify-center px-4 pb-16 pt-28">
      <Sky />
      <motion.div
        initial={{ opacity: 0, y: 24, rotateX: -8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{ transformPerspective: 1000 }}
        className="panel relative w-full max-w-md p-8 pt-20 sm:p-10 sm:pt-20"
      >
        <Mascot className="absolute -top-16 left-1/2 w-28 -translate-x-1/2" />
        <h1 className="text-center text-3xl font-extrabold text-ink">{title}</h1>
        <p className="mb-8 mt-2 text-center text-slate-600">{subtitle}</p>
        {children}
        <p className="mt-8 text-center text-sm text-slate-600">{footer}</p>
      </motion.div>
    </div>
  )
}
