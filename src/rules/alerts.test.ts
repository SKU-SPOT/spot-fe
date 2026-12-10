import { describe, expect, it } from 'vitest'
import type { Notice } from '../types/notice'
import type { Profile } from '../types/profile'
import { buildAlerts } from './alerts'
import { addDays, toDateKey } from './date'

const now = new Date('2026-12-05T09:00:00+09:00')
const all = { newNotice: true, deadline3: true, deadline1: true }
const profile: Profile = { department: null, grade: 2, semester: 2, keywords: ['공모전'] }

const notice = (id: string, p: Partial<Notice> = {}, at?: string): Notice => ({
  id,
  title: id,
  categories: ['공모전'],
  postedAt: '2026-11-01',
  source: { name: '학교 홈페이지', url: '' },
  scope: 'campus',
  info: {
    target: { status: 'provided', value: '재학생' },
    period: at
      ? { status: 'provided', deadline: { kind: 'date', at } }
      : { status: 'unverified', deadline: { kind: 'none' } },
  },
  ...p,
})

const kinds = (list: ReturnType<typeof buildAlerts>) => list.map((a) => `${a.notice.id}:${a.kind}`)

describe('date helpers', () => {
  it('한국 날짜와 날짜 더하기', () => {
    expect(toDateKey(new Date('2026-12-04T16:00:00Z'))).toBe('2026-12-05')
    expect(addDays('2026-12-07T23:59', -3)).toBe('2026-12-04')
    expect(addDays('2027-01-01', -1)).toBe('2026-12-31')
  })
})

describe('buildAlerts', () => {
  it('최근 7일 안에 올라온 공지는 새 공지 알림', () => {
    const list = buildAlerts(
      [notice('a', { postedAt: '2026-11-29' }), notice('b', { postedAt: '2026-11-28' })],
      profile,
      all,
      now,
    )
    expect(kinds(list)).toEqual(['a:new'])
  })

  it('마감 3일 전, 1일 전 알림을 만든다', () => {
    const list = buildAlerts([notice('c', {}, '2026-12-06')], profile, all, now)
    expect(kinds(list)).toEqual(['c:deadline1', 'c:deadline3'])
    expect(list.map((a) => a.date)).toEqual(['2026-12-05', '2026-12-03'])
  })

  it('날짜가 없거나 확인이 필요한 공지는 마감 알림을 만들지 않는다', () => {
    const uncertain = notice('d2', {
      info: {
        target: { status: 'unverified' },
        period: {
          status: 'provided',
          deadline: { kind: 'uncertain', at: '2026-12-06', reasons: ['OCR 마감일'] },
        },
      },
    })
    expect(buildAlerts([notice('d'), uncertain], profile, all, now)).toEqual([])
  })

  it('게시일이 없는 공지는 새 공지 알림을 만들지 않는다', () => {
    expect(buildAlerts([notice('p', { postedAt: null })], profile, all, now)).toEqual([])
  })

  it('마감이 지난 공지는 마감 알림을 만들지 않는다', () => {
    expect(buildAlerts([notice('e', {}, '2026-12-04')], profile, all, now)).toEqual([])
  })

  it('내 조건에 맞지 않는 공지는 알림을 만들지 않는다', () => {
    const list = buildAlerts(
      [
        notice('f', { postedAt: '2026-12-04', categories: ['봉사'] }),
        notice('g', { postedAt: '2026-12-04', restriction: { grades: [4], text: '4학년' } }),
      ],
      profile,
      all,
      now,
    )
    expect(list).toEqual([])
  })

  it('분류된 공지가 없으면 학과·학년 제한만 본다', () => {
    const list = buildAlerts(
      [
        notice('i', { postedAt: '2026-12-04', categories: [] }),
        notice('j', {
          postedAt: '2026-12-04',
          categories: [],
          restriction: { grades: [4], text: '4학년' },
        }),
      ],
      { ...profile, keywords: [] },
      all,
      now,
    )
    expect(kinds(list)).toEqual(['i:new'])
  })

  it('끈 알림 종류는 만들지 않는다', () => {
    const list = buildAlerts(
      [notice('h', { postedAt: '2026-12-04' }, '2026-12-06')],
      profile,
      { newNotice: false, deadline3: true, deadline1: false },
      now,
    )
    expect(kinds(list)).toEqual(['h:deadline3'])
  })
})
