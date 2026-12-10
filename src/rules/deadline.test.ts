import { describe, expect, it } from 'vitest'
import type { PeriodInfo } from '../types/notice'
import {
  canAlertDeadline,
  compareByDeadline,
  getDeadlineView,
  getPeriodText,
  getRecruitStatus,
  getUncertainReasons,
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
    expect(view('2026-12-02')).toMatchObject({ label: 'D-day', soon: true })
  })

  it('마감 시각이 지나면 마감으로 표시한다', () => {
    const view = getDeadlineView(period({ deadline: { kind: 'date', at: '2026-12-01' } }), now)
    expect(view).toEqual({ kind: 'closed', label: '마감', date: '12.1(화)' })
  })

  it('확인 필요가 붙은 날짜는 D-day 없이 날짜만 보여 준다', () => {
    const deadline = { kind: 'uncertain', at: '2026-12-04', reasons: ['OCR 마감일'] } as const
    expect(getDeadlineView(period({ deadline }), now)).toEqual({
      kind: 'check',
      label: '기한 확인 필요',
      date: '12.4(금)',
    })
  })

  it('확인 필요가 붙은 날짜도 지나면 마감', () => {
    const deadline = { kind: 'uncertain', at: '2026-11-20', reasons: ['마감일 추정'] } as const
    expect(getDeadlineView(period({ deadline }), now)).toMatchObject({ kind: 'closed' })
  })

  it('마감일을 못 찾으면 원문 확인으로 표시한다', () => {
    expect(getDeadlineView(period({ status: 'unverified' }), now)).toEqual({
      kind: 'check',
      label: '기한 확인 필요',
      date: '원문 확인',
    })
  })
})

describe('getUncertainReasons', () => {
  it('확인 필요 값을 풀어 쓴다', () => {
    const deadline = {
      kind: 'uncertain',
      at: '2026-12-04',
      reasons: ['마감일 지남', 'OCR 마감일'],
    } as const
    expect(getUncertainReasons(period({ deadline }))).toEqual([
      '게시일보다 이른 날짜',
      '포스터 이미지에서 읽은 날짜',
    ])
  })
})

describe('getPeriodText', () => {
  it('시작일이 없으면 마감일만 쓴다', () => {
    const deadline = { kind: 'date', at: '2026-12-28' } as const
    expect(getPeriodText(period({ start: '2026-12-01', deadline }))).toBe('12.1(화) ~ 12.28(월)')
    expect(getPeriodText(period({ deadline }))).toBe('~ 12.28(월)')
    expect(getPeriodText(period({}))).toBeNull()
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

  it('날짜가 없거나 확인이 필요하면 기한 확인 필요', () => {
    const uncertain = { kind: 'uncertain', at: '2026-12-28', reasons: ['OCR 마감일'] } as const
    expect(getRecruitStatus(period({}), now)).toBe('기한 확인 필요')
    expect(getRecruitStatus(period({ deadline: uncertain }), now)).toBe('기한 확인 필요')
  })
})

describe('canAlertDeadline', () => {
  it('확인 필요 표시가 없는 날짜만 마감 알림을 만든다', () => {
    const uncertain = { kind: 'uncertain', at: '2026-12-28', reasons: ['OCR 마감일'] } as const
    expect(canAlertDeadline(period({ deadline: { kind: 'date', at: '2026-12-28' } }))).toBe(true)
    expect(canAlertDeadline(period({ deadline: uncertain }))).toBe(false)
    expect(canAlertDeadline(period({ deadline: { kind: 'none' } }))).toBe(false)
  })
})

describe('compareByDeadline', () => {
  it('마감이 가까운 순으로 두고 날짜가 없는 공지는 뒤로 보낸다', () => {
    const list = [
      period({ deadline: { kind: 'none' } }),
      period({ deadline: { kind: 'date', at: '2026-12-28' } }),
      period({ deadline: { kind: 'date', at: '2026-12-06' } }),
    ]
    const sorted = [...list].sort(compareByDeadline).map((p) => p.deadline)
    expect(sorted).toEqual([
      { kind: 'date', at: '2026-12-06' },
      { kind: 'date', at: '2026-12-28' },
      { kind: 'none' },
    ])
  })
})
