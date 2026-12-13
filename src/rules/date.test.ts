import { describe, expect, it } from 'vitest'
import { daysUntil, endOf, formatDate, formatRange, toDateKey } from './date'

// 2026-12-02 10:00 (한국 시간)
const now = new Date('2026-12-02T01:00:00Z')

describe('daysUntil', () => {
  it('한국 날짜 기준으로 남은 날을 센다', () => {
    expect(daysUntil('2026-12-02', now)).toBe(0)
    expect(daysUntil('2026-12-07T23:59', now)).toBe(5)
    expect(daysUntil('2026-12-01', now)).toBe(-1)
  })

  it('UTC로는 전날이어도 한국 날짜로 계산한다', () => {
    // 2026-12-01 23:30 UTC = 2026-12-02 08:30 KST
    expect(daysUntil('2026-12-02', new Date('2026-12-01T23:30:00Z'))).toBe(0)
  })
})

describe('endOf', () => {
  it('시간이 없으면 그날 끝까지로 본다', () => {
    expect(endOf('2026-12-06').toISOString()).toBe('2026-12-06T14:59:59.000Z')
  })

  it('시간이 있으면 그 시각까지로 본다', () => {
    expect(endOf('2027-01-07T18:00').toISOString()).toBe('2027-01-07T09:00:59.000Z')
  })
})

describe('formatRange', () => {
  it('시작일과 끝 날짜로 기간을 쓴다', () => {
    expect(formatRange('2026-11-03', '2026-11-20')).toBe('11.3(화) ~ 11.20(금)')
    expect(formatRange('2026-12-04', '2026-12-04')).toBe('12.4(금)')
    expect(formatRange(undefined, '2026-11-20')).toBe('~ 11.20(금)')
    expect(formatRange('2026-11-03')).toBe('11.3(화) ~')
    expect(formatRange()).toBeNull()
  })
})

describe('formatDate', () => {
  it('월.일(요일)로 쓴다', () => {
    expect(formatDate('2026-12-07T23:59')).toBe('12.7(월)')
    expect(formatDate('2026-12-07T23:59', { withTime: true })).toBe('12.7(월) 23:59')
    expect(formatDate('2027-01-05')).toBe('1.5(화)')
  })
})

describe('toDateKey', () => {
  it('한국 날짜로 바꾼다', () => {
    expect(toDateKey(new Date('2026-12-04T16:00:00Z'))).toBe('2026-12-05')
    expect(toDateKey(new Date('2026-12-04T14:59:59Z'))).toBe('2026-12-04')
  })
})
