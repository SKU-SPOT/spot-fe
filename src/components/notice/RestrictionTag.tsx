import type { NoticeItem } from '../../api/types'

type Props = {
  notice: NoticeItem
  className?: string
}

/**
 * 내 조건으로 보면 제한에 걸리거나, 단과대 제한이라 원문을 확인해야 할 때 보여 준다.
 * 판단은 서버가 하고(match), 학과·학년을 보내지 않았으면 match가 없다.
 */
export default function RestrictionTag({ notice, className = '' }: Props) {
  const { restriction, match } = notice
  if (!restriction || !match) return null

  if (match.restricted) {
    return (
      <p
        className={`self-start rounded-sm border border-line-strong px-1.5 text-caption ${className}`}
      >
        대상 제한 {restriction.text}
      </p>
    )
  }
  if (match.departmentCheck) {
    return (
      <p
        className={`self-start rounded-sm border border-dashed border-line-strong px-1.5 text-caption ${className}`}
      >
        대상 학과 원문 확인 {restriction.text}
      </p>
    )
  }
  return null
}
