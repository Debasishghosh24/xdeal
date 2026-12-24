import { AboutSection } from '../features/about/AboutSection'
import { AIAlgorithmsSection } from '../features/ai-algorithms/AIAlgorithmsSection'
import { AppDownloadSection } from '../features/app-download/AppDownloadSection'
import { ContactSection } from '../features/contact/ContactSection'
import { HeroSection } from '../features/hero/HeroSection'
import { InvestmentCalculatorSection } from '../features/investment-calculator/InvestmentCalculatorSection'
import { RealTimeAnalysisSection } from '../features/real-time-analysis/RealTimeAnalysisSection'
import { MainLayout } from '../layouts/MainLayout'

export function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <AboutSection />
      <AIAlgorithmsSection />
      <RealTimeAnalysisSection />
      <InvestmentCalculatorSection />
      <AppDownloadSection />
      <ContactSection />
    </MainLayout>
  )
}
