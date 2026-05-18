export const initialProviderForm = {
  razonSocial: '',
  ruc: '',
  correo: '',
  telefono: '',
}

export const proveedoresMock = [
  {
    id: 'PROV-01',
    razonSocial: 'Proveedor de referencia 01',
    ruc: 'Por definir',
    correo: 'Sin definir',
    telefono: 'Sin definir',
    estado: 'Activo',
  },
  {
    id: 'PROV-02',
    razonSocial: 'Proveedor de referencia 02',
    ruc: 'Por definir',
    correo: 'Sin definir',
    telefono: 'Sin definir',
    estado: 'Activo',
  },
  {
    id: 'PROV-03',
    razonSocial: 'Proveedor de referencia 03',
    ruc: 'Por definir',
    correo: 'Sin definir',
    telefono: 'Sin definir',
    estado: 'Inactivo',
  },
]

export const maestrosNotes = {
  compras:
    'Compras administra esta vista. El registro y la edición de proveedores siguen reservados para esa área.',
  contabilidad:
    'Contabilidad solo consulta esta información para revisar datos básicos del proveedor durante la validación documental.',
  tesoreria:
    'Tesorería solo consulta esta información como apoyo visual para la programación y revisión de pagos.',
}
