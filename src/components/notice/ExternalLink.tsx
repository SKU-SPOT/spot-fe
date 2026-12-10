import type { ReactNode } from 'react'

type Props = {
  href: string
  children: ReactNode
  variant?: 'text' | 'primary' | 'secondary'
}

const STYLE = {
  text: 'inline-flex items-center gap-1 text-caption font-bold text-primary underline',
  primary:
    'flex h-12 w-full items-center justify-center gap-1 rounded-md bg-primary text-body font-medium text-text-inverse',
  secondary:
    'flex h-12 w-full items-center justify-center gap-1 rounded-md border border-line-strong text-body font-medium',
}

export default function ExternalLink({ href, children, variant = 'text' }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={STYLE[variant]}>
      {children}
      <svg
        aria-hidden
        viewBox="0 0 14 14"
        className="size-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path
          d="M5.5 3H3v8h8V8.5M8 2.5h3.5V6M11.5 2.5l-5 5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="sr-only">(새 창에서 열림)</span>
    </a>
  )
}
