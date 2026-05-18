import DataTable from '../../components/common/DataTable'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import EstadoBadgeUI from '../../components/ui/EstadoBadgeUI'
import { ordenesDisponiblesMock } from '../../data/ordenes.mock'
import { formatCurrency, formatDate } from '../../utils/formatters'

export default function VerOC() {
  const columns = [
    { key: 'id', header: 'Orden' },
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
        eyebrow="Proveedor"
        title="Órdenes disponibles"
        description="Consulta las órdenes de compra vigentes vinculadas a tu operación y revisa sus hitos clave antes de registrar la factura."
      />

      <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <PanelCard
          title="Órdenes vigentes"
          description="Las órdenes listadas a continuación se encuentran disponibles o en curso para atención documental."
        >
          <DataTable columns={columns} rows={ordenesDisponiblesMock} rowKey="id" />
        </PanelCard>

        <PanelCard
          title="Lineamientos rápidos"
          description="Recomendaciones para evitar observaciones en el flujo del portal."
        >
          <div className="space-y-4 text-sm leading-6 text-slate-600">
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Verifica que el número de OC consignado en la factura coincida exactamente con el emitido por Compras.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Mantén visibles la fecha de emisión, el monto y los datos del proveedor para facilitar la validación contable.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Si una orden aparece observada, regulariza primero la documentación antes de registrar nuevos comprobantes.
            </div>
          </div>
        </PanelCard>
      </div>
    </div>
  )
}
