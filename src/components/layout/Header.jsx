import { ChevronRight, LogOut, Menu } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { roleLabelById } from '../../data/roles'
import { clearStoredUser, getStoredUser } from '../../utils/storage'
import { getMenuItemByPath } from './MenuConfig'

const headerDateFormatter = new Intl.DateTimeFormat('es-PE', {
  weekday: 'long',
  day: '2-digit',
  month: 'long',
})

export default function Header({ onToggleSidebar }) {
  const location = useLocation()
  const navigate = useNavigate()
  const user = getStoredUser()
  const currentItem = getMenuItemByPath(location.pathname)

  const handleLogout = () => {
    clearStoredUser()
    navigate('/login', { replace: true })
  }

  return (
    <header className="rounded-[28px] border border-white/30 bg-white/92 p-4 shadow-[0_20px_55px_rgba(15,23,42,0.12)] backdrop-blur">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface-muted)] text-slate-700 transition hover:bg-white lg:hidden"
          >
            <Menu size={20} />
          </button>

          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
              <span>{roleLabelById[user?.rol] || 'Portal'}</span>
              <ChevronRight size={14} />
              <span>{currentItem?.label || 'Inicio'}</span>
            </div>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              {currentItem?.label || 'Portal de Proveedores'}
            </h1>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              {currentItem?.description || 'Vista visual del portal corporativo.'}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Fecha
            </p>
            <p className="mt-1 text-sm font-semibold capitalize text-slate-800">
              {headerDateFormatter.format(new Date())}
            </p>
          </div>

          <div className="rounded-[22px] border border-[var(--color-line)] bg-white px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-brand-700)]">
              Sesión
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-800">
              {roleLabelById[user?.rol] || 'Portal de Proveedores'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-2 rounded-[22px] bg-[var(--color-brand-700)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-brand-800)]"
          >
            <LogOut size={16} />
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  )
}
