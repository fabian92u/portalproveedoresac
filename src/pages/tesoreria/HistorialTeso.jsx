import DataTable from '../../components/common/DataTable'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import EstadoBadgeUI from '../../components/ui/EstadoBadgeUI'
import { historialPagosMock } from '../../data/pagos.mock'
import { formatDate } from '../../utils/formatters'

export default function HistorialTeso() {
  const columns = [
    { key: 'factura', header: 'Factura' },
    { key: 'proveedor', header: 'Proveedor' },
    {
      header: 'Fecha',
      render: (item) => formatDate(item.fecha),
    },
    {
      header: 'Resultado',
      render: (item) => <EstadoBadgeUI estado={item.resultado} />,
    },
    { key: 'detalle', header: 'Detalle' },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Tesorería"
        title="Historial de pagos"
        description="Trazabilidad de decisiones y resultados del flujo de pagos corporativo."
      />

      <PanelCard
        title="Bitácora de pagos"
        description="Seguimiento de programación, ejecución y observaciones del frente de tesorería."
      >
        <DataTable columns={columns} rows={historialPagosMock} rowKey="id" />
      </PanelCard>
    </div>
  )
}
