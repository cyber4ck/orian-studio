import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Loader2, ArrowRight } from 'lucide-react'
import AuthShell from '../components/AuthShell.jsx'
import FormField from '../components/FormField.jsx'
import { signIn } from '../studio/storage.js'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [demoLoading, setDemoLoading] = useState(false)

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const passValid = password.length >= 8
  const allValid = emailValid && passValid

  const handleSubmit = (e) => {
    e.preventDefault(); setSubmitted(true)
    if (!allValid || loading) return
    setLoading(true); signIn(); setTimeout(() => navigate('/studio'), 1200)
  }
  const handleDemo = () => {
    if (demoLoading) return
    setDemoLoading(true); signIn(); setTimeout(() => navigate('/studio'), 800)
  }

  return (
    <AuthShell eyebrow="LOG IN" title="Welcome back." subtitle="Your machine is still running. Jump back in.">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField id="email" label="Email" type="email" value={email} onChange={setEmail} error={submitted && !emailValid ? 'Enter a valid email' : ''} />
        <FormField id="password" label="Password" value={password} onChange={setPassword} error={submitted && !passValid ? 'Min 8 characters' : ''} showToggle />
        <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3 text-sm font-medium text-paper transition-colors hover:bg-coal disabled:opacity-60">
          {loading && <Loader2 size={15} className="animate-spin" />}
          {loading ? 'Resuming…' : 'Log in'}
        </button>
      </form>

      <div className="my-5 flex items-center gap-4">
        <span className="h-px flex-1 bg-linelight" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink/35">or</span>
        <span className="h-px flex-1 bg-linelight" />
      </div>

      <button type="button" onClick={handleDemo} disabled={demoLoading} className="flex w-full items-center justify-center gap-2 rounded-full border border-ember/40 bg-ember/10 py-3 text-sm font-medium text-ink transition-colors hover:bg-ember/15 disabled:opacity-60">
        {demoLoading ? <Loader2 size={15} className="animate-spin" /> : <ArrowRight size={15} />}
        {demoLoading ? 'Booting…' : 'Jump into demo'}
      </button>

      <p className="mt-6 text-center text-sm text-ink/55">No account yet? <Link to="/signup" className="font-medium text-ink underline decoration-linelight underline-offset-4 hover:decoration-ink">Create one</Link></p>
    </AuthShell>
  )
}
