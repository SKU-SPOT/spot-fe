import { getRecruitStatus } from '../../rules/deadline'
import { getInfoText, getLocationText, isHidden } from '../../rules/infoStatus'
import type { InfoItem, Notice } from '../../types/notice'
import SectionTitle from '../ui/SectionTitle'
import InfoRow from './InfoRow'

const ROWS = [
  ['target', '모집 대상'],
  ['period', '모집 기간'],
  ['method', '신청 방법'],
  ['benefit', '혜택'],
] as const

function Value({ item }: { item: InfoItem }) {
  if (item.status === 'provided') return <>{getInfoText(item)}</>
  return (
    <span className="inline-block rounded-sm border border-dashed border-line-strong px-1.5">
      {getInfoText(item)}
    </span>
  )
}

type Props = {
  notice: Notice
  now: Date
}

export default function ApplicationInfo({ notice, now }: Props) {
  return (
    <section>
      <SectionTitle title="신청 정보" />
      <dl>
        {ROWS.map(([key, label]) => {
          const item = notice.info[key]
          if (isHidden(item)) return null
          const extra = key === 'period' ? [getRecruitStatus(notice.info.period, now)] : []
          const sub = [...extra, item.detail, getLocationText(item)].filter(Boolean).join(' · ')
          return (
            <InfoRow key={key} label={label} sub={sub || null}>
              <Value item={item} />
            </InfoRow>
          )
        })}
      </dl>
    </section>
  )
}
