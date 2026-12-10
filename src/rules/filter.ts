import type { Notice } from '../types/notice'
import type { Profile } from '../types/profile'
import { compareByDeadline, isClosed } from './deadline'
import { isRestricted } from './match'

/** 교내는 서경대·서경대+외부, 외부는 외부·서경대+외부. 대상 범위가 빈 공지는 전체에서만 보인다. */
export type ScopeFilter = 'all' | 'campus' | 'external'

export type NoticeFilters = {
  query: string
  scope: ScopeFilter
  categories: string[]
  hideRestricted: boolean
  showClosed: boolean
  sort: 'deadline' | 'latest'
}

export const DEFAULT_FILTERS: NoticeFilters = {
  query: '',
  scope: 'all',
  categories: [],
  hideRestricted: false,
  showClosed: false,
  sort: 'deadline',
}

/** 검색어나 필터를 하나라도 걸었는지. 정렬은 포함하지 않는다. */
export function isFiltering(f: NoticeFilters): boolean {
  return (
    f.query.trim() !== '' ||
    f.scope !== 'all' ||
    f.categories.length > 0 ||
    f.hideRestricted ||
    f.showClosed
  )
}

function matchesScope(notice: Notice, scope: ScopeFilter): boolean {
  if (scope === 'all') return true
  return notice.scope === scope || notice.scope === 'mixed'
}

function matchesQuery(notice: Notice, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return true
  const target = notice.info.target.value ?? ''
  return [notice.title, target, ...notice.categories].some((text) => text.toLowerCase().includes(q))
}

export function applyFilters(
  notices: Notice[],
  f: NoticeFilters,
  profile: Profile,
  now: Date,
): Notice[] {
  const result = notices.filter(
    (n) =>
      (f.showClosed || !isClosed(n.info.period, now)) &&
      matchesScope(n, f.scope) &&
      (f.categories.length === 0 || n.categories.some((c) => f.categories.includes(c))) &&
      (!f.hideRestricted || !isRestricted(n, profile)) &&
      matchesQuery(n, f.query),
  )

  // 최신순에서 게시일이 없는 비교과 포털 공지는 뒤로 보낸다.
  return result.sort((a, b) =>
    f.sort === 'latest'
      ? (b.postedAt ?? '').localeCompare(a.postedAt ?? '')
      : compareByDeadline(a.info.period, b.info.period),
  )
}
