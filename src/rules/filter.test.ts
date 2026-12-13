import { describe, expect, it } from 'vitest'
import { DEFAULT_FILTERS, isFiltering } from './filter'

describe('isFiltering', () => {
  it('정렬만 바꾼 것은 필터로 보지 않는다', () => {
    expect(isFiltering({ ...DEFAULT_FILTERS, sort: 'latest' })).toBe(false)
    expect(isFiltering({ ...DEFAULT_FILTERS, query: ' ' })).toBe(false)
    expect(isFiltering({ ...DEFAULT_FILTERS, categories: ['봉사'] })).toBe(true)
    expect(isFiltering({ ...DEFAULT_FILTERS, scope: 'campus' })).toBe(true)
  })
})
