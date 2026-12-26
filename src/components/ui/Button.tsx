import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { MagneticButton } from '../animations/MagneticButton'

type Variant = 'primary' | 'secondary' | 'outline'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  className?: string
  magnetic?: boolean
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
    to?: undefined
  }

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
    to?: undefined
  }

type RouterLinkProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    to: string
    href?: undefined
  }

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-[#7ED321] via-[#10B981] to-[#2563EB] text-[#050814] font-semibold shadow-[0_0_28px_rgba(16,185,129,0.28)] hover:shadow-[0_0_40px_rgba(37,99,235,0.42)] hover:brightness-105',
  secondary:
    'border border-[#10B981]/40 bg-[#080D1A]/90 text-[#F5F5F7] font-medium shadow-[0_0_20px_rgba(37,99,235,0.16)] hover:border-[#7ED321]/70 hover:bg-[#0C1428]',
  outline:
    'border border-[#2563EB]/45 bg-[#060A17]/80 text-[#F5F5F7] font-medium hover:border-[#7ED321]/70 hover:bg-[#0A1124]',
}

export function Button(props: ButtonProps | AnchorProps | RouterLinkProps) {
  const {
    children,
    variant = 'primary',
    className = '',
    magnetic = true,
    ...rest
  } = props

  const hasDisplayOverride = /\b(hidden|block|flex|inline-flex|grid)\b/.test(className)
  const base = `${
    hasDisplayOverride ? '' : 'inline-flex '
  }items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm tracking-wide transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] whitespace-nowrap`

  const classes = `${base} ${variantClasses[variant]} ${className}`

  const content =
    'to' in props && props.to !== undefined ? (
      <Link
        to={props.to}
        className={classes}
        {...(rest as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>)}
      >
        {children}
      </Link>
    ) : 'href' in props && props.href !== undefined ? (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    ) : (
      <button
        type={(rest as ButtonHTMLAttributes<HTMLButtonElement>).type ?? 'button'}
        className={classes}
        {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {children}
      </button>
    )

  return magnetic ? <MagneticButton>{content}</MagneticButton> : content
}
