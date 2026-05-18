export default function PanelCard({
  title,
  description,
  action,
  children,
  className = '',
}) {
  return (
    <section
      className={`rounded-[28px] border border-[var(--color-line)] bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.06)] ${className}`.trim()}
    >
      {(title || description || action) && (
        <div className="mb-5 flex flex-col gap-3 border-b border-slate-100 pb-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            {title ? <h2 className="text-lg font-bold text-slate-900">{title}</h2> : null}
            {description ? (
              <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
            ) : null}
          </div>
          {action ? <div>{action}</div> : null}
        </div>
      )}
      {children}
    </section>
  )
}
