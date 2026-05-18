export const programacionPagosMock = [
  {
    id: 'PAG-001',
    factura: 'F-001',
    proveedor: 'Proveedor de referencia 01',
    fechaProgramada: '',
    monto: null,
    estado: 'Programado',
    cuenta: 'Cuenta por definir',
  },
  {
    id: 'PAG-002',
    factura: 'F-002',
    proveedor: 'Proveedor de referencia 02',
    fechaProgramada: '',
    monto: null,
    estado: 'Pendiente',
    cuenta: 'Cuenta por definir',
  },
  {
    id: 'PAG-003',
    factura: 'F-004',
    proveedor: 'Proveedor de referencia 01',
    fechaProgramada: '',
    monto: null,
    estado: 'Pagado',
    cuenta: 'Cuenta por definir',
  },
]

export const pagosRealizadosMock = [
  {
    id: 'TES-001',
    factura: 'F-004',
    proveedor: 'Proveedor de referencia 01',
    fechaPago: '',
    monto: null,
    medio: 'Medio por definir',
    estado: 'Pagado',
  },
  {
    id: 'TES-002',
    factura: 'F-001',
    proveedor: 'Proveedor de referencia 02',
    fechaPago: '',
    monto: null,
    medio: 'Medio por definir',
    estado: 'Pagado',
  },
]

export const historialPagosMock = [
  {
    id: 'HPT-001',
    proveedor: 'Proveedor de referencia 01',
    factura: 'F-004',
    fecha: '',
    resultado: 'Pagado',
    detalle: 'Pago referencial concluido.',
  },
  {
    id: 'HPT-002',
    proveedor: 'Proveedor de referencia 02',
    factura: 'F-002',
    fecha: '',
    resultado: 'Programado',
    detalle: 'Programación en seguimiento.',
  },
  {
    id: 'HPT-003',
    proveedor: 'Proveedor de referencia 03',
    factura: 'F-003',
    fecha: '',
    resultado: 'Pendiente',
    detalle: 'Esperando validación previa.',
  },
]
