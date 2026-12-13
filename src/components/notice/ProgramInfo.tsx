import { formatRange } from '../../rules/date'
import type { Notice } from '../../types/notice'
import SectionTitle from '../ui/SectionTitle'
import InfoRow from './InfoRow'

type Row = { label: string; value: string; sub?: string | null }

function rows(notice: Notice): Row[] {
  const { operation, contact, portal } = notice
  const list: Row[] = []

  const period = formatRange(operation?.start, operation?.end)
  if (period || operation?.time) {
    list.push(
      period
        ? { label: '운영 기간', value: period, sub: operation?.time }
        : { label: '운영 시간', value: operation?.time ?? '' },
    )
  }

  if (portal?.capacity) {
    list.push({
      label: '모집 인원',
      value: portal.current
        ? `${portal.current}명 신청 / 정원 ${portal.capacity}명`
        : `정원 ${portal.capacity}명`,
      sub: portal.minimum ? `최소 ${portal.minimum}명` : null,
    })
  }
  if (portal?.points) list.push({ label: '포인트', value: portal.points })
  if (portal?.kind) {
    list.push({
      label: '구분',
      value: portal.kind.replace(' | ', ' · '),
      sub: [portal.completion, portal.term, portal.section && `${portal.section}분반`]
        .filter(Boolean)
        .join(' · '),
    })
  }
  if (contact) list.push({ label: '문의', value: contact })
  return list
}

export default function ProgramInfo({ notice }: { notice: Notice }) {
  const list = rows(notice)
  if (list.length === 0) return null

  return (
    <section>
      <SectionTitle title="프로그램 정보" />
      <dl>
        {list.map((r) => (
          <InfoRow key={r.label} label={r.label} sub={r.sub || null}>
            <span className="break-all">{r.value}</span>
          </InfoRow>
        ))}
      </dl>
    </section>
  )
}
