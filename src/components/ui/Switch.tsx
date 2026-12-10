type Props = {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  disabled?: boolean
}

export default function Switch({ checked, onChange, label, disabled = false }: Props) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`flex h-[26px] w-[46px] shrink-0 items-center rounded-full border p-1 disabled:opacity-50 ${
        checked ? 'justify-end border-primary bg-primary' : 'justify-start border-line-strong bg-bg'
      }`}
    >
      <span className={`size-4 rounded-full ${checked ? 'bg-text-inverse' : 'bg-line-strong'}`} />
    </button>
  )
}
