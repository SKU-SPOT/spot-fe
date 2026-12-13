import type { NoticeFilters } from '../rules/filter'
import type { Profile } from '../types/profile'
import { apiGet } from './client'
import type { NoticeItem, Page } from './types'

export const PAGE_SIZE = 20

export type Recommended = {
  classified: boolean
  mine: NoticeItem[]
  others: Page<NoticeItem>
}

/** 목록 화면의 검색·필터와 내 조건을 /notices 조건으로 바꾼다. */
export function toListParams(f: NoticeFilters, profile: Profile, page: number) {
  return {
    q: f.query.trim(),
    scope: f.scope === 'all' ? null : f.scope,
    categories: f.categories,
    closed: f.showClosed || null,
    sort: f.sort === 'deadline' ? null : f.sort,
    hideRestricted: f.hideRestricted || null,
    department: profile.department,
    grade: profile.grade,
    page,
    size: PAGE_SIZE,
  }
}

export function toRecommendedParams(profile: Profile, page: number) {
  return {
    department: profile.department,
    grade: profile.grade,
    semester: profile.semester,
    keywords: profile.keywords,
    page,
    size: PAGE_SIZE,
  }
}

/** 상세처럼 한 건을 볼 때도 대상 제한 여부(match)를 받으려고 학과·학년을 보낸다. */
const matchParams = (profile: Profile) => ({
  department: profile.department,
  grade: profile.grade,
})

export const fetchNoticePage = (f: NoticeFilters, profile: Profile, page: number) =>
  apiGet<Page<NoticeItem>>('/notices', toListParams(f, profile, page))

export const fetchRecommended = (profile: Profile, page: number) =>
  apiGet<Recommended>('/notices/recommended', toRecommendedParams(profile, page))

export const fetchNotice = (id: string, profile: Profile) =>
  apiGet<NoticeItem>(`/notices/${encodeURIComponent(id)}`, matchParams(profile))

export const fetchSeries = (id: string) =>
  apiGet<{ items: NoticeItem[] }>(`/notices/${encodeURIComponent(id)}/series`)
