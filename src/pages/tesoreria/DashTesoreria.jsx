import { CalendarDays, Clock, Landmark, Wallet } from 'lucide-react'
import DataTable from '../../components/common/DataTable'
import MetricCard from '../../components/common/MetricCard'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import EstadoBadgeUI from '../../components/ui/EstadoBadgeUI'
import { programacionPagosMock } from '../../data/pagos.mock'
import { formatCurrency, formatDate } from '../../utils/formatters'

export default function DashTesoreria() {
  const programados = programacionPagosMock.filter((item) => item.estado === 'Programado').length
  const pendientes = programacionPagosMock.filter((item) => item.estado === 'Pendiente').length
  const pagados = programacionPagosMock.filter((item) => item.estado === 'Pagado').length

  const columns = [
    { key: 'factura', header: 'Factura' },
    { key: 'proveedor', header: 'Proveedor' },
    {
      header: 'Fecha programada',
      render: (item) => formatDate(item.fechaProgramada),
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
        eyebrow="Tesorería"
        title="Control de pagos"
        description="Resumen visual de la programación y del historial mostrado en el portal."
      />

      <section className="grid gap-4 xl:grid-cols-4">
        <MetricCard
          label="Pagos programados"
          value={programados}
          helper="Registros visibles con fecha por definir."
          icon={CalendarDays}
        />
        <MetricCard
          label="Pendientes"
          value={pendientes}
          helper="Casos que siguen en revisión previa."
          icon={Clock}
          tone="warning"
        />
        <MetricCard
          label="Pagados"
          value={pagados}
          helper="Pagos cerrados dentro de la vista actual."
          icon={Wallet}
          tone="success"
        />
        <MetricCard
          label="Cuentas visibles"
          value={3}
          helper="Campos de referencia para la programación."
          icon={Landmark}
          tone="info"
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <PanelCard title="Próximos pagos" description="Listado visible de pagos por proveedor.">
          <DataTable columns={columns} rows={programacionPagosMock} rowKey="id" />
        </PanelCard>

        <PanelCard title="Referencias" description="Puntos breves para revisar esta vista.">
          <div className="space-y-4 text-sm leading-6 text-slate-600">
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              La programación parte de documentos que ya pasaron por la revisión anterior.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              La cuenta y la fecha se mantienen solo como referencia visual.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Maestros de datos sigue disponible para consultar la ficha básica del proveedor.
            </div>
          </div>
        </PanelCard>
      </div>
    </div>
  )
}
