import { Link } from 'react-router'
import { getDeadlineView } from '../../rules/deadline'
import { getInfoText } from '../../rules/infoStatus'
import type { Notice } from '../../types/notice'
import type { Profile } from '../../types/profile'
import CategoryLine from './CategoryLine'
import DeadlineBadge from './DeadlineBadge'
import RestrictionTag from './RestrictionTag'

type Props = {
  notice: Notice
  now: Date
  profile: Profile
}

export default function NoticeCard({ notice, now, profile }: Props) {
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
        <RestrictionTag notice={notice} profile={profile} className="mt-1" />
      </div>
      <DeadlineBadge view={getDeadlineView(notice.info.period, now)} />
    </Link>
  )
}
