/**
 * 목록 화면의 검색·필터 상태. 실제로 거르는 건 서버(/notices)가 한다.
 * 교내는 서경대·서경대+외부, 외부는 외부·서경대+외부. 대상 범위가 빈 공지는 전체에서만 보인다.
 */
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
