export default function BrandMark({
  inverse = false,
  compact = false,
  subtitle = 'Portal de Proveedores',
}) {
  const badgeSize = compact ? 'h-10 w-10 text-base' : 'h-12 w-12 text-lg'
  const titleSize = compact ? 'text-xl' : 'text-2xl'
  const badgeColors = inverse
    ? 'border-white/60 text-white'
    : 'border-[var(--color-brand-700)]/20 text-[var(--color-brand-700)]'
  const labelColors = inverse ? 'text-white/75' : 'text-slate-500'
  const titleColors = inverse ? 'text-white' : 'text-[var(--color-brand-900)]'

  return (
    <div className="flex items-center gap-3">
      <div
        className={`flex ${badgeSize} items-center justify-center rounded-full border-2 font-black tracking-[0.08em] ${badgeColors}`}
      >
        AC
      </div>

      <div>
        <p
          className={`text-[0.65rem] font-semibold uppercase tracking-[0.38em] ${labelColors}`}
        >
          Laboratorios
        </p>
        <p className={`${titleSize} font-black uppercase tracking-[0.18em] ${titleColors}`}>
          AC FARMA
        </p>
        {subtitle ? (
          <p className={`mt-0.5 text-sm ${labelColors}`}>{subtitle}</p>
        ) : null}
      </div>
    </div>
  )
}
