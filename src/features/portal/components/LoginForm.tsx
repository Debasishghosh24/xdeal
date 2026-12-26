import { CheckCircle2, Eye, EyeOff, KeyRound, User } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Button } from '../../../components/ui/Button'

export function LoginForm() {
  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!loginId.trim() || !password.trim()) {
      setError('Please enter both your Login ID and Secure Password.')
      return
    }
    setError(null)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="py-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#A8F5DA]" />
        <h2 className="mt-3 text-lg font-semibold text-[#F5F5F7]">
          Credentials Ready
        </h2>
        <p className="mt-1.5 text-xs text-[#A1A1AA]">
          Login request prepared for <span className="text-[#F5F5F7]">{loginId}</span>.
          Connect this form to your authentication endpoint for live sign-in.
        </p>
        <Button
          variant="outline"
          className="mt-5 px-5 py-2 text-xs"
          onClick={() => setSubmitted(false)}
        >
          Back to Login
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <h1 className="text-center text-base font-semibold tracking-wider text-[#F5F5F7] uppercase sm:text-lg">
        ENTER LOGIN ID AND PASSWORD
      </h1>

      <div>
        <label
          htmlFor="portal-login-id"
          className="mb-1.5 block text-xs font-medium text-[#A1A1AA]"
        >
          Login ID
        </label>
        <div className="relative">
          <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
          <input
            id="portal-login-id"
            type="text"
            value={loginId}
            onChange={(e) => setLoginId(e.target.value)}
            placeholder="Enter Login ID"
            autoComplete="username"
            className="w-full rounded-xl border border-white/12 bg-[#050507]/90 py-3 pr-4 pl-10 text-sm text-[#F5F5F7] placeholder-[#52525B] transition-colors focus:border-[#B98CFF] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="portal-login-password"
          className="mb-1.5 block text-xs font-medium text-[#A1A1AA]"
        >
          Secure Password
        </label>
        <div className="relative">
          <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
          <input
            id="portal-login-password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Secure Password"
            autoComplete="current-password"
            className="w-full rounded-xl border border-white/12 bg-[#050507]/90 py-3 pr-11 pl-10 text-sm text-[#F5F5F7] placeholder-[#52525B] transition-colors focus:border-[#B98CFF] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute top-1/2 right-3 -translate-y-1/2 text-[#71717A] transition-colors hover:text-[#F5F5F7] cursor-pointer"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-center text-xs font-medium text-rose-400">
          {error}
        </p>
      )}

      <div className="flex justify-center pt-2">
        <Button type="submit" variant="primary" className="px-10 py-2.5 text-xs uppercase tracking-wider">
          LOGIN
        </Button>
      </div>
    </form>
  )
}
