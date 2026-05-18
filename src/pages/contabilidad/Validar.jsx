import { useState } from 'react'
import DataTable from '../../components/common/DataTable'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import EstadoBadgeUI from '../../components/ui/EstadoBadgeUI'
import { documentosRecibidosMock } from '../../data/facturas.mock'
import { formatCurrency, formatDate } from '../../utils/formatters'

export default function Validar() {
  const [message, setMessage] = useState('')

  const handleAction = (action) => {
    setMessage(`Vista visual: la acción "${action}" no modifica estados en esta etapa.`)
  }

  const columns = [
    { key: 'factura', header: 'Factura' },
    { key: 'proveedor', header: 'Proveedor' },
    {
      header: 'Recepción',
      render: (item) => formatDate(item.fechaRecepcion),
    },
    {
      header: 'Monto',
      render: (item) => formatCurrency(item.monto),
    },
    {
      header: 'Estado',
      render: (item) => <EstadoBadgeUI estado={item.estado} />,
    },
    {
      header: 'Acciones',
      align: 'right',
      render: () => (
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => handleAction('Conforme')}
            className="rounded-full px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50"
          >
            Conforme
          </button>
          <button
            type="button"
            onClick={() => handleAction('Observación')}
            className="rounded-full px-3 py-2 text-xs font-semibold text-amber-700 transition hover:bg-amber-50"
          >
            Observar
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Contabilidad"
        title="Revisión contable"
        description="Vista de revisión documental con acciones visibles solo como referencia."
      />

      <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <PanelCard
          title="Bandeja de revisión"
          description="Consulta los documentos y revisa cómo se verán las acciones del área."
        >
          {message ? (
            <div className="mb-4 rounded-[18px] border border-[var(--color-brand-200)] bg-[var(--color-brand-50)] px-4 py-3 text-sm text-[var(--color-brand-700)]">
              {message}
            </div>
          ) : null}
          <DataTable columns={columns} rows={documentosRecibidosMock} rowKey="id" />
        </PanelCard>

        <PanelCard
          title="Criterios sugeridos"
          description="Referencias breves para esta vista."
        >
          <div className="space-y-4 text-sm leading-6 text-slate-600">
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Revisa que el proveedor y la orden coincidan con la base maestra visible.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Verifica que el comprobante sea legible antes de continuar con la revisión.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Las acciones se mantienen en modo visual y no actualizan la tabla.
            </div>
          </div>
        </PanelCard>
      </div>
    </div>
  )
}
