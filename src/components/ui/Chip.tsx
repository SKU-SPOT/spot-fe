type Props = {
  label: string
  selected: boolean
  onClick: () => void
}

export default function Chip({ label, selected, onClick }: Props) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`rounded-md border px-[13px] py-2 text-body ${
        selected
          ? 'border-primary bg-primary text-text-inverse'
          : 'border-line-strong bg-bg text-text'
      }`}
    >
      {label}
    </button>
  )
}
