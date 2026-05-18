const toneClasses = {
  brand: 'bg-[var(--color-brand-50)] text-[var(--color-brand-700)]',
  success: 'bg-emerald-50 text-emerald-700',
  info: 'bg-sky-50 text-sky-700',
  warning: 'bg-amber-50 text-amber-700',
}

export default function MetricCard({
  label,
  value,
  helper,
  icon: Icon,
  tone = 'brand',
}) {
  const accentClass = toneClasses[tone] || toneClasses.brand

  return (
    <article className="rounded-[24px] border border-[var(--color-line)] bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.05)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
        </div>

        {Icon ? (
          <div className={`rounded-2xl p-3 ${accentClass}`}>
            <Icon size={22} />
          </div>
        ) : null}
      </div>

      {helper ? <p className="mt-4 text-sm leading-6 text-slate-500">{helper}</p> : null}
    </article>
  )
}
