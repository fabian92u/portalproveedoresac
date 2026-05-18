function normalizeEstado(estado) {
  return String(estado || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '_')
}

export const ESTADO_CONFIG = {
  activo: { label: 'Activo', tone: 'success' },
  inactivo: { label: 'Inactivo', tone: 'neutral' },
  disponible: { label: 'Disponible', tone: 'brand' },
  emitida: { label: 'Emitida', tone: 'brand' },
  pendiente: { label: 'Pendiente', tone: 'warning' },
  registrada: { label: 'Registrada', tone: 'info' },
  en_revision: { label: 'En revisión', tone: 'info' },
  observada: { label: 'Observada', tone: 'warning' },
  contabilizado: { label: 'Contabilizado', tone: 'neutral' },
  con_factura: { label: 'Con factura', tone: 'info' },
  programado: { label: 'Programado', tone: 'neutral' },
  pagado: { label: 'Pagado', tone: 'success' },
  rechazada: { label: 'Rechazada', tone: 'danger' },
  rechazado: { label: 'Rechazado', tone: 'danger' },
  cerrada: { label: 'Cerrada', tone: 'success' },
}

export const COLOR_CLASES = {
  brand:
    'border border-[var(--color-brand-200)] bg-[var(--color-brand-50)] text-[var(--color-brand-700)]',
  info: 'border border-sky-200 bg-sky-50 text-sky-700',
  success: 'border border-emerald-200 bg-emerald-50 text-emerald-700',
  warning: 'border border-amber-200 bg-amber-50 text-amber-700',
  danger: 'border border-rose-200 bg-rose-50 text-rose-700',
  neutral: 'border border-slate-200 bg-slate-100 text-slate-700',
}

export function resolveEstadoConfig(estado) {
  const normalizedEstado = normalizeEstado(estado)
  return (
    ESTADO_CONFIG[normalizedEstado] || {
      label: estado || 'Sin estado',
      tone: 'neutral',
    }
  )
}
