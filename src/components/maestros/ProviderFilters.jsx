import { RotateCcw, Search } from 'lucide-react'

export default function ProviderFilters({ filters, onChange, onReset }) {
  const handleFieldChange = (event) => {
    const { name, value } = event.target
    onChange({ ...filters, [name]: value })
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr_1fr_auto]">
      <label className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
          Razón social
        </span>
        <div className="flex items-center gap-3">
          <Search size={16} className="text-slate-400" />
          <input
            name="razonSocial"
            value={filters.razonSocial}
            onChange={handleFieldChange}
            placeholder="Buscar proveedor"
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>
      </label>

      <label className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
          RUC
        </span>
        <input
          name="ruc"
          value={filters.ruc}
          onChange={handleFieldChange}
          placeholder="Buscar por RUC"
          className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
      </label>

      <label className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3">
        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
          Correo de contacto
        </span>
        <input
          name="correo"
          value={filters.correo}
          onChange={handleFieldChange}
          placeholder="Buscar por correo"
          className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <label className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            Estado
          </span>
          <select
            name="estado"
            value={filters.estado}
            onChange={handleFieldChange}
            className="w-full bg-transparent text-sm outline-none"
          >
            <option value="todos">Todos</option>
            <option value="activo">Activo</option>
            <option value="inactivo">Inactivo</option>
          </select>
        </label>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 rounded-[22px] border border-[var(--color-line)] bg-white px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          <RotateCcw size={16} />
          Limpiar
        </button>
      </div>
    </div>
  )
}
