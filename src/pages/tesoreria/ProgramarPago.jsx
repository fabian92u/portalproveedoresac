import { useState } from 'react'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import { programacionPagosMock } from '../../data/pagos.mock'

const initialForm = {
  factura: '',
  fechaProgramada: '',
  cuenta: '',
  observacion: '',
}

export default function ProgramarPago() {
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setMessage('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('Vista visual: la programación no se guardó ni se envió información.')
    setForm(initialForm)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Tesorería"
        title="Programación de pagos"
        description="Formulario visual para revisar la programación de pagos dentro del portal."
      />

      <div className="grid gap-6 xl:grid-cols-[1.45fr_1fr]">
        <PanelCard
          title="Formulario"
          description="Selecciona el documento y completa los datos básicos de la programación."
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Factura</span>
              <select
                name="factura"
                value={form.factura}
                onChange={handleChange}
                className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none"
              >
                <option value="">Selecciona una factura</option>
                {programacionPagosMock.map((payment) => (
                  <option key={payment.id} value={payment.factura}>
                    {payment.factura} · {payment.proveedor}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-semibold text-slate-700">Fecha programada</span>
                <input
                  name="fechaProgramada"
                  type="date"
                  value={form.fechaProgramada}
                  onChange={handleChange}
                  className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none"
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-semibold text-slate-700">Cuenta de pago</span>
                <input
                  name="cuenta"
                  value={form.cuenta}
                  onChange={handleChange}
                  placeholder="Cuenta de referencia"
                  className="w-full rounded-[18px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3 text-sm outline-none"
                />
              </label>
            </div>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-slate-700">Observaciones</span>
              <textarea
                name="observacion"
                value={form.observacion}
                onChange={handleChange}
                rows={4}
                placeholder="Comentario breve"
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
              Programar pago
            </button>
          </form>
        </PanelCard>

        <PanelCard title="Referencia de uso" description="Puntos a considerar en esta vista.">
          <div className="space-y-4 text-sm leading-6 text-slate-600">
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              La factura debe aparecer previamente en la vista de documentos revisados.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              La fecha y la cuenta se muestran solo como campos de referencia visual.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              No se registra información mientras el sistema siga en modo visual.
            </div>
          </div>
        </PanelCard>
      </div>
    </div>
  )
}
