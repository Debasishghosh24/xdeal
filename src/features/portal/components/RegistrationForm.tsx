import { CheckCircle2, Eye, EyeOff } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Button } from '../../../components/ui/Button'

const COUNTRY_CODES = [
  { code: '+971', label: 'UAE (+971)' },
  { code: '+91', label: 'India (+91)' },
  { code: '+1', label: 'USA / Canada (+1)' },
  { code: '+44', label: 'United Kingdom (+44)' },
  { code: '+65', label: 'Singapore (+65)' },
  { code: '+61', label: 'Australia (+61)' },
  { code: '+49', label: 'Germany (+49)' },
  { code: '+33', label: 'France (+33)' },
  { code: '+81', label: 'Japan (+81)' },
  { code: '+966', label: 'Saudi Arabia (+966)' },
]

export function RegistrationForm() {
  const [sponsorId, setSponsorId] = useState('')
  const [sponsorName, setSponsorName] = useState('')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [countryCode, setCountryCode] = useState('')
  const [mobileNo, setMobileNo] = useState('')
  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [showConfirmPass, setShowConfirmPass] = useState(false)
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    if (!fullName.trim() || !email.trim() || !countryCode || !mobileNo.trim() || !loginId.trim()) {
      setError('Please complete all required account fields.')
      return
    }
    if (password.length < 6) {
      setError('Secure password must be at least 6 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (!agreed) {
      setError('Please agree to the Terms of Service and Privacy Policy.')
      return
    }

    setError(null)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="py-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#A8F5DA]" />
        <h2 className="mt-3 text-lg font-semibold text-[#F5F5F7]">
          Registration Prepared
        </h2>
        <p className="mt-1.5 text-xs text-[#A1A1AA]">
          Account details prepared for <span className="text-[#F5F5F7]">{fullName}</span> ({loginId}).
          Connect this form to your registration endpoint for live onboarding.
        </p>
        <Button
          variant="outline"
          className="mt-5 px-5 py-2 text-xs"
          onClick={() => setSubmitted(false)}
        >
          Edit Registration
        </Button>
      </div>
    )
  }

  const inputClass =
    'w-full rounded-xl border border-white/12 bg-[#050507]/90 px-3.5 py-2.5 text-sm text-[#F5F5F7] placeholder-[#52525B] transition-colors focus:border-[#B98CFF] focus:outline-none'

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <h1 className="text-center text-base font-semibold tracking-wider text-[#F5F5F7] uppercase sm:text-lg">
        OPEN LIVE ACCOUNT
      </h1>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="reg-sponsor-id" className="mb-1.5 block text-xs text-[#A1A1AA]">
            Sponsor Login Id
          </label>
          <input
            id="reg-sponsor-id"
            type="text"
            value={sponsorId}
            onChange={(e) => setSponsorId(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="reg-sponsor-name" className="mb-1.5 block text-xs text-[#A1A1AA]">
            Sponsor Name
          </label>
          <input
            id="reg-sponsor-name"
            type="text"
            value={sponsorName}
            onChange={(e) => setSponsorName(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="reg-full-name" className="mb-1.5 block text-xs text-[#A1A1AA]">
            Full Name
          </label>
          <input
            id="reg-full-name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="reg-email" className="mb-1.5 block text-xs text-[#A1A1AA]">
            Email Address
          </label>
          <input
            id="reg-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="reg-country-code" className="mb-1.5 block text-xs text-[#A1A1AA]">
            Country Code
          </label>
          <select
            id="reg-country-code"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            className={inputClass}
          >
            <option value="" className="bg-[#0B0B0F]">
              Select Country Code
            </option>
            {COUNTRY_CODES.map((c) => (
              <option key={c.code} value={c.code} className="bg-[#0B0B0F]">
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="reg-mobile" className="mb-1.5 block text-xs text-[#A1A1AA]">
            Mobile No.
          </label>
          <input
            id="reg-mobile"
            type="tel"
            required
            value={mobileNo}
            onChange={(e) => setMobileNo(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="reg-login-id" className="mb-1.5 block text-xs text-[#A1A1AA]">
            Login Id
          </label>
          <input
            id="reg-login-id"
            type="text"
            required
            value={loginId}
            onChange={(e) => setLoginId(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="reg-password" className="mb-1.5 block text-xs text-[#A1A1AA]">
            Create Secure Password
          </label>
          <div className="relative">
            <input
              id="reg-password"
              type={showPass ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${inputClass} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPass((p) => !p)}
              aria-label={showPass ? 'Hide password' : 'Show password'}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[#71717A] hover:text-[#F5F5F7] cursor-pointer"
            >
              {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="reg-confirm-password" className="mb-1.5 block text-xs text-[#A1A1AA]">
            Confirm Secure Password
          </label>
          <div className="relative">
            <input
              id="reg-confirm-password"
              type={showConfirmPass ? 'text' : 'password'}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`${inputClass} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPass((p) => !p)}
              aria-label={showConfirmPass ? 'Hide confirm password' : 'Show confirm password'}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[#71717A] hover:text-[#F5F5F7] cursor-pointer"
            >
              {showConfirmPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      <label className="flex items-center gap-2.5 pt-1 text-xs text-[#A1A1AA] cursor-pointer">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="h-4 w-4 rounded border-white/20 bg-[#050507] accent-[#B98CFF]"
        />
        <span>
          I agree to the <span className="text-[#F5F5F7]">Terms of Service</span> and{' '}
          <span className="text-[#F5F5F7]">Privacy Policy</span>
        </span>
      </label>

      {error && (
        <p role="alert" className="text-center text-xs font-medium text-rose-400">
          {error}
        </p>
      )}

      <div className="flex justify-center pt-2">
        <Button type="submit" variant="primary" className="px-10 py-2.5 text-xs uppercase tracking-wider">
          REGISTER
        </Button>
      </div>
    </form>
  )
}
