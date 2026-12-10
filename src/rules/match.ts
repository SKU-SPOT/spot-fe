import type { Notice } from '../types/notice'
import type { Profile } from '../types/profile'

/**
 * 원문에 적힌 학과·학년 제한에 걸리는지.
 * 내 조건을 입력하지 않은 항목은 걸리지 않는 것으로 본다.
 */
export function isRestricted(notice: Notice, profile: Profile): boolean {
  const r = notice.restriction
  if (!r) return false
  if (r.grades && profile.grade !== null && !r.grades.includes(profile.grade)) return true
  if (r.departments && profile.department !== null && !r.departments.includes(profile.department)) {
    return true
  }
  return false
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
