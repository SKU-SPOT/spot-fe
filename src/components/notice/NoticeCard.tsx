import { Link } from 'react-router'
import { getDeadlineView } from '../../rules/deadline'
import { getInfoText } from '../../rules/infoStatus'
import type { Notice } from '../../types/notice'
import CategoryLine from './CategoryLine'
import DeadlineBadge from './DeadlineBadge'

type Props = {
  notice: Notice
  now: Date
  /** 내 조건으로 보면 원문에 적힌 제한에 걸리는 경우 */
  restricted?: boolean
}

export default function NoticeCard({ notice, now, restricted = false }: Props) {
  const { target } = notice.info
  const targetText = target.status === 'provided' ? getInfoText(target) : '모집 대상 확인 필요'

  return (
    <Link
      to={`/notices/${notice.id}`}
      className="flex gap-3 border-b border-line py-4 focus-visible:bg-fill"
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <CategoryLine notice={notice} />
        <h3 className="text-body font-medium">{notice.title}</h3>
        <p className="line-clamp-2 text-caption text-text-sub">{targetText}</p>
        {restricted && notice.restriction && (
          <p className="mt-1 self-start rounded-sm border border-line-strong px-1.5 text-caption">
            대상 제한 {notice.restriction.text}
          </p>
        )}
      </div>
      <DeadlineBadge view={getDeadlineView(notice.info.period, now)} />
    </Link>
  )
}
