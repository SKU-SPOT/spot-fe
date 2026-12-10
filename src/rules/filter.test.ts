import { describe, expect, it } from 'vitest'
import { mockNotices } from '../data/mock/notices'
import type { Profile } from '../types/profile'
import { applyFilters, DEFAULT_FILTERS, isFiltering } from './filter'

const now = new Date('2026-12-02T09:00:00+09:00')
const profile: Profile = { department: null, grade: 2, semester: 2, keywords: [] }
const ids = (f: Partial<typeof DEFAULT_FILTERS>) =>
  applyFilters(mockNotices, { ...DEFAULT_FILTERS, ...f }, profile, now).map((n) => n.id)

describe('applyFilters', () => {
  it('기본은 마감된 공지를 빼고 마감순', () => {
    const result = ids({})
    expect(result).not.toContain('67443')
    expect(result.slice(0, 3)).toEqual(['68177', '68162', '68125'])
    expect(result.slice(-2)).toEqual(['68056', '68039'])
  })

  it('마감된 공지도 보기', () => {
    expect(ids({ showClosed: true })).toContain('67443')
  })

  it('유형과 분야로 거른다', () => {
    expect(ids({ type: 'program', categories: ['자격증·어학'] })).toEqual(['68236', '68242'])
  })

  it('보조 분야도 분야 필터에 걸린다', () => {
    expect(ids({ categories: ['근로·현장실습'] })).toEqual(['68249'])
  })

  it('내 학년이 아닌 공지 숨기기', () => {
    expect(ids({})).toContain('68298')
    expect(ids({ hideRestricted: true })).not.toContain('68298')
  })

  it('제목, 모집 대상, 분야에서 검색한다', () => {
    expect(ids({ query: 'GTQ' })).toEqual(['68242'])
    expect(ids({ query: '졸업생' })).toEqual(['68242'])
    expect(ids({ query: '봉사' })).toEqual(['68056'])
  })

  it('최신순 정렬', () => {
    expect(ids({ sort: 'latest' })[0]).toBe('68298')
  })
})

describe('isFiltering', () => {
  it('정렬만 바꾼 것은 필터로 보지 않는다', () => {
    expect(isFiltering({ ...DEFAULT_FILTERS, sort: 'latest' })).toBe(false)
    expect(isFiltering({ ...DEFAULT_FILTERS, query: ' ' })).toBe(false)
    expect(isFiltering({ ...DEFAULT_FILTERS, categories: ['봉사'] })).toBe(true)
  })
})
