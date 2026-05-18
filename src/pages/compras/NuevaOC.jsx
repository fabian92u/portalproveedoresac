import { useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import { proveedoresMock } from '../../data/proveedores.mock'

const initialForm = {
  proveedor: '',
  categoria: '',
  monto: '',
  fechaEntrega: '',
  observacion: '',
}

export default function NuevaOC() {
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setMessage('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('Vista visual: la orden no se guardó ni se envió información.')
    setForm(initialForm)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Compras"
        title="Nueva orden de compra"
        description="Formulario visual para revisar la estructura de una nueva OC dentro del portal."
      />

      <div className="grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <PanelCard
          title="Formulario"
          description="Completa los campos principales de la orden en esta misma vista."
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Proveedor</span>
              <select
                name="proveedor"
                value={form.proveedor}
                onChange={handleChange}
                className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none"
              >
                <option value="">Selecciona un proveedor</option>
                {proveedoresMock.map((provider) => (
                  <option key={provider.id} value={provider.razonSocial}>
                    {provider.razonSocial}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-semibold text-slate-700">Categoría</span>
                <input
                  name="categoria"
                  value={form.categoria}
                  onChange={handleChange}
                  placeholder="Detalle breve de la compra"
                  className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-semibold text-slate-700">Monto</span>
                <input
                  name="monto"
                  value={form.monto}
                  onChange={handleChange}
                  placeholder="Monto referencial"
                  className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none"
                />
              </label>
            </div>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Fecha de entrega</span>
              <input
                name="fechaEntrega"
                type="date"
                value={form.fechaEntrega}
                onChange={handleChange}
                className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Observaciones internas</span>
              <textarea
                name="observacion"
                value={form.observacion}
                onChange={handleChange}
                rows={4}
                placeholder="Notas breves para esta solicitud"
                className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none"
              />
            </label>

            {message ? (
              <div className="rounded-[18px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                {message}
              </div>
            ) : null}

            <button
              type="submit"
              className="rounded-[18px] bg-[var(--color-brand-700)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-brand-800)]"
            >
              Crear orden de compra
            </button>
          </form>
        </PanelCard>

        <PanelCard title="Referencia de uso" description="Puntos a tener presentes al revisar esta pantalla.">
          <div className="space-y-4 text-sm leading-6 text-slate-600">
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              La selección de proveedor toma como base la vista de Maestros de datos.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Los campos se mantienen abiertos solo como referencia visual del formulario.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              No se guarda información hasta que exista integración funcional.
            </div>
          </div>
        </PanelCard>
      </div>
    </div>
  )
}
