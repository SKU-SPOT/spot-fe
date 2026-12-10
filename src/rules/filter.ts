import type { Notice, NoticeType } from '../types/notice'
import type { Profile } from '../types/profile'
import { compareByDeadline, isClosed } from './deadline'
import { isRestricted } from './match'

export type NoticeFilters = {
  query: string
  type: NoticeType | 'all'
  categories: string[]
  hideRestricted: boolean
  showClosed: boolean
  sort: 'deadline' | 'latest'
}

export const DEFAULT_FILTERS: NoticeFilters = {
  query: '',
  type: 'all',
  categories: [],
  hideRestricted: false,
  showClosed: false,
  sort: 'deadline',
}

/** 검색어나 필터를 하나라도 걸었는지. 정렬은 포함하지 않는다. */
export function isFiltering(f: NoticeFilters): boolean {
  return (
    f.query.trim() !== '' ||
    f.type !== 'all' ||
    f.categories.length > 0 ||
    f.hideRestricted ||
    f.showClosed
  )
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
      (f.type === 'all' || n.type === f.type) &&
      (f.categories.length === 0 || n.categories.some((c) => f.categories.includes(c))) &&
      (!f.hideRestricted || !isRestricted(n, profile)) &&
      matchesQuery(n, f.query),
  )

  return result.sort((a, b) =>
    f.sort === 'latest'
      ? b.postedAt.localeCompare(a.postedAt)
      : compareByDeadline(a.info.period, b.info.period),
  )
}
