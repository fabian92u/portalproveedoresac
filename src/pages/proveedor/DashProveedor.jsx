import { AlertCircle, Clock, FileText, ShieldCheck } from 'lucide-react'
import DataTable from '../../components/common/DataTable'
import MetricCard from '../../components/common/MetricCard'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import EstadoBadgeUI from '../../components/ui/EstadoBadgeUI'
import { facturasProveedorMock } from '../../data/facturas.mock'
import { ordenesDisponiblesMock } from '../../data/ordenes.mock'
import { formatCurrency, formatDate } from '../../utils/formatters'

export default function DashProveedor() {
  const pendientes = facturasProveedorMock.filter((item) =>
    ['Registrada', 'En revisión'].includes(item.estado)
  ).length
  const observadas = facturasProveedorMock.filter((item) => item.estado === 'Observada').length
  const pagadas = facturasProveedorMock.filter((item) => item.estado === 'Pagado').length

  const documentColumns = [
    { key: 'factura', header: 'Factura' },
    { key: 'ordenCompra', header: 'OC vinculada' },
    {
      header: 'Monto',
      render: (item) => formatCurrency(item.monto),
    },
    {
      header: 'Registro',
      render: (item) => formatDate(item.fechaRegistro),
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
        title="Mis documentos"
        description="Resumen visual de documentos, observaciones y órdenes disponibles."
      />

      <section className="grid gap-4 xl:grid-cols-4">
        <MetricCard
          label="Documentos pendientes"
          value={pendientes}
          helper="Comprobantes en revisión dentro de la vista actual."
          icon={Clock}
        />
        <MetricCard
          label="Facturas visibles"
          value={facturasProveedorMock.length}
          helper="Documentos mostrados como referencia en esta etapa."
          icon={FileText}
          tone="info"
        />
        <MetricCard
          label="Observaciones"
          value={observadas}
          helper="Casos que todavía requieren revisión."
          icon={AlertCircle}
          tone="warning"
        />
        <MetricCard
          label="Pagadas"
          value={pagadas}
          helper="Comprobantes con flujo concluido en la vista."
          icon={ShieldCheck}
          tone="success"
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <PanelCard
          title="Últimos documentos"
          description="Seguimiento rápido del estado de cada comprobante."
        >
          <DataTable columns={documentColumns} rows={facturasProveedorMock} rowKey="id" />
        </PanelCard>

        <PanelCard title="Órdenes relacionadas" description="Referencias visibles para continuar la navegación.">
          <div className="space-y-4">
            {ordenesDisponiblesMock.map((order) => (
              <article
                key={order.id}
                className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{order.id}</p>
                    <p className="mt-1 text-sm text-slate-500">{order.categoria}</p>
                  </div>
                  <EstadoBadgeUI estado={order.estado} />
                </div>
                <p className="mt-4 text-sm text-slate-600">
                  Entrega estimada: <span className="font-semibold">{formatDate(order.fechaEntrega)}</span>
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Monto referencial: <span className="font-semibold">{formatCurrency(order.monto)}</span>
                </p>
              </article>
            ))}
          </div>
        </PanelCard>
      </div>
    </div>
  )
}
