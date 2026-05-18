import LoginForm from '../../components/auth/LoginForm'
import LoginHero from '../../components/auth/LoginHero'

export default function LoginView(props) {
  return (
    <main className="relative min-h-[100dvh] overflow-y-auto bg-[linear-gradient(135deg,#56001b_0%,#760024_45%,#9b0a31_100%)]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-10 top-10 grid grid-cols-8 gap-2 opacity-20">
          {Array.from({ length: 48 }).map((_, index) => (
            <span key={index} className="h-1.5 w-1.5 rounded-full bg-white" />
          ))}
        </div>

        <div className="absolute right-[-140px] top-[-90px] h-[420px] w-[420px] rounded-full border border-white/10" />
        <div className="absolute right-[16%] top-[12%] h-[520px] w-[520px] rounded-full border border-white/10" />
        <div className="absolute bottom-[-180px] left-[20%] h-[420px] w-[420px] rounded-full border border-white/8" />
      </div>

      <div className="relative z-10 mx-auto min-h-[100dvh] max-w-[1600px] px-6 py-6 lg:grid lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-8">
        <LoginHero />
        <LoginForm {...props} />
      </div>
    </main>
  )
}