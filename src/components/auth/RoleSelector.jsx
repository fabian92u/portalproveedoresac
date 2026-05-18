export default function RoleSelector({
  roles,
  selectedRole,
  setSelectedRole,
}) {
  return (
    <div className="rounded-[24px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] p-4">
      <label className="mb-4 block text-sm font-semibold text-slate-800">
        Selecciona tu rol
      </label>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {roles.map((role) => {
          const Icon = role.icon
          const active = selectedRole === role.id

          return (
            <button
              key={role.id}
              type="button"
              onClick={() => setSelectedRole(role.id)}
              className={`rounded-[20px] border p-4 text-left transition-all ${
                active
                  ? 'border-[var(--color-brand-500)] bg-white text-[var(--color-brand-700)] shadow-[0_14px_30px_rgba(143,16,53,0.12)]'
                  : 'border-[var(--color-line)] bg-white/80 text-slate-600 hover:border-[var(--color-brand-200)] hover:bg-white'
              }`}
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                  active ? 'bg-[var(--color-brand-50)]' : 'bg-slate-100'
                }`}
              >
                <Icon size={20} />
              </div>
              <p className="mt-4 text-sm font-semibold">{role.label}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">{role.description}</p>
            </button>
          )
        })}
      </div>
    </div>
  )
}
