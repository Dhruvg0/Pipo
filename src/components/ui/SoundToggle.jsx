import { useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { isSoundEnabled, setSoundEnabled } from '../../lib/sound'

export default function SoundToggle({ className = '' }) {
  const [on, setOn] = useState(isSoundEnabled)
  const toggle = () => {
    setSoundEnabled(!on)
    setOn(!on)
  }
  return (
    <button type="button" onClick={toggle} aria-pressed={on} aria-label={on ? 'Turn sound effects off' : 'Turn sound effects on'} title={on ? 'Sound on' : 'Sound off'} className={`grid size-10 place-items-center rounded-xl text-slate-300 transition-colors hover:bg-white/10 hover:text-sun ${className}`}>
      {on ? <Volume2 className="size-5" aria-hidden="true" /> : <VolumeX className="size-5" aria-hidden="true" />}
    </button>
  )
}
