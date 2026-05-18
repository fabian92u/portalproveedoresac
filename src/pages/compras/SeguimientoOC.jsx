import DataTable from '../../components/common/DataTable'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import EstadoBadgeUI from '../../components/ui/EstadoBadgeUI'
import { seguimientoOcMock } from '../../data/ordenes.mock'
import { formatDate } from '../../utils/formatters'

export default function SeguimientoOC() {
  const columns = [
    { key: 'ordenCompra', header: 'OC' },
    { key: 'proveedor', header: 'Proveedor' },
    { key: 'hito', header: 'Hito actual' },
    { key: 'siguientePaso', header: 'Siguiente paso' },
    {
      header: 'Actualización',
      render: (item) => formatDate(item.fechaActualizacion),
    },
    {
      header: 'Estado',
      render: (item) => <EstadoBadgeUI estado={item.estado} />,
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Compras"
        title="Seguimiento de OC"
        description="Vista de hitos y pasos sugeridos para cada orden registrada."
      />

      <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <PanelCard
          title="Matriz de seguimiento"
          description="Consulta rápida del estado visible para cada orden."
        >
          <DataTable columns={columns} rows={seguimientoOcMock} rowKey="id" />
        </PanelCard>

        <PanelCard title="Referencias" description="Puntos breves para acompañar la revisión de esta vista.">
          <div className="space-y-4 text-sm leading-6 text-slate-600">
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Revisa primero las órdenes pendientes antes de pasar a otras tareas del flujo.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Si una orden ya tiene factura, puede continuar hacia la revisión contable.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Las observaciones abiertas sirven como señal visual para continuar la revisión.
            </div>
          </div>
        </PanelCard>
      </div>
    </div>
  )
}
