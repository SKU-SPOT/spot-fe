import { isRestricted, needsDepartmentCheck } from '../../rules/match'
import type { Notice } from '../../types/notice'
import type { Profile } from '../../types/profile'

type Props = {
  notice: Notice
  profile: Profile
  className?: string
}

/** 내 조건으로 보면 제한에 걸리거나, 단과대 제한이라 원문을 확인해야 할 때 보여 준다. */
export default function RestrictionTag({ notice, profile, className = '' }: Props) {
  const { restriction } = notice
  if (!restriction) return null

  if (isRestricted(notice, profile)) {
    return (
      <p
        className={`self-start rounded-sm border border-line-strong px-1.5 text-caption ${className}`}
      >
        대상 제한 {restriction.text}
      </p>
    )
  }
  if (needsDepartmentCheck(notice, profile)) {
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
