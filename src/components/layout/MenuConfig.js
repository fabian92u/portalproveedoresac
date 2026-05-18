import {
  Activity,
  CalendarDays,
  CheckSquare,
  ClipboardList,
  Database,
  FileText,
  History,
  Inbox,
  Landmark,
  LayoutDashboard,
  PlusCircle,
  ShoppingCart,
  Wallet,
} from 'lucide-react'

export const menuByRole = {
  proveedor: [
    {
      path: '/proveedor/dashboard',
      label: 'Mis documentos',
      description: 'Resumen de documentos enviados.',
      icon: LayoutDashboard,
    },
    {
      path: '/proveedor/ordenes',
      label: 'Órdenes disponibles',
      description: 'Consulta de órdenes asociadas.',
      icon: ShoppingCart,
    },
    {
      path: '/proveedor/registrar',
      label: 'Registro de factura',
      description: 'Formulario visual para cargar comprobantes.',
      icon: FileText,
    },
    {
      path: '/proveedor/estado',
      label: 'Seguimiento documental',
      description: 'Estado y observaciones del trámite.',
      icon: Activity,
    },
  ],
  compras: [
    {
      path: '/compras/dashboard',
      label: 'Gestionar órdenes de compra',
      description: 'Resumen de órdenes y proveedores.',
      icon: LayoutDashboard,
    },
    {
      path: '/compras/maestros',
      label: 'Maestros de datos',
      description: 'Consulta y mantenimiento de proveedores.',
      icon: Database,
    },
    {
      path: '/compras/ordenes',
      label: 'Órdenes emitidas',
      description: 'Listado de órdenes registradas.',
      icon: ClipboardList,
    },
    {
      path: '/compras/nueva',
      label: 'Nueva orden de compra',
      description: 'Formulario visual para nueva OC.',
      icon: PlusCircle,
    },
    {
      path: '/compras/seguimiento',
      label: 'Seguimiento de OC',
      description: 'Revisión de hitos por orden.',
      icon: Activity,
    },
  ],
  contabilidad: [
    {
      path: '/contabilidad/dashboard',
      label: 'Validación documental',
      description: 'Resumen de la bandeja contable.',
      icon: LayoutDashboard,
    },
    {
      path: '/contabilidad/maestros',
      label: 'Maestros de datos',
      description: 'Consulta de proveedores registrados.',
      icon: Database,
    },
    {
      path: '/contabilidad/bandeja',
      label: 'Documentos recibidos',
      description: 'Bandeja de documentos.',
      icon: Inbox,
    },
    {
      path: '/contabilidad/validar',
      label: 'Revisión contable',
      description: 'Vista de revisión documental.',
      icon: CheckSquare,
    },
    {
      path: '/contabilidad/historial',
      label: 'Historial de validación',
      description: 'Consulta del historial contable.',
      icon: History,
    },
  ],
  tesoreria: [
    {
      path: '/tesoreria/dashboard',
      label: 'Control de pagos',
      description: 'Resumen de programación y pagos.',
      icon: LayoutDashboard,
    },
    {
      path: '/tesoreria/maestros',
      label: 'Maestros de datos',
      description: 'Consulta de proveedores registrados.',
      icon: Database,
    },
    {
      path: '/tesoreria/programar',
      label: 'Programación de pagos',
      description: 'Formulario visual para programar pagos.',
      icon: CalendarDays,
    },
    {
      path: '/tesoreria/pagos',
      label: 'Pagos realizados',
      description: 'Consulta de pagos registrados.',
      icon: Wallet,
    },
    {
      path: '/tesoreria/historial',
      label: 'Historial de pagos',
      description: 'Seguimiento del historial de pagos.',
      icon: Landmark,
    },
  ],
}

export const defaultRouteByRole = Object.fromEntries(
  Object.entries(menuByRole).map(([role, items]) => [role, items[0]?.path || '/login'])
)

export function getMenuItemByPath(pathname) {
  const allItems = Object.values(menuByRole).flat()
  return allItems.find((item) => item.path === pathname)
}
