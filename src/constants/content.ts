export const PORTAL_URL = 'https://xdealai.com:84/xdeal_portal'

export interface NavItem {
  id: string
  label: string
  href: string
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'calculator', label: 'Calculator', href: '#calculator' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const BRAND_CONTENT = {
  name: 'XDealAI',
  tagline: 'AI Based Trading Platform',
  portalLabel: 'Start Investing',
  portalUrl: PORTAL_URL,
  copyright: '© 2026 XDealAI | AI Based Trading Platform',
}

export const HERO_CONTENT = {
  eyebrow: 'AI Based Trading Platform',
  headlineLine1: 'AI Powered Trading',
  headlineLine2: 'For The Future',
  description:
    'Advanced machine learning algorithms analyze global markets to deliver smart automated investment strategies.',
  primaryCta: 'Get Started',
  secondaryCta: 'Start Investing',
}

export const ABOUT_CONTENT = {
  eyebrow: '01 / 04 — ABOUT XDEALAI',
  heading: 'About XDealAI',
  description:
    'XDealAI uses artificial intelligence to analyze large financial datasets, detect patterns and identify profitable trading opportunities. Our AI powered trading engine processes market data faster than human analysis to deliver accurate investment insights.',
}

export interface FeatureSpec {
  id: string
  index: string
  title: string
  description: string
  sectionId: string
}

export const FEATURES_CONTENT: FeatureSpec[] = [
  {
    id: 'ai-algorithms',
    index: '02 / 04',
    title: 'AI Algorithms',
    description: 'Machine learning identifies trends and opportunities.',
    sectionId: 'ai-algorithms',
  },
  {
    id: 'real-time-analysis',
    index: '03 / 04',
    title: 'Real Time Analysis',
    description: 'Market data analyzed 24/7 for smarter decisions.',
    sectionId: 'real-time-analysis',
  },
  {
    id: 'secure-investment',
    index: '04 / 04',
    title: 'Secure Investment',
    description: 'Transparent AI based decision making system.',
    sectionId: 'about',
  },
]

export interface PlanOption {
  label: string
  value: number
}

export const CALCULATOR_CONTENT = {
  eyebrow: '05 — INVESTMENT CALCULATOR',
  heading: 'Investment Calculator',
  amountPlaceholder: 'Enter Investment USDT',
  daysPlaceholder: 'Duration Days',
  buttonLabel: 'Calculate Profit',
  plans: [
    { label: '4% Daily', value: 0.04 },
    { label: '2% Daily', value: 0.02 },
  ] satisfies PlanOption[],
}

export const CONTACT_CONTENT = {
  eyebrow: '06 — CONTACT US',
  heading: 'Contact Us',
  addressLine1: 'Jafza One - D55 Tower A 11th Floor',
  addressLine2: 'Mina Jebel Ali, Dubai',
}
