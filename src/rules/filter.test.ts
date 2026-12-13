import { describe, expect, it } from 'vitest'
import { mockNotices } from '../data/mock/notices'
import type { Notice } from '../types/notice'
import type { Profile } from '../types/profile'
import { applyFilters, DEFAULT_FILTERS, isFiltering } from './filter'

const now = new Date('2026-12-03T09:00:00+09:00')
const profile: Profile = { department: '소프트웨어학과', grade: 2, semester: 2, keywords: [] }
const ids = (f: Partial<typeof DEFAULT_FILTERS>, notices: Notice[] = mockNotices) =>
  applyFilters(notices, { ...DEFAULT_FILTERS, ...f }, profile, now).map((n) => n.id)

describe('applyFilters', () => {
  it('기본은 마감된 공지를 빼고 마감순', () => {
    const result = ids({})
    expect(result).not.toContain('3fe0748a76')
    expect(result.slice(0, 2)).toEqual(['5b0b56d3e5', '1c91e350a3'])
  })

  it('마감일을 못 찾은 공지는 맨 뒤', () => {
    expect(ids({}).at(-1)).toBe('75829eb2f6')
  })

  it('교내는 교내+외부를 포함하고, 대상 범위가 빈 공지는 전체에서만 보인다', () => {
    const campus = ids({ scope: 'campus', showClosed: true })
    const external = ids({ scope: 'external', showClosed: true })
    expect(campus).toContain('3247eaa0e8')
    expect(campus).toContain('41e87d2973')
    expect(campus).not.toContain('5044253345')
    expect(external).toEqual(expect.arrayContaining(['5044253345', '41e87d2973']))
    expect(external).not.toContain('3247eaa0e8')
    expect([...campus, ...external]).not.toContain('fde2c42f51')
    expect(ids({ showClosed: true })).toContain('fde2c42f51')
  })

  it('마감된 공지도 보기', () => {
    expect(ids({ showClosed: true })).toContain('3fe0748a76')
  })

  it('분야로 거른다', () => {
    const withCategory = mockNotices.map((n, i) =>
      i === 0 ? { ...n, categories: ['AI·창업'] } : n,
    )
    expect(ids({ categories: ['AI·창업'] }, withCategory)).toEqual([mockNotices[0].id])
  })

  it('내 학년이 아닌 공지 숨기기', () => {
    expect(ids({})).toContain('5b0b56d3e5')
    expect(ids({ hideRestricted: true })).not.toContain('5b0b56d3e5')
  })

  it('제목과 모집 대상에서 검색한다', () => {
    expect(ids({ query: 'GTQ' })).toEqual(['3247eaa0e8'])
    expect(ids({ query: '미래융합학부' })).toEqual(['5b0b56d3e5'])
  })

  it('최신순 정렬에서 게시일이 없는 공지는 뒤로', () => {
    const result = ids({ sort: 'latest' })
    expect(result[0]).toBe('75829eb2f6')
    expect(result.slice(-2).sort()).toEqual(['03ccb702a5', '5b0b56d3e5'])
  })
})

describe('isFiltering', () => {
  it('정렬만 바꾼 것은 필터로 보지 않는다', () => {
    expect(isFiltering({ ...DEFAULT_FILTERS, sort: 'latest' })).toBe(false)
    expect(isFiltering({ ...DEFAULT_FILTERS, query: ' ' })).toBe(false)
    expect(isFiltering({ ...DEFAULT_FILTERS, categories: ['봉사'] })).toBe(true)
    expect(isFiltering({ ...DEFAULT_FILTERS, scope: 'campus' })).toBe(true)
  })
})
