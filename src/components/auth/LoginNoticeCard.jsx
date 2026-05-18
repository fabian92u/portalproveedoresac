import { ArrowRight } from 'lucide-react'
import { loginNotices, loginSupport } from '../../data/loginContent'

export default function LoginNoticeCard() {
  const TitleIcon = loginSupport.titleIcon

  return (
    <section className="rounded-[28px] bg-white/95 p-5 text-slate-800 shadow-[0_18px_48px_rgba(15,23,42,0.18)]">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-brand-100)] text-[var(--color-brand-700)]">
          <TitleIcon size={18} />
        </div>
        <div>
          <h3 className="text-lg font-bold">{loginSupport.title}</h3>
          <p className="text-sm text-slate-500">Referencias visibles para esta etapa del portal.</p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {loginNotices.map((notice) => {
          const Icon = notice.icon

          return (
            <article key={notice.title} className="flex gap-3 rounded-[22px] border border-slate-100 bg-white p-4">
              <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--color-brand-50)] text-[var(--color-brand-700)]">
                <Icon size={18} />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900">{notice.title}</h4>
                <p className="mt-1 text-sm leading-6 text-slate-500">{notice.text}</p>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-700)] transition hover:text-[var(--color-brand-800)]"
        >
          Ver aviso
          <ArrowRight size={16} />
        </button>
        <p className="text-xs text-slate-500">{loginSupport.detail}</p>
      </div>
    </section>
  )
}
