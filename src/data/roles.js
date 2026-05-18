import {
  Building2,
  Calculator,
  Landmark,
  ShoppingCart,
} from 'lucide-react'

export const roles = [
  {
    id: 'proveedor',
    label: 'Proveedor',
    icon: Building2,
    description: 'Consulta de documentos y órdenes.',
  },
  {
    id: 'compras',
    label: 'Compras',
    icon: ShoppingCart,
    description: 'Gestión interna del abastecimiento.',
  },
  {
    id: 'contabilidad',
    label: 'Contabilidad',
    icon: Calculator,
    description: 'Revisión documental del portal.',
  },
  {
    id: 'tesoreria',
    label: 'Tesorería',
    icon: Landmark,
    description: 'Seguimiento del flujo de pagos.',
  },
]

export const roleLabelById = Object.fromEntries(
  roles.map((role) => [role.id, role.label])
)
