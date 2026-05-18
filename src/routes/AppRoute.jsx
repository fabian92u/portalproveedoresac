import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout'
import Login from '../pages/auth/Login'
import DashCompras from '../pages/compras/DashCompras'
import MaestrosCompras from '../pages/compras/MaestrosCompras'
import NuevaOC from '../pages/compras/NuevaOC'
import OrdenCompra from '../pages/compras/OrdenCompra'
import SeguimientoOC from '../pages/compras/SeguimientoOC'
import BandejaDocs from '../pages/contabilidad/BandejaDocs'
import DashContabilidad from '../pages/contabilidad/DashContabilidad'
import HistorialConta from '../pages/contabilidad/HistorialConta'
import MaestrosContabilidad from '../pages/contabilidad/MaestrosContabilidad'
import Validar from '../pages/contabilidad/Validar'
import DashProveedor from '../pages/proveedor/DashProveedor'
import EstadoDocs from '../pages/proveedor/EstadoDocs'
import RegistrarFact from '../pages/proveedor/RegistrarFact'
import VerOC from '../pages/proveedor/VerOC'
import DashTesoreria from '../pages/tesoreria/DashTesoreria'
import HistorialTeso from '../pages/tesoreria/HistorialTeso'
import MaestrosTesoreria from '../pages/tesoreria/MaestrosTesoreria'
import Pagos from '../pages/tesoreria/Pagos'
import ProgramarPago from '../pages/tesoreria/ProgramarPago'
import ProtectedRoute from './ProtectedRoute'
import RoleRoute from './RoleRoute'

export default function AppRoute() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route
            path="/proveedor/dashboard"
            element={
              <RoleRoute role="proveedor">
                <DashProveedor />
              </RoleRoute>
            }
          />
          <Route
            path="/proveedor/ordenes"
            element={
              <RoleRoute role="proveedor">
                <VerOC />
              </RoleRoute>
            }
          />
          <Route
            path="/proveedor/registrar"
            element={
              <RoleRoute role="proveedor">
                <RegistrarFact />
              </RoleRoute>
            }
          />
          <Route
            path="/proveedor/estado"
            element={
              <RoleRoute role="proveedor">
                <EstadoDocs />
              </RoleRoute>
            }
          />

          <Route
            path="/compras/dashboard"
            element={
              <RoleRoute role="compras">
                <DashCompras />
              </RoleRoute>
            }
          />
          <Route
            path="/compras/maestros"
            element={
              <RoleRoute role="compras">
                <MaestrosCompras />
              </RoleRoute>
            }
          />
          <Route
            path="/compras/ordenes"
            element={
              <RoleRoute role="compras">
                <OrdenCompra />
              </RoleRoute>
            }
          />
          <Route
            path="/compras/nueva"
            element={
              <RoleRoute role="compras">
                <NuevaOC />
              </RoleRoute>
            }
          />
          <Route
            path="/compras/seguimiento"
            element={
              <RoleRoute role="compras">
                <SeguimientoOC />
              </RoleRoute>
            }
          />

          <Route
            path="/contabilidad/dashboard"
            element={
              <RoleRoute role="contabilidad">
                <DashContabilidad />
              </RoleRoute>
            }
          />
          <Route
            path="/contabilidad/maestros"
            element={
              <RoleRoute role="contabilidad">
                <MaestrosContabilidad />
              </RoleRoute>
            }
          />
          <Route
            path="/contabilidad/bandeja"
            element={
              <RoleRoute role="contabilidad">
                <BandejaDocs />
              </RoleRoute>
            }
          />
          <Route
            path="/contabilidad/validar"
            element={
              <RoleRoute role="contabilidad">
                <Validar />
              </RoleRoute>
            }
          />
          <Route
            path="/contabilidad/historial"
            element={
              <RoleRoute role="contabilidad">
                <HistorialConta />
              </RoleRoute>
            }
          />

          <Route
            path="/tesoreria/dashboard"
            element={
              <RoleRoute role="tesoreria">
                <DashTesoreria />
              </RoleRoute>
            }
          />
          <Route
            path="/tesoreria/maestros"
            element={
              <RoleRoute role="tesoreria">
                <MaestrosTesoreria />
              </RoleRoute>
            }
          />
          <Route
            path="/tesoreria/programar"
            element={
              <RoleRoute role="tesoreria">
                <ProgramarPago />
              </RoleRoute>
            }
          />
          <Route
            path="/tesoreria/pagos"
            element={
              <RoleRoute role="tesoreria">
                <Pagos />
              </RoleRoute>
            }
          />
          <Route
            path="/tesoreria/historial"
            element={
              <RoleRoute role="tesoreria">
                <HistorialTeso />
              </RoleRoute>
            }
          />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
