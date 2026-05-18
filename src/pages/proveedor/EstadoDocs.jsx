import DataTable from '../../components/common/DataTable'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import EstadoBadgeUI from '../../components/ui/EstadoBadgeUI'
import { facturasProveedorMock } from '../../data/facturas.mock'
import { formatCurrency, formatDate } from '../../utils/formatters'

export default function EstadoDocs() {
  const columns = [
    { key: 'factura', header: 'Factura' },
    { key: 'ordenCompra', header: 'OC' },
    {
      header: 'Registro',
      render: (item) => formatDate(item.fechaRegistro),
    },
    {
      header: 'Monto',
      render: (item) => formatCurrency(item.monto),
    },
    {
      header: 'Estado',
      render: (item) => <EstadoBadgeUI estado={item.estado} />,
    },
    { key: 'observacion', header: 'Observación' },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Proveedor"
        title="Seguimiento documental"
        description="Consulta el estado visible de tus comprobantes y revisa las observaciones mostradas en el portal."
      />

      <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <PanelCard
          title="Trazabilidad de documentos"
          description="Cada estado resume el punto actual del comprobante dentro de la vista."
        >
          <DataTable columns={columns} rows={facturasProveedorMock} rowKey="id" />
        </PanelCard>

        <PanelCard title="Lectura de estados" description="Referencias rápidas para interpretar cada resultado.">
          <div className="space-y-4 text-sm leading-6 text-slate-600">
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              <p className="font-semibold text-slate-800">Registrada / En revisión</p>
              <p className="mt-2">El documento ya aparece en la vista y sigue su revisión interna.</p>
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              <p className="font-semibold text-slate-800">Observada</p>
              <p className="mt-2">Se muestra una observación pendiente antes de continuar.</p>
            </div>
            <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
              <p className="font-semibold text-slate-800">Contabilizado / Pagado</p>
              <p className="mt-2">El comprobante cerró su recorrido dentro de esta referencia visual.</p>
            </div>
          </div>
        </PanelCard>
      </div>
    </div>
  )
}
