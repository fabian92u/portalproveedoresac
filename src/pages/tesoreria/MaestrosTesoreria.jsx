import { useState } from 'react'
import { Database, Landmark, Users } from 'lucide-react'
import MetricCard from '../../components/common/MetricCard'
import PageHeader from '../../components/common/PageHeader'
import PanelCard from '../../components/common/PanelCard'
import ProviderFilters from '../../components/maestros/ProviderFilters'
import ProviderTable from '../../components/maestros/ProviderTable'
import { maestrosNotes, proveedoresMock } from '../../data/proveedores.mock'
import { filterProviders, initialProviderFilters } from '../../utils/providerFilters'

export default function MaestrosTesoreria() {
  const [filters, setFilters] = useState(initialProviderFilters)
  const filteredProviders = filterProviders(proveedoresMock, filters)
  const activeProviders = proveedoresMock.filter((item) => item.estado === 'Activo').length

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Tesorería"
        title="Maestros de datos"
        description="Vista de consulta para revisar la ficha básica del proveedor como apoyo al control de pagos."
      />

      <section className="grid gap-4 xl:grid-cols-3">
        <MetricCard
          label="Proveedores visibles"
          value={proveedoresMock.length}
          helper="Base compartida desde Compras."
          icon={Users}
        />
        <MetricCard
          label="Activos"
          value={activeProviders}
          helper="Registros disponibles para referencia."
          icon={Database}
          tone="success"
        />
        <MetricCard
          label="Resultado filtrado"
          value={filteredProviders.length}
          helper="Coincidencias según la búsqueda aplicada."
          icon={Landmark}
          tone="info"
        />
      </section>

      <PanelCard title="Filtros de búsqueda" description="Consulta por razón social, RUC, correo o estado.">
        <ProviderFilters
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(initialProviderFilters)}
        />
      </PanelCard>

      <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <PanelCard
          title="Consulta de proveedores"
          description="Vista solo lectura disponible para Tesorería."
        >
          <ProviderTable providers={filteredProviders} />
        </PanelCard>

        <PanelCard title="Alcance del rol" description="Restricción aplicada para Tesorería.">
          <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4 text-sm leading-6 text-slate-600">
            {maestrosNotes.tesoreria}
          </div>
        </PanelCard>
      </div>
    </div>
  )
}
