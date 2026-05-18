import DataTable from '../../components/common/DataTable'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import EstadoBadgeUI from '../../components/ui/EstadoBadgeUI'
import { ordenesEmitidasMock } from '../../data/ordenes.mock'
import { formatCurrency, formatDate } from '../../utils/formatters'

export default function OrdenCompra() {
  const columns = [
    { key: 'id', header: 'OC' },
    { key: 'proveedor', header: 'Proveedor' },
    { key: 'categoria', header: 'Categoría' },
    {
      header: 'Emisión',
      render: (item) => formatDate(item.fechaEmision),
    },
    {
      header: 'Entrega',
      render: (item) => formatDate(item.fechaEntrega),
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
        eyebrow="Compras"
        title="Órdenes emitidas"
        description="Listado consolidado de órdenes generadas por el área de Compras para seguimiento interno del portal."
      />

      <PanelCard
        title="Listado de órdenes"
        description="Cada registro muestra proveedor, importe y estado actual del flujo documental asociado."
      >
        <DataTable columns={columns} rows={ordenesEmitidasMock} rowKey="id" />
      </PanelCard>
    </div>
  )
}
