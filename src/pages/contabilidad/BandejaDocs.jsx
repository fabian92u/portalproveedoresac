import DataTable from '../../components/common/DataTable'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import EstadoBadgeUI from '../../components/ui/EstadoBadgeUI'
import { documentosRecibidosMock } from '../../data/facturas.mock'
import { formatCurrency, formatDate } from '../../utils/formatters'

export default function BandejaDocs() {
  const columns = [
    { key: 'factura', header: 'Factura' },
    { key: 'ordenCompra', header: 'OC' },
    { key: 'proveedor', header: 'Proveedor' },
    { key: 'ruc', header: 'RUC' },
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
        title="Documentos recibidos"
        description="Bandeja visual para consultar los comprobantes recibidos en el portal."
      />

      <PanelCard title="Bandeja contable" description="Listado visible de documentos para revisión.">
        <DataTable columns={columns} rows={documentosRecibidosMock} rowKey="id" />
      </PanelCard>
    </div>
  )
}
