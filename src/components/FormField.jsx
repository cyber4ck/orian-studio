import { useState } from 'react'
import { AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react'
export default function FormField({ id, label, type = 'text', value, onChange, error, showToggle }) {
  const [show, setShow] = useState(false)
  const inputType = showToggle ? (show ? 'text' : 'password') : type
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-ink/50">{label}</label>
      <div className="relative">
        <input id={id} type={inputType} value={value} onChange={(e) => onChange(e.target.value)} placeholder={showToggle ? 'min. 8 characters' : ''}
          className={`w-full rounded-full border bg-paper px-4 py-2.5 pr-11 text-sm outline-none transition-colors focus:ring-2 ${error ? 'border-ember/70 focus:border-ember focus:ring-ember/10' : value && !error ? 'border-ink focus:border-ink focus:ring-ink/10' : 'border-linelight focus:border-ink focus:ring-ink/10'}`} />
        {showToggle ? (
          <button type="button" onClick={() => setShow((v) => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink" aria-label={show ? 'Hide' : 'Show'}>
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        ) : value && (error ? <AlertCircle size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ember" /> : <CheckCircle2 size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ember" />)}
      </div>
      {error && <p className="mt-1.5 flex items-center gap-1.5 text-xs text-ember"><AlertCircle size={12} />{error}</p>}
    </div>
  )
}
