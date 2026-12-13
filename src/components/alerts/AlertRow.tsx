import { Link } from 'react-router'
import type { RecentAlert } from '../../api/types'
import { ALERT_LABEL } from '../../constants/alerts'
import { formatDate } from '../../rules/date'

export default function AlertRow({ alert }: { alert: RecentAlert }) {
  const { notice, kind } = alert
  const { deadline } = notice.info.period
  const sub =
    kind !== 'new' && deadline.kind === 'date'
      ? `${formatDate(deadline.at)} 마감`
      : [notice.source.name, notice.categories[0]].filter(Boolean).join(' · ')

  return (
    <Link to={`/notices/${notice.id}`} className="flex gap-3 border-b border-line py-[13px]">
      <span
        className={`w-[72px] shrink-0 text-caption font-medium ${
          kind === 'new' ? 'text-text' : 'text-urgent'
        }`}
      >
        {ALERT_LABEL[kind]}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-body font-medium">{notice.title}</span>
        <span className="text-caption text-text-sub">{sub}</span>
      </span>
    </Link>
  )
}
