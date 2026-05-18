import { useState } from 'react'
import { Database, PencilLine, PlusCircle, Users } from 'lucide-react'
import MetricCard from '../../components/common/MetricCard'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import ProviderFilters from '../../components/maestros/ProviderFilters'
import ProviderFormModal from '../../components/maestros/ProviderFormModal'
import ProviderTable from '../../components/maestros/ProviderTable'
import { initialProviderForm, maestrosNotes, proveedoresMock } from '../../data/proveedores.mock'
import { filterProviders, initialProviderFilters } from '../../utils/providerFilters'

export default function MaestrosCompras() {
  const [filters, setFilters] = useState(initialProviderFilters)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formValues, setFormValues] = useState(initialProviderForm)
  const [formError, setFormError] = useState('')
  const [feedback, setFeedback] = useState('')

  const filteredProviders = filterProviders(proveedoresMock, filters)
  const activeProviders = proveedoresMock.filter((item) => item.estado === 'Activo').length
  const inactiveProviders = proveedoresMock.filter((item) => item.estado === 'Inactivo').length

  const closeModal = () => {
    setModalOpen(false)
    setEditingId(null)
    setFormValues(initialProviderForm)
    setFormError('')
  }

  const handleOpenRegister = () => {
    setEditingId(null)
    setFormValues(initialProviderForm)
    setFormError('')
    setFeedback('')
    setModalOpen(true)
  }

  const handleOpenEdit = (provider) => {
    setEditingId(provider.id)
    setFormValues({
      razonSocial: provider.razonSocial,
      ruc: provider.ruc,
      correo: provider.correo,
      telefono: provider.telefono,
    })
    setFormError('')
    setFeedback('')
    setModalOpen(true)
  }

  const handleFormChange = (event) => {
    const { name, value } = event.target
    setFormValues((current) => ({ ...current, [name]: value }))
    setFormError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const hasEmptyField = Object.values(formValues).some((value) => !value.trim())

    if (hasEmptyField) {
      setFormError('Completa razón social, RUC, correo y teléfono para revisar el formulario.')
      return
    }

    closeModal()
    setFeedback(
      editingId
        ? 'Vista visual: los cambios no se guardaron todavía.'
        : 'Vista visual: el proveedor no se registró todavía.'
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Compras"
        title="Maestros de datos"
        description="Compras es el único rol que puede abrir el registro y la edición de proveedores desde esta misma pantalla."
        actions={
          <button
            type="button"
            onClick={handleOpenRegister}
            className="inline-flex items-center gap-2 rounded-[18px] bg-[var(--color-brand-700)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-brand-800)]"
          >
            <PlusCircle size={16} />
            Registrar proveedor
          </button>
        }
      />

      <section className="grid gap-4 xl:grid-cols-4">
        <MetricCard
          label="Total de proveedores"
          value={proveedoresMock.length}
          helper="Base visible para las áreas autorizadas."
          icon={Users}
        />
        <MetricCard
          label="Activos"
          value={activeProviders}
          helper="Registros disponibles en la vista actual."
          icon={Database}
          tone="success"
        />
        <MetricCard
          label="Inactivos"
          value={inactiveProviders}
          helper="Registros marcados solo como referencia."
          icon={PencilLine}
          tone="warning"
        />
        <MetricCard
          label="Resultado filtrado"
          value={filteredProviders.length}
          helper="Coincidencias según la búsqueda aplicada."
          icon={Users}
          tone="info"
        />
      </section>

      {feedback ? (
        <div className="rounded-[22px] border border-[var(--color-brand-200)] bg-[var(--color-brand-50)] px-4 py-3 text-sm text-[var(--color-brand-700)]">
          {feedback}
        </div>
      ) : null}

      <PanelCard
        title="Filtros de búsqueda"
        description="Consulta proveedores por razón social, RUC, correo o estado."
      >
        <ProviderFilters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(initialProviderFilters)}
        />
      </PanelCard>

      <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <PanelCard
          title="Proveedores"
          description="Vista principal del módulo para registrar o revisar la ficha básica de cada proveedor."
        >
          <ProviderTable providers={filteredProviders} canEdit onEdit={handleOpenEdit} />
        </PanelCard>

        <PanelCard
          title="Regla del módulo"
          description="Alcance visible en esta etapa del frontend."
        >
          <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4 text-sm leading-6 text-slate-600">
            {maestrosNotes.compras}
          </div>
        </PanelCard>
      </div>

      <ProviderFormModal
        open={modalOpen}
        mode={editingId ? 'edit' : 'create'}
        values={formValues}
        error={formError}
        onChange={handleFormChange}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
