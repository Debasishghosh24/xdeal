import type { ReactNode } from 'react'
import { Footer } from './Footer/Footer'
import { Navbar } from './Navbar/Navbar'

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#050505] text-[#F5F5F7]">
      <Navbar />
      <main className="w-full overflow-x-hidden">{children}</main>
      <Footer />
    </div>
  )
}
