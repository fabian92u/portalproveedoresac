export default function Notificaciones() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Notificaciones</h1>

      <ul className="mt-6 space-y-3">
        <li className="bg-white p-3 rounded shadow">Factura F001-123 fue aprobada</li>
        <li className="bg-white p-3 rounded shadow">Factura F002-456 está siendo observada</li>
      </ul>
    </div>
  )
}