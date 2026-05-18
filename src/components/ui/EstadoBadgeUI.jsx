import { COLOR_CLASES, resolveEstadoConfig } from '../../utils/EstadoUtils'

export default function EstadoBadgeUI({ estado, className = '' }) {
  const config = resolveEstadoConfig(estado)
  const classes = COLOR_CLASES[config.tone] || COLOR_CLASES.neutral

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${classes} ${className}`.trim()}
    >
      {config.label}
    </span>
  )
}
