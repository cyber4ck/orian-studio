import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import FormField from './FormField.jsx'
import { signIn } from '../studio/storage.js'

export default function RegisterForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const set = (key) => (v) => setForm((f) => ({ ...f, [key]: v }))
  const errors = {
    name: form.name.length >= 2 ? '' : 'Tell us your name',
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? '' : 'That email does not look right',
    password: form.password.length >= 8 ? '' : 'At least 8 characters',
    confirm: form.confirm && form.confirm === form.password ? '' : 'Passwords do not match',
  }
  const errorFor = (key) => (submitted || form[key] ? errors[key] : '')
  const allValid = Object.values(errors).every((e) => !e)
  const handleSubmit = (e) => {
    e.preventDefault(); setSubmitted(true)
    if (!allValid || loading) return
    setLoading(true); signIn(); setTimeout(() => navigate('/studio'), 1200)
  }
  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField id="name" label="Name" value={form.name} onChange={set('name')} error={errorFor('name')} />
        <FormField id="email" label="Email" type="email" value={form.email} onChange={set('email')} error={errorFor('email')} />
        <FormField id="password" label="Password" value={form.password} onChange={set('password')} error={errorFor('password')} showToggle />
        <FormField id="confirm" label="Confirm password" value={form.confirm} onChange={set('confirm')} error={errorFor('confirm')} showToggle />
        <button type="submit" disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3 text-sm font-medium text-paper transition-colors hover:bg-coal disabled:opacity-60">
          {loading && <Loader2 size={15} className="animate-spin" />}
          {loading ? 'Setting things up…' : 'Launch my machine'}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-ink/55">Already have an account? <Link to="/login" className="font-medium text-ink underline decoration-linelight underline-offset-4 hover:decoration-ink">Log in</Link></p>
    </>
  )
}
