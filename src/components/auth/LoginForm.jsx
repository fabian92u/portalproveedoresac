import {
  Eye,
  EyeOff,
  Headphones,
  Lock,
  ShieldCheck,
  User,
} from 'lucide-react'
import RoleSelector from './RoleSelector'

export default function LoginForm({
  roles,
  selectedRole,
  setSelectedRole,
  showPassword,
  setShowPassword,
  values,
  onInputChange,
  onLogin,
}) {
  return (
    <section className="relative z-10 flex justify-center lg:justify-end">
      <div className="w-full max-w-[640px] rounded-[36px] bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.18)] md:p-8">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-brand-100)] text-[var(--color-brand-700)]">
            <User size={26} />
          </div>
          <h2 className="mt-4 text-3xl font-bold text-slate-900">Iniciar sesión</h2>
        </div>

        <form onSubmit={onLogin} className="mt-7 space-y-4">
          <RoleSelector
            roles={roles}
            selectedRole={selectedRole}
            setSelectedRole={setSelectedRole}
          />

          <label className="block space-y-2">
            <span className="text-sm font-semibold text-slate-700">Usuario</span>
            <div className="flex items-center gap-3 rounded-[18px] border border-[var(--color-line)] bg-white px-4 py-3 transition focus-within:border-[var(--color-brand-500)] focus-within:ring-4 focus-within:ring-[var(--color-brand-500)]/10">
              <User size={18} className="text-slate-400" />
              <input
                name="username"
                value={values.username}
                onChange={onInputChange}
                placeholder="Ingrese su usuario"
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </div>
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-semibold text-slate-700">Clave</span>
            <div className="flex items-center gap-3 rounded-[18px] border border-[var(--color-line)] bg-white px-4 py-3 transition focus-within:border-[var(--color-brand-500)] focus-within:ring-4 focus-within:ring-[var(--color-brand-500)]/10">
              <Lock size={18} className="text-slate-400" />
              <input
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={values.password}
                onChange={onInputChange}
                placeholder="Ingrese su clave"
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                className="text-slate-400 transition hover:text-slate-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          <button
            type="submit"
            className="w-full rounded-[18px] bg-[var(--color-brand-700)] py-3.5 text-base font-semibold text-white transition hover:bg-[var(--color-brand-800)]"
          >
            Ingresar
          </button>
        </form>

        <div className="mt-5 rounded-[22px] border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-brand-100)] text-[var(--color-brand-700)]">
              <Headphones size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800" alling = "center">
                ¿Olvidaste tu contraseña? Para soporte comunicarse con:
              </p>
              <p className="text-sm text-slate-500">
                Correo electrónico: wportal$@acfarma.com
                <br />
                Telf: (+511) 618-4900
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
