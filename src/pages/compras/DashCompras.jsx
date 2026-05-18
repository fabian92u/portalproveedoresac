import { AlertCircle, Database, FileText, ShoppingCart } from 'lucide-react'
import DataTable from '../../components/common/DataTable'
import MetricCard from '../../components/common/MetricCard'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import EstadoBadgeUI from '../../components/ui/EstadoBadgeUI'
import { ordenesEmitidasMock } from '../../data/ordenes.mock'
import { proveedoresMock } from '../../data/proveedores.mock'
import { formatCurrency, formatDate } from '../../utils/formatters'

export default function DashCompras() {
  const emitidas = ordenesEmitidasMock.filter((item) => item.estado === 'Emitida').length
  const observadas = ordenesEmitidasMock.filter((item) => item.estado === 'Observada').length
  const conFactura = ordenesEmitidasMock.filter((item) => item.estado === 'Con factura').length
  const activos = proveedoresMock.filter((item) => item.estado === 'Activo').length

  const columns = [
    { key: 'id', header: 'OC' },
    { key: 'proveedor', header: 'Proveedor' },
    {
      header: 'Emisión',
      render: (item) => formatDate(item.fechaEmision),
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
        title="Gestionar órdenes de compra"
        description="Vista ejecutiva del frente de abastecimiento para monitorear proveedores, órdenes emitidas y focos de regularización."
      />

      <section className="grid gap-4 xl:grid-cols-4">
        <MetricCard
          label="OC emitidas"
          value={emitidas}
          helper="Órdenes listas para atención del proveedor."
          icon={ShoppingCart}
        />
        <MetricCard
          label="Con factura"
          value={conFactura}
          helper="Órdenes que ya ingresaron al flujo documental."
          icon={FileText}
          tone="info"
        />
        <MetricCard
          label="Proveedores activos"
          value={activos}
          helper="Base maestra habilitada para operar en el portal."
          icon={Database}
          tone="success"
        />
        <MetricCard
          label="Observaciones abiertas"
          value={observadas}
          helper="Casos que requieren coordinación con proveedor o contabilidad."
          icon={AlertCircle}
          tone="warning"
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <PanelCard
          title="Órdenes recientes"
          description="Seguimiento rápido de las últimas órdenes emitidas por el área."
        >
          <DataTable columns={columns} rows={ordenesEmitidasMock} rowKey="id" />
        </PanelCard>

        <PanelCard
          title="Focos de gestión"
          description="Pendientes recomendados para el frente de compras."
        >
          <div className="space-y-4 text-sm leading-6 text-slate-600">
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Confirmar con proveedores la aceptación de órdenes pendientes para evitar retrasos en el registro de factura.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Revisar los casos observados y coordinar la regularización documental antes del cierre contable.
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              Mantener actualizada la data maestra de proveedores, ya que impacta a Contabilidad y Tesorería.
            </div>
          </div>
        </PanelCard>
      </div>
    </div>
  )
}
