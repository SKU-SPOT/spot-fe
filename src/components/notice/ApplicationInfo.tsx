import { getPeriodText, getRecruitStatus, getUncertainReasons } from '../../rules/deadline'
import { getInfoText, getLocationText } from '../../rules/infoStatus'
import type { InfoItem, Notice } from '../../types/notice'
import SectionTitle from '../ui/SectionTitle'
import InfoRow from './InfoRow'

function Value({ item, text }: { item: InfoItem; text?: string | null }) {
  if (item.status === 'provided') return <>{text ?? getInfoText(item)}</>
  return (
    <span className="inline-block rounded-sm border border-dashed border-line-strong px-1.5">
      {getInfoText(item)}
    </span>
  )
}

const join = (parts: (string | null | undefined)[]) => parts.filter(Boolean).join(' · ') || null

type Props = {
  notice: Notice
  now: Date
}

export default function ApplicationInfo({ notice, now }: Props) {
  const { target, period } = notice.info
  const periodSub = join([
    period.status === 'provided' ? getRecruitStatus(period, now) : null,
    ...getUncertainReasons(period),
    getLocationText(period),
  ])

  return (
    <section>
      <SectionTitle title="신청 정보" />
      <dl>
        <InfoRow label="모집 대상" sub={join([target.detail, getLocationText(target)])}>
          <Value item={target} />
        </InfoRow>
        <InfoRow label="모집 기간" sub={periodSub}>
          <Value item={period} text={getPeriodText(period)} />
          {period.detail && (
            <p className="mt-1 rounded-sm bg-fill px-2 py-1.5 text-caption font-normal break-all text-text-sub">
              {period.detail}
            </p>
          )}
        </InfoRow>
      </dl>
    </section>
  )
}
