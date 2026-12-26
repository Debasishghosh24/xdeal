import { ScrollReveal } from '../../../components/animations/ScrollReveal'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { PWAInstallButton } from '../../pwa/components/PWAInstallButton'

export function AppDownloadContent() {
  return (
    <ScrollReveal>
      <SectionHeading
        eyebrow="XDEAL AI WEB APP"
        title="Take XDeal AI"
        highlight="Wherever You Go."
        description="Install XDeal AI directly on your device and access the platform through a seamless standalone app experience."
      />

      <div className="mt-8 flex flex-col items-start gap-4">
        <PWAInstallButton
          label="Install App"
          variant="primary"
          className="px-7 py-3.5 text-sm sm:text-base"
        />
      </div>
    </ScrollReveal>
  )
}
