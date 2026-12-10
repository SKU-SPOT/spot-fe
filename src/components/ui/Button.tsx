import type { ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary'
  full?: boolean
}

export default function Button({
  variant = 'primary',
  full = false,
  className = '',
  type = 'button',
  ...props
}: Props) {
  const color =
    variant === 'primary'
      ? 'border-primary bg-primary text-text-inverse'
      : 'border-line-strong bg-bg text-text'
  return (
    <button
      type={type}
      className={`h-12 rounded-md border px-[18px] text-body font-medium disabled:opacity-50 ${color} ${
        full ? 'w-full' : ''
      } ${className}`}
      {...props}
    />
  )
}
