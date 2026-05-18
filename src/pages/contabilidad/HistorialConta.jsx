import DataTable from '../../components/common/DataTable'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import EstadoBadgeUI from '../../components/ui/EstadoBadgeUI'
import { historialValidacionMock } from '../../data/facturas.mock'
import { formatDate } from '../../utils/formatters'

export default function HistorialConta() {
  const columns = [
    { key: 'factura', header: 'Factura' },
    { key: 'proveedor', header: 'Proveedor' },
    { key: 'analista', header: 'Analista' },
    {
      header: 'Fecha',
      render: (item) => formatDate(item.fecha),
    },
    {
      header: 'Resultado',
      render: (item) => <EstadoBadgeUI estado={item.resultado} />,
    },
    { key: 'comentario', header: 'Comentario' },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Contabilidad"
        title="Historial de validación"
        description="Registro visual de decisiones contables tomadas sobre la documentación recibida desde el portal."
      />

      <PanelCard
        title="Trazabilidad de validaciones"
        description="Histórico de resultados y comentarios emitidos por el equipo contable."
      >
        <DataTable columns={columns} rows={historialValidacionMock} rowKey="id" />
      </PanelCard>
    </div>
  )
}
