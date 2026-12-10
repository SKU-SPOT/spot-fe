import type { ReactNode } from 'react'

type Props = {
  label: string
  children: ReactNode
  sub?: string | null
}

export default function InfoRow({ label, children, sub }: Props) {
  return (
    <div className="flex gap-4 border-b border-line py-3.5">
      <dt className="w-[72px] shrink-0 text-body text-text-sub">{label}</dt>
      <dd className="flex min-w-0 flex-1 flex-col gap-0.5">
        <div className="text-body font-medium whitespace-pre-line">{children}</div>
        {sub && <p className="text-caption text-text-sub">{sub}</p>}
      </dd>
    </div>
  )
}
