import { NavLink } from 'react-router-dom'
import { roles } from '../../data/roles'
import { getStoredUser } from '../../utils/storage'
import { menuByRole } from './MenuConfig'
import logoAcFarma from '../../assets/logo-acfarma.png'

export default function Sidebar({ isOpen, onClose }) {
  const user = getStoredUser()
  const role = user?.rol
  const menu = menuByRole[role] || []
  const roleConfig = roles.find((item) => item.id === role)

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-sm transition lg:hidden ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed inset-y-4 left-4 z-50 flex w-[290px] flex-col rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(78,0,24,0.96)_0%,rgba(55,0,17,0.96)_100%)] p-5 text-white shadow-[0_30px_80px_rgba(15,23,42,0.32)] transition duration-300 overflow-y-auto ${
          isOpen ? 'translate-x-0' : '-translate-x-[120%] lg:translate-x-0'
        }`}
      >
        <div className="mb-6 flex justify-center border-b border-white/10 pb-5">
          <img
            src={logoAcFarma}
            alt="AC Farma"
            className="h-14 w-auto object-contain"
          />
        </div>

        <nav className="flex-1 space-y-2">
          {menu.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `group flex items-start gap-3 rounded-[22px] px-4 py-3 transition ${
                    isActive
                      ? 'bg-white text-[var(--color-brand-700)] shadow-[0_12px_28px_rgba(15,23,42,0.14)]'
                      : 'text-white/78 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <span className="mt-0.5 rounded-2xl bg-black/10 p-2">
                  <Icon size={18} />
                </span>

                <span>
                  <span className="block text-sm font-semibold">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-xs leading-5 opacity-80">
                    {item.description}
                  </span>
                </span>
              </NavLink>
            )
          })}
        </nav>
      </aside>
    </>
  )
}