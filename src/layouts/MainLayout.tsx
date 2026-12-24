import type { ReactNode } from 'react'
import { Footer } from './Footer/Footer'
import { Navbar } from './Navbar/Navbar'

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F7]">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  )
}
