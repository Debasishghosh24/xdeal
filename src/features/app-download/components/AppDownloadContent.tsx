import { Smartphone } from 'lucide-react'
import { ScrollReveal } from '../../../components/animations/ScrollReveal'
import { AppDownloadButton } from '../../../components/ui/AppDownloadButton'
import { SectionHeading } from '../../../components/ui/SectionHeading'
import { APP_DOWNLOAD } from '../../../constants/appDownload'

export function AppDownloadContent() {
  return (
    <ScrollReveal>
      <SectionHeading
        eyebrow={APP_DOWNLOAD.eyebrow}
        title={APP_DOWNLOAD.heading}
        highlight={APP_DOWNLOAD.headingHighlight}
        description={APP_DOWNLOAD.description}
      />

      <div className="mt-8 flex flex-col items-start gap-4">
        <AppDownloadButton
          label={APP_DOWNLOAD.sectionButtonLabel}
          variant="primary"
          className="px-7 py-3.5 text-sm sm:text-base"
        />

        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-[#A1A1AA]">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-[#F5F5F7]">
            <Smartphone className="h-3.5 w-3.5 text-[#A8F5DA]" />
            <span>Android {APP_DOWNLOAD.version}</span>
          </span>
          <span className="text-[#71717A]">{APP_DOWNLOAD.fileName}</span>
        </div>

        <p className="text-xs text-[#71717A]">{APP_DOWNLOAD.iosNotice}</p>
      </div>
    </ScrollReveal>
  )
}
