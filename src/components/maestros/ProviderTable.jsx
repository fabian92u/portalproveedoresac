import DataTable from '../common/DataTable'
import EstadoBadgeUI from '../ui/EstadoBadgeUI'

export default function ProviderTable({ providers, canEdit = false, onEdit }) {
  const columns = [
    { key: 'razonSocial', header: 'Razón social' },
    { key: 'ruc', header: 'RUC' },
    { key: 'correo', header: 'Correo de contacto' },
    { key: 'telefono', header: 'Teléfono' },
    {
      header: 'Estado',
      render: (provider) => <EstadoBadgeUI estado={provider.estado} />,
    },
  ]

  if (canEdit) {
    columns.push({
      header: 'Acciones',
      align: 'right',
      render: (provider) => (
        <button
          type="button"
          onClick={() => onEdit(provider)}
          className="rounded-full px-3 py-2 text-sm font-semibold text-[var(--color-brand-700)] transition hover:bg-[var(--color-brand-50)]"
        >
          Editar
        </button>
      ),
    })
  }

  return (
    <DataTable
      columns={columns}
      rows={providers}
      rowKey="id"
      emptyMessage="No se encontraron proveedores con los filtros aplicados."
    />
  )
}
