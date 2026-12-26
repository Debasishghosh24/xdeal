import { AboutSection } from '../features/about/AboutSection'
import { AIAlgorithmsSection } from '../features/ai-algorithms/AIAlgorithmsSection'
import { AppDownloadSection } from '../features/app-download/AppDownloadSection'
import { ContactSection } from '../features/contact/ContactSection'
import { CryptoMarketsSection } from '../features/crypto-markets/CryptoMarketsSection'
import { FaqSection } from '../features/faq/FaqSection'
import { GettingStartedSection } from '../features/getting-started/GettingStartedSection'
import { HeroSection } from '../features/hero/HeroSection'
import { HowItWorksSection } from '../features/how-it-works/HowItWorksSection'
import { InvestmentCalculatorSection } from '../features/investment-calculator/InvestmentCalculatorSection'
import { MarketTickerSection } from '../features/market-ticker/MarketTickerSection'
import { RealTimeAnalysisSection } from '../features/real-time-analysis/RealTimeAnalysisSection'
import { WhyXDealSection } from '../features/why-xdeal/WhyXDealSection'
import { MainLayout } from '../layouts/MainLayout'

export function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <MarketTickerSection />
      <AboutSection />
      <CryptoMarketsSection />
      <AIAlgorithmsSection />
      <RealTimeAnalysisSection />
      <HowItWorksSection />
      <WhyXDealSection />
      <InvestmentCalculatorSection />
      <GettingStartedSection />
      <AppDownloadSection />
      <FaqSection />
      <ContactSection />
    </MainLayout>
  )
}
