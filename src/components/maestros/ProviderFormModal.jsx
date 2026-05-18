import { X } from 'lucide-react'

export default function ProviderFormModal({
  open,
  mode,
  values,
  error,
  onChange,
  onClose,
  onSubmit,
}) {
  if (!open) return null

  const title = mode === 'edit' ? 'Editar proveedor' : 'Registrar proveedor'
  const description =
    mode === 'edit'
      ? 'Revisa los datos básicos del proveedor desde esta misma pantalla.'
      : 'Completa la ficha básica del proveedor sin salir de Maestros de datos.'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 px-4 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-[32px] border border-white/40 bg-white p-7 shadow-[0_30px_90px_rgba(15,23,42,0.22)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-brand-700)]">
              Compras
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--color-line)] p-2 text-slate-500 transition hover:bg-slate-50"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={onSubmit} className="mt-7 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Razón social</span>
              <input
                name="razonSocial"
                value={values.razonSocial}
                onChange={onChange}
                placeholder="Nombre del proveedor"
                className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none transition focus:border-[var(--color-brand-500)] focus:ring-4 focus:ring-[var(--color-brand-500)]/10"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">RUC</span>
              <input
                name="ruc"
                value={values.ruc}
                onChange={onChange}
                placeholder="Número de RUC"
                className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none transition focus:border-[var(--color-brand-500)] focus:ring-4 focus:ring-[var(--color-brand-500)]/10"
              />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">
                Correo de contacto
              </span>
              <input
                name="correo"
                value={values.correo}
                onChange={onChange}
                placeholder="Correo de contacto"
                className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none transition focus:border-[var(--color-brand-500)] focus:ring-4 focus:ring-[var(--color-brand-500)]/10"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Teléfono</span>
              <input
                name="telefono"
                value={values.telefono}
                onChange={onChange}
                placeholder="Número de contacto"
                className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none transition focus:border-[var(--color-brand-500)] focus:ring-4 focus:ring-[var(--color-brand-500)]/10"
              />
            </label>
          </div>

          {error ? (
            <div className="rounded-[18px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          ) : null}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-[18px] border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="rounded-[18px] bg-[var(--color-brand-700)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-brand-800)]"
            >
              {mode === 'edit' ? 'Guardar cambios' : 'Registrar proveedor'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
