import LoginNoticeCard from './LoginNoticeCard'
import { loginHighlights } from '../../data/loginContent'
import logoAcFarma from '../../assets/logo-acfarma.png'

function HighlightCard({ icon: Icon, title, text }) {
  return (
    <article className="rounded-[24px] border border-white/10 bg-white/8 p-5 backdrop-blur-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white">
        <Icon size={22} />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-white/75">{text}</p>
    </article>
  )
}

export default function LoginHero() {
  return (
    <section className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/[0.04] p-6 text-white shadow-[0_24px_70px_rgba(15,23,42,0.2)] backdrop-blur-sm lg:min-h-[780px] lg:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_38%)]" />

      <div className="relative flex h-full flex-col justify-between gap-8">
        <div>
          <div className="flex items-center">
            <img
              src={logoAcFarma}
              alt="AC Farma"
              className="h-16 w-auto object-contain sm:h-20"
            />
          </div>

          <div className="mt-10 max-w-[680px]">
            <h1 className="mt-5 text-5xl font-black leading-none tracking-tight sm:text-6xl">
              Bienvenido
            </h1>

            <p className="mt-3 text-3xl font-light leading-tight text-white/90 sm:text-4xl">
              a nuestro Portal de Proveedores
            </p>

            <p className="mt-2 text-3xl font-bold text-[#ff7b9d] sm:text-4xl">
              AC Farma
            </p>

            <p className="mt-8 max-w-[620px] text-base leading-8 text-white/82 sm:text-lg">
              Una herramienta web que permite remitir facturas en línea y consultar información documental relacionada.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {loginHighlights.map((item) => (
              <HighlightCard key={item.title} {...item} />
            ))}
          </div>
        </div>

        <LoginNoticeCard />
      </div>
    </section>
  )
}