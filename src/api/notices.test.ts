import { describe, expect, it } from 'vitest'
import { toQuery } from './client'
import { toListParams, toRecommendedParams } from './notices'
import { DEFAULT_FILTERS } from '../rules/filter'
import type { Profile } from '../types/profile'

const profile: Profile = {
  department: '소프트웨어학과',
  grade: 2,
  semester: 1,
  keywords: ['공모전'],
}
const none: Profile = { department: null, grade: null, semester: null, keywords: [] }

describe('toListParams', () => {
  it('기본 필터는 page·size만 보낸다', () => {
    expect(toQuery(toListParams(DEFAULT_FILTERS, none, 1))).toBe('?page=1&size=20')
  })

  it('걸어 둔 필터와 내 조건을 보낸다', () => {
    const f = {
      ...DEFAULT_FILTERS,
      query: ' GTQ ',
      scope: 'campus' as const,
      categories: ['봉사'],
      hideRestricted: true,
      showClosed: true,
      sort: 'latest' as const,
    }
    expect(toListParams(f, profile, 2)).toMatchObject({
      q: 'GTQ',
      scope: 'campus',
      categories: ['봉사'],
      closed: true,
      sort: 'latest',
      hideRestricted: true,
      department: '소프트웨어학과',
      grade: 2,
      page: 2,
    })
  })
})

describe('toRecommendedParams', () => {
  it('내 조건 전체를 보낸다', () => {
    expect(toQuery(toRecommendedParams(profile, 1))).toBe(
      '?department=%EC%86%8C%ED%94%84%ED%8A%B8%EC%9B%A8%EC%96%B4%ED%95%99%EA%B3%BC&grade=2&semester=1&keywords=%EA%B3%B5%EB%AA%A8%EC%A0%84&page=1&size=20',
    )
  })
})
