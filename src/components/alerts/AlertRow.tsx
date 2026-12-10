import { Link } from 'react-router'
import { ALERT_LABEL, type AlertItem } from '../../rules/alerts'
import { formatDate } from '../../rules/date'

const TYPE_LABEL = { recruit: '모집', program: '비교과' } as const

export default function AlertRow({ alert }: { alert: AlertItem }) {
  const { notice, kind } = alert
  const { deadline } = notice.info.period
  const sub =
    kind !== 'new' && deadline.kind === 'date'
      ? `${formatDate(deadline.at, { withTime: true })} 마감`
      : [TYPE_LABEL[notice.type], notice.categories[0]].join(' · ')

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
