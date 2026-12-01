import { useState } from 'react'
import { Eye, EyeOff, Lock } from 'lucide-react'
import TextField from './TextField'

export default function PasswordField({ label = 'Password', ...props }) {
  const [visible, setVisible] = useState(false)
  return (
    <TextField
      label={label}
      icon={Lock}
      type={visible ? 'text' : 'password'}
      right={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          className="absolute right-1.5 top-1/2 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:text-ink"
        >
          {visible ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
        </button>
      }
      {...props}
    />
  )
}
