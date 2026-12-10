type Props = {
  title: string
  count?: number
}

export default function SectionTitle({ title, count }: Props) {
  return (
    <h2 className="flex items-baseline gap-1.5 border-b-2 border-line-strong pb-2 text-section font-bold">
      {title}
      {count !== undefined && (
        <span className="text-caption font-normal text-text-sub">{count}</span>
      )}
    </h2>
  )
}
