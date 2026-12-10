import type { Notice } from '../types/notice'
import type { Profile } from '../types/profile'

/**
 * 원문에 적힌 학과·학년 제한에 걸리는지.
 * 내 조건을 입력하지 않은 항목은 걸리지 않는 것으로 본다.
 * 단과대가 함께 적힌 경우는 내 학과가 그 단과대에 속하는지 알 수 없어 학과로 거르지 않는다.
 */
export function isRestricted(notice: Notice, profile: Profile): boolean {
  const r = notice.restriction
  if (!r) return false
  if (r.grades && profile.grade !== null && !r.grades.includes(profile.grade)) return true
  if (
    r.departments &&
    !r.colleges &&
    profile.department !== null &&
    !r.departments.includes(profile.department)
  ) {
    return true
  }
  return false
}

/** 단과대 단위 제한이 있어 내 학과가 대상인지 원문에서 확인해야 하는 경우 */
export function needsDepartmentCheck(notice: Notice, profile: Profile): boolean {
  const r = notice.restriction
  if (!r?.colleges || profile.department === null) return false
  return !r.departments?.includes(profile.department)
}

/** 분야 분류가 된 공지가 하나라도 있는지. 없으면 관심 키워드로 나눌 수 없다. */
export function hasCategories(notices: Notice[]): boolean {
  return notices.some((n) => n.categories.length > 0)
}

export function matchesKeywords(notice: Notice, keywords: string[]): boolean {
  return notice.categories.some((category) => keywords.includes(category))
}

/** 추천: 관심 키워드가 맞고 제한에 걸리지 않는 공지 */
export function isRecommended(notice: Notice, profile: Profile): boolean {
  return matchesKeywords(notice, profile.keywords) && !isRestricted(notice, profile)
}

export function splitByProfile(notices: Notice[], profile: Profile) {
  const mine: Notice[] = []
  const others: Notice[] = []
  for (const notice of notices) {
    if (isRecommended(notice, profile)) mine.push(notice)
    else others.push(notice)
  }
  return { mine, others }
}
