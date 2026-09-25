import { Link } from 'react-router-dom'
export default function AuthShell({ eyebrow, title, subtitle, children }) {
  return (
    <div className="grid-bg-light relative flex min-h-screen flex-col bg-paper px-6 py-10">
      <div className="flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 leading-none">
          <span className="h-2 w-2 rotate-45 bg-ember" />
          <span className="font-display text-base font-bold tracking-[0.2em]">ORIANS</span>
          <span className="pl-[0.3em] text-[11px] font-medium lowercase tracking-[0.3em] text-ember">studio</span>
        </Link>
        <Link to="/" className="rounded-full border border-linelight px-4 py-2 text-xs font-medium text-ink/60 transition-colors hover:border-ink hover:text-ink">← Back home</Link>
      </div>
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
        <p className="font-mono text-xs tracking-[0.35em] text-ink/45">{eyebrow}</p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 leading-relaxed text-ink/55">{subtitle}</p>
        <div className="mt-8 rounded-2xl border border-ink/15 bg-white p-7 shadow-xl shadow-ink/5 sm:p-8">{children}</div>
      </div>
      <p className="text-center font-mono text-[11px] text-ink/35">frontend prototype · no real accounts are created</p>
    </div>
  )
}
