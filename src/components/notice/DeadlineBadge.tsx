import type { DeadlineView } from '../../rules/deadline'

type Props = {
  view: DeadlineView
  align?: 'left' | 'right'
}

export default function DeadlineBadge({ view, align = 'right' }: Props) {
  const main =
    view.kind === 'dday'
      ? `text-lg font-bold ${view.soon ? 'text-urgent' : 'text-text'}`
      : view.kind === 'closed'
        ? 'text-lg font-bold text-text-sub'
        : 'text-caption font-medium text-text-sub'

  return (
    <div className={`flex shrink-0 flex-col ${align === 'right' ? 'items-end' : 'items-start'}`}>
      <span className={main}>{view.label}</span>
      <span className="text-caption text-text-sub">{view.date}</span>
    </div>
  )
}
