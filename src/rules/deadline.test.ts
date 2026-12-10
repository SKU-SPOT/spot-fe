import { describe, expect, it } from 'vitest'
import type { PeriodInfo } from '../types/notice'
import {
  canAlertDeadline,
  compareByDeadline,
  getDeadlineView,
  getRecruitStatus,
  isClosed,
} from './deadline'

const now = new Date('2026-12-02T01:00:00Z') // 12.2 10:00 KST

const period = (p: Partial<PeriodInfo>): PeriodInfo => ({
  status: 'provided',
  deadline: { kind: 'none' },
  ...p,
})

describe('getDeadlineView', () => {
  it('날짜가 있으면 D-day를 보여 준다', () => {
    expect(getDeadlineView(period({ deadline: { kind: 'date', at: '2026-12-28' } }), now)).toEqual({
      kind: 'dday',
      label: 'D-26',
      date: '12.28(월)',
      days: 26,
      soon: false,
    })
  })

  it('마감 3일 이내만 임박으로 표시한다', () => {
    const view = (at: string) => getDeadlineView(period({ deadline: { kind: 'date', at } }), now)
    expect(view('2026-12-05')).toMatchObject({ label: 'D-3', soon: true })
    expect(view('2026-12-06')).toMatchObject({ label: 'D-4', soon: false })
    expect(view('2026-12-02T23:59')).toMatchObject({ label: 'D-day', soon: true })
  })

  it('마감 시각이 지나면 마감으로 표시한다', () => {
    const view = getDeadlineView(
      period({ deadline: { kind: 'date', at: '2026-12-02T09:00' } }),
      now,
    )
    expect(view).toEqual({ kind: 'closed', label: '마감', date: '12.2(수)' })
  })

  it('선착순처럼 날짜가 없으면 원문 표현을 그대로 쓰고 D-day를 만들지 않는다', () => {
    expect(getDeadlineView(period({ deadline: { kind: 'unclear', text: '선착순' } }), now)).toEqual(
      { kind: 'check', label: '선착순', date: '원문 확인' },
    )
  })

  it('기한 안내가 없으면 기한 안내 없음으로 표시한다', () => {
    expect(getDeadlineView(period({ status: 'missing' }), now)).toEqual({
      kind: 'check',
      label: '기한 안내 없음',
      date: '원문 확인',
    })
  })
})

describe('getRecruitStatus', () => {
  const deadline = { kind: 'date', at: '2026-12-28' } as const

  it('시작일이 없으면 모집 중이 아니라 마감 전', () => {
    expect(getRecruitStatus(period({ deadline }), now)).toBe('마감 전')
  })

  it('시작일과 마감일이 있으면 모집 예정·모집 중을 구분한다', () => {
    expect(getRecruitStatus(period({ start: '2026-11-23', deadline }), now)).toBe('모집 중')
    expect(getRecruitStatus(period({ start: '2026-12-05', deadline }), now)).toBe('모집 예정')
  })

  it('마감일이 지나면 마감', () => {
    const past = { kind: 'date', at: '2026-11-30' } as const
    expect(getRecruitStatus(period({ start: '2026-11-01', deadline: past }), now)).toBe('마감')
    expect(isClosed(period({ deadline: past }), now)).toBe(true)
  })

  it('날짜가 없으면 기한 확인 필요', () => {
    expect(getRecruitStatus(period({ deadline: { kind: 'unclear', text: '선착순' } }), now)).toBe(
      '기한 확인 필요',
    )
  })
})

describe('canAlertDeadline', () => {
  it('날짜가 있는 공지만 마감 알림을 만든다', () => {
    expect(canAlertDeadline(period({ deadline: { kind: 'date', at: '2026-12-28' } }))).toBe(true)
    expect(canAlertDeadline(period({ deadline: { kind: 'unclear', text: '선착순' } }))).toBe(false)
    expect(canAlertDeadline(period({ deadline: { kind: 'none' } }))).toBe(false)
  })
})

describe('compareByDeadline', () => {
  it('마감이 가까운 순으로 두고 날짜가 없는 공지는 뒤로 보낸다', () => {
    const list = [
      period({ deadline: { kind: 'unclear', text: '선착순' } }),
      period({ deadline: { kind: 'date', at: '2026-12-28' } }),
      period({ deadline: { kind: 'date', at: '2026-12-06' } }),
    ]
    const sorted = [...list].sort(compareByDeadline).map((p) => p.deadline)
    expect(sorted).toEqual([
      { kind: 'date', at: '2026-12-06' },
      { kind: 'date', at: '2026-12-28' },
      { kind: 'unclear', text: '선착순' },
    ])
  })
})
