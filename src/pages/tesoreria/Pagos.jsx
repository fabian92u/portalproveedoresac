import DataTable from '../../components/common/DataTable'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import EstadoBadgeUI from '../../components/ui/EstadoBadgeUI'
import { pagosRealizadosMock } from '../../data/pagos.mock'
import { formatCurrency, formatDate } from '../../utils/formatters'

export default function Pagos() {
  const columns = [
    { key: 'factura', header: 'Factura' },
    { key: 'proveedor', header: 'Proveedor' },
    {
      header: 'Fecha de pago',
      render: (item) => formatDate(item.fechaPago),
    },
    {
      header: 'Monto',
      render: (item) => formatCurrency(item.monto),
    },
    { key: 'medio', header: 'Medio' },
    {
      header: 'Estado',
      render: (item) => <EstadoBadgeUI estado={item.estado} />,
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Tesorería"
        title="Pagos realizados"
        description="Consulta de pagos ejecutados y confirmados dentro del flujo del portal."
      />

      <PanelCard
        title="Ejecuciones confirmadas"
        description="Registro consolidado de pagos realizados por Tesorería."
      >
        <DataTable columns={columns} rows={pagosRealizadosMock} rowKey="id" />
      </PanelCard>
    </div>
  )
}
