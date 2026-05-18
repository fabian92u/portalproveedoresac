import { CheckSquare, Clock, FileText, Inbox } from 'lucide-react'
import DataTable from '../../components/common/DataTable'
import MetricCard from '../../components/common/MetricCard'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import EstadoBadgeUI from '../../components/ui/EstadoBadgeUI'
import { documentosRecibidosMock } from '../../data/facturas.mock'
import { formatCurrency, formatDate } from '../../utils/formatters'

export default function DashContabilidad() {
  const enRevision = documentosRecibidosMock.filter((item) => item.estado === 'En revisión').length
  const observados = documentosRecibidosMock.filter((item) => item.estado === 'Observada').length
  const contabilizados = documentosRecibidosMock.filter((item) => item.estado === 'Contabilizado').length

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
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Contabilidad"
        title="Validación documental"
        description="Monitorea la recepción documental, prioriza revisiones y controla observaciones antes de la programación de pagos."
      />

      <section className="grid gap-4 xl:grid-cols-4">
        <MetricCard
          label="Documentos recibidos"
          value={documentosRecibidosMock.length}
          helper="Ingresos documentales en la bandeja actual."
          icon={Inbox}
        />
        <MetricCard
          label="En revisión"
          value={enRevision}
          helper="Casos activos bajo validación contable."
          icon={Clock}
          tone="info"
        />
        <MetricCard
          label="Observados"
          value={observados}
          helper="Documentos con ajustes pendientes por regularizar."
          icon={FileText}
          tone="warning"
        />
        <MetricCard
          label="Contabilizados"
          value={contabilizados}
          helper="Documentos validados correctamente."
          icon={CheckSquare}
          tone="success"
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <PanelCard
          title="Documentos priorizados"
          description="Visibilidad rápida de la carga documental del frente contable."
        >
          <DataTable columns={columns} rows={documentosRecibidosMock} rowKey="id" />
        </PanelCard>

        <PanelCard
          title="Criterios de validación"
          description="Controles mínimos recomendados antes de aprobar un documento."
        >
          <div className="space-y-4 text-sm leading-6 text-slate-600">
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Validar razón social, RUC y OC contra la data maestra y la orden emitida por Compras.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Confirmar monto, fecha y legibilidad del comprobante antes de contabilizar.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Si existe observación, dejar trazabilidad clara para Compras, Tesorería y proveedor.
            </div>
          </div>
        </PanelCard>
      </div>
    </div>
  )
}
