import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Sidebar from './Sidebar'

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setSidebarOpen(false)
  }, [location.pathname])

  return (
    <div className="min-h-screen lg:pl-[330px]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-10 top-10 grid grid-cols-7 gap-2 opacity-20">
          {Array.from({ length: 42 }).map((_, index) => (
            <span key={index} className="h-1.5 w-1.5 rounded-full bg-white" />
          ))}
        </div>
        <div className="absolute right-[-140px] top-[-80px] h-[420px] w-[420px] rounded-full border border-white/10" />
        <div className="absolute right-[8%] top-[10%] h-[520px] w-[520px] rounded-full border border-white/8" />
        <div className="absolute bottom-[-160px] left-[20%] h-[380px] w-[380px] rounded-full border border-white/8" />
      </div>

      <div className="relative flex min-h-screen gap-4 p-4 lg:gap-5 lg:p-5">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <Header onToggleSidebar={() => setSidebarOpen((current) => !current)} />

          <main className="min-h-[calc(100vh-8rem)] flex-1 overflow-auto rounded-[32px] border border-white/35 bg-[#fff9fb] p-4 shadow-[0_30px_90px_rgba(15,23,42,0.16)] backdrop-blur md:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
