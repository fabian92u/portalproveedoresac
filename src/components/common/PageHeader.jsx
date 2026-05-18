export default function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}) {
  return (
    <section className="flex flex-col gap-5 rounded-[28px] border border-[var(--color-line)] bg-white/90 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl">
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-brand-700)]">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-2 text-3xl font-bold text-slate-900">{title}</h1>
          {description ? (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              {description}
            </p>
          ) : null}
        </div>

        {actions ? <div className="flex items-center gap-3">{actions}</div> : null}
      </div>
    </section>
  )
}
