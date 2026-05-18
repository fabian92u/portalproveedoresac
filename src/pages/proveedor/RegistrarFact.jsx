import { useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import { ordenesDisponiblesMock } from '../../data/ordenes.mock'

const initialForm = {
  ordenCompra: '',
  factura: '',
  fechaEmision: '',
  monto: '',
  comentario: '',
}

export default function RegistrarFact() {
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setMessage('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('Vista visual: la factura no se registró ni se envió información.')
    setForm(initialForm)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Proveedor"
        title="Registro de factura"
        description="Formulario visual para revisar cómo se presentará el registro de comprobantes en el portal."
      />

      <div className="grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <PanelCard
          title="Datos del comprobante"
          description="Completa los campos principales del documento antes de enviarlo."
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-semibold text-slate-700">Orden de compra</span>
                <select
                  name="ordenCompra"
                  value={form.ordenCompra}
                  onChange={handleChange}
                  className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none"
                >
                  <option value="">Selecciona una orden</option>
                  {ordenesDisponiblesMock.map((order) => (
                    <option key={order.id} value={order.id}>
                      {order.id} · {order.categoria}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-2">
                <span className="text-sm font-semibold text-slate-700">Número de factura</span>
                <input
                  name="factura"
                  value={form.factura}
                  onChange={handleChange}
                  placeholder="Código del comprobante"
                  className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none"
                />
              </label>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-semibold text-slate-700">Fecha de emisión</span>
                <input
                  name="fechaEmision"
                  type="date"
                  value={form.fechaEmision}
                  onChange={handleChange}
                  className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-semibold text-slate-700">Monto</span>
                <input
                  name="monto"
                  value={form.monto}
                  onChange={handleChange}
                  placeholder="Monto del comprobante"
                  className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none"
                />
              </label>
            </div>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Adjunto de respaldo</span>
              <input
                type="file"
                className="w-full rounded-[18px] border border-dashed border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm text-slate-500"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Observaciones</span>
              <textarea
                name="comentario"
                value={form.comentario}
                onChange={handleChange}
                rows={4}
                placeholder="Comentario opcional"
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
              Registrar factura
            </button>
          </form>
        </PanelCard>

        <PanelCard title="Antes de enviar" description="Recomendaciones breves para esta vista.">
          <div className="space-y-4 text-sm leading-6 text-slate-600">
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Selecciona la orden correspondiente antes de completar el comprobante.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Mantén un archivo legible para facilitar la revisión posterior.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              En esta etapa, el formulario funciona solo como referencia visual.
            </div>
          </div>
        </PanelCard>
      </div>
    </div>
  )
}
