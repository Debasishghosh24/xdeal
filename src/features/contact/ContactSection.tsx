import { Check, Copy, MapPin, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { ScrollReveal } from '../../components/animations/ScrollReveal'
import { Button } from '../../components/ui/Button'
import { GlassCard } from '../../components/ui/GlassCard'
import { SectionHeading } from '../../components/ui/SectionHeading'
import { CONTACT_CONTENT } from '../../constants/content'

export function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const fullAddress = `${CONTACT_CONTENT.addressLine1}, ${CONTACT_CONTENT.addressLine2}`

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSubmitted(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <section
      id="contact"
      className="relative border-t border-white/10 bg-[#0B0B0F] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Original Dubai Office Info */}
          <div className="lg:col-span-5">
            <ScrollReveal>
              <SectionHeading
                eyebrow={CONTACT_CONTENT.eyebrow}
                title="Contact"
                highlight="Us"
              />

              <GlassCard className="mt-8 p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#B98CFF]/30 bg-[#B98CFF]/10 text-[#D8C4FF]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-medium tracking-wider text-[#A1A1AA] uppercase">
                      Headquarters
                    </div>
                    <p className="mt-2 text-base leading-relaxed font-medium text-[#F5F5F7]">
                      {CONTACT_CONTENT.addressLine1}
                      <br />
                      {CONTACT_CONTENT.addressLine2}
                    </p>
                    <div className="mt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleCopyAddress}
                        className="px-4 py-2 text-xs"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#7ED321]" />
                            <span>Address Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Address</span>
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </ScrollReveal>
          </div>

          {/* Right: Minimalist Inquiry Form */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={0.12}>
              <GlassCard className="p-6 sm:p-8">
                {submitted ? (
                  <div className="py-10 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#A8F5DA]/40 bg-[#A8F5DA]/15 text-[#A8F5DA]">
                      <Check className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-[#F5F5F7]">
                      Message Prepared
                    </h3>
                    <p className="mt-2 text-sm text-[#A1A1AA]">
                      Thank you for reaching out to XDealAI.
                    </p>
                    <Button
                      variant="secondary"
                      className="mt-6"
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Inquiry
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block text-xs font-medium tracking-wider text-[#A1A1AA] uppercase"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full rounded-xl border border-white/12 bg-[#050505]/85 px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#71717A] transition-colors focus:border-[#B98CFF] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-xs font-medium tracking-wider text-[#A1A1AA] uppercase"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-white/12 bg-[#050505]/85 px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#71717A] transition-colors focus:border-[#B98CFF] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-xs font-medium tracking-wider text-[#A1A1AA] uppercase"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="How can we help?"
                        className="w-full resize-none rounded-xl border border-white/12 bg-[#050505]/85 px-4 py-3 text-sm text-[#F5F5F7] placeholder-[#71717A] transition-colors focus:border-[#B98CFF] focus:outline-none"
                      />
                    </div>

                    <div className="flex justify-end">
                      <Button type="submit" variant="primary">
                        <span>Send Message</span>
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </form>
                )}
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
