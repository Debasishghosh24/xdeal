import aiAlgorithmsImg from '../../../assets/images/hero/hero-ai-algorithms.png'
import calculatorImg from '../../../assets/images/hero/hero-calculator.png'
import realTimeAnalysisImg from '../../../assets/images/hero/hero-real-time-analysis.png'
import secureInvestmentImg from '../../../assets/images/hero/hero-secure-investment.png'
import heroXLogoImg from '../../../assets/images/hero/hero-x-logo.png'

export interface HeroFeatureAsset {
  id: string
  title: string
  href: string
  image: string
  alt: string
  positionClass: string
  floatDelay: number
  parallaxFactor: number
  pulseColor: 'lavender' | 'mint'
}

export const HERO_CENTER_ASSET = {
  image: heroXLogoImg,
  alt: 'XDealAI Holographic X Emblem',
}

export const HERO_FEATURE_ASSETS: HeroFeatureAsset[] = [
  {
    id: 'ai-algorithms',
    title: 'AI Algorithms',
    href: '#ai-algorithms',
    image: aiAlgorithmsImg,
    alt: 'AI Algorithms Neural Processor',
    positionClass: 'top-0 left-[1%] sm:left-[3%] md:top-2 md:left-[2%] lg:left-[4%]',
    floatDelay: 0,
    parallaxFactor: 14,
    pulseColor: 'lavender',
  },
  {
    id: 'secure-investment',
    title: 'Secure Investment',
    href: '#about',
    image: secureInvestmentImg,
    alt: 'Secure Investment Holographic Shield',
    positionClass: 'top-0 right-[1%] sm:right-[3%] md:top-2 md:right-[2%] lg:right-[4%]',
    floatDelay: 0.9,
    parallaxFactor: -14,
    pulseColor: 'mint',
  },
  {
    id: 'real-time-analysis',
    title: 'Real Time Analysis',
    href: '#real-time-analysis',
    image: realTimeAnalysisImg,
    alt: 'Real Time Analysis Financial Chart',
    positionClass: 'bottom-0 left-[1%] sm:left-[3%] md:bottom-2 md:left-[4%] lg:left-[6%]',
    floatDelay: 1.6,
    parallaxFactor: 18,
    pulseColor: 'lavender',
  },
  {
    id: 'calculator',
    title: 'Investment Calculator',
    href: '#calculator',
    image: calculatorImg,
    alt: 'Investment Calculator',
    positionClass: 'bottom-0 right-[1%] sm:right-[3%] md:bottom-2 md:right-[4%] lg:right-[6%]',
    floatDelay: 2.3,
    parallaxFactor: -18,
    pulseColor: 'mint',
  },
]
